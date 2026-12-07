#!/usr/bin/env python3
"""IMPROVE N제 S1 → 수학 앱 문제은행 js/ma/improve.js

  python3 tools/improve_build.py

1. img/ma/im/q/*.png (tools/improve_render.js 결과)를 회색 4단계로 줄인다 (DESIGN: 그림은 회색 4단계).
2. 문제 글(data/improve/문제_*.md)의 번호·난이도·정답, 그림 크기(q_size.json),
   해설 조각(js/ma/improve_sol.json), 단원 행동영역·전범위 행동영역(받은 교재 글)을 묶는다.
"""
import json, os, re
from PIL import Image

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
D = os.path.join(ROOT, 'data/improve')
QDIR = os.path.join(ROOT, 'img/ma/im/q')


def gray4():
    n = 0
    for f in sorted(os.listdir(QDIR)):
        p = os.path.join(QDIR, f)
        im = Image.open(p)
        if im.mode == 'P' and len(im.getcolors() or []) <= 4: continue
        im.convert('L').quantize(4).save(p, optimize=True); n += 1
    return n


SP = set('를을과지의은는해서만인이')
def join(lines):
    """교재 글의 줄바꿈 이어 붙이기. 한글-한글은 단어 중간에서 끊긴 것으로 보되,
    앞 줄 끝 낱말이 두 글자 이상이고 조사·어미로 끝나면 띄어 쓴다 (예: 기하를 / 오가며, 케이 / 스를은 붙임)"""
    s = ''
    for l in lines:
        l = l.strip()
        if not s: s = l; continue
        tok = s.split(' ')[-1]
        if re.match(r'[가-힣]', l[:1]) and re.search(r'[가-힣]$', s):
            s += (' ' if len(tok) >= 2 and tok[-1] in SP and tok != '케이' else '') + l
        elif re.match(r'[가-힣]', l[:1]) and re.search(r'\d$', s): s += l
        else: s += ' ' + l
    for a, b in FIX: s = s.replace(a, b)
    return s


FIX = (('a x = by = cz', 'aˣ = bʸ = cᶻ'), ('a1 = S1 , an = Sn − Sn−1', 'a₁ = S₁, aₙ = Sₙ − Sₙ₋₁'), ('합 Sn이', '합 Sₙ이'),
       ('Sn이 나오면 Sn − Sn−1 = an로', 'Sₙ이 나오면 Sₙ − Sₙ₋₁ = aₙ로'))   # 받은 글에서 첨자가 풀린 곳


def acts(txt):
    """단원 행동영역: { 'A1': {'act': [[번호(0이면 소제목·덧말), 글, 별]], 'check': 마무리 때 주의할 점} }"""
    L = open(txt, encoding='utf-8').read().split('\n')
    out = {}
    for i, l in enumerate(L):
        m = re.fullmatch(r'([AB]\d) (.+)', l.strip())
        if not (m and i + 1 < len(L) and L[i + 1].startswith('행동영역 이 조건을 보면')): continue
        u, ent, j, n = m.group(1), [], i + 2, 0
        while not L[j].startswith('알고리즘'):
            t = L[j].strip(); j += 1
            mm = re.match(r'(\d{1,2}) (.+)', t)
            if mm and int(mm.group(1)) == n + 1:
                n += 1; ent.append([n, [mm.group(2)]])
            elif t == '★': ent[-1][1].append('★')
            elif t.startswith('에 대하여'): ent[-1][1].append(t)
            elif ent and not re.search(r'[.★)]$', ent[-1][1][-1]) and not (ent[-1][0] and t.endswith('문제')): ent[-1][1].append(t)
            else: ent.append([0, [t]])
        res = []
        for k, ls in ent:
            s = join(ls); star = s.endswith('★')
            res.append([k, s.rstrip('★ ').strip(), 1 if star else 0])
        chk = []
        while j < len(L) and not L[j].startswith('마무리 때 주의할 점'): j += 1
        if j < len(L):
            chk.append(L[j].replace('마무리 때 주의할 점', '').strip()); j += 1
            while j < len(L) and not L[j].startswith('I-series'): chk.append(L[j]); j += 1
        out[u] = {'act': res, 'check': join(chk)}
    return out


def whole(txt):
    """권두 전범위 행동영역 17개: [[묶음 이름, [[번호, 글, 별]]]]"""
    L = open(txt, encoding='utf-8').read().split('\n')
    i = next(k for k, l in enumerate(L) if l.startswith('∀ 전범위 행동영역')) + 2
    groups, cur = [], None
    while not L[i].startswith('I-series'):
        t = L[i].strip(); i += 1
        g = re.fullmatch(r'([ABCD]) · (.+)', t)
        if g: groups.append([g.group(1) + ' · ' + g.group(2), []]); continue
        m = re.match(r'(\d{1,2}) (.+)', t)
        if m and (not groups[-1][1] or groups[-1][1][-1][1].endswith(('.', '★', ')')) or int(m.group(1)) == groups[-1][1][-1][0] + 1):
            groups[-1][1].append([int(m.group(1)), m.group(2)]); continue
        if t == '★': groups[-1][1][-1][1] += ' ★'; continue
        groups[-1][1][-1][1] = join([groups[-1][1][-1][1], t])
    return [[n, [[k, s.rstrip('★ ').strip(), 1 if s.endswith('★') else 0] for k, s in items]] for n, items in groups]


def problems(md):
    out, units = [], {}
    for l in open(md, encoding='utf-8'):
        m = re.match(r'^# ([AB]\d) (.+)$', l)
        if m: units[m.group(1)] = m.group(2).strip(); continue
        m = re.match(r'^## ([AB]\d-\d\d) (S|K\+?) (\S+)$', l.strip())
        if m: out.append((m.group(1), m.group(2), m.group(3)))
    return out, units


if __name__ == '__main__':
    print('회색 4단계로 줄인 그림', gray4())
    size = json.load(open(os.path.join(D, 'q_size.json')))
    sol = json.load(open(os.path.join(ROOT, 'js/ma/improve_sol.json'), encoding='utf-8'))
    A = acts(os.path.join(D, 'problems_alg.txt')); A.update(acts(os.path.join(D, 'problems_calc.txt')))
    bank, units = [], {}
    for md, part in (('문제_대수.md', '대수'), ('문제_미적분.md', '미적분Ⅰ')):
        ps, us = problems(os.path.join(D, md))
        for u, name in us.items(): units[u] = dict(name=name, part=part, **A[u])
        for pid, lv, a in ps:
            im = Image.open(os.path.join(QDIR, pid + '.png'))
            bank.append({'id': pid, 'u': pid[:2], 'lv': lv, 'a': int(a), 'w': im.width, 'h': im.height, 's': sol[pid]})
    data = {'credit': 'IMPROVE N제 Season 1 (I-series, 임우진)', 'all': whole(os.path.join(D, 'problems_calc.txt')),
            'units': units, 'bank': bank}
    js = ('/* IMPROVE N제 S1 문제은행 — tools/improve_build.py가 만든 파일, 손으로 고치지 않는다 */\n'
          'window.IMPROVE = ' + json.dumps(data, ensure_ascii=False, separators=(',', ':')) + ';\n')
    open(os.path.join(ROOT, 'js/ma/improve.js'), 'w', encoding='utf-8').write(js)
    print(len(bank), '문제,', len(units), '단원, 해설 조각', sum(len(p['s']) for p in bank))
