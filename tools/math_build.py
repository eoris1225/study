#!/usr/bin/env python3
"""이동훈 기출(평가원 편, 2028) PDF → 문제·해설 그림과 문제 목록 js/ma/bank.js

  python3 tools/math_build.py 문제.pdf 해설_대수.pdf 해설_미적분1.pdf 해설_확통.pdf [--work 임시폴더] [--only A,B] [--no-img]

문제집: 쪽마다 두 단, 문제 번호(A001)가 단 왼쪽(x≈71, 339)에 있고 오른쪽 위에 난이도(○ ~ ★★★)와 출처.
       단 맨 위의 파란 상자 'A. 거듭제곱근'이 소주제. 문제 그림 = 번호부터 같은 단의 다음 번호(또는 단 끝)까지, 아래 여백은 잘라 냄.
해설집: 앞쪽 '빠른 답지'(단원마다 번호·답 표)에서 답, 본문은 같은 두 단 배치라 번호부터 다음 번호까지(단·쪽을 넘으면 이어 붙임).
"""
import argparse, json, os, re, subprocess, sys
from concurrent.futures import ProcessPoolExecutor

ap = argparse.ArgumentParser()
ap.add_argument('q'); ap.add_argument('s', nargs=3)
ap.add_argument('--work', default='/tmp/math_build')
ap.add_argument('--only', default='')
ap.add_argument('--no-img', action='store_true')
ap.add_argument('--qdpi', type=int, default=288)
ap.add_argument('--sdpi', type=int, default=252)
args = ap.parse_args()
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
os.makedirs(args.work, exist_ok=True)

UNITS = {'A': ('대수', '지수함수와 로그함수'), 'B': ('대수', '삼각함수'), 'C': ('대수', '수열'),
         'D': ('미적분Ⅰ', '함수의 극한과 연속'), 'E': ('미적분Ⅰ', '미분'), 'F': ('미적분Ⅰ', '적분'),
         'G': ('확률과 통계', '순열과 조합'), 'H': ('확률과 통계', '확률'), 'I': ('확률과 통계', '통계')}
COLX = (62, 330, 600)          # 왼쪽 단 x 62~322, 오른쪽 단 330~600 (쪽 너비 655pt)
TOP, BOT = 56, 818             # 머리·꼬리(쪽 번호 줄 y≈826) 빼고


def words(pdf):
    """[[(x0, y0, x1, y1, 글자)]] 쪽마다. pdftotext -bbox 결과를 work 폴더에 저장해 두고 다시 씀"""
    out = os.path.join(args.work, os.path.basename(pdf) + '.bbox.html')
    if not os.path.exists(out): subprocess.run(['pdftotext', '-bbox', pdf, out], check=True)
    h = open(out, encoding='utf-8').read()
    return [[(float(a), float(b), float(c), float(d), t) for a, b, c, d, t in
             re.findall(r'<word xMin="([\d.]+)" yMin="([\d.]+)" xMax="([\d.]+)" yMax="([\d.]+)">([^<]*)</word>', pg)]
            for pg in h.split('<page ')[1:]]


col = lambda x: 0 if x < COLX[1] else 1
ID = re.compile(r'[A-I]\d{3}$')


def items(P, with_heads):
    """읽는 순서(쪽, 단, y)대로 문제 번호와 소주제 상자"""
    out = []
    for pi, ws in enumerate(P):
        for w in ws:
            if not (TOP - 20 < w[1] < BOT): continue
            if ID.match(w[4]) and abs(w[0] - (71 if w[0] < COLX[1] else 339)) < 6:
                out.append({'k': 'id', 'id': w[4], 'p': pi, 'c': col(w[0]), 'y': w[1]})
            elif with_heads and re.fullmatch(r'[A-I]\.', w[4]) and abs(w[0] - (76 if w[0] < COLX[1] else 344)) < 6:
                line = sorted([v for v in ws if abs(v[1] - w[1]) < 3 and col(v[0]) == col(w[0]) and v[0] > w[0]], key=lambda v: v[0])
                out.append({'k': 'head', 'u': w[4][0], 't': ' '.join(v[4] for v in line), 'p': pi, 'c': col(w[0]), 'y': w[1]})
    out.sort(key=lambda o: (o['p'], o['c'], o['y']))
    return out


def unit_of(o): return o['id'][0] if o['k'] == 'id' else o['u']


def stop_col(P, p, c):
    """여기서 멈춤: 빈 단, 단원 끝 로고('2028 이동훈 기출문제집')만 있는 단, 단원 표지(가려진 주제)"""
    t = ''.join(w[4] for w in P[p] if col(w[0]) == c and TOP <= w[1] <= BOT).replace(' ', '')
    return (len(t) < 20 and ('기출문제집' in t or not t)) or '가려진주제' in t or '개정교육과정' in t


