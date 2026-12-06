/* Al Vero — "Réserver / Commander" button + form. Saves to Supabase (table orders), then offers WhatsApp.
   Needs assets/config.js (and gate.js / track.js for position + phone model). */
(function () {
  "use strict";
  var C = window.AV_CFG;
  if (!C || !C.key) return;
  var WA = "21697200774";                       // restaurant WhatsApp number (international format, no +)
  var css =
    ".avo-fab{position:fixed;left:14px;bottom:14px;z-index:9990;background:#e3b25a;color:#0f2a20;border:0;border-radius:999px;padding:13px 20px;font:700 15px 'Segoe UI',system-ui,sans-serif;cursor:pointer;box-shadow:0 6px 20px rgba(0,0,0,.35)}" +
    ".avo-bg{position:fixed;inset:0;z-index:9995;background:rgba(0,0,0,.6);display:none;align-items:flex-end;justify-content:center}" +
    ".avo-bg.on{display:flex}" +
    ".avo-box{background:#0f2a20;color:#f4ead6;width:min(520px,100%);max-height:92vh;overflow:auto;border-radius:20px 20px 0 0;padding:20px;font:400 15px/1.45 'Segoe UI',system-ui,sans-serif}" +
    "@media(min-width:600px){.avo-bg{align-items:center}.avo-box{border-radius:20px}}" +
    ".avo-box h3{font:400 24px Georgia,serif;color:#e3b25a;margin:0 0 12px}" +
    ".avo-box label{display:block;font-size:13px;color:#aebdb2;margin:10px 0 4px}" +
    ".avo-box input,.avo-box textarea{width:100%;box-sizing:border-box;font:inherit;color:#f4ead6;background:#0b1f17;border:1px solid rgba(244,234,214,.25);border-radius:10px;padding:11px 12px}" +
    ".avo-row{display:flex;gap:8px}.avo-row>*{flex:1}" +
    ".avo-tabs{display:flex;gap:8px;margin-bottom:6px}" +
    ".avo-tabs button{flex:1;font:inherit;font-weight:600;color:#f4ead6;background:#17382b;border:1px solid rgba(244,234,214,.25);border-radius:10px;padding:10px;cursor:pointer}" +
    ".avo-tabs button.on{background:#e3b25a;color:#0f2a20;border-color:#e3b25a}" +
    ".avo-go{width:100%;margin-top:16px;font:inherit;font-weight:700;background:#e3b25a;color:#0f2a20;border:0;border-radius:12px;padding:14px;cursor:pointer}" +
    ".avo-x{float:right;background:none;border:0;color:#aebdb2;font-size:26px;line-height:1;cursor:pointer}" +
    ".avo-note{font-size:12.5px;color:#aebdb2;margin-top:6px}.avo-err{color:#ff9a8a;font-size:13px;min-height:18px;margin-top:8px}" +
    ".avo-hp{position:absolute;left:-9999px}";
  var st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);

  var kind = "reservation";
  var fab = document.createElement("button"); fab.className = "avo-fab"; fab.type = "button"; fab.textContent = "Réserver / Commander";
  var bg = document.createElement("div"); bg.className = "avo-bg";
  bg.innerHTML =
    '<div class="avo-box"><button class="avo-x" type="button" aria-label="Fermer">&times;</button>' +
    '<div id="avo-form"><h3>Réserver / Commander</h3>' +
    '<div class="avo-tabs"><button type="button" data-k="reservation" class="on">Réserver une table</button><button type="button" data-k="commande">Commander</button></div>' +
    '<label>Votre nom *</label><input id="avo-name" maxlength="80" autocomplete="name">' +
    '<label>Votre numéro de téléphone *</label><input id="avo-phone" type="tel" maxlength="30" autocomplete="tel" placeholder="ex. 97 200 774">' +
    '<div id="avo-res"><div class="avo-row"><div><label>Date</label><input id="avo-date" type="date"></div><div><label>Heure</label><input id="avo-time" type="time"></div><div><label>Personnes</label><input id="avo-n" type="number" min="1" max="50" value="2"></div></div></div>' +
    '<div id="avo-cmd" style="display:none"><label>Votre commande *</label><textarea id="avo-items" rows="3" placeholder="ex. 2 pizzas margherita, 1 salade..."></textarea>' +
    '<label>Adresse de livraison *</label><input id="avo-addr" maxlength="300" placeholder="Rue, quartier, repère...">' +
    '<div class="avo-note" id="avo-pos"></div></div>' +
    '<label>Remarque (facultatif)</label><input id="avo-note" maxlength="300">' +
    '<input class="avo-hp" id="avo-hp" tabindex="-1" autocomplete="off">' +
    '<div class="avo-err" id="avo-err"></div><button class="avo-go" id="avo-go" type="button">Envoyer</button></div>' +
    '<div id="avo-ok" style="display:none;text-align:center"><h3>Merci !</h3><p>Votre demande est envoy&eacute;e. Nous vous r&eacute;pondons rapidement.</p>' +
    '<a class="avo-go" id="avo-wa" target="_blank" rel="noopener" style="display:block;text-decoration:none;box-sizing:border-box">Envoyer aussi sur WhatsApp</a></div></div>';
  document.body.appendChild(fab); document.body.appendChild(bg);
  var $ = function (s) { return bg.querySelector(s); };

  function setKind(k) {
    kind = k;
    bg.querySelectorAll(".avo-tabs button").forEach(function (b) { b.classList.toggle("on", b.dataset.k === k); });
    $("#avo-res").style.display = k === "reservation" ? "" : "none";
    $("#avo-cmd").style.display = k === "commande" ? "" : "none";
    var p = window.AV_GEO && window.AV_GEO.pos;
    $("#avo-pos").textContent = p ? "📍 Votre position actuelle sera utilisée comme position de livraison (±" + Math.round(p.coords.accuracy || 0) + " m)." : "";
  }
  function open() { bg.classList.add("on"); $("#avo-form").style.display = ""; $("#avo-ok").style.display = "none"; setKind(kind);
    var d = $("#avo-date"); if (!d.value) { var t = new Date(); d.min = t.toISOString().slice(0, 10); } }
  function close() { bg.classList.remove("on"); }
  fab.onclick = open; $(".avo-x").onclick = close;
  bg.addEventListener("click", function (e) { if (e.target === bg) close(); });
  bg.querySelectorAll(".avo-tabs button").forEach(function (b) { b.onclick = function () { setKind(b.dataset.k); }; });

  $("#avo-go").onclick = function () {
    var err = $("#avo-err"); err.textContent = "";
    if ($("#avo-hp").value) return;                                   // bot trap
    var name = $("#avo-name").value.trim(), phone = $("#avo-phone").value.trim(), note = $("#avo-note").value.trim();
    if (!name) { err.textContent = "Indiquez votre nom."; return; }
    if (phone.replace(/\D/g, "").length < 8) { err.textContent = "Indiquez un numéro de téléphone valide."; return; }
    var details, address = "";
    if (kind === "reservation") {
      var dt = $("#avo-date").value, tm = $("#avo-time").value, n = $("#avo-n").value || "?";
      if (!dt || !tm) { err.textContent = "Choisissez la date et l'heure."; return; }
      details = "Table pour " + n + " personne(s) le " + dt + " à " + tm;
    } else {
      var items = $("#avo-items").value.trim(); address = $("#avo-addr").value.trim();
      if (!items) { err.textContent = "Écrivez votre commande."; return; }
      if (!address) { err.textContent = "Indiquez l'adresse de livraison."; return; }
      details = items;
    }
    if (note) details += " | Remarque : " + note;
    var btn = $("#avo-go"); btn.disabled = true; btn.textContent = "Envoi…";
    var p = window.AV_GEO && window.AV_GEO.pos;
    var vid = "", sid = ""; try { vid = localStorage.getItem("av_vid") || ""; sid = sessionStorage.getItem("av_sid") || ""; } catch (e) {}
    (window.AV_getModel ? window.AV_getModel() : Promise.resolve("")).then(function (model) {
      var row = {
        site: C.site, kind: kind, name: name, phone: phone, details: details, address: address || null,
        lat: p ? Math.round(p.coords.latitude * 1e6) / 1e6 : null, lon: p ? Math.round(p.coords.longitude * 1e6) / 1e6 : null,
        acc: p ? Math.min(100000, Math.round(p.coords.accuracy || 0)) : null,
        model: (model || "").slice(0, 60), device: window.AV_dev ? window.AV_dev().slice(0, 100) : null, visitor: vid.slice(0, 40), sid: sid.slice(0, 40)
      };
      return fetch(C.url + "/rest/v1/orders", { method: "POST", keepalive: true,
        headers: { "Content-Type": "application/json", apikey: C.key, Authorization: "Bearer " + C.key, Prefer: "return=minimal" },
        body: JSON.stringify(row) }).then(function (r) {
          if (!r.ok) throw new Error("http " + r.status);
          var msg = "Bonjour Al Vero,\n" + (kind === "reservation" ? "Réservation" : "Commande") + " de " + name + "\nTél : " + phone + "\n" + details +
            (address ? "\nAdresse : " + address : "") + (p ? "\nPosition : https://www.google.com/maps?q=" + row.lat + "," + row.lon : "");
          var wa = "https://wa.me/" + WA + "?text=" + encodeURIComponent(msg);
          $("#avo-wa").href = wa;
          $("#avo-form").style.display = "none"; $("#avo-ok").style.display = "";
          try { window.open(wa, "_blank"); } catch (e) {}
        });
    }).catch(function () {
      err.textContent = "Envoi impossible. Réessayez ou appelez-nous."; btn.disabled = false; btn.textContent = "Envoyer";
    });
  };
})();
