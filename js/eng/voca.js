/* 기출 단어: 수능·모평 기출 빈도순 · 실제 기출 문장으로 외우기 · 간격 반복(라이트너 상자) · 햄토리 리액션 */
import * as HAM from '../chem/ham.js?v=4';
const $ = s => document.querySelector(s), main = $('#main');
const G = window.GICHUL, W = G.words, IDX = Object.fromEntries(W.map((w, i) => [w.w, i]));
const KEY = 'voca_v1';
let SV = { S: {}, xp: 0, streak: 0, last: -1, newPerDay: 20, say: false, doneDay: -1, newToday: 0, newDay: -1 };
try { Object.assign(SV, JSON.parse(localStorage.getItem(KEY)) || {}); } catch (e) { }
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(SV)); } catch (e) { } };
const today = () => Math.floor((Date.now() - new Date().getTimezoneOffset() * 60000) / 864e5);
const GAP = [0, 1, 2, 4, 7, 15, 30, 60];                       // 상자별 다음 복습까지 날짜
const shuffle = a => { const b = a.slice(); for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };
const esc = s => s.replace(/[&<>]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]));
const m1 = w => w.m.split(/[,(]/)[0].trim();                    // 첫 뜻 (선지용)

/* ── 효과: 햄토리 · 소리 · XP ── */
let AC = null; function beep(f, d = .08, type = 'sine', v = .06) { try { AC = AC || new (window.AudioContext || window.webkitAudioContext)(); if (AC.state === 'suspended') AC.resume(); const o = AC.createOscillator(), g = AC.createGain(); o.type = type; o.frequency.value = f; g.gain.setValueAtTime(v, AC.currentTime); g.gain.exponentialRampToValueAtTime(.0001, AC.currentTime + d); o.connect(g).connect(AC.destination); o.start(); o.stop(AC.currentTime + d + .02); } catch (e) { } }
let combo = 0;
const OKS = ['찍! 정답!', '외웠다!', '기출 하나 격파!', '천재 아냐?', '찍찍찍!'], NOS = ['찍… 다시 보자', '이거 자주 나와!', '괜찮아, 또 나올 거야', '함정!'];
const pick = a => a[Math.floor(Math.random() * a.length)];
let hbT; function bubble(t) { const hb = $('#hb'); hb.textContent = t; hb.hidden = false; clearTimeout(hbT); hbT = setTimeout(() => hb.hidden = true, 1500); }
function pop(t, el) { const r = el ? el.getBoundingClientRect() : { left: innerWidth / 2, width: 0, top: innerHeight / 2 }; const d = document.createElement('div'); d.className = 'pop'; d.textContent = t; d.style.left = (r.left + r.width / 2) + 'px'; d.style.top = r.top + 'px'; document.body.appendChild(d); setTimeout(() => d.remove(), 900); }
function confetti(n = 40) { for (let i = 0; i < n; i++) { const d = document.createElement('i'); d.className = 'cf'; d.style.left = Math.random() * 100 + 'vw'; d.style.background = `hsl(${Math.random() * 360},90%,62%)`; d.style.animationDuration = (1.1 + Math.random()) + 's'; document.body.appendChild(d); setTimeout(() => d.remove(), 2400); } }
function hit(ok, el) { if (ok) { combo++; beep(660, .07); setTimeout(() => beep(820 + Math.min(combo, 10) * 40, .1), 60); const v = 5 + Math.min(combo, 10); SV.xp += v; pop(`+${v} XP`, el); HAM.feel('joy', 1100); bubble(combo >= 5 && combo % 5 === 0 ? `🔥 ${combo} 콤보!` : pick(OKS)); }
  else { combo = 0; beep(170, .2, 'square', .035); HAM.feel('sad', 1200); bubble(pick(NOS)); } save(); stat(); }
function say(w) { try { const u = new SpeechSynthesisUtterance(w); u.lang = 'en-US'; u.rate = .9; speechSynthesis.cancel(); speechSynthesis.speak(u); } catch (e) { } }

/* ── 단어 상태 ── */
const st = w => SV.S[w.w];
const due = () => W.filter(w => st(w) && st(w).due <= today());
const fresh = () => W.filter(w => !st(w));
function grade(w, ok) { const s = SV.S[w.w] || (SV.S[w.w] = { b: 0, due: 0, ok: 0, no: 0 }); if (ok) { s.b = Math.min(GAP.length - 1, s.b + 1); s.ok++; } else { s.b = 1; s.no++; } s.due = today() + GAP[s.b]; save(); }
function stat() { $('#st').textContent = `🔥${SV.streak} · ⭐${SV.xp}`; }

/* 문장 속 단어 표시 / 빈칸 */
function mark(w, sent, blank) { const forms = [...w.f].sort((a, b) => b.length - a.length).map(f => f.replace(/[-]/g, '\\-')); const re = new RegExp(`\\b(${forms.join('|')})\\b`, 'i');
  const m = sent.match(re); if (!m) return esc(sent); const i = m.index; return esc(sent.slice(0, i)) + (blank ? `<span class="blank">${m[0][0]}${'_'.repeat(Math.max(2, m[0].length - 1))}</span>` : `<mark>${esc(m[0])}</mark>`) + esc(sent.slice(i + m[0].length)); }
const exHTML = (w, e, blank) => `<div class="ex">${mark(w, e[1], blank)}<span class="src">📄 ${e[0]}</span></div>`;
function others(w, n, key) { const same = shuffle(W.filter(x => x !== w && x.p === w.p)), rest = shuffle(W.filter(x => x !== w && x.p !== w.p)); const out = [], seen = new Set([key(w)]); for (const x of [...same, ...rest]) { const k = key(x); if (seen.has(k)) continue; seen.add(k); out.push(x); if (out.length >= n) break; } return out; }

/* ── 카드 하나: mode = mean(단어→뜻) / word(뜻→단어) / blank(기출 문장 빈칸) ── */
function learn(w, prog) { return new Promise(res => { main.innerHTML = `<div class="card fade"><div class="bar"><i style="width:${prog * 100}%"></i></div><div class="meta"><span>🆕 새 단어 · 익히기</span><span>기출 <b>${w.n}</b>개 지문</span></div>
  <div class="word">${w.w}<small>${w.p}</small><button class="spk" data-spk>🔊</button></div><div class="mean"><b>${w.p}</b> ${w.m}</div>${w.ex.map(e => exHTML(w, e)).join('')}<button class="nx" data-nx>외웠어 ▶</button></div>`;
  if (SV.say) say(w.w); main.querySelector('[data-spk]').onclick = () => say(w.w); main.querySelector('[data-nx]').onclick = () => res(true); }); }
function ask(w, mode, prog) { return new Promise(res => {
  const ex = w.ex[Math.floor(Math.random() * Math.min(2, w.ex.length))] || w.ex[0], fresh0 = !st(w);
  const opts = shuffle([w, ...others(w, 3, mode === 'mean' ? m1 : x => x.w)]);
  let html = `<div class="card fade"><div class="bar"><i style="width:${prog * 100}%"></i></div><div class="meta"><span>${fresh0 ? '🆕 새 단어' : '🔁 복습'} · ${{ mean: '뜻 고르기', word: '단어 고르기', blank: '기출 빈칸' }[mode]}</span><span>기출 <b>${w.n}</b>개 지문</span></div>`;
  if (mode === 'mean') html += `<div class="word">${w.w}<small>${w.p}</small><button class="spk" data-spk>🔊</button></div>${ex ? exHTML(w, ex) : ''}<p class="q">이 단어의 뜻은?</p>`;
  if (mode === 'word') html += `<div class="mean"><b>${w.p}</b> ${w.m}</div><p class="q">이 뜻의 영어 단어는?</p>`;
  if (mode === 'blank') html += `${exHTML(w, ex, true)}<p class="q">빈칸에 들어갈 단어는? <small style="font:13px 'Noto Sans KR';color:var(--sub)">(뜻: ${m1(w)})</small></p>`;
  html += `<div class="opts">${opts.map((x, i) => `<button data-i="${i}" class="${mode === 'mean' ? '' : 'en'}">${mode === 'mean' ? esc(x.m) : x.w}</button>`).join('')}</div><button class="idk" data-idk>🤔 모르겠어 (정답 보기)</button><div class="after"></div></div>`;
  main.innerHTML = html; if (SV.say && mode !== 'blank') say(w.w);
  const sp = main.querySelector('[data-spk]'); if (sp) sp.onclick = () => say(w.w);
  const fin = (ok, b) => { main.querySelectorAll('.opts button').forEach((x, i) => { x.disabled = true; if (opts[i] === w) x.classList.add('ok'); }); main.querySelector('[data-idk]').hidden = true; hit(ok, b);
    main.querySelector('.after').innerHTML = `<div class="mean fade"><span style="font-size:24px;font-weight:900">${w.w}</span> <button class="spk" data-spk2>🔊</button><br><b>${w.p}</b> ${w.m}</div><div class="more">${w.ex.map(e => exHTML(w, e)).join('')}</div><button class="nx" data-nx>다음 ▶</button>`;
    main.querySelector('[data-spk2]').onclick = () => say(w.w); const nx = main.querySelector('[data-nx]'); nx.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); nx.onclick = () => res(ok); };
  main.querySelector('.opts').onclick = e => { const b = e.target.closest('button'); if (!b || b.disabled) return; const ok = opts[+b.dataset.i] === w; if (!ok) b.classList.add('no'); fin(ok, b); };
  main.querySelector('[data-idk]').onclick = () => fin(false, null); }); }

