---
layout: default
title: Aktivitäten
description: Aktivitäten im Sommer und im Winter sowie Orte rund um das Ferienhaus Sigerst in Wildhaus – jede Kachel führt zur Karte
---

# Aktivitäten

Rund um das Ferienhaus Sigerst gibt es das ganze Jahr viel zu erleben. Jede Kachel öffnet die [Karte]({{ site.baseurl }}/karte/) mit genau diesen Einträgen.

{% assign kats = site.data.kategorien.kategorien %}
{% assign themen = site.data.kategorien.themen %}
{% assign orte_sichtbar = site.data.karte.orte | where_exp: "o", "o.gast != true" %}
<div id="akt-gruppen">
{% assign gruppen = "sommer,winter" | split: "," %}
{% for g in gruppen %}
<section class="akt-gruppe" data-gruppe="{{ g }}">
<h2>{{ g | capitalize }}</h2>
<div class="akt-grid">
{% for k in kats %}{% if k.gruppe == g %}{% assign n = site.aktivitaeten | where: "kategorie", k.id | size %}
<a class="akt-kachel" href="{{ site.baseurl }}/karte/?kategorie={{ k.id }}" style="--kat: {{ k.farbe }}">
  {% if k.bild %}<img src="{{ site.baseurl }}{{ k.bild }}" alt="" loading="lazy">{% else %}<span class="akt-ohne-bild" aria-hidden="true"></span>{% endif %}
  <span class="akt-text"><strong>{{ k.kachel | default: k.name }}</strong><span class="akt-anzahl">{{ n }} {% if n == 1 and k.einheit_1 %}{{ k.einheit_1 }}{% else %}{{ k.einheit }}{% endif %}</span><span class="akt-satz">{{ k.satz }}</span></span>
</a>
{% endif %}{% endfor %}
</div>
</section>
{% endfor %}
<section class="akt-gruppe" data-gruppe="allgemein">
<h2>Orte</h2>
<div class="akt-grid">
<a class="akt-kachel" href="{{ site.baseurl }}/karte/" style="--kat: #2d5a27">
  <span class="akt-ohne-bild" aria-hidden="true"></span>
  <span class="akt-text"><strong>Karte</strong><span class="akt-anzahl">alles auf einen Blick</span><span class="akt-satz">Alle Touren und Orte, mit Filter nach Saison und Schwierigkeit.</span></span>
</a>
{% for t in themen %}{% if t.gruppe == "allgemein" %}{% assign n = orte_sichtbar | where: "thema", t.id | size %}
<a class="akt-kachel" href="{{ site.baseurl }}{% if t.url %}{{ t.url }}{% else %}/karte/?thema={{ t.id }}{% endif %}" style="--kat: #a3752c">
  {% if t.bild %}<img src="{{ site.baseurl }}{{ t.bild }}" alt="" loading="lazy">{% else %}<span class="akt-ohne-bild" aria-hidden="true"></span>{% endif %}
  <span class="akt-text"><strong>{{ t.name }}</strong><span class="akt-anzahl">{{ n }} {{ t.einheit }}</span><span class="akt-satz">{{ t.satz }}</span></span>
</a>
{% endif %}{% endfor %}
{% for k in kats %}{% if k.gruppe == "allgemein" %}{% assign n = site.aktivitaeten | where: "kategorie", k.id | size %}
<a class="akt-kachel" href="{{ site.baseurl }}/karte/?kategorie={{ k.id }}" style="--kat: {{ k.farbe }}">
  {% if k.bild %}<img src="{{ site.baseurl }}{{ k.bild }}" alt="" loading="lazy">{% else %}<span class="akt-ohne-bild" aria-hidden="true"></span>{% endif %}
  <span class="akt-text"><strong>{{ k.name }}</strong><span class="akt-anzahl">{{ n }} {{ k.einheit }}</span><span class="akt-satz">{{ k.satz }}</span></span>
</a>
{% endif %}{% endfor %}
<a class="akt-kachel" href="https://toggenburg.swiss/de/aktuelles/veranstaltungskalender.html" target="_blank" rel="noopener" style="--kat: #777">
  <span class="akt-ohne-bild" aria-hidden="true"></span>
  <span class="akt-text"><strong>Veranstaltungen</strong><span class="akt-anzahl">Kalender</span><span class="akt-satz">Konzerte, Feste und Märkte bei Toggenburg Tourismus.</span></span>
</a>
</div>
</section>
</div>

## Gut zu wissen

Postauto, Skibus, myBuxi und Bergbahnen: siehe [Mobilität]({{ site.baseurl }}/mobilitaet/).

{% for k in kats %}{% if k.info %}
<section class="akt-info" id="info-{{ k.id }}">
<h3>{{ k.info_titel | default: k.name }}</h3>
{{ k.info | markdownify }}
<p class="akt-info-link"><a href="{{ site.baseurl }}/karte/?kategorie={{ k.id }}">{{ k.name }} auf der Karte</a></p>
</section>
{% endif %}{% endfor %}

<p class="akt-alt">Die bisherigen Übersichtsseiten gibt es vorläufig noch: <a href="{{ site.baseurl }}/skifahren/">Skifahren</a> · <a href="{{ site.baseurl }}/winteraktivitaeten/">Winteraktivitäten</a> · <a href="{{ site.baseurl }}/wandern-ausflugsziele/">Wandern &amp; Ausflüge</a> · <a href="{{ site.baseurl }}/mountainbike/">Mountainbike</a></p>

<p><a href="{{ site.baseurl }}/">← Zurück zur Startseite</a></p>

<script>
// Im Winter (Dezember bis März) steht der Winter zuoberst.
(function () {
  var m = new Date().getMonth() + 1;
  if ([12, 1, 2, 3].indexOf(m) === -1) return;
  var box = document.getElementById("akt-gruppen");
  var w = box && box.querySelector('[data-gruppe="winter"]');
  if (w) box.insertBefore(w, box.firstChild);
})();
</script>
