/* Al Vero — light anti-copy deterrents (images & videos).
   Note: this only blocks casual saving. It cannot stop screenshots or DevTools. */
(function () {
  "use strict";
  var isMedia = function (t) { return t && t.closest && t.closest("img,video,picture,figure,.vid,.arch,.tile,.stage,.plates"); };
  var isField = function (t) { return t && t.closest && t.closest("input,textarea,[contenteditable]"); };

  // right-click on media
  document.addEventListener("contextmenu", function (e) { if (isMedia(e.target) && !isField(e.target)) e.preventDefault(); }, true);
  // drag & drop of media out of the page
  document.addEventListener("dragstart", function (e) { if (isMedia(e.target)) e.preventDefault(); }, true);
  // long-press save menu on iOS/Android
  document.addEventListener("touchstart", function (e) { if (e.target && e.target.tagName === "IMG" && e.touches.length > 1) e.preventDefault(); }, { passive: false });

  // shortcuts: save page, view source, devtools
  document.addEventListener("keydown", function (e) {
    var k = (e.key || "").toLowerCase(), c = e.ctrlKey || e.metaKey;
    if (e.key === "F12" ||
        (c && e.shiftKey && (k === "i" || k === "j" || k === "c")) ||
        (c && (k === "u" || k === "s"))) {
      e.preventDefault();
    }
  }, true);

  // hardening for every <video> (also those injected later)
  function harden(root) {
    (root.querySelectorAll ? root.querySelectorAll("video") : []).forEach(function (v) {
      v.setAttribute("controlslist", "nodownload noplaybackrate noremoteplayback");
      v.setAttribute("disablepictureinpicture", "");
      v.setAttribute("disableremoteplayback", "");
      v.setAttribute("oncontextmenu", "return false");
    });
    (root.querySelectorAll ? root.querySelectorAll("img") : []).forEach(function (i) {
      i.setAttribute("draggable", "false");
    });
  }
  harden(document);
  new MutationObserver(function (m) {
    m.forEach(function (x) { x.addedNodes.forEach(function (n) { if (n.nodeType === 1) harden(n.parentNode || n); }); });
  }).observe(document.documentElement, { childList: true, subtree: true });

  // CSS: no selection/drag on media
  var s = document.createElement("style");
  s.textContent = "img,video{-webkit-user-drag:none;user-drag:none;-webkit-touch-callout:none}" +
                  "img,video,.vid,.arch,.tile{-webkit-user-select:none;user-select:none}";
  document.head.appendChild(s);
})();
