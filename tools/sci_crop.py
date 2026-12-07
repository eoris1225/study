#!/usr/bin/env python3
"""통합과학 하프모의고사 문제지·해설지 PDF(A3, 두 단) → 문항 그림, 해설 그림, 정답·배점

  python3 tools/sci_crop.py data/sci/half1_q.pdf data/sci/half1_a.pdf --key half1 --title "통합과학 하프모의고사 1회" [--min 20]

문제지: 문항 = 단 왼쪽 'N.'부터 같은 단의 다음 번호(또는 단 끝)까지 (tools/exam_crop.py와 같은 방식).
  배점은 문항 안의 '[1.5점]', '[2점]', '[2.5점]'.
해설지: 첫 쪽 위 '통합과학 정답' 표(1 ④ 2 ② …)가 정답. 해설 = 'N. ④'부터 다음 번호 직전까지, 단과 쪽을 넘어 이어짐.
결과: img/sci/<key>/NN.png, img/sci/<key>/sNN.png (회색 4단계), js/sci/exams.js 의 window.SEXAMS[key]
"""
import argparse, json, os, re, subprocess, tempfile
from PIL import Image, ImageOps

ap = argparse.ArgumentParser()
ap.add_argument('q'); ap.add_argument('a')
ap.add_argument('--key', required=True); ap.add_argument('--title', required=True)
ap.add_argument('--min', type=int, default=20)
ap.add_argument('--dpi', type=int, default=240)
args = ap.parse_args()
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
COLS = ((76, 418), (424, 776))
BOT = 1071   # 맨 아래 선지·해설 줄은 1066까지, 쪽 번호는 1075부터
tmp = tempfile.mkdtemp()
assert re.fullmatch(r'[a-z0-9_]+', args.key)


def words(pdf):
    h = os.path.join(tmp, os.path.basename(pdf) + '.html')
    subprocess.run(['pdftotext', '-bbox', pdf, h], check=True)
    H = open(h, encoding='utf-8').read()
    return [[(float(a), float(b), float(c), float(d), t) for a, b, c, d, t in
             re.findall(r'<word xMin="([\d.]+)" yMin="([\d.]+)" xMax="([\d.]+)" yMax="([\d.]+)">([^<]*)</word>', pg)]
            for pg in H.split('<page ')[1:]]


rendered = {}
def page_img(pdf, p):
    if (pdf, p) not in rendered:
        base = os.path.join(tmp, '%s_%d' % (os.path.basename(pdf), p))
        subprocess.run(['pdftoppm', '-f', str(p + 1), '-l', str(p + 1), '-r', str(args.dpi), '-png', '-singlefile', pdf, base], check=True)
        rendered[(pdf, p)] = Image.open(base + '.png').convert('L')
    return rendered[(pdf, p)]


def crop(pdf, segs, dest):
    """segs: [(쪽, 단, y0, y1)] 를 위아래로 이어 붙여 저장"""
    s = args.dpi / 72.0; parts = []
    for p, c, y0, y1 in segs:
        part = page_img(pdf, p).crop((int(COLS[c][0] * s), int(y0 * s), int(COLS[c][1] * s), int(y1 * s)))
        bb = ImageOps.invert(part).point(lambda v: 255 if v > 40 else 0).getbbox()
        if not bb: continue
        parts.append(part.crop((0, max(0, bb[1] - 6), part.width, min(part.height, bb[3] + 10))))
    W = max(p.width for p in parts); H = sum(p.height for p in parts) + 8 * (len(parts) - 1)
    out = Image.new('L', (W, H), 255); y = 0
    for p in parts: out.paste(p, (0, y)); y += p.height + 8
    out.quantize(4).save(dest, optimize=True)
    return W, H


out_dir = os.path.join(ROOT, 'img/sci', args.key); os.makedirs(out_dir, exist_ok=True)

# ── 문제지 ──
QP = words(args.q)
nums = []
for pi, ws in enumerate(QP):
    for w in ws:
        if re.fullmatch(r'\d{1,2}\.', w[4]) and 140 < w[1] < BOT:
            c = 0 if w[0] < 421 else 1
            if abs(w[0] - (COLS[c][0] + 12)) < 10: nums.append({'n': int(w[4][:-1]), 'p': pi, 'c': c, 'y': w[1]})
nums.sort(key=lambda o: (o['p'], o['c'], o['y']))
assert [o['n'] for o in nums] == list(range(1, len(nums) + 1)), [o['n'] for o in nums]

