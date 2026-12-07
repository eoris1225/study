/* ☁️ 기록 클라우드 저장 (Firebase): 모든 페이지 <head> 맨 앞.
   각 앱은 지금처럼 localStorage에 저장 → 바뀐 키를 기억했다가 로그인돼 있으면 서버로 올림.
   '언제 바뀌었나' 장부는 localStorage가 아니라 IndexedDB에 둠 (필기 그림으로 localStorage가 꽉 차도 동작). */
(function () {
  var LS; try { LS = window.localStorage; LS.getItem('x'); } catch (e) { return; }
  var SKIP = /^(firebase|__|_ga|CookieConsent)/;
  var set0 = Storage.prototype.setItem, rm0 = Storage.prototype.removeItem;
  var meta = {}, dirty = new Set(), timer = null, wtimer = null, dbp = null;
  try { var old = LS.getItem('__sync_meta'); if (old) { meta = JSON.parse(old) || {}; rm0.call(LS, '__sync_meta'); } } catch (e) { }
  function idb() { if (dbp) return dbp; dbp = new Promise(function (res) { try { var r = indexedDB.open('study_sync', 1); r.onupgradeneeded = function () { r.result.createObjectStore('kv'); }; r.onsuccess = function () { res(r.result); }; r.onerror = function () { res(null); }; } catch (e) { res(null); } }); return dbp; }
  function saveMeta() { clearTimeout(wtimer); wtimer = setTimeout(function () { idb().then(function (db) { if (!db) return; try { db.transaction('kv', 'readwrite').objectStore('kv').put(meta, 'meta'); } catch (e) { } }); }, 300); }
  var ready = idb().then(function (db) { return new Promise(function (res) { if (!db) return res(); try { var q = db.transaction('kv').objectStore('kv').get('meta'); q.onsuccess = function () { var m = q.result || {}; for (var k in m) if (!(k in meta) || m[k] > meta[k]) meta[k] = m[k]; res(); }; q.onerror = function () { res(); }; } catch (e) { res(); } }); });
  function mark(k) { if (SKIP.test(k)) return; meta[k] = Date.now(); saveMeta(); dirty.add(k);
    clearTimeout(timer); timer = setTimeout(function () { window.__cloudFlush && window.__cloudFlush(); }, 1500); }
  Storage.prototype.setItem = function (k, v) { set0.call(this, k, v); if (this === LS) try { mark(String(k)); } catch (e) { } };
  Storage.prototype.removeItem = function (k) { rm0.call(this, k); if (this === LS) try { mark(String(k)); } catch (e) { } };
  window.__cloud = { meta: meta, dirty: dirty, SKIP: SKIP, ready: ready, saveMeta: saveMeta,
    raw: function (k, v) { try { if (v == null) rm0.call(LS, k); else set0.call(LS, k, v); return true; } catch (e) { return false; } } };
  function bye() { window.__cloudFlush && window.__cloudFlush(true); }
  addEventListener('pagehide', bye); document.addEventListener('visibilitychange', function () { if (document.hidden) bye(); else window.__cloudPull && window.__cloudPull(true); });
  var me = document.currentScript && document.currentScript.src || 'js/sync.js';
  var s = document.createElement('script'); s.type = 'module'; s.src = me.replace(/sync\.js.*$/, 'sync_fb.js?v=4'); document.head.appendChild(s);
})();
