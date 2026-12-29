---
layout: default
title: Karte
description: Anreise, Orte rund ums Haus und alle Aktivitäten auf einer Karte
wide: true
body_class: karte-fullscreen
---

<div class="karte-app" id="karte-app">
  <aside class="karte-sidebar" id="karte-sidebar">
    <div class="karte-sidebar-scroll">
      <p class="kat-info" id="kat-info" hidden></p>
      <ul class="aktivitaeten-liste" id="aktivitaeten-liste"></ul>
    </div>
  </aside>

  <div class="filter-pills" id="filter-pills">
    <div class="pill" data-filter="sommer">
      <button type="button" class="pill-btn saison-toggle" data-saison="sommer" aria-pressed="false">Sommer <span class="pill-count"></span><span class="saison-caret" title="Kategorien wählen">▾</span></button>
      <div class="pill-dropdown">
        <fieldset class="filter-saison" data-saison="sommer">
          <legend>Sommer</legend>
          {% for k in site.data.kategorien.kategorien %}{% if k.gruppe == "sommer" or k.auch_sommer %}
          <label><input type="checkbox" class="filter-kat" value="{{ k.id }}" autocomplete="off"> {{ k.name | escape }}</label>{% endif %}{% endfor %}
        </fieldset>
        <button type="button" class="saison-aus">Ganzes Jahr anzeigen</button>
      </div>
    </div>

    <div class="pill" data-filter="winter">
      <button type="button" class="pill-btn saison-toggle" data-saison="winter" aria-pressed="false">Winter <span class="pill-count"></span><span class="saison-caret" title="Kategorien wählen">▾</span></button>
      <div class="pill-dropdown">
        <fieldset class="filter-saison" data-saison="winter">
          <legend>Winter</legend>
          {% for k in site.data.kategorien.kategorien %}{% if k.gruppe == "winter" %}
          <label><input type="checkbox" class="filter-kat" value="{{ k.id }}" autocomplete="off"> {{ k.name | escape }}</label>{% endif %}{% endfor %}
          {% for k in site.data.kategorien.kategorien %}{% if k.auch_winter %}
          <label><input type="checkbox" class="filter-kat" value="{{ k.id }}" autocomplete="off"> {{ k.name | escape }}</label>{% endif %}{% endfor %}
        </fieldset>
        <button type="button" class="saison-aus">Ganzes Jahr anzeigen</button>
      </div>
    </div>

    <div class="pill" data-filter="schwierigkeit">
      <button type="button" class="pill-btn">Schwierigkeit <span class="pill-count" id="pill-count-schwierigkeit"></span></button>
      <div class="pill-dropdown">
        <fieldset id="filter-schwierigkeit">
          <legend>Schwierigkeit</legend>
          <label><input type="radio" name="schwierigkeit" value="alle" checked> Alle</label>
          <label><input type="radio" name="schwierigkeit" value="leicht"> Leicht</label>
          <label><input type="radio" name="schwierigkeit" value="mittel"> Mittel</label>
          <label><input type="radio" name="schwierigkeit" value="schwer"> Schwer</label>
        </fieldset>
      </div>
    </div>

    <div class="pill" data-filter="allgemein">
      <button type="button" class="pill-btn orte-toggle" aria-pressed="false">Orte <span class="pill-count"></span><span class="saison-caret" title="Orte wählen">▾</span></button>
      <div class="pill-dropdown">
        <fieldset class="filter-orte">
          <legend>Orte</legend>
          {% assign orte_sichtbar = site.data.karte.orte | where_exp: "o", "o.gast != true" %}
          {% for t in site.data.kategorien.themen %}{% if t.gruppe == "allgemein" %}{% assign n = orte_sichtbar | where: "thema", t.id | size %}
          <label><input type="checkbox" class="filter-thema" value="{{ t.id }}" autocomplete="off"> {{ t.name | escape }}<span class="filter-anzahl"> ({{ n }})</span></label>{% endif %}{% endfor %}
          {% assign n = site.aktivitaeten | where: "kategorie", "huette" | size %}
          <label><input type="checkbox" class="filter-huette" autocomplete="off"> Hütten<span class="filter-anzahl"> ({{ n }})</span></label>
        </fieldset>
      </div>
    </div>

    <div class="pill" data-filter="haus">
      <button type="button" class="pill-btn orte-toggle" aria-pressed="false">Haus &amp; Anreise <span class="pill-count"></span><span class="saison-caret" title="Orte wählen">▾</span></button>
      <div class="pill-dropdown">
        <fieldset class="filter-orte">
          <legend>Haus &amp; Anreise</legend>
          {% for t in site.data.kategorien.themen %}{% if t.gruppe == "haus" %}{% assign n = orte_sichtbar | where: "thema", t.id | size %}
          <label><input type="checkbox" class="filter-thema" value="{{ t.id }}" autocomplete="off"> {{ t.name | escape }}<span class="filter-anzahl"> ({{ n }})</span></label>{% endif %}{% endfor %}
        </fieldset>
      </div>
    </div>
  </div>

  <div class="karte-mapwrap">
    <div id="aktivitaeten-map"></div>
  </div>
</div>

<link rel="stylesheet" href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css" />
{% include guest.html %}
<script src="https://unpkg.com/leaflet@1.9.4/dist/leaflet.js"></script>
<script src="{{ site.baseurl }}/assets/js/sigerst-karte.js?v={{ site.time | date: '%Y%m%d%H%M' }}"></script>

