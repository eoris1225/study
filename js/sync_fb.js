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
    if (n) await b.commit(); ui('saved'); } catch (e) { ui('err', e); } finally { busy = false; } if (C.dirty.size) setTimeout(flush, 500); }
window.__cloudFlush = flush;

async function pull(soft) { if (!user || busy) return; if (soft && Date.now() - lastPull < 60000) return; lastPull = Date.now();
  try { await C.ready; const snap = await getDocs(col()); let changed = false; const seen = new Set();
    snap.forEach(d => { const { v, t } = d.data(); const k = decodeURIComponent(d.id); seen.add(k); const lt = C.meta[k] || 0;
      if (t > lt) { const cur = localStorage.getItem(k); if (cur !== v) { if (!lt && cur != null) C.raw('__sync_bak_' + k, cur); if (!C.raw(k, v)) return; changed = true; } C.meta[k] = t; }
      else if (lt > t) C.dirty.add(k); });
    for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); if (!C.SKIP.test(k) && !seen.has(k)) { if (!C.meta[k]) C.meta[k] = Date.now(); C.dirty.add(k); } }
    C.saveMeta(); await flush();
    if (changed) { if (!soft && !sessionStorage.getItem('__sync_rl')) { sessionStorage.setItem('__sync_rl', '1'); location.reload(); return; } toast('☁️ 다른 기기 기록이 도착했어', '새로고침'); }
    else sessionStorage.removeItem('__sync_rl'); ui('saved'); } catch (e) { ui('err', e); } }
window.__cloudPull = pull;

onAuthStateChanged(auth, u => { user = u; ui(u ? 'saved' : 'out'); if (u) pull(false); });

/* ── 화면: 첫 화면에는 로그인 칩, 다른 페이지는 오류/도착 알림만 ── */
const css = `.cl-chip{position:fixed;right:12px;top:12px;z-index:400;display:flex;align-items:center;gap:8px;padding:8px 12px;border-radius:999px;background:#1d1535e6;border:1.5px solid #ffffff40;color:#fff;font:14px 'Noto Sans KR',sans-serif;box-shadow:0 6px 20px #0006}
.cl-chip button{border:0;border-radius:999px;padding:6px 12px;background:#fff;color:#2a2050;font:inherit;font-weight:700;cursor:pointer}.cl-chip .x{background:#ffffff22;color:#fff;font-weight:400}
.cl-toast{position:fixed;left:50%;bottom:20px;transform:translateX(-50%);z-index:401;display:flex;gap:10px;align-items:center;padding:10px 14px;border-radius:14px;background:#1d1535f0;border:1.5px solid #ffd23f;color:#fff;font:15px 'Noto Sans KR',sans-serif}
.cl-toast button{border:0;border-radius:10px;padding:6px 12px;background:#ffd23f;color:#2a2050;font:inherit;font-weight:700}`;
const st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
let chip = null; const home = () => !!document.getElementById('pick');
function ui(s, e) { state = s; if (e) console.warn('[cloud]', e);
  if (!home()) { if (s === 'err' && !ui.warned) { ui.warned = 1; toast('☁️ 서버 저장 실패 (기기에는 저장됨) · ' + why(e)); } return; }
  if (!chip) { chip = document.createElement('div'); chip.className = 'cl-chip'; document.body.appendChild(chip); }
  if (s === 'out') { chip.innerHTML = `☁️ 기록이 이 기기에만 있어 <button>구글 로그인</button>`; chip.querySelector('button').onclick = login; }
  else if (s === 'err') chip.innerHTML = `☁️ 저장 오류 · ${why(e)} <button class="x">로그아웃</button>`;
  else chip.innerHTML = `☁️ 저장 중 · ${user && (user.displayName || '로그인됨')} <button class="x">로그아웃</button>`;
  const x = chip.querySelector('.x'); if (x) x.onclick = () => { if (confirm('로그아웃할까? (이 기기 기록은 그대로 남아)')) signOut(auth); }; }
function why(e) { const c = String((e && (e.code || e.message)) || '?');
  if (c === '22' || /quota/i.test(c)) return '기기 저장 공간 부족 (필기 그림이 많음)';
  if (/permission/.test(c)) return '권한 거부: Firestore 규칙을 게시했는지 확인 (' + c + ')';
  if (/not-found|NOT_FOUND|failed-precondition/.test(c)) return 'Firestore 데이터베이스가 아직 없음 (' + c + ')';
  if (/unavailable|network/.test(c)) return '인터넷 연결 확인 (' + c + ')'; return c; }
async function login() { const p = new GoogleAuthProvider(); try { await signInWithPopup(auth, p); } catch (e) { if (/popup/.test(e.code || '')) signInWithRedirect(auth, p); else { console.warn(e); toast('로그인 실패: ' + (e.code || e.message)); } } }
function toast(t, btn) { const d = document.createElement('div'); d.className = 'cl-toast'; d.innerHTML = `<span>${t}</span>${btn ? `<button>${btn}</button>` : ''}`; document.body.appendChild(d);
  if (btn) d.querySelector('button').onclick = () => location.reload(); setTimeout(() => d.remove(), btn ? 12000 : 5000); }
