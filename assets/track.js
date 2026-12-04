/* Al Vero — anonymous visit counter (device type, browser, language, timezone).
   No IP address, no precise location, no name/phone. Needs assets/config.js */
(function () {
  "use strict";
  var C = window.AV_CFG;
  if (!C || !C.key || C.key.indexOf("PASTE") === 0) return;
  try { if (localStorage.getItem("av_admin") === "1") return; } catch (e) {}   // don't count the owner
  var ua = navigator.userAgent || "";
  if (/bot|crawl|spider|slurp|headless|lighthouse|preview/i.test(ua)) return;

  function device() {
    if (/iPad|Tablet|PlayBook|Silk/i.test(ua) || (/Android/i.test(ua) && !/Mobile/i.test(ua))) return "Tablette";
    if (/Mobi|iPhone|iPod|Android/i.test(ua)) return "Téléphone";
    return "PC";
  }
  function os() {
    if (/Windows NT 10/.test(ua)) return "Windows";
    if (/Windows/.test(ua)) return "Windows (ancien)";
    if (/iPhone|iPad|iPod/.test(ua)) return "iOS";
    if (/Android ([\d.]+)/.test(ua)) return "Android " + RegExp.$1.split(".")[0];
    if (/Mac OS X/.test(ua)) return "macOS";
    if (/CrOS/.test(ua)) return "ChromeOS";
    if (/Linux/.test(ua)) return "Linux";
    return "Autre";
  }
  function browser() {
    if (/FBAN|FBAV|FB_IAB/.test(ua)) return "Facebook (in-app)";
    if (/Instagram/.test(ua)) return "Instagram (in-app)";
    if (/EdgA?\/|Edg\//.test(ua)) return "Edge";
    if (/OPR\/|Opera/.test(ua)) return "Opera";
    if (/SamsungBrowser/.test(ua)) return "Samsung Internet";
    if (/Firefox|FxiOS/.test(ua)) return "Firefox";
    if (/Chrome|CriOS/.test(ua)) return "Chrome";
    if (/Safari/.test(ua)) return "Safari";
    return "Autre";
  }
  var vid = "";
  try { vid = localStorage.getItem("av_vid"); if (!vid) { vid = Math.random().toString(36).slice(2, 12) + Date.now().toString(36); localStorage.setItem("av_vid", vid); } } catch (e) {}
  var ref = "";
  try { ref = document.referrer ? new URL(document.referrer).hostname : "direct"; } catch (e) { ref = "direct"; }
  if (ref === location.hostname) ref = "interne";
  var tz = ""; try { tz = Intl.DateTimeFormat().resolvedOptions().timeZone || ""; } catch (e) {}

  var row = {
    site: C.site, path: (location.pathname || "/").slice(0, 200),
    device: device(), os: os(), browser: browser(),
    screen: (screen.width || 0) + "x" + (screen.height || 0),
    lang: (navigator.language || "").slice(0, 20), tz: tz.slice(0, 60),
    referrer: ref.slice(0, 200), visitor: vid
  };
  // one count per browser session, so reloads don't inflate the number
  try { if (sessionStorage.getItem("av_sent")) return; sessionStorage.setItem("av_sent", "1"); } catch (e) {}

  fetch(C.url + "/rest/v1/visits", {
    method: "POST", keepalive: true,
    headers: { "Content-Type": "application/json", apikey: C.key, Authorization: "Bearer " + C.key, Prefer: "return=minimal" },
    body: JSON.stringify(row)
  }).catch(function () {});
})();