/* ── 오늘 학습: 복습 먼저 → 새 단어 10개씩(뜻 → 거꾸로 → 빈칸) ── */
async function session() { $('#home').hidden = false; combo = 0; HAM.feel('joy', 1200); bubble('오늘도 기출 털러 가자!');
  const d = today(); if (SV.newDay !== d) { SV.newDay = d; SV.newToday = 0; }
  const rev = shuffle(due()), nw = fresh().slice(0, Math.max(0, SV.newPerDay - SV.newToday));
  const Q = []; for (const w of rev) Q.push([w, pick(['mean', 'mean', 'word', 'blank'])]);
  for (let i = 0; i < nw.length; i += 10) { const ch = nw.slice(i, i + 10); for (const w of ch) Q.push([w, 'learn', 'new']); for (const w of shuffle(ch)) Q.push([w, 'mean', 'check']); for (const w of shuffle(ch)) Q.push([w, 'word', 'check']); for (const w of shuffle(ch)) Q.push([w, 'blank', 'check']); }
  if (!Q.length) return home('오늘 할 건 다 했어! 내일 복습이 기다려.');
  const res = {}, tries = {}; let n = 0, total = Q.length;
  while (Q.length) { const [w, mode, tag] = Q.shift(); if (mode === 'learn') { await learn(w, n++ / total); SV.newToday++; save(); continue; } const ok = await ask(w, mode, n++ / total);
    res[w.w] = res[w.w] === undefined ? ok : res[w.w] && ok;
    if (!ok && (tries[w.w] = (tries[w.w] || 0) + 1) <= 2) { Q.splice(Math.min(Q.length, 3), 0, [w, mode === 'mean' ? 'word' : 'mean', 'retry']); total++; } }
  for (const [k, ok] of Object.entries(res)) grade(W[IDX[k]], ok);
  if (SV.doneDay !== d) { SV.streak = SV.last === d - 1 ? SV.streak + 1 : 1; SV.last = d; SV.doneDay = d; }
  save(); stat(); confetti(60); HAM.feel('joy', 2500); bubble('오늘 분량 클리어!');
  const good = Object.values(res).filter(Boolean).length;
  main.innerHTML = `<div class="card home fade"><h2>🎉 오늘 학습 끝!</h2><div class="grid"><div><b>${Object.keys(res).length}</b><span>단어</span></div><div><b>${good}</b><span>한 번에 정답</span></div><div><b>🔥${SV.streak}</b><span>연속 일수</span></div></div>
    <p class="tip">틀린 단어는 내일 다시 나와. 맞힌 단어는 2일 → 4일 → 7일 → 15일 → 30일 간격으로 돌아와.</p><button class="big" data-h>홈으로</button></div>`; main.querySelector('[data-h]').onclick = () => home(); }

