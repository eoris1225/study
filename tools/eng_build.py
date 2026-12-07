"""data/eng/gichul_words.json(기출 추출) + data/eng/meanings.txt(뜻) → js/eng/gichul.js"""
import json, re
W = json.load(open('data/eng/gichul_words.json', encoding='utf-8'))
M, EASY = {}, {}
for ln in open('data/eng/meanings.txt', encoding='utf-8'):
    if ln.startswith('#') or not ln.strip(): continue
    p = ln.rstrip('\n').split('\t')
    if len(p) >= 4 and p[3] == '쉬움': EASY[p[0]] = p[2]          # 공부 목록엔 안 넣고, 예문에서 눌렀을 때 뜻만
    elif len(p) >= 3 and p[1] != '-': M[p[0]] = (p[1], p[2])
out, WZ = [], {w['w']: w['z'] for w in W['words']}
for w in W['words']:
    if w['w'] not in M: continue
    pos, m = M[w['w']]
    out.append({'w': w['w'], 'p': pos, 'm': m, 'n': w['n'], 'f': w['forms'], 'ex': w['ex']})
# 배우는 순서: 기출에 자주 나오면서(지문 수 n) 모를 가능성이 큰(일상 빈도 z가 낮은) 단어 먼저.
# 기대 효과 = 시험에 나올 확률 × 아직 모를 확률. work, while처럼 흔한 단어가 맨 앞에 오지 않게.
out.sort(key=lambda w: -(w['n'] * (6.2 - min(WZ.get(w['w'], 4.0), 6.0))))
open('js/eng/gichul.js', 'w', encoding='utf-8').write('/* 자동 생성: tools/eng_build.py — 수능·모평 기출 빈도순 */\nwindow.GICHUL = ' + json.dumps({'passages': W['passages'], 'words': out}, ensure_ascii=False, separators=(',', ':')) + ';\n')
print(len(out), 'words')

# 첫 화면에 보여 줄 분량 (큰 단어 파일을 첫 화면에서 받지 않으려고 따로 둠)
import re as _re
gm = len(_re.findall(r"\{ src:", open('js/eng/gumun.js', encoding='utf-8').read()))
open('js/content.js', 'w', encoding='utf-8').write('/* 자동 생성: tools/eng_build.py */\nwindow.CONTENT = ' + json.dumps({'en': {'words': len(out), 'gumun': gm, 'passages': W['passages']}}, ensure_ascii=False) + ';\n')

# 예문 속 단어를 눌렀을 때 원형 찾기: 변화형 → 원형, 원형 → 나온 지문 수 (기출 전체 단어)
lex, lexn = {}, {}
for w in W['words']:
    lexn[w['w']] = w['n']
    for f in w['forms']:
        if f != w['w'] and f not in lex: lex[f] = w['w']
# 예문 단어 뜻 (data/eng/gloss.txt): 기출 단어 목록에 없는 말도 예문에서 누르면 뜻이 나오게
MEANT = lambda l: l in M or l in EASY
for ln in open('data/eng/gloss.txt', encoding='utf-8'):
    if ln.startswith('#') or not ln.strip(): continue
    p = ln.rstrip('\n').split('\t')
    l, m, forms = p[0], p[1], (p[2].split() if len(p) > 2 else [])
    if not MEANT(l): EASY[l] = m; lexn.setdefault(l, 0)
    for f in forms:                                             # 원형을 못 찾던 변화형 (made → make, felt → feel)
        if not MEANT(f) and (f not in lex or not MEANT(lex[f])): lex[f] = l
# 붙임표 낱말의 복수·변화형(out-groups, fine-tunes)은 기출 단어 목록에 따로 들어 있어서 원형으로 이어 줌
for k in list(lexn):
    if '-' not in k or k in lex or MEANT(k): continue
    c = [k[:-1]] if k.endswith('s') else []
    c += [k[:-2]] if k.endswith('es') else []
    c += [k[:-1], k[:-2]] if k.endswith('ed') else []
    c += [k[:-3], k[:-3] + 'e'] if k.endswith('ing') else []
    for x in c:
        if MEANT(x): lex[k] = x; break
for f in ('evening',): lex.pop(f, None)                          # 잘못 묶인 것 (evening ≠ even)
open('js/eng/lex.js', 'w', encoding='utf-8').write('/* 자동 생성: tools/eng_build.py */\nwindow.LEX = ' + json.dumps(lex, ensure_ascii=False, separators=(',', ':')) + ';\nwindow.LEXN = ' + json.dumps(lexn, ensure_ascii=False, separators=(',', ':')) + ';\nwindow.EASY = ' + json.dumps(EASY, ensure_ascii=False, separators=(',', ':')) + ';\n')