def region_end(seq, i, P):
    """seq[i]부터 다음 항목 전까지: [(쪽, 단, y0, y1)] 단·쪽을 넘으면 이어서.
       다음 항목이 다른 단원이면 그 쪽 앞에서 멈춤 (단원 표지, 다음 단원 빠른 답지가 붙지 않게)"""
    a = seq[i]; b = seq[i + 1] if i + 1 < len(seq) else None
    cross = b is None or unit_of(b) != unit_of(a)
    segs, p, c, y0 = [], a['p'], a['c'], a['y'] - 4
    while True:
        if b and b['p'] == p and b['c'] == c:
            if b['y'] - 6 - y0 >= 12: segs.append((p, c, y0, b['y'] - 6))
            return segs
        segs.append((p, c, y0, BOT))
        c += 1
        if c == 2: c, p = 0, p + 1
        y0 = TOP
        if p >= len(P) or len(segs) > 8 or stop_col(P, p, c): return segs     # 8단 = 안전장치
        if cross and (p >= b['p'] if b else len(segs) >= 3): return segs


# ── 문제집 ──
QP = words(args.q)
seq = items(QP, True)
LEVEL = {'○': 1, '◯': 1, '●': 4, '★': 5}
probs, topic = [], {}
for i, o in enumerate(seq):
    if o['k'] == 'head': topic[o['u']] = o['t']; continue
    ws = QP[o['p']]; x0 = 71 if o['c'] == 0 else 339
    near = sorted([w for w in ws if col(w[0]) == o['c'] and o['y'] - 10 < w[1] < o['y'] + 24 and w[0] > x0 + 30], key=lambda w: (round(w[1]), w[0]))
    marks = ''.join(ch for w in near for ch in w[4] if ch in LEVEL)
    lv = max((LEVEL[ch] for ch in marks), default=0)
    if lv == 1: lv = min(3, marks.count('○') + marks.count('◯'))
    src = ''.join(w[4] for w in near if '(' in w[4] or ')' in w[4] or re.search(r'\d{4}', w[4]))
    m = re.search(r'\((\d{4}.*)\)', src)
    segs = region_end(seq, i, QP)
    body = [w for (p, c, y0, y1) in segs for w in QP[p] if col(w[0]) == c and y0 <= w[1] <= y1]
    txt = ' '.join(w[4] for w in body)
    pts = re.search(r'\[(\d)점\]', txt)
    probs.append({'id': o['id'], 'u': o['id'][0], 'tp': topic.get(o['id'][0], ''), 'lv': lv, 'src': m.group(1) if m else '',
                  'pts': int(pts.group(1)) if pts else 0, 'mc': '①' in txt and '⑤' in txt, 'seg': segs})

# ── 해설집: 빠른 답지 + 해설 위치 ──
ANS, SOL = {}, {}
for f in args.s:
    SP = words(f)
    for pi, ws in enumerate(SP[:14]):
        for half in (0, 1):
            hw = [w for w in ws if (w[0] < 327) == (half == 0)]
            unit = None
            rows, last = [], None                      # 같은 줄: y 차이 5pt 안 (동그라미 숫자는 글꼴이 달라 y가 조금 다름)
            for w in sorted(hw, key=lambda w: w[1]):
                if last is None or w[1] - last > 5: rows.append([])
                rows[-1].append(w); last = w[1]
            for r in rows:
                r = sorted(r, key=lambda w: w[0]); t = [w[4] for w in r]
                if len(t) >= 2 and re.fullmatch(r'[A-I]', t[0]) and re.search(r'[가-힣]', t[1]): unit = t[0]; continue
                if not unit or len(t) < 2 or len(t) % 2: continue
                pairs = list(zip(t[0::2], t[1::2]))
                if not all(re.fullmatch(r'\d{1,3}', a) and re.fullmatch(r'[①②③④⑤]|-?\d+(\.\d+)?', b) for a, b in pairs): continue
                for a, b in pairs: ANS.setdefault('%s%03d' % (unit, int(a)), b)
    sq = items(SP, False)
    for i, o in enumerate(sq):
        if o['id'] not in SOL: SOL[o['id']] = (f, region_end(sq, i, SP))

only = set(args.only.split(',')) if args.only else None
miss_a = [p['id'] for p in probs if p['id'] not in ANS]
miss_s = [p['id'] for p in probs if p['id'] not in SOL]
print('problems', len(probs), 'answers', len(ANS), 'missing answers', len(miss_a), miss_a[:10], 'missing solutions', len(miss_s), miss_s[:10])
from collections import Counter
print('levels', Counter(p['lv'] for p in probs), 'pts', Counter(p['pts'] for p in probs), 'no src', [p['id'] for p in probs if not p['src']][:10])
print('topics', len(set((p['u'], p['tp']) for p in probs)), 'empty topic', sum(1 for p in probs if not p['tp']))


# ── 그림 ──
def render(pdf, page, dpi):
    out = os.path.join(args.work, '%s_%d_%03d' % (os.path.basename(pdf)[:8], dpi, page + 1))
    png = out + '.png'
    if not os.path.exists(png):
        subprocess.run(['pdftoppm', '-f', str(page + 1), '-l', str(page + 1), '-r', str(dpi), '-png', '-singlefile', pdf, out], check=True)
    return png


