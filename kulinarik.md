---
layout: default
title: Kulinarik
description: Restaurants, Cafés, Bar und Einkaufen rund um das Ferienhaus Sigerst in Wildhaus
---

# Kulinarik

Essen, trinken und einkaufen in Wildhaus, Unterwasser und Alt St. Johann. Die Links führen zur Karte. Im Fenster jedes Ortes findet ihr die Route und den Eintrag auf Google Maps – prüft dort die Öffnungszeiten, bevor ihr losgeht.

{% include karte-klein.html thema="kulinarik,einkaufen" %}


{% assign gruppen = "Wildhaus|Unterwasser|Alt St. Johann|Berggasthäuser|Bar|Einkaufen & Entsorgen" | split: "|" %}
{% for g in gruppen %}
## {{ g }}

<div class="lokal-grid">
{% for o in site.data.karte.orte %}{% if o.gruppe == g %}
<div class="lokal-karte">
{% if o.bild %}<a href="{{ site.baseurl }}/karte/?ort={{ o.id }}"><img src="{{ site.baseurl }}{{ o.bild }}" alt="{{ o.name | escape }}" loading="lazy"></a>{% endif %}
<div class="lokal-text">
<h3><a href="{{ site.baseurl }}/karte/?ort={{ o.id }}">{{ o.name }}</a></h3>
{% if o.text %}<p>{{ o.text }}</p>{% endif %}
<p class="lokal-links"><a href="{{ site.baseurl }}/karte/?ort={{ o.id }}">Karte</a>{% if o.website %} · <a href="{{ o.website }}" target="_blank" rel="noopener">Website</a>{% endif %}{% if o.web %} · <a href="{{ o.web }}" target="_blank" rel="noopener">Google Maps</a>{% endif %}{% if o.id == "brueggli" %} · <a href="https://www.wundo.ch/artikel/eine-besondere-freude-ehepaar-hofstetter-fuehrt-eine-besenbeiz/" target="_blank" rel="noopener">Bericht im W&amp;O</a>{% endif %}{% if o.link %} · <a href="{{ site.baseurl }}{{ o.link }}">Mehr dazu</a>{% endif %}</p>
</div>
</div>
{% endif %}{% endfor %}
</div>
{% endfor %}

[Aktivitäten]({{ site.baseurl }}/aktivitaeten/) · [Anreise]({{ site.baseurl }}/anreise/)
