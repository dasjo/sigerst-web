/* Gemeinsamer Kartencode: Hintergrund (swisstopo, saisonal) und Orte/Wege.
   Genutzt von /karte/, den Aktivitätsseiten und den eingebetteten Ausschnitten. */
(function () {
  var SWISSTOPO = "https://wmts.geo.admin.ch/1.0.0/{layer}/default/current/3857/{z}/{x}/{y}.jpeg";
  var QUELLE_ST = '&copy; <a href="https://www.swisstopo.admin.ch/">swisstopo</a>';
  var QUELLE_OSM = '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>-Mitwirkende';
  var WINTERMONATE = [12, 1, 2, 3];
  var ZEICHEN = { haus: "⌂", parkplatz: "P", verboten: "P", bus: "H", info: "i", abfall: "<svg viewBox=\"0 0 24 24\" width=\"16\" height=\"16\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v6M14 11v6\"/></svg>", recycling: "\u267B\uFE0E", hotpot: "\u2668\uFE0E", holz: "<svg viewBox=\"0 0 24 24\" width=\"17\" height=\"17\" fill=\"currentColor\" aria-hidden=\"true\"><circle cx=\"7\" cy=\"16\" r=\"4.2\"/><circle cx=\"17\" cy=\"16\" r=\"4.2\"/><circle cx=\"12\" cy=\"7.5\" r=\"4.2\"/></svg>", ausflug: "★", essen: "<svg viewBox=\"0 0 24 24\" width=\"16\" height=\"16\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M7 3v8M4.5 3v5a2.5 2.5 0 0 0 5 0V3M7 11v10M17 21V3c-2.2 1.2-3.2 4-3.2 7.5H17\"/></svg>", bar: "<svg viewBox=\"0 0 24 24\" width=\"16\" height=\"16\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M5 4h14l-7 8zM12 12v8M8 20h8\"/></svg>", laden: "<svg viewBox=\"0 0 24 24\" width=\"16\" height=\"16\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M5 8h14l-1 12H6zM9 8V6a3 3 0 0 1 6 0v2\"/></svg>" };
  var THEMA_FARBE = { anreise: "#1f5f8b", haus: "#6b4c3a", essen: "#a3752c" };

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
      return L.tileLayer(SWISSTOPO.replace("{layer}", layer), { maxZoom: 19, maxNativeZoom: 18, attribution: QUELLE_ST });
    }
    var ebenen = {
      sommer: st("ch.swisstopo.pixelkarte-farbe"),
      winter: st("ch.swisstopo.pixelkarte-farbe-winter"),
      osm: L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", { maxZoom: 19, attribution: QUELLE_OSM })
    };
    var vonHand = false;
    var aktiv = null;
    function setze(key) {
      if (aktiv === key) return;
      if (aktiv) map.removeLayer(ebenen[aktiv]);
      aktiv = key;
      ebenen[key].addTo(map);
    }
    setze(istWinter() ? "winter" : "sommer");
    if (opts.auswahl !== false) {
      L.control.layers(
        { "Landeskarte": ebenen.sommer, "Winterkarte": ebenen.winter, "OpenStreetMap": ebenen.osm },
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
    (daten.wege || []).forEach(function (w) {
      L.polyline(w.punkte, { color: "#fff", weight: 7, opacity: 0.9, interactive: false }).addTo(gruppe(w.thema));
      L.polyline(w.punkte, { color: THEMA_FARBE[w.thema] || "#444", weight: 4, opacity: 0.95, dashArray: "2 8", lineCap: "round", className: "weg-linie" })
        .bindTooltip(w.name, { sticky: true }).addTo(gruppe(w.thema));
    });
    (daten.orte || []).forEach(function (o) {
      var v = o.versatz || [0, 0]; // Symbol leicht verschieben, wenn zwei Orte fast aufeinander liegen
      var icon = L.divIcon({
        className: "",
        html: '<span class="ort-marker ort-' + esc(o.typ) + '">' + (o.zeichen ? esc(o.zeichen) : (ZEICHEN[o.typ] || "•")) + "</span>",
        iconSize: [30, 30], iconAnchor: [15 - v[0], 15 - v[1]], popupAnchor: [v[0], v[1] - 15]
      });
      var html = '<div class="ort-popup"><strong>' + esc(o.name) + "</strong>" +
        (o.text ? "<p>" + esc(o.text) + "</p>" : "") +
        ((o.link || o.web || o.route !== false) ? '<p class="ort-links">' +
          (o.link ? '<a href="' + esc(baseurl + o.link) + '">Mehr dazu</a>' : "") +
          (o.web ? '<a href="' + esc(o.web) + '" target="_blank" rel="noopener">Öffnungszeiten (Google Maps)</a>' : "") +
          ((o.link || o.web) && o.route !== false ? " · " : "") +
          (o.route !== false ? '<a href="' + routeLink(o.koordinaten) + '" target="_blank" rel="noopener">Route hierhin</a>' : "") +
          "</p>" : "") + "</div>";
      var m = L.marker(o.koordinaten, { icon: icon, title: o.name, zIndexOffset: o.typ === "haus" ? 1000 : 500 }).bindPopup(html);
      m.addTo(gruppe(o.thema));
      marker[o.id] = { marker: m, thema: o.thema };
    });
    if (gruppen.immer) gruppen.immer.addTo(map);
    var api = {
      themen: Object.keys(gruppen).filter(function (t) { return t !== "immer"; }),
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
        map.setView(e.marker.getLatLng(), 17);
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
    hintergrund(map, { position: "topright" });
    var o = orte(map, daten, { baseurl: opts.baseurl });
    var themen = opts.themen || [];
    themen.forEach(function (t) { o.zeige(t, true); });
    var b = o.grenzen(themen);
    function einpassen() {
      map.invalidateSize();
      if (b.isValid()) map.fitBounds(b, { padding: [30, 30], maxZoom: 17 });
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