def render_job(a): return render(*a)


def crop(job):
    from PIL import Image, ImageOps
    pdf, segs, dpi, dest = job
    s = dpi / 72.0; parts = []
    for (p, c, y0, y1) in segs:
        im = Image.open(render(pdf, p, dpi)).convert('RGB')
        x0, x1 = COLX[c] - (0 if c else 0), (COLX[1] - 8) if c == 0 else COLX[2]
        part = im.crop((int(x0 * s), int(y0 * s), int(x1 * s), int(y1 * s)))
        g = ImageOps.invert(part.convert('L')).point(lambda v: 255 if v > 40 else 0)
        bb = g.getbbox()
        if not bb: continue
        part = part.crop((0, max(0, bb[1] - 6), part.width, min(part.height, bb[3] + 10)))
        parts.append(part)
    if not parts: return dest, 0, 0
    W = parts[0].width; H = sum(p.height for p in parts) + 8 * (len(parts) - 1)
    out = Image.new('RGB', (W, H), 'white'); y = 0
    for p in parts: out.paste(p, (0, y)); y += p.height + 8
    out.convert('L').quantize(4).save(dest, optimize=True)        # 회색 4단계(2비트): 글자는 그대로 읽히고 크기는 절반
    return dest, W, H


QD, SD = os.path.join(ROOT, 'img/ma/q'), os.path.join(ROOT, 'img/ma/s')
os.makedirs(QD, exist_ok=True); os.makedirs(SD, exist_ok=True)
jobs = []
for p in probs:
    if only and p['u'] not in only: continue
    jobs.append((args.q, p['seg'], args.qdpi, os.path.join(QD, p['id'] + '.png')))
    if p['id'] in SOL: jobs.append((SOL[p['id']][0], SOL[p['id']][1], args.sdpi, os.path.join(SD, p['id'] + '.png')))
size = {}
if not args.no_img:
    pages = sorted(set((j[0], sg[0], j[2]) for j in jobs for sg in j[1]))     # 같은 쪽을 여러 문제가 쓰므로 쪽 그림부터 한 번씩
    with ProcessPoolExecutor(8) as ex: list(ex.map(render_job, pages, chunksize=2))
    with ProcessPoolExecutor(8) as ex:
        for r in ex.map(crop, jobs, chunksize=4): size[os.path.relpath(r[0], os.path.join(ROOT, 'img/ma'))] = r[1:]
print('images', len(size))

# ── 목록 ──
def label(src):
    m = re.match(r'(\d{4})(?:\(([^)]*)\))?-(.+)$', src)
    if not m: return src
    yr, ex, rest = m.groups()
    exam = {'6': '6월 모평', '9': '9월 모평', '예시문항': '예시문항', '예비': '예비 시행'}.get(ex or '', ex or '수능')
    if ex and ex.isdigit() and ex not in ('6', '9'): exam = ex + '월'
    n = re.search(r'(\d+)$', rest.split('/')[0])
    kind = re.sub(r'\d+$', '', rest.split('/')[0])
    return '%s학년도 %s %s%s번' % (yr, exam, (kind + ' ') if kind and kind not in ('공통',) and not re.search('확률과통계|미적분|기하', kind) else '', n.group(1) if n else '')


def dims(rel):
    """그림 크기: 이번에 자른 것, 아니면 이미 있는 파일에서 (--no-img로 목록만 다시 만들 때)"""
    if rel in size: return size[rel]
    path = os.path.join(ROOT, 'img/ma', rel)
    if not os.path.exists(path): return (0, 0)
    from PIL import Image
    return Image.open(path).size


bank = []
for p in probs:
    a = ANS.get(p['id'], ''); mc = a in ('①', '②', '③', '④', '⑤')        # 답이 동그라미 숫자면 5지선다
    w, h = dims('q/' + p['id'] + '.png'); sw, sh = dims('s/' + p['id'] + '.png')
    tp = re.sub(r'\s+', ' ', re.sub(r'[\ue000-\uf8ff]', '', p['tp'].rstrip(':'))).replace(' 에 ', '에 ').strip()   # 수식 글꼴 글자는 빼고
    bank.append({'id': p['id'], 'tp': tp, 'lv': p['lv'], 'src': label(p['src']), 'pts': p['pts'], 'mc': mc,
                 'a': str('①②③④⑤'.index(a) + 1) if mc else a, 'w': w, 'h': h, 'sw': sw, 'sh': sh})
meta = {'units': UNITS, 'bank': bank}
os.makedirs(os.path.join(ROOT, 'js/ma'), exist_ok=True)
open(os.path.join(ROOT, 'js/ma/bank.js'), 'w', encoding='utf-8').write(
    '/* 자동 생성: tools/math_build.py — 2028 이동훈 기출(평가원 편) 문제 목록. 그림은 img/ma/q, 해설은 img/ma/s */\nwindow.MBANK = ' +
    json.dumps(meta, ensure_ascii=False, separators=(',', ':')) + ';\n')
print('bank', len(bank))
