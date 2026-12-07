"""수능 영어 기출(평가원 PDF) → 기출 빈도순 단어 목록 + 실제 기출 예문.
사용: python3 tools/eng_gichul.py <pdf텍스트폴더> <출력.json>
 - 폴더 안의 YYYY[-mm].txt (pdftotext 결과, -layout 없이)를 읽음. mm 없으면 수능(11월).
 - 18~45번(독해)만 사용. 문장 단위로 쪼개 단어 원형(lemma)별로 몇 개 지문에 나왔는지 셈.
"""
import re, sys, json, os, glob
from collections import defaultdict
from lemminflect import getAllLemmas
from wordfreq import zipf_frequency

src, out = sys.argv[1], sys.argv[2]
STOP_ZIPF = 6.0           # 이보다 흔한 단어(the, make, people…)는 제외. 5.0~6.0은 뜻을 달아 예문에서 누를 때 보이게
MIN_ZIPF = 1.5            # 너무 희귀(오타·고유명사 조각) 제외

JUNK = set('don isn doesn didn won couldn wouldn shouldn aren wasn weren haven hasn hadn ain mustn needn etc'.split())

def lemma(w):
    lw = w.lower(); L = getAllLemmas(lw)
    if not L: return lw
    for pos in (('VERB',) if re.search(r'(ing|ed|es|s)$', lw) else ()) + ('NOUN', 'ADJ', 'VERB', 'ADV'):
        if pos in L: return L[pos][0]
    return next(iter(L.values()))[0]

def questions(text):
    cur, buf = None, defaultdict(list)
    for ln in text.splitlines():
        s = ln.strip()
        m = re.match(r'^\[(\d{2})\s*[～~\-]\s*(\d{2})\]', s)
        if m: cur = int(m.group(1)); continue
        m = re.match(r'^(\d{1,2})\.\s', s)
        if m and 1 <= int(m.group(1)) <= 45: cur = int(m.group(1)); s = s[m.end():]
        if cur is None or not (18 <= cur <= 45): continue
        if re.search(r'[가-힣]', s) and not re.match(r'^\*', s): continue          # 한국어 발문·선지 제외
        if re.match(r'^[①②③④⑤]', s) and len(s) < 60: continue
        if s.startswith('*'): continue                                              # 각주
        buf[cur].append(s)
    return buf

data = {}; passages = 0
for f in sorted(glob.glob(os.path.join(src, '*.txt'))):
    tag = os.path.basename(f)[:-4]; yr = tag[:4]; mon = tag[5:] or '11'
    label = f"{int(yr)}학년도 " + ({'06': '6월 모평', '09': '9월 모평'}.get(mon, '수능'))
    for q, lines in questions(open(f, encoding='utf-8').read()).items():
        txt = ' '.join(lines); txt = re.sub(r'(\w)-\s+(\w)', r'\1\2', txt); txt = re.sub(r'\s+', ' ', txt)
        txt = re.sub(r'\s+', ' ', re.sub(r'[①②③④⑤]', '', txt))
        sents = [x.strip() for x in re.split(r'(?<=[.!?”"])\s+(?=[A-Z“"(])', txt) if 25 < len(x.strip()) < 260]
        if not sents: continue
        passages += 1; pid = f"{label} {q}번"
        for sent in sents:
            for w in set(re.findall(r"[A-Za-z][a-z]+(?:-[a-z]+)?", sent)):
                if w[0].isupper() and sent.find(w) > 0: continue                    # 문장 중간 대문자 = 고유명사
                lm = lemma(w); z = zipf_frequency(lm, 'en')
                if z >= STOP_ZIPF or z < MIN_ZIPF or len(lm) < 3 or lm in JUNK: continue
                d = data.setdefault(lm, {'w': lm, 'z': round(z, 2), 'src': {}, 'forms': set()})
                d['forms'].add(w.lower())
                if pid not in d['src']: d['src'][pid] = sent
words = []
for d in data.values():
    n = len(d['src']); yrs = sorted({k.split('학년도')[0] for k in d['src']})
    def bad(kv):  # 깔끔한 논설문 문장 우선 (안내문·도표·괄호·숫자 감점)
        k, x = kv; q = int(re.search(r'(\d+)번', k).group(1))
        return (('∙' in x) * 5 + ('www' in x or '@' in x) * 5 + ('—' in x) * 2 + bool(re.search(r'\d', x)) + ('(' in x) + (25 <= q <= 28) * 4
                + (len(x) < 45 or len(x) > 210) * 2 + (q >= 43) * 1)
    ex = sorted(d['src'].items(), key=lambda kv: (bad(kv), -int(kv[0][:4]), len(kv[1])))[:3]
    words.append({'w': d['w'], 'n': n, 'yrs': len(yrs), 'z': d['z'], 'forms': sorted(d['forms']), 'ex': [[k, v] for k, v in ex]})
words.sort(key=lambda x: (-x['n'], x['z']))
json.dump({'passages': passages, 'words': words}, open(out, 'w', encoding='utf-8'), ensure_ascii=False)
print('passages', passages, 'words', len(words), 'n>=2', sum(1 for w in words if w['n'] >= 2), 'n>=3', sum(1 for w in words if w['n'] >= 3))