<script>
  window.SIGERST_BASEURL = {{ site.baseurl | jsonify }};
  window.SIGERST_KARTE = {{ site.data.karte | jsonify }};
  window.SIGERST_KATEGORIEN = {{ site.data.kategorien | jsonify }};
  window.SIGERST_AKTIVITAETEN = [
    {% for a in site.aktivitaeten %}
    {
      "title": {{ a.title | jsonify }},
      "kategorie": {{ a.kategorie | jsonify }},
      "dauer_von": {{ a.dauer.von | jsonify }},
      "dauer_bis": {{ a.dauer.bis | jsonify }},
      "schwierigkeit_wert": {{ a.schwierigkeit.wert | jsonify }},
      "schwierigkeit_einfach": {{ a.schwierigkeit.einfach | jsonify }},
      "saison_monate": {{ a.saison.monate | jsonify }},
      "saison_hinweis": {{ a.saison.hinweis | jsonify }},
      "gpx": {{ a.gpx | jsonify }},
      "start_name": {{ a.start.name | jsonify }},
      "start_koordinaten": {{ a.start.koordinaten | jsonify }},
      "distanz_km": {{ a.distanz_km | jsonify }},
      "hoehenmeter": {{ a.hoehenmeter | jsonify }},
      "familienfreundlich": {{ a.familienfreundlich | jsonify }},
      "anreise": {{ a.anreise | jsonify }},
      "url": {{ a.url | jsonify }},
      "bild": {{ a.bild | jsonify }}
    }{% unless forloop.last %},{% endunless %}
    {% endfor %}
  ];
</script>

