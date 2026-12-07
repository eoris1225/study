#!/usr/bin/env python3
"""IMPROVE N제 S1 해설 PDF(A4, 두 단, 문항이 단과 쪽을 넘어 이어짐) → 문항마다 해설 조각 그림

  python3 tools/improve_sol.py            (data/improve/sol_alg.pdf, sol_calc.pdf)

한 문항의 해설은 [머리(번호·난이도·정답)] → 먼저 문제를 정리해 보자 → STEP 1, 2, … → 발상 정리 → 연관 기출(개념).
교재 '해설지 사용설명서'대로 한 조각씩 열어 보게 조각마다 따로 자른다 (Q 상자는 앞 STEP에 붙임).
결과: img/ma/im/s/<번호>_<k>.png (회색 4단계), js/ma/improve_sol.json { 'A1-01': [[종류, 제목, w, h], …] }
  종류: sum 정리, step STEP, idea 발상 정리, rel 연관 기출/개념
쪽: 머리 y≈33–41, 쪽 아래 'I-series' y≈808. 단원 첫 쪽은 큰 제목띠(y 68–90)가 있어 그 아래부터.
"""
import json, os, re, subprocess, tempfile
from PIL import Image, ImageOps

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DPI = 252                                    # 이동훈 해설 그림(252dpi)과 같은 글자 크기
COLS = ((36, 304), (306, 560))
TOP, TOP_CH, BOT = 47, 98, 800
OUT = os.path.join(ROOT, 'img/ma/im/s')
os.makedirs(OUT, exist_ok=True)
tmp = tempfile.mkdtemp()


def words(pdf):
    h = os.path.join(tmp, os.path.basename(pdf) + '.html')
    subprocess.run(['pdftotext', '-bbox', pdf, h], check=True)
    H = open(h, encoding='utf-8').read()
    return [[(float(a), float(b), float(c), float(d), t) for a, b, c, d, t in
             re.findall(r'<word xMin="([\d.]+)" yMin="([\d.]+)" xMax="([\d.]+)" yMax="([\d.]+)">([^<]*)</word>', pg)]
            for pg in H.split('<page ')[1:]]


rendered = {}
def page_img(pdf, p):
    k = (pdf, p)
    if k not in rendered:
        base = os.path.join(tmp, '%s_%03d' % (os.path.basename(pdf)[:8], p))
        subprocess.run(['pdftoppm', '-f', str(p + 1), '-l', str(p + 1), '-r', str(DPI), '-png', '-singlefile', pdf, base], check=True)
        rendered[k] = Image.open(base + '.png').convert('L')
    return rendered[k]


