/* EKOTRONIK – kontekstowy powrót do strony projektu (/oferta/).
   Działa tylko, gdy adres zawiera ?z=oferta (link ze strony /oferta/).
   Bez tego parametru wszystkie linki zostają bez zmian (powrót do ../index.html#galeria).
   Rozpoznawane są wyłącznie stałe wartości – żaden adres z paska przeglądarki nie jest przyjmowany. */
(function () {
  var q = new URLSearchParams(location.search);
  if (q.get('z') !== 'oferta') return;
  var KARTY = ['asystent', 'prad', 'can', 'kompresja', 'rozrzad', 'ecubench', 'charger', 'pwm'];
  var k = q.get('k');
  var CEL_LAB = '../oferta/index.html#' + (KARTY.indexOf(k) >= 0 ? 'lab-' + k : 'galeria');
  var CEL_GLOWNA = '../oferta/index.html';
  function dopisz(a) {
    var h = a.getAttribute('href');
    if (!h || /^[a-z]+:/i.test(h) || h.charAt(0) === '#' || h.charAt(0) === '/' || /[?]z=oferta/.test(h)) return;
    var u = new URL(h, location.href);
    if (!/\/(lab|artykuly)\/[^\/]*$/.test(u.pathname) || !/(\.html|\/)$/.test(u.pathname)) return;
    var i = h.indexOf('#'), baza = i < 0 ? h : h.slice(0, i), kotw = i < 0 ? '' : h.slice(i);
    a.setAttribute('href', baza + (baza.indexOf('?') < 0 ? '?' : '&') + 'z=oferta' + kotw);
  }
  function popraw(root) {
    var a = (root || document).querySelectorAll ? (root || document).querySelectorAll('a[href]') : [];
    for (var i = 0; i < a.length; i++) {
      var h = a[i].getAttribute('href');
      if (h === '../index.html#galeria') a[i].setAttribute('href', CEL_LAB);
      else if (h === '../index.html') a[i].setAttribute('href', CEL_GLOWNA);
      else dopisz(a[i]);
    }
  }
  function start() {
    popraw(document);
    new MutationObserver(function (m) {
      for (var i = 0; i < m.length; i++) for (var j = 0; j < m[i].addedNodes.length; j++) {
        var n = m[i].addedNodes[j];
        if (n.nodeType === 1) { if (n.matches && n.matches('a[href]')) popraw(n.parentNode); else popraw(n); }
      }
    }).observe(document.body, { childList: true, subtree: true });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