{% raw %}
<script>
(function () {
  var BASEURL = window.SIGERST_BASEURL || "";
  var DATA = window.SIGERST_AKTIVITAETEN || [];
  var MONATE = ["Jan","Feb","Mär","Apr","Mai","Jun","Jul","Aug","Sep","Okt","Nov","Dez"];
  var FARBEN = {
    spazieren: "#7cb342",
    wandern: "#2d5a27",
    bergtour: "#37474f",
    klettern: "#b8562f",
    baden: "#1f6f8b",
    mountainbike: "#7a4fa0",
    gravel: "#b07d2b",
    rennvelo: "#d81b60",
    skitour: "#3a6ea5",
    skifahren: "#c0392b",
    langlauf: "#0f8b8d",
    winterwanderung: "#5b7fbf",
    weitere: "#777777",
    schlitteln: "#c2571a",
    kulinarik: "#a3752c"
  };
  // Namen, Farben und «Gut zu wissen» kommen aus _data/kategorien.yml
  var KAT = {};
  ((window.SIGERST_KATEGORIEN || {}).kategorien || []).forEach(function (k) {
    KAT[k.id] = k;
    if (k.farbe) FARBEN[k.id] = k.farbe;
  });
  function katName(id) { return KAT[id] ? KAT[id].name : (id ? id.charAt(0).toUpperCase() + id.slice(1) : ""); }
  function katInfo(id) { var k = KAT[id]; if (!k) return null; return k.info ? k.id : (k.info_von || null); }
  function farbe(kat) { return FARBEN[kat] || "#555"; }

  function escapeHtml(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  function detailsHtml(a) {
    var monate = (a.saison_monate || []).map(function (m) { return MONATE[m - 1]; }).join(", ");
    var detailLink = a.url ? '<a class="liste-detail-link" href="' + BASEURL + a.url + '">Details zur Tour →</a>' : "";
    var bildHtml = a.bild
      ? '<img src="' + BASEURL + a.bild + '" alt="" class="eintrag-bild" loading="lazy">'
      : "";
    return (
      '<div class="eintrag-details">' +
      bildHtml +
      '<div class="eintrag-info">' +
      "Saison: " + monate + "<br>" +
      "Start: " + escapeHtml(a.start_name) +
      (a.anreise ? "<br>Anreise: " + escapeHtml(a.anreise) : "") +
      "</div>" +
      detailLink +
      "</div>"
    );
  }

  // Lädt ein GPX und liefert alle <trk>-Elemente als eigene Segmente zurück (statt sie zu
  // einer Linie zu verschmelzen) – so können mehrere, nicht direkt verbundene Trails in
  // einer Datei stecken (z.B. ein Trailnetz mit mehreren Routen + Zubringerwegen).
  async function ladeGpx(url) {
    try {
      var res = await fetch(url);
      if (!res.ok) return { segments: [], wpts: [] };
      var text = await res.text();
      var xml = new DOMParser().parseFromString(text, "application/xml");
      var segments = Array.prototype.slice.call(xml.querySelectorAll("trk"))
        .map(function (trkEl) {
          var nameEl = trkEl.querySelector("name");
          var pts = Array.prototype.slice.call(trkEl.querySelectorAll("trkpt")).map(function (el) {
            return [parseFloat(el.getAttribute("lat")), parseFloat(el.getAttribute("lon"))];
          });
          var typEl = trkEl.querySelector("type");
          return { name: nameEl ? nameEl.textContent : "", typ: typEl ? typEl.textContent : "", pts: pts };
        })
        .filter(function (seg) { return seg.pts.length > 1; });
      var wpts = Array.prototype.slice.call(xml.querySelectorAll("wpt")).map(function (el) {
        var nameEl = el.querySelector("name");
        return {
          lat: parseFloat(el.getAttribute("lat")),
          lon: parseFloat(el.getAttribute("lon")),
          name: nameEl ? nameEl.textContent : ""
        };
      });
      return { segments: segments, wpts: wpts };
    } catch (e) {
      console.warn("GPX konnte nicht geladen werden:", url, e);
      return { segments: [], wpts: [] };
    }
  }

  function zeigeFehler(msg) {
    var listeEl = document.getElementById("aktivitaeten-liste");
    if (listeEl) listeEl.innerHTML = '<li style="color:#b8562f;">' + msg + "</li>";
    var mapEl = document.getElementById("aktivitaeten-map");
    if (mapEl) mapEl.innerHTML = '<p style="padding:1rem;color:#b8562f;">' + msg + "</p>";
    console.error("[Karte]", msg);
  }

  function init() {
    if (typeof L === "undefined") {
      zeigeFehler("Kartenbibliothek (Leaflet) konnte nicht geladen werden – Internetverbindung oder Adblocker prüfen und Seite neu laden.");
      return;
    }
    if (!DATA.length) {
      zeigeFehler(
        "Keine Aktivitäten gefunden. Häufigste Ursache: die Collection „aktivitaeten“ wurde erst nach dem Start von " +
        "<code>jekyll serve</code> in _config.yml aktiviert – Server stoppen (Strg+C) und neu starten, dann Seite neu laden."
      );
      return;
    }

    // Ab 761px ist die Karte fullscreen mit schwebender Liste (Komoot-Style);
    // darunter bleibt es beim ursprünglichen, gestapelten Layout (Karte oben,
    // Liste darunter). Diese Grenze muss zur @media-Breakpoint in style.css
    // passen (760px).
    var desktopQuery = window.matchMedia("(min-width: 761px)");
    function istDesktopFloating() { return desktopQuery.matches; }

    // Die Kopfzeile hat keine feste Höhe (umbricht bei Bedarf) – daher wird die
    // tatsächliche Höhe gemessen und als CSS-Variable hinterlegt, bevor die
    // Karte (die sich per calc(100vh - Kopfzeile) berechnet) initialisiert wird.
    function aktualisiereHeaderHoehe() {
      var header = document.querySelector(".site-header");
      if (header) {
        document.documentElement.style.setProperty("--header-height", header.offsetHeight + "px");
      }
    }
    aktualisiereHeaderHoehe();

    // zoomControl: false + eigene Kontrolle unten rechts, da "topleft" (Standard)
    // sich mit der schwebenden Liste oben links überlappen würde.
    var map = L.map("aktivitaeten-map", { scrollWheelZoom: false, zoomControl: false });
    // Im Vollbild (ab 761px) zoomt das Scrollen die Karte; in der schmalen
    // Ansicht scrollt es weiterhin die Seite.
    var vollbildMq = window.matchMedia("(min-width: 761px)");
    function setzeScrollZoom() { if (vollbildMq.matches) map.scrollWheelZoom.enable(); else map.scrollWheelZoom.disable(); }
    setzeScrollZoom();
    if (vollbildMq.addEventListener) vollbildMq.addEventListener("change", setzeScrollZoom);
    L.control.zoom({ position: "bottomright" }).addTo(map);
    // Hintergrund (swisstopo, saisonal) und Orte/Wege kommen aus assets/js/sigerst-karte.js.
    var hintergrund = SigerstKarte.hintergrund(map, { position: "topright" });
    var orte = SigerstKarte.orte(map, window.SIGERST_KARTE, { baseurl: BASEURL });

    // Kartenfenster nicht hinter Filterleiste oder Liste öffnen: deren Fläche
    // wird beim automatischen Verschieben der Karte als Rand eingerechnet.
    map.on("popupopen", function (ev) {
      var k = map.getContainer().getBoundingClientRect();
      var oben = 10, links = 10;
      var f = document.getElementById("filter-pills");
      if (f && f.offsetParent !== null) {
        var fr = f.getBoundingClientRect();
        if (fr.bottom > k.top && fr.top < k.bottom) oben = Math.max(oben, fr.bottom - k.top + 10);
      }
      var s = document.getElementById("karte-sidebar");
      if (s && s.offsetParent !== null) {
        var sr = s.getBoundingClientRect();
        // Nur wenn die Liste seitlich über der Karte liegt (Desktop), nicht darunter (Handy).
        if (sr.right > k.left && sr.left < k.left + k.width / 2 && sr.height > k.height / 2) links = Math.max(links, sr.right - k.left + 10);
      }
      var p = ev.popup;
      p.options.autoPanPaddingTopLeft = L.point(links, oben);
      p.options.autoPanPaddingBottomRight = L.point(10, 10);
      if (p._adjustPan) p._adjustPan();
    });
    var nurOrte = false; // true bei Direktlink auf ein Thema/einen Ort: Aktivitäten ausgeblendet

    var alleMarker = [];
    var eintraege = [];
    var listeEl = document.getElementById("aktivitaeten-liste");

    // Aktuell ausgewählte Aktivität: hebt Track hervor (zuoberst + Animation)
    // und zeigt Start-/Endpunkt des Tracks als kleine Kreise.
    var aktivesEintrag = null;
    var aktiveMarker = [];
    var aktiveOutlines = [];

    function pfadElement(layer) {
      return layer.getElement ? layer.getElement() : layer._path;
    }

    // Auf Desktop schwebt die Liste über der linken Kartenhälfte – ohne
    // asymmetrisches Padding würde fitBounds Touren dort hinter der Liste
    // "verstecken". Auf Mobile (gestapeltes Layout) reicht symmetrisches Padding.
    // Sanfter, schneller Flug zur neuen Tour statt hartem Sprung.
    var RUHIG = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    function flug(bounds, opt) {
      if (RUHIG) { map.fitBounds(bounds, opt); return; }
      opt.duration = 0.7;
      map.flyToBounds(bounds, opt);
    }
    function fitBoundsMitPadding(bounds) {
      if (istDesktopFloating()) {
        flug(bounds, { paddingTopLeft: [420, 40], paddingBottomRight: [40, 40] });
      } else {
        flug(bounds, { padding: [40, 40] });
      }
    }

    // Zoomt/verschiebt die Karte so, dass die ganze Tour (alle Segmente, sonst nur
    // Startpunkt) sichtbar ist.
    function zeigeGesamteTour(eintrag) {
      if (eintrag.trkpts && eintrag.trkpts.length > 1) {
        fitBoundsMitPadding(L.latLngBounds(eintrag.trkpts));
      } else if (eintrag.data.start_koordinaten) {
        // Nur ein Punkt: nah heran, drei Stufen unter dem Maximum (19).
        if (RUHIG) map.setView(eintrag.data.start_koordinaten, 16); else map.flyTo(eintrag.data.start_koordinaten, 16, { duration: 0.7 });
      }
    }

    // Aktiviert die Hervorhebung für alle Segmente einer Aktivität: dicker/deckender,
    // fließende Dash-Animation (.track-aktiv) und eine weisse, leicht transparente
    // Aussenlinie dahinter, damit die Tour auch dort erkennbar bleibt, wo mehrere Tracks
    // übereinanderliegen. Zubringer-/Verbindungswege (istAccess) bleiben dünner als
    // die "echten" Trails, werden aber im gleichen Verhältnis hervorgehoben.
    function trackStyleAn(eintrag, outlineListe) {
      eintrag.linien.forEach(function (linie, i) {
        var istAccess = eintrag.istAccessArr[i];
        var stil = eintrag.stilArr[i];
        // Pisten und Lifte (Skigebiete): viele Linien auf engem Raum. Darum ohne weisse
        // Aussenlinie, Pisten bleiben ruhig, nur die Lifte laufen (bergwärts).
        if (stil) {
          linie.setStyle({ weight: stil.weight + 1, opacity: 1 });
          linie.bringToFront();
          if (stil.lift) {
            var liftEl = pfadElement(linie);
            if (liftEl) liftEl.classList.add("track-aktiv");
          }
          return;
        }
        var outline = L.polyline(eintrag.trkSegments[i], {
          color: "#fff",
          weight: istAccess ? 6 : 10,
          opacity: 0.85,
          interactive: false
        }).addTo(map);
        outlineListe.push(outline);
        linie.setStyle({ weight: istAccess ? 3 : 6, opacity: 1 });
        linie.bringToFront();
        var el = pfadElement(linie);
        if (el) el.classList.add("track-aktiv");
      });
    }

    // Kehrt die Hervorhebung wieder in den Normalzustand um und entfernt die Aussenlinien.
    function trackStyleAus(eintrag, outlineListe) {
      eintrag.linien.forEach(function (linie, i) {
        var istAccess = eintrag.istAccessArr[i];
        var stil = eintrag.stilArr[i];
        if (stil) linie.setStyle({ weight: stil.weight, opacity: 0.9 });
        else linie.setStyle({ weight: istAccess ? 2 : 4, opacity: istAccess ? 0.5 : 0.75 });
        var el = pfadElement(linie);
        if (el) el.classList.remove("track-aktiv");
      });
      outlineListe.forEach(function (o) { map.removeLayer(o); });
      outlineListe.length = 0;
    }

    // Start-/Ende-Kreise ergeben nur bei einem einzelnen, durchgehenden Track Sinn
    // (bei mehreren Segmenten/Trailnetzen gibt es keinen eindeutigen Start-/Endpunkt).
    function zeigeStartEndeMarker(eintrag) {
      if (eintrag.linien.length !== 1) return;
      var pts = eintrag.trkSegments[0];
      if (!pts || pts.length < 2) return;
      var start = pts[0];
      var ende = pts[pts.length - 1];
      var startMarker = L.circleMarker(start, {
        radius: 7,
        color: "#fff",
        weight: 2,
        fillColor: "#2e8b3c",
        fillOpacity: 1
      }).bindTooltip("Start", { direction: "top", offset: [0, -6] });
      var endMarker = L.circleMarker(ende, {
        radius: 7,
        color: "#fff",
        weight: 2,
        fillColor: "#b8322f",
        fillOpacity: 1
      }).bindTooltip("Ende", { direction: "top", offset: [0, -6] });
      startMarker.addTo(map);
      endMarker.addTo(map);
      startMarker.bringToFront();
      endMarker.bringToFront();
      aktiveMarker.push(startMarker, endMarker);
    }

    // Hover-Hervorhebung: identische Optik wie die aktive Tour (dicker, Dash-Animation,
    // weisse Aussenlinie, nach vorne geholt), aber nur temporär. Solange gehovert wird,
    // blendet sich eine evtl. aktive (angeklickte) Tour aus – sonst überlagern sich zwei
    // Hervorhebungen. Endet der Hover, kommt die aktive Tour zurück, ausser es wurde in
    // der Zwischenzeit eine andere Tour angeklickt (dann hat waehleAktivitaet diese
    // bereits selbst hervorgehoben, aktiveOutlines ist dann schon wieder befüllt).
    var hoverEintrag = null;
    var hoverOutlines = [];
    // Kurze Verzögerung, bevor ein Hover-Ende tatsächlich umgesetzt wird: an den
    // Rändern einer (unsichtbaren) Hit-Linie kann die Maus beim Stillhalten durch
    // minimales Zittern kurz raus- und wieder reinwandern, was ohne Debounce zu
    // einem Flackern (aktivieren/deaktivieren im Kreis) führen kann. Erst wenn
    // die Maus den Track für diese Zeitspanne wirklich verlassen hat, wird
    // deaktiviert bzw. die vorher aktive Tour wiederhergestellt.
    var hoverAusTimer = null;
    function hoverEin(eintrag) {
      if (eintrag === aktivesEintrag || !eintrag.linien.length) return;
      clearTimeout(hoverAusTimer);
      if (hoverEintrag === eintrag) return;
      if (hoverEintrag) {
        trackStyleAus(hoverEintrag, hoverOutlines);
      }
      hoverEintrag = eintrag;
      if (aktivesEintrag && aktiveOutlines.length) {
        trackStyleAus(aktivesEintrag, aktiveOutlines);
      }
      trackStyleAn(eintrag, hoverOutlines);
    }
    function hoverAus(eintrag) {
      if (eintrag === aktivesEintrag || !eintrag.linien.length) return;
      if (hoverEintrag !== eintrag) return;
      clearTimeout(hoverAusTimer);
      hoverAusTimer = setTimeout(function () {
        if (hoverEintrag !== eintrag) return;
        trackStyleAus(eintrag, hoverOutlines);
        hoverEintrag = null;
        if (aktivesEintrag && !aktiveOutlines.length) {
          trackStyleAn(aktivesEintrag, aktiveOutlines);
        }
      }, 60);
    }

    // Beim Hover eines Listeneintrags zusätzlich auf die ganze Tour zoomen.
    // Leicht verzögert (debounced), damit schnelles Drüberfahren über mehrere
    // Einträge die Karte nicht wild hin- und herspringen lässt.
    var hoverZoomTimer = null;
    function hoverEinListe(eintrag) {
      hoverEin(eintrag);
      clearTimeout(hoverZoomTimer);
      hoverZoomTimer = setTimeout(function () { zeigeGesamteTour(eintrag); }, 180);
    }
    function hoverAusListe(eintrag) {
      clearTimeout(hoverZoomTimer);
      hoverAus(eintrag);
    }

    // Scrollt den Listeneintrag in den sichtbaren Bereich der Sidebar. Der
    // scrollbare Container ist `.karte-sidebar-scroll` (nicht `.karte-sidebar`
    // selbst, das ist nur der äussere Rahmen der schwebenden Liste mit Header
    // + Footer). Element.scrollIntoView() / scrollTo({behavior:"smooth"}) /
    // requestAnimationFrame-Tweens scrollen hier nicht zuverlässig (beobachtet:
    // alles, was auf Animationsframes wartet, bleibt wirkungslos, sobald der
    // Tab kurz nicht sichtbar/fokussiert ist). Direktes Setzen von scrollTop
    // funktioniert dagegen immer synchron, daher springt der Eintrag ohne
    // Animation an die nächstgelegene sichtbare Position (analog zu block: "nearest").
    function scrolleZuEintrag(eintrag) {
      var sidebar = eintrag.li.closest(".karte-sidebar-scroll");
      if (!sidebar) return;
      var sidebarRect = sidebar.getBoundingClientRect();
      var liRect = eintrag.li.getBoundingClientRect();
      var delta = 0;
      if (liRect.top < sidebarRect.top) {
        delta = liRect.top - sidebarRect.top;
      } else if (liRect.bottom > sidebarRect.bottom) {
        delta = liRect.bottom - sidebarRect.bottom;
      }
      if (delta === 0) return;
      var ziel = Math.max(0, Math.min(sidebar.scrollHeight - sidebar.clientHeight, sidebar.scrollTop + delta));
      sidebar.scrollTop = ziel;
    }

    function waehleAktivitaet(eintrag) {
      if (aktivesEintrag === eintrag) return;

      clearTimeout(hoverAusTimer);
      if (hoverEintrag) {
        trackStyleAus(hoverEintrag, hoverOutlines);
        hoverEintrag = null;
      }

      if (aktivesEintrag) {
        aktivesEintrag.li.classList.remove("aktiv");
        trackStyleAus(aktivesEintrag, aktiveOutlines);
      }
      aktiveMarker.forEach(function (m) { map.removeLayer(m); });
      aktiveMarker = [];

      aktivesEintrag = eintrag;
      eintrag.li.classList.add("aktiv");
      scrolleZuEintrag(eintrag);
      zeigeGesamteTour(eintrag);

      if (eintrag.linien.length) {
        trackStyleAn(eintrag, aktiveOutlines);
      }
      zeigeStartEndeMarker(eintrag);
    }

    DATA.forEach(function (a) {
      var farbeKat = farbe(a.kategorie);
      var layerGroup = L.layerGroup();

      var eintrag = {
        data: a,
        layerGroup: layerGroup,
        li: null,
        linien: [],
        istAccessArr: [],
        stilArr: [],
        trkSegments: [],
        trkpts: []
      };

      if (a.start_koordinaten && a.start_koordinaten.length === 2) {
        var marker = L.circleMarker(a.start_koordinaten, {
          radius: 8,
          color: "#fff",
          weight: 2,
          fillColor: farbeKat,
          fillOpacity: 0.9
        });
        marker.on("click", function () { waehleAktivitaet(eintrag); });
        marker.on("mouseover", function () { hoverEin(eintrag); });
        marker.on("mouseout", function () { hoverAus(eintrag); });
        layerGroup.addLayer(marker);
        alleMarker.push(marker);
      }

      layerGroup.addTo(map);

      var kategorieLabel = katName(a.kategorie);
      var badges =
        '<span class="badge badge-kategorie">' + escapeHtml(kategorieLabel) + "</span>" +
        (a.schwierigkeit_wert ? '<span class="badge">' + escapeHtml(a.schwierigkeit_wert) + "</span>" : "") +
        (a.dauer_von ? '<span class="badge">' + a.dauer_von + (a.dauer_bis !== a.dauer_von ? "–" + a.dauer_bis : "") + " h</span>" : "") +
        (a.hoehenmeter ? '<span class="badge">' + a.hoehenmeter + " Hm</span>" : "") +
        (a.familienfreundlich ? '<span class="badge badge-familie">Familienfreundlich</span>' : "");

      var li = document.createElement("li");
      li.innerHTML =
        '<span class="titel">' + escapeHtml(a.title) + "</span>" +
        '<span class="meta">' + badges + "</span>" +
        detailsHtml(a);
      li.addEventListener("click", function (ev) {
        if (ev.target && ev.target.classList.contains("liste-detail-link")) return;
        waehleAktivitaet(eintrag);
      });
      li.addEventListener("mouseenter", function () { hoverEinListe(eintrag); });
      li.addEventListener("mouseleave", function () { hoverAusListe(eintrag); });
      listeEl.appendChild(li);
      eintrag.li = li;
      eintraege.push(eintrag);

      if (a.gpx) {
        ladeGpx(BASEURL + a.gpx).then(function (gpx) {
          var allePts = [];
          gpx.segments.forEach(function (seg) {
            var istAccess = /access|connector/i.test(seg.name || "");
            // Pisten und Lifte (GPX <type>) bekommen eigene Farben statt der Kategorie-Farbe.
            var stil = SigerstKarte.segStil(seg.typ);
            var linie = L.polyline(seg.pts, {
              color: stil ? stil.color : farbeKat,
              weight: stil ? stil.weight : (istAccess ? 2 : 4),
              opacity: stil ? 0.9 : (istAccess ? 0.5 : 0.75),
              dashArray: stil ? stil.dash : (istAccess ? "2 6" : null),
              interactive: false
            });
            if (seg.name && stil) linie.bindTooltip(seg.name, { sticky: true });
            // Die sichtbare Linie ist oft nur 2-4px breit – das ist mit der Maus
            // kaum präzise zu treffen. Eine unsichtbare, breitere "Hit-Linie"
            // (gleiche Punkte, opacity 0, weight 16) übernimmt Klick/Hover statt
            // der sichtbaren Linie, damit ein Klick "in der Nähe" des Tracks reicht.
            var hitLinie = L.polyline(seg.pts, {
              color: "#000",
              weight: 16,
              opacity: 0
            });
            hitLinie.on("click", function () { waehleAktivitaet(eintrag); });
            hitLinie.on("mouseover", function () { hoverEin(eintrag); });
            hitLinie.on("mouseout", function () { hoverAus(eintrag); });
            layerGroup.addLayer(linie);
            layerGroup.addLayer(hitLinie);
            eintrag.linien.push(linie);
            eintrag.istAccessArr.push(istAccess);
            eintrag.stilArr.push(stil);
            eintrag.trkSegments.push(seg.pts);
            allePts = allePts.concat(seg.pts);
          });
          eintrag.trkpts = allePts;
          // Falls die Aktivität schon aktiviert wurde, bevor der Track geladen war:
          // Hervorhebung + Kartenausschnitt nachträglich anwenden.
          if (aktivesEintrag === eintrag && eintrag.linien.length) {
            trackStyleAn(eintrag, aktiveOutlines);
            zeigeStartEndeMarker(eintrag);
            zeigeGesamteTour(eintrag);
          }
          gpx.wpts.forEach(function (w) {
            if (w.name && w.name.indexOf(a.start_name.split(",")[0].split("(")[0].trim()) === 0) return;
            var wm = L.circleMarker([w.lat, w.lon], {
              radius: 4,
              color: farbeKat,
              weight: 1,
              fillColor: "#fff",
              fillOpacity: 1
            }).bindTooltip(w.name || "");
            layerGroup.addLayer(wm);
          });
        });
      }
    });

    // Startausschnitt: die Umgebung des Hauses, nicht alle Touren der Region.
    map.setView([47.2, 9.345], 12);
    // Die Liste liegt links über der Karte: den Ausschnitt um die halbe Breite
    // der Liste nach rechts schieben, damit er in der sichtbaren Fläche zentriert ist.
    if (istDesktopFloating()) {
      var sb = document.getElementById("karte-sidebar");
      var verdeckt = sb ? sb.getBoundingClientRect().right - map.getContainer().getBoundingClientRect().left : 0;
      if (verdeckt > 0) map.panBy([-verdeckt / 2, 0], { animate: false });
    }

    // Nach Layout-Änderungen (Fenstergrösse, Wechsel Desktop/Mobile-Breakpoint)
    // muss Leaflet die Kartengrösse neu vermessen, sonst bleiben Kacheln
    // verzerrt/abgeschnitten. Ausserdem: Header kann bei Zeilenumbruch der Nav
    // seine Höhe ändern, offene Filter-Dropdowns sollen bei Resize schliessen.
    window.addEventListener("resize", function () {
      aktualisiereHeaderHoehe();
      map.invalidateSize();
      schliesseAllePills();
    });

    // Filter
    var katCheckboxen = Array.prototype.slice.call(document.querySelectorAll(".filter-kat"));
    var schwierigkeitRadios = Array.prototype.slice.call(document.querySelectorAll('input[name="schwierigkeit"]'));
    var saisonButtons = Array.prototype.slice.call(document.querySelectorAll(".saison-toggle"));
    var SAISON_MONATE = { sommer: [6, 7, 8, 9], winter: [12, 1, 2] };
    var saison = null;
    var huetteBox = document.querySelector(".filter-huette"); // Hütten: eigener Schalter unter «Allgemein»
    var nurHuetten = false; // true bei Direktlink /karte/?kategorie=huette
    // «Orte» und «Haus & Anreise» sind wie Sommer und Winter je ein eigener Modus.
    // orteModus ist das gewählte Filter-Element (.pill) oder null: dann nur dessen Orte, keine Touren.
    var orteModus = null;
    var orteKnoepfe = []; // wird weiter unten gesetzt
    // Alle Schalter eines Orte-Filters (Themen und Hütten); nichts angehakt heisst: alle zeigen.
    function orteBoxen(pill) {
      pill = pill || orteModus;
      return pill ? Array.prototype.slice.call(pill.querySelectorAll(".filter-thema, .filter-huette")) : [];
    }
    function orteKeineWahl(pill) { return !orteBoxen(pill).some(function (c) { return c.checked; }); }
    var katInfoEl = document.getElementById("kat-info");

    function anwendenFilter() {
      var aktiveKategorien = katCheckboxen.filter(function (c) { return c.checked; }).map(function (c) { return c.value; });
      var schwierigkeit = schwierigkeitRadios.filter(function (r) { return r.checked; })[0].value;

      eintraege.forEach(function (e) {
        var a = e.data;
        var sichtbar = a.kategorie === "huette"
          ? (nurOrte ? (!!orteModus && orteModus.contains(huetteBox) && (orteKeineWahl() || huetteBox.checked)) : (nurHuetten || aktiveKategorien.length === 0 || aktiveKategorien.indexOf("huette") !== -1)) // Hütten nicht zwischen eine andere gewählte Kategorie mischen
          : (!nurOrte && !nurHuetten &&
            (aktiveKategorien.length === 0 || aktiveKategorien.indexOf(a.kategorie) !== -1) &&
            (schwierigkeit === "alle" || a.schwierigkeit_einfach === schwierigkeit) &&
            (saison === null || (a.saison_monate || []).some(function (m) { return SAISON_MONATE[saison].indexOf(m) !== -1; })));

        if (sichtbar) {
          if (!map.hasLayer(e.layerGroup)) e.layerGroup.addTo(map);
          e.li.classList.remove("is-hidden");
        } else {
          if (map.hasLayer(e.layerGroup)) map.removeLayer(e.layerGroup);
          e.li.classList.add("is-hidden");
          if (aktivesEintrag === e) {
            aktiveMarker.forEach(function (m) { map.removeLayer(m); });
            aktiveMarker = [];
            aktiveOutlines.forEach(function (o) { map.removeLayer(o); });
            aktiveOutlines = [];
            aktivesEintrag = null;
          }
          if (hoverEintrag === e) {
            hoverOutlines.forEach(function (o) { map.removeLayer(o); });
            hoverOutlines = [];
            hoverEintrag = null;
          }
        }
      });

      // Genau eine Kategorie gewählt: Link auf «Gut zu wissen» der Aktivitätenseite
      var infoKat = nurHuetten ? "huette" : (aktiveKategorien.length === 1 ? aktiveKategorien[0] : null);
      var infoId = infoKat ? katInfo(infoKat) : null;
      if (katInfoEl) {
        katInfoEl.hidden = !infoId;
        katInfoEl.innerHTML = infoId
          ? '<a href="' + BASEURL + "/aktivitaeten/#info-" + infoId + '">Gut zu wissen: ' + escapeHtml(KAT[infoId].info_titel || KAT[infoId].name) + "</a>"
          : "";
      }

      aktualisierePillCounts();
    }

    // Zeigt im Pill-Button an, wie stark ein Filter vom Standard (kein Filter)
    // abweicht, z.B. "Kategorie (2)" bei 2 gewählten. Keine Auswahl = alle Kategorien.
    function aktualisierePillCounts() {
      // Anzahl Treffer pro Kategorie direkt im Filter, passend zu Saison und Schwierigkeit.
      var schw = schwierigkeitRadios.filter(function (r) { return r.checked; })[0].value;
      katCheckboxen.forEach(function (c) {
        var fs = c.closest(".filter-saison");
        var s = fs ? fs.dataset.saison : null;
        var n = eintraege.filter(function (e) {
          var a = e.data;
          return a.kategorie === c.value &&
            (schw === "alle" || a.schwierigkeit_einfach === schw) &&
            (!s || a.kategorie === "huette" || (a.saison_monate || []).some(function (m) { return SAISON_MONATE[s].indexOf(m) !== -1; }));
        }).length;
        var sp = c.parentNode.querySelector(".filter-anzahl");
        if (!sp) { sp = document.createElement("span"); sp.className = "filter-anzahl"; c.parentNode.appendChild(sp); }
        sp.textContent = " (" + n + ")";
        c.parentNode.classList.toggle("ist-leer", n === 0);
      });
      var anzahl = katCheckboxen.filter(function (c) { return c.checked; }).length;
      saisonButtons.forEach(function (b) {
        b.querySelector(".pill-count").textContent = b.dataset.saison === saison && anzahl ? "(" + anzahl + ")" : "";
      });

      var schwierigkeitCount = document.getElementById("pill-count-schwierigkeit");
      var schwierigkeit = schwierigkeitRadios.filter(function (r) { return r.checked; })[0].value;
      schwierigkeitCount.textContent = schwierigkeit === "alle" ? "" : "(" + schwierigkeit.charAt(0).toUpperCase() + schwierigkeit.slice(1) + ")";
    }

    // Filter-Pills: Klick auf einen Pill-Button öffnet/schliesst sein Dropdown;
    // dabei wird immer nur maximal ein Dropdown gleichzeitig offen gehalten.
    var pills = Array.prototype.slice.call(document.querySelectorAll(".pill"));
    function schliesseAllePills() {
      pills.forEach(function (p) { p.classList.remove("offen"); });
    }
    pills.forEach(function (pill) {
      var btn = pill.querySelector(".pill-btn");
      btn.addEventListener("click", function (ev) {
        ev.stopPropagation();
        var warOffen = pill.classList.contains("offen");
        schliesseAllePills();
        if (!warOffen) pill.classList.add("offen");
      });
      // Klicks innerhalb des Dropdowns (Checkboxen, Select) sollen es nicht
      // gleich wieder schliessen, indem sie zum document hochblubbern.
      pill.querySelector(".pill-dropdown").addEventListener("click", function (ev) {
        ev.stopPropagation();
      });
    });
    document.addEventListener("click", schliesseAllePills);
    document.addEventListener("keydown", function (ev) {
      if (ev.key === "Escape") schliesseAllePills();
    });

    // Die Kategorien sind Unterpunkte von Sommer bzw. Winter: Ein Wechsel der
    // Saison verwirft die Auswahl der anderen.
    function setzeSaison(neu) {
      saison = neu;
      nurOrte = false;
      nurHuetten = false;
      if (orteModus) orteBoxen().forEach(function (c) { c.checked = false; }); // Orte-Auswahl verwerfen
      orteModus = null;
      if (orteKnoepfe.length) { aktualisiereOrteKnopf(); anwendenThemen(); }
      document.getElementById("karte-sidebar").style.display = "";
      hintergrund.setSaison(neu);
      katCheckboxen.forEach(function (c) { c.checked = false; });
      saisonButtons.forEach(function (x) { x.setAttribute("aria-pressed", String(x.dataset.saison === saison)); });
      anwendenFilter();
    }
    katCheckboxen.forEach(function (c) { c.addEventListener("change", function () { nurHuetten = false; anwendenFilter(); }); });
    if (huetteBox) huetteBox.addEventListener("change", function () { anwendenFilter(); anwendenThemen(); });
    schwierigkeitRadios.forEach(function (r) { r.addEventListener("change", anwendenFilter); });
    saisonButtons.forEach(function (b) {
      b.addEventListener("click", function (ev) {
        // Name: Saison ein-/ausschalten. Pfeil: nur die Kategorien auf-/zuklappen.
        if (saison !== b.dataset.saison) {
          setzeSaison(b.dataset.saison);
        } else if (!ev.target.classList.contains("saison-caret")) {
          setzeSaison(null);
          schliesseAllePills();
        }
      });
    });
    Array.prototype.forEach.call(document.querySelectorAll(".saison-aus"), function (b) {
      b.addEventListener("click", function () { setzeSaison(null); schliesseAllePills(); });
    });
    aktualisierePillCounts();

    // Saison beim Öffnen passend zum aktuellen Monat vorwählen; April und November zeigen alles.
    var jetzt = new Date().getMonth() + 1;
    var start = [12, 1, 2, 3].indexOf(jetzt) !== -1 ? "winter" : (jetzt >= 5 && jetzt <= 10 ? "sommer" : null);
    if (start) setzeSaison(start); // ohne das Dropdown zu öffnen

    // Orte: Themen ein-/ausblenden; Direktlinks /karte/?thema=anreise und /karte/?ort=molok
    var themaBoxen = Array.prototype.slice.call(document.querySelectorAll(".filter-thema"));
    function anwendenThemen() {
      var alleOrte = !!orteModus && orteKeineWahl();
      themaBoxen.forEach(function (c) {
        orte.zeige(c.value, c.checked || (alleOrte && orteModus.contains(c)));
      });
      Array.prototype.forEach.call(document.querySelectorAll(".filter-orte"), function (fs) {
        var n = fs.querySelectorAll(".filter-thema:checked, .filter-huette:checked").length;
        var sp = fs.closest(".pill").querySelector(".pill-count");
        if (sp) sp.textContent = n ? "(" + n + ")" : "";
      });
    }
    themaBoxen.forEach(function (c) { c.addEventListener("change", function () { anwendenThemen(); anwendenFilter(); }); });
    // Die Orte ums Haus erscheinen erst ab Zoom 18: beim Einschalten direkt zum Haus fliegen.
    var HAUS_GRENZEN = [[47.20083, 9.37035], [47.20140, 9.37118]];
    themaBoxen.forEach(function (c) {
      if (c.value !== "haus") return;
      c.addEventListener("change", function () {
        if (c.checked && map.getZoom() < 18) flug(L.latLngBounds(HAUS_GRENZEN), { padding: [60, 60], maxZoom: 19 });
      });
    });

    // «Orte» verhält sich wie Sommer und Winter: Ein Klick zeigt nur die Orte, und zwar alle;
    // wer einzelne anhakt, sieht nur diese. Sommer und Winter sind dann abgewählt.
    orteKnoepfe = Array.prototype.slice.call(document.querySelectorAll(".orte-toggle"));
    function aktualisiereOrteKnopf() {
      orteKnoepfe.forEach(function (k) { k.setAttribute("aria-pressed", String(orteModus === k.parentNode)); });
    }
    function setzeOrteModus(pill) {
      setzeSaison(null); // verwirft auch die Auswahl eines anderen Orte-Filters
      if (pill) {
        orteModus = pill;
        nurOrte = true;
        document.getElementById("karte-sidebar").style.display = "none";
      }
      aktualisiereOrteKnopf();
      anwendenFilter();
      anwendenThemen();
      if (pill) {
        var g = orte.grenzen(themaBoxen.filter(function (c) { return pill.contains(c); }).map(function (c) { return c.value; }));
        if (g.isValid()) flug(g, { padding: [60, 60], maxZoom: 15 });
      }
    }
    orteKnoepfe.forEach(function (knopf) {
      knopf.addEventListener("click", function (ev) {
        if (orteModus !== knopf.parentNode) setzeOrteModus(knopf.parentNode);
        else if (!ev.target.classList.contains("saison-caret")) { setzeOrteModus(null); schliesseAllePills(); }
      });
    });
    var params = new URLSearchParams(window.location.search);
    var wunschThemen = (params.get("thema") || "").split(",").filter(Boolean);
    var wunschOrt = params.get("ort");
    if (wunschThemen.length || wunschOrt) {
      nurOrte = true;
      document.getElementById("karte-sidebar").style.display = "none"; // leere Liste ausblenden
      anwendenFilter();
      themaBoxen.forEach(function (c) { if (wunschThemen.indexOf(c.value) !== -1) c.checked = true; });
      anwendenThemen();
      var themaVomOrt = wunschOrt ? orte.oeffne(wunschOrt) : false;
      if (themaVomOrt) {
        themaBoxen.forEach(function (c) { if (c.value === themaVomOrt) c.checked = true; });
        anwendenThemen();
      } else {
        var grenzen = orte.grenzen(wunschThemen);
        if (wunschThemen.length === 1 && wunschThemen[0] === "haus") { map.fitBounds(HAUS_GRENZEN, { padding: [60, 60], maxZoom: 19 }); orte.aktualisiere(); }
        else if (grenzen.isValid()) map.fitBounds(grenzen, { padding: [60, 60], maxZoom: 17 });
      }
      // Direktlink auf ein Thema: derselbe Modus wie nach einem Klick auf den Filter
      var linkBox = themaBoxen.filter(function (c) { return c.checked; })[0];
      if (linkBox) {
        setzeSaison(null); // Sommer und Winter abwählen, wie nach einem Klick auf den Filter
        nurOrte = true;
        document.getElementById("karte-sidebar").style.display = "none";
        orteModus = linkBox.closest(".pill");
        aktualisiereOrteKnopf(); anwendenFilter(); anwendenThemen();
      }
    }

    // Direktlink /karte/?kategorie=wandern (Kacheln der Aktivitätenseite)
    var wunschKat = (params.get("kategorie") || "").split(",").filter(function (k) { return KAT[k]; });
    if (wunschKat.length && !nurOrte) {
      if (wunschKat[0] === "huette") {
        setzeSaison(null);
        nurHuetten = true;
        if (huetteBox) huetteBox.checked = true;
      } else {
        setzeSaison(KAT[wunschKat[0]].gruppe === "winter" ? "winter" : "sommer");
        var wunschFs = document.querySelector('.filter-saison[data-saison="' + saison + '"]');
        katCheckboxen.forEach(function (c) {
          if (wunschFs && wunschFs.contains(c) && wunschKat.indexOf(c.value) !== -1) c.checked = true;
        });
      }
      anwendenFilter();
      var wunschPts = eintraege.filter(function (e) {
        return !e.li.classList.contains("is-hidden") && e.data.start_koordinaten;
      }).map(function (e) { return e.data.start_koordinaten; });
      if (wunschPts.length) fitBoundsMitPadding(L.latLngBounds(wunschPts));
    }
  }

  try {
    if (typeof L === "undefined") {
      window.addEventListener("load", function () { setTimeout(init, 300); });
    } else {
      init();
    }
  } catch (err) {
    zeigeFehler("Beim Laden der Karte ist ein Fehler aufgetreten (Details in der Browser-Konsole, F12).");
    console.error(err);
  }
})();
</script>
{% endraw %}
