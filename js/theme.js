/* 화면 밝기: 자동(기기 설정) / 밝게 / 어둡게. <head>에서 바로 적용해 깜빡임 없게. */
(function () { var t = null; try { t = localStorage.getItem('theme'); } catch (e) { }
  if (t === 'light' || t === 'dark') document.documentElement.setAttribute('data-theme', t);
  window.setTheme = function (v) { try { localStorage.setItem('theme', v); } catch (e) { }
    if (v === 'light' || v === 'dark') document.documentElement.setAttribute('data-theme', v); else document.documentElement.removeAttribute('data-theme'); };
  window.getTheme = function () { return t === 'light' || t === 'dark' ? t : 'auto'; };
})();