/* ── 단어장 ── */
function list() { $('#home').hidden = false; const lv = w => { const s = st(w); return s ? ['#555', '#ff6a7a', '#ffb070', '#ffd23f', '#c8f070', '#5affd0', '#5ac8ff', '#c8a0ff'][s.b] : '#333'; };
  main.innerHTML = `<div class="card list fade"><input placeholder="단어나 뜻 검색" data-q><div data-l></div></div>`;
  const draw = q => { main.querySelector('[data-l]').innerHTML = W.filter(w => !q || w.w.includes(q) || w.m.includes(q)).map(w => `<div class="li" data-w="${w.w}"><b><span class="lv" style="background:${lv(w)}"></span>${w.w}</b><span>${esc(w.m)}</span><i>기출 ${w.n}</i></div>`).join(''); };
  draw(''); main.querySelector('[data-q]').oninput = e => draw(e.target.value.trim().toLowerCase());
  main.querySelector('[data-l]').onclick = e => { const r = e.target.closest('[data-w]'); if (!r) return; const w = W[IDX[r.dataset.w]]; say(w.w);
    main.innerHTML = `<div class="card fade"><div class="word">${w.w}<small>${w.p}</small><button class="spk" data-spk>🔊</button></div><div class="freq">기출 <b>${w.n}</b>개 지문</div><div class="mean"><b>${w.p}</b> ${w.m}</div>${w.ex.map(e => exHTML(w, e)).join('')}<button class="nx" data-b>◀ 단어장</button></div>`;
    main.querySelector('[data-spk]').onclick = () => say(w.w); main.querySelector('[data-b]').onclick = list; }; }

