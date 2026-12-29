# Aktivitäten-Datenbank

Eine Datei pro Aktivität. Das Front Matter ist die Datenstruktur, der Body eine kurze Beschreibung.

## Schema

| Feld | Typ | Pflicht | Beschreibung |
|---|---|---|---|
| `title` | String | ✅ | Anzeigename |
| `kategorie` | Enum | ✅ | `wandern`, `klettern`, `bike`, `laufen`, `skitour`, `skifahren`, `langlauf`, `winterwanderung`, `weitere`, `baden`, `kulinarik` |
| `dauer.von` / `dauer.bis` | Zahl (h) | ✅ | Reine Aktivitätsdauer |
| `dauer.zustieg` | Zahl (h) | – | Falls relevant |
| `schwierigkeit.skala` | Enum | ✅ | `SAC-T`, `SAC-Ski`, `franzoesisch`, `S`, `keine` |
| `schwierigkeit.wert` | String | ✅ | z. B. `T3`, `3a–6b` |
| `schwierigkeit.einfach` | Enum | ✅ | `leicht`, `mittel`, `schwer` (für Filter) |
| `saison.monate` | Liste 1–12 | ✅ | Maschinenlesbar für Filter |
| `saison.hinweis` | String | – | Freitext |
| `gpx` | Pfad | – | GPX in `/assets/gpx/`, `null` falls noch keiner vorliegt |
| `gpx_quelle` | String | – | Herkunft/Qualität des Tracks (z. B. «BRouter, grob – prüfen») |
| `start.name` | String | ✅ | Ausgangspunkt |
| `start.koordinaten` | [lat, lon] | – | Fallback-Marker ohne GPX |
| `distanz_km`, `hoehenmeter` | Zahl | – | |
| `familienfreundlich` | Bool | – | |
| `anreise` | String | – | Vom Ferienhaus |
| `seite` | Pfad | – | Detailseite/-anker auf der Website |
| `links` | Liste | – | `titel` + `url` |
| `bild` | Pfad | – | Bild in `/assets/images/aktivitaeten/`, `null` falls noch keins vorliegt |
| `bild_quelle` | String | – | Herkunft/Attribution des Bildes (z. B. «Komoot-Tourenfoto, Josef Kruckenberg») |

Alle Start-Koordinaten sind über die swisstopo-API (api3.geo.admin.ch) verifiziert.

⚠️ GPX-Tracks stammen entweder aus einem echten Komoot-GPX-Export (`gpx_quelle` nennt die Tour) oder – falls kein Export möglich war – automatisch entlang des OSM-Wanderwegnetzes generiert (BRouter, Profil `hiking-mountain`) und dann **grob aufgelöst**; das ist jeweils in `gpx_quelle` vermerkt. Komoot-Exporte wurden zur Dateigrößen-Reduktion auf ca. 80–140 Punkte downgesamplet (Höhen-/Zeitangaben entfernt, nur Lat/Lon).

⚠️ **Komoot-Links:** Einige Einträge verlinken auf private Komoot-Touren („Sichtbarkeit: Nur für dich"). Diese Links funktionieren für Website-Besucher nicht, bis die Sichtbarkeit in Komoot auf „Öffentlich" oder „Follower" gestellt wird.
