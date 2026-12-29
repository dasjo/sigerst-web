/* Gemeinsamer Kartencode: Hintergrund (swisstopo, saisonal) und Orte/Wege.
   Genutzt von /karte/, den Aktivitätsseiten und den eingebetteten Ausschnitten. */
(function () {
  var SWISSTOPO = "https://wmts.geo.admin.ch/1.0.0/{layer}/default/current/3857/{z}/{x}/{y}.jpeg";
  var QUELLE_ST = '&copy; <a href="https://www.swisstopo.admin.ch/">swisstopo</a>';
  var QUELLE_OSM = '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>-Mitwirkende';
  var WINTERMONATE = [12, 1, 2, 3];
  var ZEICHEN = { bahn: "<svg viewBox=\"0 0 24 24\" width=\"19\" height=\"19\" fill=\"currentColor\" fill-rule=\"evenodd\"><path d=\"M6 3h12a2 2 0 0 1 2 2v10a3 3 0 0 1-3 3l1.5 3h-2.2L15 19H9l-1.3 2H5.5L7 18a3 3 0 0 1-3-3V5a2 2 0 0 1 2-2zm0 3v5h12V6H6zm2 8.2a1.3 1.3 0 1 0 0 2.6 1.3 1.3 0 0 0 0-2.6zm8 0a1.3 1.3 0 1 0 0 2.6 1.3 1.3 0 0 0 0-2.6z\"/></svg>", auto: "<svg viewBox=\"0 0 24 24\" width=\"20\" height=\"20\" fill=\"currentColor\" fill-rule=\"evenodd\"><path d=\"M5 11l1.6-4.5A2 2 0 0 1 8.5 5h7a2 2 0 0 1 1.9 1.5L19 11a2 2 0 0 1 2 2v4h-1.5v1.5a1 1 0 0 1-1 1h-1a1 1 0 0 1-1-1V17h-9v1.5a1 1 0 0 1-1 1h-1a1 1 0 0 1-1-1V17H3v-4a2 2 0 0 1 2-2zm2.1 0h9.8l-1.2-3.6a.6.6 0 0 0-.6-.4H8.9a.6.6 0 0 0-.6.4L7.1 11zM6.5 13a1.2 1.2 0 1 0 0 2.4 1.2 1.2 0 0 0 0-2.4zm11 0a1.2 1.2 0 1 0 0 2.4 1.2 1.2 0 0 0 0-2.4z\"/></svg>", haus: "⌂", parkplatz: "P", verboten: "P", bus: "H", info: "i", abfall: "<svg viewBox=\"0 0 24 24\" width=\"16\" height=\"16\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v6M14 11v6\"/></svg>", recycling: "\u267B\uFE0E", hotpot: "\u2668\uFE0E", trampolin: "<svg viewBox=\"0 0 24 24\" width=\"16\" height=\"16\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><ellipse cx=\"12\" cy=\"10\" rx=\"8\" ry=\"4\"/><path d=\"M5 12v6M19 12v6M12 14v6\"/></svg>", feuer: "<svg viewBox=\"0 0 24 24\" width=\"17\" height=\"17\" fill=\"currentColor\" aria-hidden=\"true\"><path d=\"M12 2c1 3.5 5.5 5.5 5.5 11a5.5 5.5 0 0 1-11 0c0-2.2 1-3.6 2.2-4.6 0 2 .9 3 2 3 .2-3-1-5.4 1.3-9.4z\"/></svg>", baum: "<svg viewBox=\"0 0 24 24\" width=\"17\" height=\"17\" fill=\"currentColor\" aria-hidden=\"true\"><path d=\"M12 2a6.5 6.5 0 0 1 2 12.7V21h-4v-6.3A6.5 6.5 0 0 1 12 2z\"/></svg>", pizza: "<svg viewBox=\"0 0 24 24\" width=\"16\" height=\"16\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M3 6c6-3 12-3 18 0L12 21z\"/><circle cx=\"10\" cy=\"9\" r=\"1\"/><circle cx=\"14\" cy=\"11\" r=\"1\"/></svg>", schuppen: "<svg viewBox=\"0 0 24 24\" width=\"16\" height=\"16\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M4 11l8-6 8 6v9H4zM10 20v-5h4v5\"/></svg>", holz: "<svg viewBox=\"0 0 24 24\" width=\"17\" height=\"17\" fill=\"currentColor\" aria-hidden=\"true\"><circle cx=\"7\" cy=\"16\" r=\"4.2\"/><circle cx=\"17\" cy=\"16\" r=\"4.2\"/><circle cx=\"12\" cy=\"7.5\" r=\"4.2\"/></svg>", bach: "<svg viewBox=\"0 0 24 24\" width=\"17\" height=\"17\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M3 8c2.5-2 4.5-2 7 0s4.500 2 7 0 3-1.500 4-2M3 13c2.500-2 4.500-2 7 0s4.500 2 7 0 3-1.500 4-2M3 18c2.500-2 4.500-2 7 0s4.500 2 7 0 3-1.500 4-2\"/></svg>", brot: "<svg viewBox=\"0 0 24 24\" width=\"17\" height=\"17\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M4 13c0-4 3.500-7 8-7s8 3 8 7v4a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1zM9 8.500l1.500 3M13 8l1.500 3\"/></svg>", ausflug: "★", essen: "<svg viewBox=\"0 0 24 24\" width=\"16\" height=\"16\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M7 3v8M4.5 3v5a2.5 2.5 0 0 0 5 0V3M7 11v10M17 21V3c-2.2 1.2-3.2 4-3.2 7.5H17\"/></svg>", bar: "<svg viewBox=\"0 0 24 24\" width=\"16\" height=\"16\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M5 4h14l-7 8zM12 12v8M8 20h8\"/></svg>", laden: "<svg viewBox=\"0 0 24 24\" width=\"16\" height=\"16\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M5 8h14l-1 12H6zM9 8V6a3 3 0 0 1 6 0v2\"/></svg>" };
  var THEMA_FARBE = { anreise: "#1f5f8b", haus: "#6b4c3a", kulinarik: "#a3752c", einkaufen: "#0f8b8d", ausflug: "#a3752c" };

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
    });
  }

  function istWinter() {
    return WINTERMONATE.indexOf(new Date().getMonth() + 1) !== -1;
  }

  // Hintergrund: Landeskarte von swisstopo, im Winter die Winterkarte.
  // OpenStreetMap bleibt über die Ebenenauswahl wählbar.
  function hintergrund(map, opts) {
    opts = opts || {};
    function st(layer) {
      return L.tileLayer(SWISSTOPO.replace("{layer}", layer), { maxZoom: 20, maxNativeZoom: 18, attribution: QUELLE_ST });
    }
    var ebenen = {
      sommer: st("ch.swisstopo.pixelkarte-farbe"),
      winter: st("ch.swisstopo.pixelkarte-farbe-winter"),
      luft: L.tileLayer(SWISSTOPO.replace("{layer}", "ch.swisstopo.swissimage"), { maxZoom: 20, maxNativeZoom: 20, attribution: QUELLE_ST }),
      osm: L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", { maxZoom: 20, maxNativeZoom: 19, attribution: QUELLE_OSM })
    };
    var vonHand = false;
    var aktiv = null;
    if (opts.start && !ebenen[opts.start]) opts.start = null;
    function setze(key) {
      if (aktiv === key) return;
      if (aktiv) map.removeLayer(ebenen[aktiv]);
      aktiv = key;
      ebenen[key].addTo(map);
    }
    setze(opts.start || (istWinter() ? "winter" : "sommer"));
    if (opts.start) vonHand = true;
    if (opts.auswahl !== false) {
      L.control.layers(
        { "Landeskarte": ebenen.sommer, "Winterkarte": ebenen.winter, "Luftbild": ebenen.luft, "OpenStreetMap": ebenen.osm },
        null,
        { position: opts.position || "bottomright", collapsed: true }
      ).addTo(map);
      map.on("baselayerchange", function (ev) {
        Object.keys(ebenen).forEach(function (k) { if (ebenen[k] === ev.layer) aktiv = k; });
        vonHand = true;
      });
    }
    return {
      // Vom Saison-Filter aufgerufen; eine Wahl von Hand hat Vorrang.
      setSaison: function (saison) {
        if (vonHand) return;
        setze(saison === "winter" ? "winter" : saison === "sommer" ? "sommer" : (istWinter() ? "winter" : "sommer"));
      }
    };
  }

  // Gäste-Modus wie in assets/js/guest-access.js (Gäste-Link oder gemerkt in der Sitzung).
  function istGast() {
    try {
      if (sessionStorage.getItem("sigerst_guest") === "1") return true;
      var cfg = window.SIGERST_GUEST;
      return !!(cfg && cfg.param && cfg.token && new URLSearchParams(location.search).get(cfg.param) === cfg.token);
    } catch (e) { return false; }
  }

  function routeLink(k) {
    return "https://www.google.com/maps/dir/?api=1&destination=" + k[0] + "," + k[1];
  }

  // Orte als Marker, Wege als Linien; gruppiert nach Thema.
  function orte(map, daten, opts) {
    opts = opts || {};
    daten = daten || {};
    var baseurl = opts.baseurl || "";
    var gruppen = {};
    var marker = {};
    function gruppe(thema) {
      if (!gruppen[thema]) gruppen[thema] = L.featureGroup();
      return gruppen[thema];
    }
    var wegLinien = {}; // id -> Linien, zum Hervorheben einer Route
    (daten.wege || []).forEach(function (w) {
      // farbe, stil ("fest" = durchgezogen) und animiert sind optional; themen: Linie in mehreren Themen zeigen
      (w.themen || [w.thema]).forEach(function (thema) {
        var g = gruppe(thema);
        var liste = (wegLinien[w.id] = wegLinien[w.id] || []);
        liste.push(L.polyline(w.punkte, { color: "#fff", weight: 7, opacity: 0.9, interactive: false }).addTo(g));
        liste.push(L.polyline(w.punkte, { color: w.farbe || THEMA_FARBE[thema] || "#444", weight: 4, opacity: 0.95, dashArray: w.stil === "fest" ? null : "2 8", lineCap: "round", className: w.stil === "fest" ? "" : "weg-linie" })
          .bindTooltip(w.name, { sticky: true }).addTo(g));
        // animiert: helle Striche laufen in Zeichenrichtung über die Linie (Punkte in Richtung Ziel angeben)
        if (w.animiert) liste.push(L.polyline(w.punkte, { color: "#fff", weight: 2, opacity: 0.95, dashArray: "5 15", lineCap: "round", interactive: false, className: "weg-fluss" }).addTo(g));
      });
    });
    // Route hervorheben: die genannten Linien kräftig, alle anderen Linien blass. Ohne ids: alles normal.
    function hebe(ids) {
      Object.keys(wegLinien).forEach(function (id) {
        var an = !ids || ids.indexOf(id) !== -1;
        wegLinien[id].forEach(function (l) {
          var el = l.getElement ? l.getElement() : l._path;
          if (el) el.style.opacity = an ? "" : "0.18";
          else l.setStyle({ opacity: an ? 0.95 : 0.18 });
        });
      });
    }
    var naheOrte = []; // Orte, die erst ab einer Zoomstufe erscheinen (dicht am Haus)
    (daten.orte || []).forEach(function (o) {
      if (o.gast && !istGast()) return;
      var v = o.versatz || [0, 0]; // Symbol leicht verschieben, wenn zwei Orte fast aufeinander liegen
      var icon = L.divIcon({
        className: "",
        html: '<span class="ort-marker ort-' + esc(o.typ) + '">' + (o.zeichen ? esc(o.zeichen) : (ZEICHEN[o.typ] || "•")) + "</span>",
        iconSize: [30, 30], iconAnchor: [15 - v[0], 15 - v[1]], popupAnchor: [v[0], v[1] - 15]
      });
      var html = '<div class="ort-popup">' +
        (o.bild ? '<img class="ort-bild" src="' + esc(baseurl + o.bild) + '" alt="" loading="lazy">' : "") +
        "<strong>" + esc(o.name) + "</strong>" +
        (o.text ? "<p>" + esc(o.text) + "</p>" : "") +
        ((o.link || o.web || o.website || o.route !== false) ? '<p class="ort-links">' +
          (o.link ? '<a href="' + esc(baseurl + o.link) + '">Mehr dazu</a>' : "") +
          (o.website ? '<a href="' + esc(o.website) + '" target="_blank" rel="noopener">Website</a>' : "") +
          (o.website && o.web ? " · " : "") +
          (o.web ? '<a href="' + esc(o.web) + '" target="_blank" rel="noopener">Öffnungszeiten (Google Maps)</a>' : "") +
          ((o.link || o.web || o.website) && o.route !== false ? " · " : "") +
          (o.route !== false ? '<a href="' + routeLink(o.koordinaten) + '" target="_blank" rel="noopener">Route hierhin</a>' : "") +
          "</p>" : "") + "</div>";
      var m = L.marker(o.koordinaten, { icon: icon, title: o.name, zIndexOffset: o.typ === "haus" ? 1000 : 500 }).bindPopup(html);
      if (o.hebt) { m.on("popupopen", function () { hebe(o.hebt); }); m.on("popupclose", function () { hebe(null); }); }
      if (o.ab_zoom && !(opts && opts.immerNah)) naheOrte.push({ m: m, thema: o.thema, ab: o.ab_zoom }); // immerNah: Nahansicht, alles zeigen
      else m.addTo(gruppe(o.thema));
      marker[o.id] = { marker: m, thema: o.thema, ab: o.ab_zoom || 0 };
    });
    function zeigeNahe() {
      var z = map.getZoom();
      naheOrte.forEach(function (n) {
        var g = gruppe(n.thema);
        if (z >= n.ab && !g.hasLayer(n.m)) g.addLayer(n.m);
        if (z < n.ab && g.hasLayer(n.m)) g.removeLayer(n.m);
      });
    }
    map.on("zoomend", zeigeNahe);
    if (gruppen.immer) gruppen.immer.addTo(map);
    var api = {
      themen: Object.keys(gruppen).filter(function (t) { return t !== "immer"; }),
      aktualisiere: zeigeNahe,
      zeige: function (thema, an) {
        var g = gruppen[thema];
        if (!g) return;
        if (an && !map.hasLayer(g)) g.addTo(map);
        if (!an && map.hasLayer(g)) map.removeLayer(g);
      },
      // Grenzen aller sichtbaren Themen, immer inklusive Haus.
      grenzen: function (themen) {
        var b = L.latLngBounds([]);
        (themen || []).concat(["immer"]).forEach(function (t) {
          if (gruppen[t] && gruppen[t].getLayers().length) b.extend(gruppen[t].getBounds());
        });
        return b;
      },
      oeffne: function (id) {
        var e = marker[id];
        if (!e) return false;
        api.zeige(e.thema, true);
        map.setView(e.marker.getLatLng(), Math.max(17, e.ab ? e.ab + 2 : 0), { animate: false });
        zeigeNahe();
        e.marker.openPopup();
        return e.thema;
      }
    };
    return api;
  }

  // Kleiner eingebetteter Ausschnitt für eine Inhaltsseite.
  function klein(elId, daten, opts) {
    opts = opts || {};
    var el = document.getElementById(elId);
    if (!el || typeof L === "undefined") return;
    var map = L.map(el, { scrollWheelZoom: false });
    var nah = opts.ansicht === "haus"; // Nahansicht des Hauses auf dem Luftbild
    hintergrund(map, { position: "topright", start: nah ? "luft" : null });
    var o = orte(map, daten, { baseurl: opts.baseurl, immerNah: nah });
    var themen = opts.themen || [];
    themen.forEach(function (t) { o.zeige(t, true); });
    var b = o.grenzen(themen);
    // Umschalter über der Karte (Knöpfe mit data-thema): zeigt immer nur eines der Themen,
    // der Ausschnitt bleibt gleich. Genutzt für «Mit dem Auto» / «Mit Zug und Bus».
    var aktThema = null; // gewähltes Thema des Umschalters
    var knoepfe = Array.prototype.slice.call(el.parentNode.querySelectorAll(".karte-modus button[data-thema]"));
    if (knoepfe.length) {
      var waehle = function (thema) {
        aktThema = thema;
        knoepfe.forEach(function (k) {
          o.zeige(k.dataset.thema, k.dataset.thema === thema);
          k.setAttribute("aria-pressed", String(k.dataset.thema === thema));
        });
        map.closePopup();
        // Ausschnitt passend zur Auswahl: Zug und Bus näher, Autobahnen weiter
        var g = o.grenzen([thema]);
        if (g.isValid()) map.fitBounds(g, { paddingTopLeft: [60, 40], paddingBottomRight: [40, 30], maxZoom: 17 });
        var leg = el.parentNode.querySelectorAll(".karte-legende [data-thema]");
        Array.prototype.forEach.call(leg, function (l) { l.hidden = l.dataset.thema !== thema; });
      };
      knoepfe.forEach(function (k) { k.addEventListener("click", function () { waehle(k.dataset.thema); }); });
      waehle(knoepfe[0].dataset.thema);
    }
    function einpassen() {
      map.invalidateSize();
      if (nah) { map.fitBounds([[47.20083, 9.37035], [47.20140, 9.37118]], { padding: [24, 24], maxZoom: 20, animate: false }); o.aktualisiere(); return; }
      var bb = aktThema ? o.grenzen([aktThema]) : b;
      if (bb.isValid()) map.fitBounds(bb, { paddingTopLeft: [60, 40], paddingBottomRight: [40, 30], maxZoom: 17 }); // links oben Platz für den Zoom-Regler
      else map.setView([47.201, 9.3709], 16);
    }
    einpassen();
    // Nochmals, sobald das Seitenlayout steht (Inhaltsverzeichnis, Schriften).
    window.addEventListener("load", einpassen);
    return map;
  }

  // Darstellung von Pisten und Liften (GPX <type>): Farbe nach Schwierigkeit.
  // Pisten sind talwärts gezeichnet, Lifte bergwärts; so läuft auch die Animation.
  var SEG = {
    "piste-novice": { color: "#1565c0", weight: 4, dash: null },
    "piste-easy": { color: "#1565c0", weight: 4, dash: null },
    "piste-intermediate": { color: "#d32f2f", weight: 4, dash: null },
    "piste-advanced": { color: "#111111", weight: 4, dash: null },
    "piste-expert": { color: "#111111", weight: 4, dash: null },
    "piste-freeride": { color: "#e08a00", weight: 3, dash: "6 6" },
    "piste-unknown": { color: "#666666", weight: 3, dash: null },
    "lift": { color: "#3d3d3d", weight: 3, dash: "10 6", lift: true }
  };
  function segStil(typ) { return SEG[typ] || null; }

  window.SigerstKarte = { hintergrund: hintergrund, orte: orte, klein: klein, segStil: segStil };
})();
