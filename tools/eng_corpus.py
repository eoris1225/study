"""수능·모평 영어 기출 지문 읽기 (eng_gichul.py, eng_sent.py가 같이 씀).
폴더 안의 YYYY[-mm].txt(pdftotext 결과, -layout 없이)에서 18~45번 독해 지문만 꺼내 문장으로 나눈다."""
import re, os, glob
from collections import defaultdict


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


# pdftotext가 문항 번호를 놓쳐 두 지문이 한 번호로 합쳐진 곳. 어느 쪽이 몇 번인지 원문 없이 못 가려서 두 번호를 같이 적는다
# (2027 수능: 24번 표시를 못 읽어 식물 지문과 데이터 지문이 둘 다 23번으로 들어갔음, 2026-12-07 사용자가 찾음)
RELABEL = {'2027학년도 수능 23번': '2027학년도 수능 23·24번'}


def passages(src):
    """[(지문 이름, [문장…])] — 지문 이름 예: '2024학년도 수능 23번'"""
    out = []
    for f in sorted(glob.glob(os.path.join(src, '*.txt'))):
        tag = os.path.basename(f)[:-4]; yr = tag[:4]; mon = tag[5:] or '11'
        label = f"{int(yr)}학년도 " + ({'06': '6월 모평', '09': '9월 모평'}.get(mon, '수능'))
        for q, lines in questions(open(f, encoding='utf-8').read()).items():
            txt = ' '.join(lines); txt = re.sub(r'(\w)-\s+(\w)', r'\1\2', txt); txt = re.sub(r'\s+', ' ', txt)
            txt = re.sub(r'\s+', ' ', re.sub(r'[①②③④⑤]', '', txt))
            sents = [x.strip() for x in re.split(r'(?<=[.!?”"])\s+(?=[A-Z“"(])', txt) if 25 < len(x.strip()) < 260]
            pid = f"{label} {q}번"
            if sents: out.append((RELABEL.get(pid, pid), sents))
    return out


def bad(pid, x):
    """예문으로 덜 좋은 정도: 깔끔한 논설문 문장 우선 (안내문·도표·괄호·숫자 감점).
    29번(어법)·30번·41~42번(어휘)은 일부러 틀린 말이 들어 있고, 31~34번 빈칸은 빠진 채 '…the way .'처럼 남아서 거의 안 씀"""
    q = int(re.search(r'(\d+)번', pid).group(1))
    return ((q in (29, 30, 41, 42)) * 20 + bool(re.search(r'\s[.,;:!?]', x)) * 20 + ('∙' in x) * 5 + ('www' in x or '@' in x) * 5 + ('—' in x) * 2 + bool(re.search(r'\d', x)) + ('(' in x) + (25 <= q <= 28) * 4
            + (len(x) < 45 or len(x) > 210) * 2 + (q >= 43) * 1)
