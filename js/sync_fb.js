/* ☁️ Firebase 부분 (모듈). 사용자 문서: users/{uid}/k/{키} = { v: 저장값(문자열), t: 마지막 수정 시각 } */
import { initializeApp } from 'https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js';
import { getAuth, onAuthStateChanged, GoogleAuthProvider, signInWithPopup, signInWithRedirect, signOut } from 'https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js';
import { getFirestore, collection, getDocs, doc, writeBatch } from 'https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js';

const app = initializeApp({
  apiKey: 'AIzaSyBsP6WhLAC0elSVsNzUDWMyPti2JMkk0v4', authDomain: 'study-69c1f.firebaseapp.com', projectId: 'study-69c1f',
  storageBucket: 'study-69c1f.firebasestorage.app', messagingSenderId: '956580750630', appId: '1:956580750630:web:995cfef6fbfa13b4fc4de7' });
const auth = getAuth(app), db = getFirestore(app), C = window.__cloud;
let user = null, lastPull = 0, busy = false, state = '';
const col = () => collection(db, 'users', user.uid, 'k'), id = k => encodeURIComponent(k).replace(/\./g, '%2E');

async function flush() { if (!user || !C.dirty.size || busy) return; busy = true;
  try { const b = writeBatch(db); let n = 0, bytes = 0;
    for (const k of [...C.dirty]) { const v = localStorage.getItem(k); if (v && v.length > 900000) { C.dirty.delete(k); continue; }
      b.set(doc(col(), id(k)), { v: v == null ? null : v, t: C.meta[k] || Date.now() }); C.dirty.delete(k); bytes += v ? v.length : 0; if (++n >= 400 || bytes > 3e6) break; }
    if (n) { await b.commit(); localStorage.setItem('__sync_at', String(Date.now())); } ui('saved'); } catch (e) { ui('err', e); } finally { busy = false; } if (C.dirty.size) setTimeout(flush, 500); }
window.__cloudFlush = flush;

async function pull(soft) { if (!user || busy) return; if (soft && Date.now() - lastPull < 60000) return; lastPull = Date.now();
  try { await C.ready; const snap = await getDocs(col()); let changed = false; const seen = new Set();
    /* 합칠 줄 아는 키(복습 기록 srs_v1 등, window.__cloudMerge)는 통째로 덮지 않고 두 기기 기록을 합친다 */
    const M = window.__cloudMerge || {};
    snap.forEach(d => { const { v, t } = d.data(); const k = decodeURIComponent(d.id); seen.add(k); const lt = C.meta[k] || 0, cur = localStorage.getItem(k);
      let nv = v, eqCur = cur === v, eqV = true;   /* eqCur: 합친 것이 이 기기 것과 같은 내용, eqV: 서버 것과 같은 내용 */
      if (M[k] && cur != null && v != null && cur !== v) { try { nv = M[k](cur, v); eqCur = nv === M[k](cur, cur); eqV = nv === M[k](v, v); } catch (e) { nv = t > lt ? v : cur; eqCur = nv === cur; eqV = nv === v; } }
      if (t > lt || (M[k] && !eqCur)) {
        if (!eqCur) { if (!lt && cur != null && !M[k]) C.raw('__sync_bak_' + k, cur); if (!C.raw(k, nv)) return; changed = true; }
        if (!eqV) { C.meta[k] = Math.max(Date.now(), t + 1); C.dirty.add(k); } else C.meta[k] = t; }
      else if (lt > t) C.dirty.add(k); });
    for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); if (!C.SKIP.test(k) && !seen.has(k)) { if (!C.meta[k]) C.meta[k] = Date.now(); C.dirty.add(k); } }
    C.saveMeta(); await flush();
    if (changed) { if (!soft && !sessionStorage.getItem('__sync_rl')) { sessionStorage.setItem('__sync_rl', '1'); location.reload(); return; } toast('다른 기기 기록이 도착했어.', '새로고침'); }
    else sessionStorage.removeItem('__sync_rl'); ui('saved'); } catch (e) { ui('err', e); } }
