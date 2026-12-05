/* Al Vero — the menu opens once the visitor shares their position (browser's own permission prompt).
   Needs to load in <head>, before track.js. Skipped for the owner (admin) and search-engine bots. */
(function () {
  "use strict";
  var ua = navigator.userAgent || "";
  try { if (localStorage.getItem("av_admin") === "1") return; } catch (e) {}
  if (/bot|crawl|spider|slurp|headless|lighthouse|preview/i.test(ua)) return;
  if (!navigator.geolocation || !window.isSecureContext) return;      // can't ask -> don't block

  var G = window.AV_GEO = { pos: null, cbs: [], on: function (f) { if (G.pos) f(G.pos); else G.cbs.push(f); } };
  var ov = null, html = document.documentElement;

  function build() {
    if (ov) return;
    ov = document.createElement("div");
    ov.setAttribute("style", "position:fixed;inset:0;z-index:2147483647;background:#0b1f17;color:#f4ead6;display:flex;align-items:center;justify-content:center;padding:24px;text-align:center;font:400 16px/1.5 'Segoe UI',system-ui,sans-serif");
    ov.innerHTML =
      '<div style="max-width:420px">' +
      '<div style="font:400 30px Georgia,serif;color:#e3b25a;margin-bottom:10px">Al Vero</div>' +
      '<p id="avg-m" style="margin-bottom:6px">Pour ouvrir le menu, merci d&rsquo;autoriser l&rsquo;acc&egrave;s &agrave; votre position.</p>' +
      '<p style="font-size:13px;color:#aebdb2;margin-bottom:18px">Votre position (sans nom ni num&eacute;ro) nous aide &agrave; savoir d&rsquo;o&ugrave; viennent nos visiteurs.</p>' +
      '<button id="avg-b" style="font:inherit;font-weight:700;background:#e3b25a;color:#0f2a20;border:0;border-radius:12px;padding:13px 26px;cursor:pointer">Autoriser la position</button>' +
      '</div>';
    html.appendChild(ov);
    html.style.overflow = "hidden";
    ov.querySelector("#avg-b").onclick = function () { ask(true); };
  }
  function msg(t) { var m = ov && ov.querySelector("#avg-m"); if (m) m.innerHTML = t; }
  var st = document.createElement("style"); st.id = "avg-s"; st.textContent = "body{display:none!important}";   // page content stays hidden until position is shared
  document.head.appendChild(st);
  function hide() { if (ov) { ov.remove(); ov = null; } html.style.overflow = ""; if (st) { st.remove(); st = null; } }
  function ok(p) { G.pos = p; hide(); G.cbs.splice(0).forEach(function (f) { try { f(p); } catch (e) {} }); }
  function fail(e, retried) {
    build();
    if (e && e.code === 1) msg("La position est bloqu&eacute;e. Touchez le cadenas &agrave; c&ocirc;t&eacute; de l&rsquo;adresse, autorisez la <b>position</b>, puis appuyez sur le bouton.");
    else if (/FBAN|FBAV|FB_IAB|Instagram/.test(ua)) msg("Ce navigateur int&eacute;gr&eacute; (Facebook / Instagram) bloque la position. Touchez les <b>&#8942;</b> ou <b>&middot;&middot;&middot;</b> puis <b>&laquo; Ouvrir dans le navigateur &raquo;</b> (Chrome), et autorisez la position.");
    else msg("Position introuvable. V&eacute;rifiez que la localisation est activ&eacute;e sur votre appareil, puis r&eacute;essayez.");
  }
  function ask(precise) {
    navigator.geolocation.getCurrentPosition(ok, function (e) {
      if (e && e.code !== 1 && precise) {                                 // timeout / unavailable: retry less strict
        navigator.geolocation.getCurrentPosition(ok, fail, { enableHighAccuracy: false, timeout: 30000, maximumAge: 60000 });
      } else fail(e);
    }, { enableHighAccuracy: true, timeout: 20000, maximumAge: 0 });
  }

  if (navigator.permissions && navigator.permissions.query) {
    navigator.permissions.query({ name: "geolocation" }).then(function (r) {
      if (r.state !== "granted") build();
      ask(true);
    }, function () { build(); ask(true); });
  } else { build(); ask(true); }
})();