/* ── 홈 ── */
function home(msg) { $('#home').hidden = true; const d = today(); if (SV.newDay !== d) { SV.newDay = d; SV.newToday = 0; }
  const dueN = due().length, left = Math.max(0, SV.newPerDay - SV.newToday), learned = Object.keys(SV.S).length, master = W.filter(w => st(w) && st(w).b >= 5).length;
  main.innerHTML = `<div class="card home fade">${msg ? `<p class="q">${msg}</p>` : ''}<h2>오늘의 기출 단어</h2>
    <div class="grid"><div><b>${dueN}</b><span>복습할 단어</span></div><div><b>${Math.min(left, fresh().length)}</b><span>새 단어</span></div><div><b>${learned}<small style="font-size:14px">/${W.length}</small></b><span>본 단어 (완전 암기 ${master})</span></div></div>
    <button class="big" data-go>▶ 오늘 학습 시작</button>
    <div class="row"><button data-list>📖 단어장 (기출 빈도순)</button></div>
    <p class="tip" style="margin-top:14px">하루 새 단어</p><div class="row">${[10, 20, 30, 40].map(n => `<button data-n="${n}" class="${SV.newPerDay === n ? 'on' : ''}">${n}개</button>`).join('')}</div>
    <div class="row"><button data-say class="${SV.say ? 'on' : ''}">🔊 단어 나오면 영어 발음 ${SV.say ? '켜짐' : '꺼짐'}</button></div>
    <p class="tip">평가원 수능·6월·9월 모의평가 19회분(2019~2027학년도) 독해 지문 ${G.passages}개에서 뽑은 단어를 <b>나온 지문 수</b> 순서로 공부해. 예문은 전부 실제 기출 문장이고 출처가 붙어 있어.<br>복습 → 새 단어(뜻 → 거꾸로 → 기출 빈칸) 순서. 틀린 단어는 몇 장 뒤에 다시 나와.</p>
    <div class="row"><button onclick="location.href='index.html'">🏠 홈</button></div></div>`;
  main.querySelector('[data-go]').onclick = session; main.querySelector('[data-list]').onclick = list;
  main.querySelectorAll('[data-n]').forEach(b => b.onclick = () => { SV.newPerDay = +b.dataset.n; save(); home(); });
  main.querySelector('[data-say]').onclick = () => { SV.say = !SV.say; save(); home(); }; stat(); }
$('#home').onclick = () => home();
setTimeout(() => HAM.size(), 50); addEventListener('resize', () => HAM.size());
home();
