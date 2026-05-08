# QGIS-Workflow für die finale Abgabe

QGIS eignet sich sehr gut für die Datenaufbereitung und Qualitätskontrolle, wird aber nicht direkt in die Web-App eingebettet. Die Web-App übernimmt die Präsentation und Interaktion, QGIS die fachliche Vorverarbeitung.

## Empfohlener Ablauf

1. GeoAdmin-Daten laden:
   - Sonnendach: `ch.bfe.solarenergie-eignung-daecher`
   - Produktionsanlagen: `ch.bfe.elektrizitaetsproduktionsanlagen`
   - Gemeindegrenzen: `ch.swisstopo.swissboundaries3d-gemeinde-flaeche.fill`
2. In QGIS auf Untersuchungsregion filtern, zum Beispiel Kanton Thurgau.
3. Dachflächen nach Eignung filtern: `hervorragend` und `sehr gut`.
4. Spatial Join zwischen PV-Anlagen und Dachflächen durchführen.
5. Dachflächen ohne PV-Anlagenpunkt als Marktlücke markieren.
6. Ergebnis als GeoJSON oder CSV exportieren und in die Python-Pipeline übernehmen.

## Warum nicht Google Street View direkt einbetten?

Google Street View erfordert für eine produktive Einbettung die Google Maps Platform, API-Key, Nutzungsbedingungen und potenziell Kosten. Für die Präsentation ist ein Link aus dem Dach-Popup sinnvoller: Er öffnet Street View an der passenden Koordinate, ohne die App von einem Google-Key abhängig zu machen.

## Warum SWISSIMAGE als Basemap?

SWISSIMAGE ist für Schweizer Dachflächen fachlich passender als eine Strassenkarte, weil die Dachform und das Gebäudeumfeld sichtbar werden. In der App ist es optional aktivierbar, damit die Analyse auch ohne Online-Kacheln sichtbar bleibt.

