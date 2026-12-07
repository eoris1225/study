/* ☁️ 기록 클라우드 저장 (Firebase): 이 파일을 모든 페이지 <head> 맨 앞에 넣음.
   각 앱은 지금처럼 localStorage에 저장 → 여기서 바뀐 키를 기억해 두었다가 로그인돼 있으면 서버로 올림.
   다른 기기에서 열면 더 최신 기록을 받아 와서 한 번 새로고침. */
(function () {
  var LS; try { LS = window.localStorage; LS.getItem('x'); } catch (e) { return; }
  var META = '__sync_meta', SKIP = /^(firebase|__sync|_ga|CookieConsent)/;
  var set0 = Storage.prototype.setItem, rm0 = Storage.prototype.removeItem;
  var meta = {}; try { meta = JSON.parse(LS.getItem(META) || '{}') || {}; } catch (e) { }
  var dirty = new Set(), timer = null;
  function mark(k) { if (SKIP.test(k)) return; meta[k] = Date.now(); set0.call(LS, META, JSON.stringify(meta)); dirty.add(k);
    clearTimeout(timer); timer = setTimeout(function () { window.__cloudFlush && window.__cloudFlush(); }, 1500); }
  Storage.prototype.setItem = function (k, v) { set0.call(this, k, v); if (this === LS) mark(String(k)); };
  Storage.prototype.removeItem = function (k) { rm0.call(this, k); if (this === LS) mark(String(k)); };
  window.__cloud = { meta: meta, dirty: dirty, SKIP: SKIP,
    raw: function (k, v) { if (v == null) rm0.call(LS, k); else set0.call(LS, k, v); },
    saveMeta: function () { set0.call(LS, META, JSON.stringify(meta)); } };
  function bye() { window.__cloudFlush && window.__cloudFlush(true); }
  addEventListener('pagehide', bye); document.addEventListener('visibilitychange', function () { if (document.hidden) bye(); else window.__cloudPull && window.__cloudPull(true); });
  var me = document.currentScript && document.currentScript.src || 'js/sync.js';
  var s = document.createElement('script'); s.type = 'module'; s.src = me.replace(/sync\.js.*$/, 'sync_fb.js?v=1'); document.head.appendChild(s);
})();
