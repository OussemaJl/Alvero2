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

  // Phone model: Chrome/Edge on Android expose it; iPhones only expose the screen size,
  // so we give the closest family ("≈"). Other browsers: best guess from the user agent.
  var IPHONES = {
    "320x568": "iPhone SE (1re gén.) / 5s", "375x667": "iPhone 6/7/8/SE 2-3", "414x736": "iPhone 6/7/8 Plus",
    "375x812": "iPhone X/XS/11 Pro/12-13 mini", "414x896": "iPhone XR/11/XS Max/11 Pro Max",
    "390x844": "iPhone 12/13/14", "428x926": "iPhone 12-13 Pro Max/14 Plus", "393x852": "iPhone 14 Pro/15/16",
    "430x932": "iPhone 14-15 Pro Max/15-16 Plus", "402x874": "iPhone 16 Pro", "440x956": "iPhone 16 Pro Max"
  };
  function brandOf(m) {
    if (/^SM-/.test(m)) return "Samsung " + m;
    if (/^Pixel/i.test(m)) return "Google " + m;
    if (/^(Redmi|POCO|Mi |M\d{4}|2\d{6,7}[A-Z]?$)/i.test(m)) return "Xiaomi " + m;
    if (/^RMX/.test(m)) return "Realme " + m;
    if (/^CPH/.test(m)) return "OPPO " + m;
    if (/^(V\d{4}|vivo)/i.test(m)) return "vivo " + m;
    if (/^(TECNO|Infinix|itel)/i.test(m)) return m;
    return m;
  }
  function model(hi) {
    if (/iPhone/.test(ua)) {
      var w = Math.min(screen.width, screen.height), h = Math.max(screen.width, screen.height);
      return "≈ " + (IPHONES[w + "x" + h] || "iPhone");
    }
    if (/iPad/.test(ua)) return "iPad";
    if (hi && hi.model) return brandOf(hi.model);
    var m = ua.match(/Android [\d.]+; ([^;)]+?)(?: Build|[;)])/);
    if (m && m[1] && m[1] !== "K" && !/^(Linux|Mobile|U)$/.test(m[1])) return brandOf(m[1].trim());
    return "";
  }

  // one count per browser session, so reloads don't inflate the number
  try { if (sessionStorage.getItem("av_sent")) return; sessionStorage.setItem("av_sent", "1"); } catch (e) {}

  var sent = false;
  function send(hi) {
    if (sent) return; sent = true;
    var row = {
      site: C.site, path: (location.pathname || "/").slice(0, 200),
      device: device(), os: os(), browser: browser(), model: model(hi).slice(0, 60),
      screen: (screen.width || 0) + "x" + (screen.height || 0),
      lang: (navigator.language || "").slice(0, 20), tz: tz.slice(0, 60),
      referrer: ref.slice(0, 200), visitor: vid
    };
    fetch(C.url + "/rest/v1/visits", {
      method: "POST", keepalive: true,
      headers: { "Content-Type": "application/json", apikey: C.key, Authorization: "Bearer " + C.key, Prefer: "return=minimal" },
      body: JSON.stringify(row)
    }).catch(function () {});
  }
  var uad = navigator.userAgentData;
  if (uad && uad.getHighEntropyValues) {
    uad.getHighEntropyValues(["model"]).then(send, function () { send(null); });
    setTimeout(function () { send(null); }, 1200);
  } else { send(null); }
})();
