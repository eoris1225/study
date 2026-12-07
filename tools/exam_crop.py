#!/usr/bin/env python3
"""평가원 수능·모의평가 문제지 PDF(A3, 두 단) → 문항 그림 + 정답·배점 목록

  python3 tools/exam_crop.py 문제지.pdf 정답표.pdf --key 2028ex --title "2028학년도 수능 예시문항" --bank-src "2028학년도 예시문항" \\
      --units "1:A,2:D,..." [--min 100] [--dpi 240]

쪽: 가운데 세로줄 x≈421pt, 머리 괘선 y≈147pt, 쪽 번호 y≈1085pt.
문항 = 번호('1.')부터 같은 단의 다음 번호(또는 단 끝)까지. 아래 빈칸(풀이 공간)과 머리는 잘라 냄.
정답표: 한 줄에 '번호 정답 배점'이 세 묶음.
결과: img/kice/<key>/NN.png (회색 4단계), js/ma/exams.js 의 window.MEXAMS[key] (다른 시험은 그대로 둠)
dpi 240: 이 문제지 글자가 이동훈 기출 그림(288dpi)과 같은 크기가 됨
"""
import argparse, json, os, re, subprocess, tempfile
from PIL import Image, ImageOps

ap = argparse.ArgumentParser()
ap.add_argument('q'); ap.add_argument('a')
ap.add_argument('--key', required=True); ap.add_argument('--title', required=True)
ap.add_argument('--units', default='', help='번호:단원 글자 (A~I, js/ma/bank.js 단원)')
ap.add_argument('--min', type=int, default=100)
ap.add_argument('--bank-src', default='', help='이동훈 기출 출처 이름 앞부분 (예: 2028학년도 예시문항) — 같은 문제의 해설을 찾을 때')
ap.add_argument('--dpi', type=int, default=240)
args = ap.parse_args()
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
COLS = ((76, 418), (424, 776))       # 왼쪽 단, 오른쪽 단 (가운데 세로줄 420~421 제외)
TOP, BOT = 150, 1072

tmp = tempfile.mkdtemp()
subprocess.run(['pdftotext', '-bbox', args.q, os.path.join(tmp, 'q.html')], check=True)
H = open(os.path.join(tmp, 'q.html'), encoding='utf-8').read()
pages = [[(float(a), float(b), float(c), float(d), t) for a, b, c, d, t in
          re.findall(r'<word xMin="([\d.]+)" yMin="([\d.]+)" xMax="([\d.]+)" yMax="([\d.]+)">([^<]*)</word>', pg)]
         for pg in H.split('<page ')[1:]]

# 문항 번호: 단 왼쪽 끝(x≈88, 437)의 'N.'
nums = []
for pi, ws in enumerate(pages):
    for w in ws:
        if re.fullmatch(r'\d{1,2}\.', w[4]) and TOP < w[1] < BOT:
            c = 0 if w[0] < 421 else 1
            if abs(w[0] - (COLS[c][0] + 12)) < 10: nums.append({'n': int(w[4][:-1]), 'p': pi, 'c': c, 'y': w[1]})
nums.sort(key=lambda o: (o['p'], o['c'], o['y']))
assert [o['n'] for o in nums] == list(range(1, len(nums) + 1)), [o['n'] for o in nums]

# 정답표
txt = subprocess.run(['pdftotext', '-layout', args.a, '-'], capture_output=True, text=True, check=True).stdout
key = {}
for line in txt.splitlines():
    for n, a, pts in re.findall(r'(?<!\d)(\d{1,2})\s+([①②③④⑤]|\d{1,3})\s+([234])(?!\d)', line):
        key[int(n)] = (a, int(pts))
assert sorted(key) == [o['n'] for o in nums], sorted(key)
units = dict((int(k), v) for k, v in (x.split(':') for x in args.units.split(',') if x)) if args.units else {}

out_dir = os.path.join(ROOT, 'img/kice', args.key); os.makedirs(out_dir, exist_ok=True)
rendered = {}
def page_img(p):
    if p not in rendered:
        base = os.path.join(tmp, 'p%03d' % p)
        subprocess.run(['pdftoppm', '-f', str(p + 1), '-l', str(p + 1), '-r', str(args.dpi), '-png', '-singlefile', args.q, base], check=True)
        rendered[p] = Image.open(base + '.png').convert('L')
    return rendered[p]

s = args.dpi / 72.0
qs = []
for i, o in enumerate(nums):
    nx = nums[i + 1] if i + 1 < len(nums) else None
    y1 = nx['y'] - 12 if nx and nx['p'] == o['p'] and nx['c'] == o['c'] else BOT
    x0, x1 = COLS[o['c']]
    for w in pages[o['p']]:      # 마지막 쪽의 '※ 확인 사항' 상자는 빼기
        if w[4] == '사항' and o['y'] < w[1] < y1 and x0 <= w[0] < x1 and any(v[4] == '확인' and abs(v[1] - w[1]) < 3 for v in pages[o['p']]): y1 = w[1] - 14
    part = page_img(o['p']).crop((int(x0 * s), int(max(TOP, o['y'] - 18) * s), int(x1 * s), int(y1 * s)))   # 위 지수·분수가 잘리지 않게 넉넉히 (머리 괘선 아래부터)
    bb = ImageOps.invert(part).point(lambda v: 255 if v > 40 else 0).getbbox()
    part = part.crop((0, max(0, bb[1] - 6), part.width, min(part.height, bb[3] + 12)))
    dest = os.path.join(out_dir, '%02d.png' % o['n'])
    part.quantize(4).save(dest, optimize=True)
    a, pts = key[o['n']]; mc = a in '①②③④⑤'
    qs.append({'n': o['n'], 'a': str('①②③④⑤'.index(a) + 1) if mc else a, 'mc': mc, 'pts': pts, 'u': units.get(o['n'], ''), 'w': part.width, 'h': part.height})

# js/ma/exams.js: 시험 여러 개를 key로. 이번 것만 바꿈
path = os.path.join(ROOT, 'js/ma/exams.js'); allx = {}
if os.path.exists(path):
    t = open(path, encoding='utf-8').read(); allx = json.loads(t[t.index('{'):t.rindex('}') + 1])
assert re.fullmatch(r'[a-z0-9_]+', args.key), 'key는 영문 소문자·숫자 (그림 폴더 이름)'
allx[args.key] = {'title': args.title, 'min': args.min, 'bsrc': args.bank_src, 'src': os.path.relpath(os.path.abspath(args.q), ROOT), 'q': qs}
open(path, 'w', encoding='utf-8').write('/* 자동 생성: tools/exam_crop.py — 평가원 시험지 문항 그림은 img/kice/<key>/NN.png. 저작권: 한국교육과정평가원 */\nwindow.MEXAMS = ' +
                                        json.dumps(allx, ensure_ascii=False, separators=(',', ':')) + ';\n')
print(args.key, len(qs), 'questions', 'points', sum(q['pts'] for q in qs), 'mc', sum(q['mc'] for q in qs), 'max h', max(q['h'] for q in qs))