# ── 해설지: 정답표와 해설 시작점 ──
AP = words(args.a)
txt = subprocess.run(['pdftotext', '-layout', args.a, '-'], capture_output=True, text=True, check=True).stdout
key = {}
for line in txt.splitlines()[:12]:
    for n, a in re.findall(r'(?<!\d)(\d{1,2})\s+([①②③④⑤])', line): key[int(n)] = '①②③④⑤'.index(a) + 1
assert sorted(key) == [o['n'] for o in nums], sorted(key)
sols = []
for pi, ws in enumerate(AP):
    for i, w in enumerate(ws):
        if re.fullmatch(r'\d{1,2}\.', w[4]) and i + 1 < len(ws) and ws[i + 1][4] in '①②③④⑤':
            sols.append({'n': int(w[4][:-1]), 'p': pi, 'c': 0 if w[0] < 421 else 1, 'y': w[1], 'a': '①②③④⑤'.index(ws[i + 1][4]) + 1})
sols.sort(key=lambda o: (o['p'], o['c'], o['y']))
assert [o['n'] for o in sols] == sorted(key) and all(key[o['n']] == o['a'] for o in sols)


def col_top(ws, c):
    """단 위쪽 머리(쪽 제목, '과학탐구 영역') 아래 첫 본문 줄"""
    ys = sorted(w[1] for w in ws if COLS[c][0] <= w[0] < COLS[c][1] and 140 < w[1] < BOT and not re.search(r'과학탐구|영역|통합과학|해설지|하프모의고사|^\d$', w[4]))
    return ys[0] - 6 if ys else 150


def span(a, b, pages):
    segs, (p, c, y) = [], a
    while (p, c) < (b[0], b[1]):
        segs.append((p, c, y, BOT)); c += 1
        if c == 2: p, c = p + 1, 0
        y = col_top(pages[p], c) if p < len(pages) else 150
    if b[2] > y: segs.append((p, c, y, b[2]))
    return segs


s = args.dpi / 72.0
qs = []
for i, o in enumerate(nums):
    nx = nums[i + 1] if i + 1 < len(nums) else None
    y1 = nx['y'] - 12 if nx and nx['p'] == o['p'] and nx['c'] == o['c'] else BOT
    x0, x1 = COLS[o['c']]
    for w in QP[o['p']]:          # 마지막 쪽 '※ 확인 사항' 상자는 빼기
        if w[4] == '사항' and o['y'] < w[1] < y1 and x0 <= w[0] < x1 and any(v[4] == '확인' and abs(v[1] - w[1]) < 3 for v in QP[o['p']]): y1 = w[1] - 14
    pts = [float(m) for w in QP[o['p']] if x0 <= w[0] < x1 and o['y'] < w[1] < y1 for m in re.findall(r'\[(\d(?:\.\d)?)점\]', w[4])]
    assert len(pts) == 1, (o['n'], pts)
    W, H = crop(args.q, [(o['p'], o['c'], o['y'] - 10, y1)], os.path.join(out_dir, '%02d.png' % o['n']))
    k = [j for j, v in enumerate(sols) if v['n'] == o['n']][0]
    a = (sols[k]['p'], sols[k]['c'], sols[k]['y'] - 6)
    b = (sols[k + 1]['p'], sols[k + 1]['c'], sols[k + 1]['y'] - 8) if k + 1 < len(sols) else (len(AP) - 1, 1, BOT)
    SW, SH = crop(args.a, span(a, b, AP), os.path.join(out_dir, 's%02d.png' % o['n']))
    qs.append({'n': o['n'], 'a': str(key[o['n']]), 'pts': pts[0], 'w': W, 'h': H, 'sw': SW, 'sh': SH})

path = os.path.join(ROOT, 'js/sci/exams.js'); os.makedirs(os.path.dirname(path), exist_ok=True); allx = {}
if os.path.exists(path):
    t = open(path, encoding='utf-8').read(); allx = json.loads(t[t.index('{'):t.rindex('}') + 1])
allx[args.key] = {'title': args.title, 'min': args.min, 'src': os.path.relpath(os.path.abspath(args.q), ROOT), 'q': qs}
open(path, 'w', encoding='utf-8').write('/* 자동 생성: tools/sci_crop.py — 문항 img/sci/<key>/NN.png, 해설 sNN.png */\nwindow.SEXAMS = ' +
                                        json.dumps(allx, ensure_ascii=False, separators=(',', ':')) + ';\n')
print(args.key, len(qs), '문항, 배점 합', sum(q['pts'] for q in qs), [q['a'] for q in qs])