window.__cloudPull = pull;

onAuthStateChanged(auth, u => { user = u; ui(u ? 'saved' : 'out'); if (u) pull(false); });

/* ── 화면: 첫 화면 #cloud 칸에 상태와 단추, 다른 페이지는 오류·도착 알림만 (docs/DESIGN.md: 이모지·그라데이션 없음) ── */
const css = `.cl-toast{position:fixed;left:50%;bottom:16px;transform:translateX(-50%);z-index:401;display:flex;gap:12px;align-items:center;max-width:calc(100vw - 32px);padding:12px 16px;background:#fff;color:#16191f;border:2px solid #16191f;font:500 15px/1.4 "Pretendard Variable",Pretendard,system-ui,sans-serif}
.cl-toast button{min-height:40px;padding:0 14px;border:1.5px solid #1d3a6e;border-radius:4px;background:#1d3a6e;color:#fff;font:inherit;font-weight:600}`;
const st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
const slot = () => document.getElementById('cloud');
function ui(s, e) { state = s; if (e) console.warn('[cloud]', e); const el = slot();
  if (!el) { if (s === 'err' && !ui.warned) { ui.warned = 1; toast('서버 저장 실패. 기기에는 저장됨. ' + why(e)); }
    /* 로그인 안 돼 있으면 과목 화면에서도 한 번 알려 줌 (세션마다 한 번) */
    if (s === 'out' && !sessionStorage.getItem('__sync_outmsg')) { sessionStorage.setItem('__sync_outmsg', '1'); toast('로그인 안 돼 있어서 이 기기에만 저장되는 중.', '구글로 로그인', login); }
    return; }
  if (s === 'out') { el.innerHTML = `이 기기에만 저장되는 중 <button class="btn small">구글로 로그인</button>`; el.querySelector('button').onclick = login; }
  else if (s === 'err') el.innerHTML = `<span style="color:var(--red)">서버 저장 실패: ${why(e)}</span> <button class="btn small quiet x">로그아웃</button>`;
  else { const at = +localStorage.getItem('__sync_at') || 0, d = at ? new Date(at) : null;
    el.innerHTML = `계정에 저장 중 (${user && (user.displayName || user.email || '로그인됨')})${d ? `, 마지막으로 올린 때 ${d.getMonth() + 1}월 ${d.getDate()}일 ${d.getHours()}:${String(d.getMinutes()).padStart(2, '0')}` : ''} <button class="btn small quiet x">로그아웃</button>`; }
  const x = el.querySelector('.x'); if (x) x.onclick = () => { if (confirm('로그아웃할까? 이 기기 기록은 그대로 남아.')) signOut(auth); }; }
function why(e) { const c = String((e && (e.code || e.message)) || '?');
  if (c === '22' || /quota/i.test(c)) return '기기 저장 공간 부족 (필기 그림이 많음)';
  if (/permission/.test(c)) return '권한 거부: Firestore 규칙을 게시했는지 확인 (' + c + ')';
  if (/not-found|NOT_FOUND|failed-precondition/.test(c)) return 'Firestore 데이터베이스가 아직 없음 (' + c + ')';
  if (/unavailable|network/.test(c)) return '인터넷 연결 확인 (' + c + ')'; return c; }
async function login() { const p = new GoogleAuthProvider(); try { await signInWithPopup(auth, p); } catch (e) { if (/popup/.test(e.code || '')) signInWithRedirect(auth, p); else { console.warn(e); toast('로그인 실패: ' + (e.code || e.message)); } } }
function toast(t, btn, fn) { const d = document.createElement('div'); d.className = 'cl-toast'; d.innerHTML = `<span>${t}</span>${btn ? `<button>${btn}</button>` : ''}`; document.body.appendChild(d);
  if (btn) d.querySelector('button').onclick = fn ? () => { d.remove(); fn(); } : () => location.reload(); setTimeout(() => d.remove(), btn ? 12000 : 5000); }