def build(pdf, part):
    pages = words(pdf)
    top = [TOP] * len(pages)
    marks = []                               # (쪽, 단, y, 종류, 글)
    for p, ws in enumerate(pages):
        if any(re.fullmatch(r'[AB]\d', w[4]) and 60 < w[1] < 75 for w in ws): top[p] = TOP_CH
        for i, w in enumerate(ws):
            x, y, t = w[0], w[1], w[4]
            if not (top[p] - 2 < y < BOT): continue
            c = 0 if x < 305 else 1
            left = COLS[c][0]
            nxt = ws[i + 1][4] if i + 1 < len(ws) else ''
            if re.fullmatch(part + r'\d–\d\d', t) and w[3] - w[1] > 14: marks.append((p, c, y, 'head', t.replace('–', '-')))
            elif t == '먼저' and nxt == '문제를': marks.append((p, c, y, 'sum', '먼저 문제를 정리해 보자'))
            elif t == 'STEP' and abs(x - (left + (7 if c == 0 else 4))) < 12: marks.append((p, c, y, 'step', ''))
            elif t == '발상' and nxt == '정리' and x - left < 30: marks.append((p, c, y, 'idea', '발상 정리'))
            elif t == '연관' and nxt in ('기출', '개념') and x - left < 30: marks.append((p, c, y, 'rel', '연관 ' + nxt))
    marks.sort(key=lambda m: (m[0], m[1], m[2]))
    # STEP 제목: STEP 글자 아래 줄(번호 오른쪽)의 글
    for k, m in enumerate(marks):
        if m[3] != 'step': continue
        p, c, y = m[0], m[1], m[2]
        line = [w for w in pages[p] if COLS[c][0] < w[0] < COLS[c][1] and y + 2 < w[1] < y + 12 and w[0] > COLS[c][0] + 22]
        line.sort(key=lambda w: w[0])
        num = [w[4] for w in pages[p] if COLS[c][0] < w[0] < COLS[c][0] + 30 and y + 1 < w[1] < y + 8 and re.fullmatch(r'\d', w[4])]
        marks[k] = (p, c, y, 'step', ('STEP ' + (num[0] if num else '') + ' ' + ' '.join(w[4] for w in line)).strip())

    def span(a, b):
        """흐름 위치 a=(쪽, 단, y) 부터 b 직전까지를 단 조각 목록으로"""
        segs, (p, c, y) = [], a
        while (p, c) < (b[0], b[1]):
            segs.append((p, c, y, BOT)); c += 1
            if c == 2: p, c = p + 1, 0
            y = top[p] if p < len(top) else TOP
        if b[2] > y: segs.append((p, c, y, b[2]))
        return segs

    out, heads = {}, [k for k, m in enumerate(marks) if m[3] == 'head']
    for hi, k in enumerate(heads):
        pid = marks[k][4]
        end_k = heads[hi + 1] if hi + 1 < len(heads) else len(marks)
        # 다음 문항 머리, 또는 다음 단원 첫 쪽 전까지
        if end_k < len(marks):
            stop = marks[end_k][:3]
            for p in range(marks[k][0] + 1, stop[0] + 1):
                if top[p] == TOP_CH: stop = (p, 0, 0); break
        else: stop = (len(pages), 0, 0)
        stop = (stop[0], stop[1], stop[2] - 3)
        blocks = [m for m in marks[k + 1:end_k] if m[3] != 'head']
        res = []
        for bi, m in enumerate(blocks):
            a = (m[0], m[1], m[2] - 4)
            b = (blocks[bi + 1][0], blocks[bi + 1][1], blocks[bi + 1][2] - 4) if bi + 1 < len(blocks) else stop
            dest = os.path.join(OUT, '%s_%d.png' % (pid, bi + 1))
            w, h = crop(pdf, span(a, b), dest)
            if w: res.append([m[3], m[4], w, h])
        out[pid] = res
    return out


def crop(pdf, segs, dest):
    s = DPI / 72.0; parts = []
    for (p, c, y0, y1) in segs:
        im = page_img(pdf, p)
        part = im.crop((int(COLS[c][0] * s), int(y0 * s), int(COLS[c][1] * s), int(y1 * s)))
        g = ImageOps.invert(part).point(lambda v: 255 if v > 40 else 0)
        bb = g.getbbox()
        if not bb: continue
        part = part.crop((0, max(0, bb[1] - 4), part.width, min(part.height, bb[3] + 6)))
        parts.append(part)
    if not parts: return 0, 0
    W = max(p.width for p in parts); H = sum(p.height for p in parts) + 6 * (len(parts) - 1)
    out = Image.new('L', (W, H), 255); y = 0
    for p in parts: out.paste(p, (0, y)); y += p.height + 6
    out.quantize(4).save(dest, optimize=True)
    return W, H


if __name__ == '__main__':
    allsol = {}
    for f, part in (('sol_alg.pdf', 'A'), ('sol_calc.pdf', 'B')):
        r = build(os.path.join(ROOT, 'data/improve', f), part)
        print(f, len(r), 'problems', sum(len(v) for v in r.values()), 'blocks')
        allsol.update(r)
    json.dump(allsol, open(os.path.join(ROOT, 'js/ma/improve_sol.json'), 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
