# SolarGap Schweiz

Web-App und Python-Pipeline für eine Geomarketing-Analyse zum ungenutzten Solarpotenzial auf Gemeindeebene.

**Forschungsfrage:** Wo ist das Delta zwischen theoretisch möglichem und aktuell realisiertem Solarausbau auf Gemeindeebene am grössten?

## Projektidee

SolarGap kombiniert Solarpotenzial-Daten von Dachflächen mit bestehenden Photovoltaik-Anlagen. Daraus entsteht ein priorisiertes Ranking von Gemeinden, in denen Marketingmassnahmen für Solaranlagen besonders attraktiv sind.

Der Business Value liegt in weniger Streuverlusten: Energieversorger, Installationsbetriebe oder Gemeinden können Direct Mailings, Beratungsaktionen oder Geo-Targeting-Kampagnen dort starten, wo viele geeignete Dächer noch keine Anlage haben.

## Datenquellen

Die App ist mit Demo-Daten sofort lauffähig. Für die finale Arbeit sollten diese Quellen über GeoAdmin oder data.geo.admin.ch ersetzt werden:

| Zweck | Offizielle Quelle | Layer |
| --- | --- | --- |
| Dachpotenzial | Bundesamt für Energie, Sonnendach | `ch.bfe.solarenergie-eignung-daecher` |
| Bestehende Produktionsanlagen | Bundesamt für Energie / Pronovo | `ch.bfe.elektrizitaetsproduktionsanlagen` |
| Gemeindegrenzen | swisstopo / BFS | `ch.swisstopo.swissboundaries3d-gemeinde-flaeche.fill` |
| Hauptverkehrsachsen | swisstopo swissTLM3D | `ch.swisstopo.swisstlm3d-strassen` |
| ÖV-Haltestellen | Bundesamt für Verkehr BAV | `ch.bav.haltestellen-oev` |

Quellen für Dokumentation und Slides:

- GeoAdmin API: https://docs.geo.admin.ch/
- Sonnendach-Layer: https://api3.geo.admin.ch/rest/services/api/MapServer/ch.bfe.solarenergie-eignung-daecher/legend
- Produktionsanlagen-Layer: https://api3.geo.admin.ch/rest/services/api/MapServer/ch.bfe.elektrizitaetsproduktionsanlagen/legend
- Gemeindegrenzen-Layer: https://api3.geo.admin.ch/rest/services/api/MapServer/ch.swisstopo.swissboundaries3d-gemeinde-flaeche.fill/legend
- Strassenachsen-Layer: https://api3.geo.admin.ch/rest/services/api/MapServer/ch.swisstopo.swisstlm3d-strassen/legend
- ÖV-Haltestellen-Layer: https://api3.geo.admin.ch/rest/services/api/MapServer/ch.bav.haltestellen-oev/legend

## Methodik

1. Daten laden: Dachflächen, PV-Anlagen und Gemeindegrenzen.
2. Vorverarbeitung: Region einschränken, CRS vereinheitlichen, unvollständige Zeilen entfernen.
3. Spatial Join: PV-Anlagenpunkte werden Dachpolygonen zugeordnet.
4. Sonnendach-ähnliche Berechnung: nutzbare Modulfläche, Sonnenseite, Dachneigung und spezifischer Ertrag werden je Dach ausgewiesen.
5. Gap-Definition: Dächer mit Eignung `sehr gut` oder `hervorragend` ohne PV-Anlage gelten als Marktlücke.
6. Aggregation: ungenutztes Potenzial, PV-Durchdringung und Gap-Rate werden pro Gemeinde berechnet.
7. Scoring: Gemeinden werden nach ungenutztem Potenzial, Gap-Rate und Dichte der Zieldächer priorisiert.
8. Visibilitäts-Heatmap: GeoAdmin-Dächer mit hoher Eignung und ohne nahe PV-Anlage werden nach ungenutztem kWh-Ertrag gewichtet. Der Score wird mit der Nähe zu swissTLM3D-Strassenachsen und BAV-ÖV-Haltestellen kombiniert, um sichtbare Werbestandorte zu priorisieren.

## Repository-Struktur

```text
.
├── data/demo/                  # deterministische Demo-Daten
├── docs/                       # Präsentations- und Projektmaterial
├── notebooks/                  # Notebook-Gerüst für Methodik und Abgabe
├── scripts/build_demo_dataset.py
├── scripts/serve_app.py        # lokaler Webserver mit GeoAdmin-Proxy
├── src/solar_gap/              # wiederverwendbarer Python-Analysecode
├── tests/                      # Unit Tests für die Kernlogik
└── web/                        # statische Web-App
```

## Setup

```bash
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
cd web
npm install
```

## Frontend entwickeln

```bash
cd web
npm run dev
```

Die Vite-Entwicklungsansicht läuft standardmässig unter http://127.0.0.1:5173/ und proxy't Live-API-Aufrufe an den lokalen Python-Server.

## Demo-Daten bauen

```bash
python3 scripts/build_demo_dataset.py
```

## GeoAdmin API-Extract laden

Die Web-App fragt GeoAdmin über einen lokalen Proxy ab. Dadurch bleiben Browser-CORS und instabile Kartenkacheln aus der Kernlogik heraus; geladen werden echte GeoAdmin-Features aus dem aktuellen Kartenausschnitt.

```bash
python3 scripts/serve_app.py --host 127.0.0.1 --port 8000
```

Nach einem Build von `web/` läuft die App unter:

```text
http://127.0.0.1:8000/
```

Für reproduzierbare Notebooks kann derselbe Schritt als Datei gespeichert werden:

```bash
python3 scripts/fetch_geoadmin_extract.py --bbox 8.95,47.44,9.03,47.49 --output data/raw/geoadmin_sirnach.json
```

Die BBox ist in WGS84 angegeben: `west,south,east,north`.

Die App nutzt externe CDN-Dateien für Leaflet. Für die Präsentation sollte deshalb eine Internetverbindung vorhanden sein oder Leaflet lokal vendored werden.

## Tests

```bash
python3 -m unittest discover -s tests
```

## Bewertungsrelevante Stärken

- Saubere Trennung zwischen Datenpipeline, Analyse und UI.
- Reproduzierbare Demo-Daten für Video und Live-Demo.
- Offizielle Schweizer Open-Data-Layer sind dokumentiert und im GeoAdmin-Client vorbereitet.
- Forschungsfrage, Hypothesen und Business Value sind direkt in Methodik und Visualisierung übersetzt.
- Zusätzliche Visibilitätsanalyse verknüpft Solar-Gap, Hauptverkehrsachsen und ÖV-Haltestellen ausschliesslich mit GeoAdmin-Daten.
- Tests prüfen die wichtigste Logik: Marktlücken-Erkennung, Aggregation und Ranking.

## Nächste Ausbaustufe

- Einen Kanton oder mehrere Gemeinden via GeoAdmin/STAC laden und in `data/raw/` cachen.
- Spatial Join mit echten Dachpolygonen und PV-Punkten in einem Notebook dokumentieren.
- QGIS für Datenkontrolle und Export verwenden, siehe `docs/qgis_workflow.md`.
- Kampagnenexport als CSV mit Top-Dächern je Gemeinde ergänzen.
- Slideset als PPT/PDF mit Screenshots, Ranking, Methodikdiagramm und Quellen finalisieren.
