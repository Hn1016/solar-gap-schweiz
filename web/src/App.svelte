<script>
  import { onMount } from 'svelte';
  import L from 'leaflet';
  import demoDataRaw from '../data.js?raw';
  import {
    apiRoofFromFeature,
    aspectColor,
    featureToGeoJson,
    formatLv95,
    formatMwh,
    formatNumber,
    formatPct,
    geocodeAddress,
    getLiveBillboards,
    googleMapsUrl,
    googleStreetViewUrl,
    parseDemoData,
    scoreColor,
    suitabilityColor,
    summaryFor,
    transportSummary,
    visibilityCandidates,
  } from './lib/solar.js';

  const LAYER_SOLAR_ROOFS = 'ch.bfe.solarenergie-eignung-daecher';
  const LAYER_POWER_PLANTS = 'ch.bfe.elektrizitaetsproduktionsanlagen';
  const LAYER_PUBLIC_TRANSPORT_STOPS = 'ch.bav.haltestellen-oev';
  const LAYER_ROADS = 'ch.swisstopo.swisstlm3d-strassen';

  let data = null;
  let livePayload = null;
  let ui = null;
  let liveUi = null;
  let apiStatus = 'Schweiz-Übersicht geladen. Adresse suchen für Standort-Detailanalyse.';
  let loadingLive = false;
  let map;
  let mapReady = false;
  let refreshTimer = null;
  let liveTimer = null;
  let lastLiveExtent = '';

  let municipality = 'all';
  let score = 0;
  let mode = 'balanced';
  let liveMode = true;
  let selectedRoof = null;
  let searchQuery = '';
  let searchLoading = false;
  let searchError = '';
  let liveLocationName = '';

  const municipalityLayer = L.layerGroup();
  const roofLayer = L.layerGroup();
  const aspectLayer = L.layerGroup();
  const labelLayer = L.layerGroup();
  const apiLayer = L.layerGroup();
  const heatmapLayer = L.layerGroup();
  const transportLayer = L.layerGroup();
  const hotspotLayer = L.layerGroup();

  function setApiStatus(message) {
    apiStatus = message;
  }

  function filteredMunicipalities() {
    if (!data?.municipalities) return [];
    let rows = data.municipalities.filter((row) => Number(row.market_score || 0) >= Number(score || 0));
    if (municipality !== 'all') {
      rows = rows.filter((row) => row.municipality_id === municipality);
    }
    if (mode === 'volume') {
      return rows.slice().sort((a, b) => b.unused_potential_kwh - a.unused_potential_kwh);
    }
    if (mode === 'efficiency') {
      return rows.slice().sort((a, b) => b.gap_rate - a.gap_rate);
    }
    return rows.slice().sort((a, b) => b.market_score - a.market_score);
  }

  function filteredRoofs(municipalityIds) {
    if (!data?.roofs) return [];
    const allowed = new Set(municipalityIds);
    return data.roofs.filter((roof) => allowed.has(roof.municipality_id));
  }

function boundsToExtent(bounds) {
    return [bounds.getWest(), bounds.getSouth(), bounds.getEast(), bounds.getNorth()].join(',');
  }

  function geoAdminProxyUrl(bounds, limit = 120) {
    const params = new URLSearchParams({ bbox: boundsToExtent(bounds), limit: String(limit) });
    return `/api/geoadmin?${params.toString()}`;
  }

  async function fetchGeoAdmin(bounds, limit = 120) {
    const response = await fetch(geoAdminProxyUrl(bounds, limit));
    if (!response.ok) throw new Error(`GeoAdmin API ${response.status}`);
    return response.json();
  }

  function clearLiveLayers() {
    apiLayer.clearLayers();
    heatmapLayer.clearLayers();
    transportLayer.clearLayers();
    hotspotLayer.clearLayers();
  }

  function selectRoof(roof) {
    selectedRoof = roof;
    if (roof?.lat && roof?.lon && map) {
      map.setView([roof.lat, roof.lon], 18);
    }
  }

  function selectMunicipality(id) {
    municipality = id;
    if (!data || !map) return;
    const row = data.municipalities.find((item) => item.municipality_id === id);
    if (row) {
      const bounds = L.latLngBounds(row.polygon.map(([lon, lat]) => [lat, lon]));
      map.fitBounds(bounds.pad(0.35));
    }
  }

  function renderDemoMap(rows, roofs) {
    if (!map) return;
    municipalityLayer.clearLayers();
    roofLayer.clearLayers();
    aspectLayer.clearLayers();
    labelLayer.clearLayers();

    const selectedKey = selectedRoof ? `${selectedRoof.address_label}-${selectedRoof.lat}-${selectedRoof.lon}` : null;
    const roofKeys = new Set(roofs.map((roof) => `${roof.address_label}-${roof.lat}-${roof.lon}`));
    if (selectedKey && !roofKeys.has(selectedKey)) {
      selectedRoof = null;
    }

    rows.forEach((row) => {
      L.polygon(row.polygon.map(([lon, lat]) => [lat, lon]), {
        color: scoreColor(row.market_score),
        weight: 2,
        fillColor: scoreColor(row.market_score),
        fillOpacity: 0.14,
      })
        .bindPopup(
          `<strong>${row.name}</strong><br>Score: ${formatNumber(row.market_score)}<br>Gap: ${formatMwh(row.unused_potential_mwh)}<br>Koordinate: ${formatLv95(row.center_lat, row.center_lon)}`,
        )
        .addTo(municipalityLayer);

      L.marker([row.center_lat, row.center_lon], {
        interactive: false,
        icon: L.divIcon({
          className: 'map-label',
          html: `${row.name}<br>${formatNumber(row.market_score)}`,
          iconSize: [92, 34],
          iconAnchor: [46, 17],
        }),
      }).addTo(labelLayer);
    });

    roofs.forEach((roof) => {
      const color = aspectColor(roof.aspect_label);
      L.polygon(roof.roof_polygon.map(([lon, lat]) => [lat, lon]), {
        color: '#17212b',
        weight: 1,
        fillColor: color,
        fillOpacity: roof.suitability === 'hervorragend' ? 0.86 : 0.68,
      })
        .on('click', () => selectRoof(roof))
        .bindPopup(
          `<strong>${roof.address_label}</strong><br>Eignung: ${roof.suitability}<br>Sonnenseite: ${roof.aspect_label}<br>Koordinate: ${formatLv95(roof.lat, roof.lon)}<br>Potenzial: ${formatMwh(roof.potential_mwh)}<br><a href="${googleStreetViewUrl(roof)}" target="_blank" rel="noopener">Street View öffnen</a>`,
        )
        .addTo(roofLayer);

      const bearing = (roof.aspect_deg * Math.PI) / 180;
      L.polyline(
        [
          [roof.lat, roof.lon],
          [roof.lat + Math.cos(bearing) * 0.0001, roof.lon + Math.sin(bearing) * 0.0001],
        ],
        { color, weight: 2, opacity: 0.9 },
      ).addTo(aspectLayer);
    });

    if (!selectedRoof && roofs.length > 0) {
      selectedRoof = roofs.slice().sort((a, b) => b.potential_kwh - a.potential_kwh)[0];
      map.setView([selectedRoof.lat, selectedRoof.lon], 18);
    }

    if (municipality !== 'all') {
      const row = data.municipalities.find((item) => item.municipality_id === municipality);
      if (row) {
        const bounds = L.latLngBounds(row.polygon.map(([lon, lat]) => [lat, lon]));
        map.fitBounds(bounds.pad(0.35));
      }
    } else if (rows.length > 0 && !selectedRoof) {
      const bounds = L.latLngBounds(rows.flatMap((row) => row.polygon.map(([lon, lat]) => [lat, lon])));
      map.fitBounds(bounds.pad(0.18));
    }

    requestAnimationFrame(() => map.invalidateSize());
  }

  function renderLiveMap(ui) {
    if (!map || !ui) return;
    clearLiveLayers();

    const { roofFeatures, plantFeatures, stopFeatures, roadFeatures, candidates } = ui;

    L.geoJSON(roofFeatures, {
      style: (feature) => {
        const suitability = feature?.properties?.klasse_text || feature?.properties?.klasse || '';
        return {
          color: '#17212b',
          weight: 1,
          fillColor: suitabilityColor(suitability),
          fillOpacity: ['Hervorragend', 'Sehr gut'].includes(String(suitability).toLowerCase()) ? 0.72 : 0.42,
        };
      },
      pointToLayer: (feature, latlng) =>
        L.circleMarker(latlng, {
          radius: 5,
          color: '#7c2d12',
          weight: 1,
          fillColor: '#f0b429',
          fillOpacity: 0.8,
        }),
      onEachFeature: (feature, layer) => {
        const roof = apiRoofFromFeature(feature);
        const labelledRoof = liveLocationName ? { ...roof, address_label: liveLocationName } : roof;
        layer.on('click', () => selectRoof(labelledRoof));
        layer.bindPopup(
          `<strong>${liveLocationName || roof.address_label}</strong><br>Eignung: ${roof.suitability}<br>Sonnenseite: ${roof.aspect_label}<br>Dachfläche: ${formatNumber(roof.area_m2)} m²<br>Stromertrag: ${formatNumber(roof.potential_kwh, 0)} kWh/Jahr`,
        );
      },
    }).addTo(apiLayer);

    L.geoJSON(plantFeatures, {
      pointToLayer: (feature, latlng) =>
        L.circleMarker(latlng, {
          radius: 4,
          color: '#ffffff',
          weight: 2,
          fillColor: '#087f8c',
          fillOpacity: 0.95,
        }),
      onEachFeature: (feature, layer) => {
        layer.bindPopup('<strong>GeoAdmin Produktionsanlage</strong><br>ch.bfe.elektrizitaetsproduktionsanlagen');
      },
    }).addTo(apiLayer);

    L.geoJSON(roadFeatures, {
      style: {
        color: '#334155',
        weight: 3,
        opacity: 0.62,
      },
      onEachFeature: (feature, layer) => {
        const properties = feature.properties || {};
        layer.bindPopup(`<strong>Hauptverkehrsachse</strong><br>${properties.strassenname || 'swissTLM3D-Strasse'}`);
      },
    }).addTo(transportLayer);

    L.geoJSON(stopFeatures, {
      pointToLayer: (feature, latlng) =>
        L.circleMarker(latlng, {
          radius: 5,
          color: '#ffffff',
          weight: 2,
          fillColor: '#2563eb',
          fillOpacity: 0.92,
        }),
      onEachFeature: (feature, layer) => {
        const properties = feature.properties || {};
        layer.bindPopup(`<strong>ÖV-Haltestelle</strong><br>${properties.bezeichnung_de || properties.haltestelle || 'GeoAdmin Haltestelle'}`);
      },
    }).addTo(transportLayer);

    const maxScore = Math.max(1, ...candidates.map((candidate) => candidate.score));

    candidates.slice(0, 140).forEach((candidate) => {
      const intensity = Math.max(0.12, candidate.score / maxScore);
      L.circle([candidate.roof.lat, candidate.roof.lon], {
        radius: 70 + intensity * 190,
        stroke: false,
        fillColor: intensity > 0.66 ? '#dc2626' : intensity > 0.34 ? '#f97316' : '#facc15',
        fillOpacity: 0.16 + intensity * 0.24,
        interactive: false,
      }).addTo(heatmapLayer);
    });

    candidates.slice(0, 7).forEach((candidate, index) => {
      L.circleMarker([candidate.roof.lat, candidate.roof.lon], {
        radius: 7,
        color: '#ffffff',
        weight: 2,
        fillColor: '#dc2626',
        fillOpacity: 0.96,
      })
        .bindPopup(
          `<strong>Werbe-Hotspot ${index + 1}</strong><br>Gap: ${formatNumber(candidate.roof.potential_kwh, 0)} kWh/Jahr<br>Sichtbarkeits-Score: ${formatNumber(candidate.score, 1)}<br>Distanz Strasse: ${formatNumber(candidate.roadDistance, 0)} m<br>Distanz Haltestelle: ${formatNumber(candidate.stopDistance, 0)} m`,
        )
        .addTo(hotspotLayer);
    });

    const bestLiveRoof = candidates.length > 0
      ? candidates[0].roof
      : roofFeatures.map((f) => apiRoofFromFeature(f)).filter((r) => r.potential_kwh > 0).sort((a, b) => b.potential_kwh - a.potential_kwh)[0] || null;
    if (bestLiveRoof) {
      selectedRoof = liveLocationName
        ? { ...bestLiveRoof, address_label: liveLocationName }
        : bestLiveRoof;
    }

    if (candidates.length > 0) {
      setApiStatus(
        `GeoAdmin-Live-Daten: ${roofFeatures.length} Sonnendach-Dächer, ${plantFeatures.length} PV-Anlagen, ${roadFeatures.length} Strassenachsen, ${stopFeatures.length} ÖV-Haltestellen.`,
      );
    } else {
      setApiStatus('Im aktuellen Kartenausschnitt wurden keine geeigneten Live-Dächer gefunden.');
    }
  }

  async function refreshLiveData(force = false) {
    if (!map || !liveMode) return;
    const extent = boundsToExtent(map.getBounds());
    if (!force && extent === lastLiveExtent) return;
    lastLiveExtent = extent;
    loadingLive = true;
    try {
      const payload = await fetchGeoAdmin(map.getBounds(), 160);
      livePayload = {
        ...payload,
        summary: payload.summary || summaryFor(payload.layers?.[LAYER_SOLAR_ROOFS] || [], payload.layers?.[LAYER_POWER_PLANTS] || []),
        transport_summary:
          payload.transport_summary ||
          transportSummary(payload.layers?.[LAYER_PUBLIC_TRANSPORT_STOPS] || [], payload.layers?.[LAYER_ROADS] || []),
      };
    } catch (error) {
      setApiStatus('GeoAdmin-Live-API konnte nicht geladen werden. Läuft scripts/serve_app.py?');
      livePayload = null;
      clearLiveLayers();
    } finally {
      loadingLive = false;
    }
  }

  function scheduleLiveRefresh() {
    if (!liveMode) return;
    window.clearTimeout(refreshTimer);
    refreshTimer = window.setTimeout(() => refreshLiveData(), 450);
  }

  function computeUi(currentData, currentMunicipality, currentScore, currentMode) {
    if (!currentData?.municipalities) return null;
    const municipalitiesBase = currentData.municipalities.filter((row) => Number(row.market_score || 0) >= Number(currentScore || 0));
    let municipalities = municipalitiesBase;
    if (currentMunicipality !== 'all') {
      municipalities = municipalities.filter((row) => row.municipality_id === currentMunicipality);
    }
    if (currentMode === 'volume') {
      municipalities = municipalities.slice().sort((a, b) => b.unused_potential_kwh - a.unused_potential_kwh);
    } else if (currentMode === 'efficiency') {
      municipalities = municipalities.slice().sort((a, b) => b.gap_rate - a.gap_rate);
    } else {
      municipalities = municipalities.slice().sort((a, b) => b.market_score - a.market_score);
    }

    const municipalityIds = new Set(municipalities.map((row) => row.municipality_id));
    const roofs = (currentData.roofs || []).filter((roof) => municipalityIds.has(roof.municipality_id));
    const top = municipalities[0] || null;
    const totals = municipalities.reduce(
      (acc, row) => {
        acc.unused += Number(row.unused_potential_kwh || 0);
        acc.high += Number(row.high_potential_kwh || 0);
        acc.roofs += Number(row.gap_roofs || 0);
        return acc;
      },
      { unused: 0, high: 0, roofs: 0 },
    );

    const selectedMunicipality = municipalities.find((row) => row.municipality_id === currentMunicipality) || top || null;
    const selectedRoofs = selectedMunicipality ? roofs.filter((roof) => roof.municipality_id === selectedMunicipality.municipality_id) : [];
    const recommended = selectedMunicipality || top;
    const topRoofs = selectedMunicipality
      ? selectedRoofs
          .slice()
          .sort((a, b) => b.potential_kwh - a.potential_kwh)
          .slice(0, Math.min(60, Math.max(15, Math.round(selectedMunicipality.gap_roofs * 0.35))))
      : [];
    const pilotCount = topRoofs.length || Math.min(40, Number(recommended?.gap_roofs || 0));
    const avgPotential = topRoofs.length
      ? topRoofs.reduce((sum, roof) => sum + Number(roof.potential_kwh || 0), 0) / topRoofs.length / 1000
      : Number(recommended?.unused_potential_mwh || 0) / Math.max(1, Number(recommended?.gap_roofs || 1));

    let channel = 'Direct Mailing + Gemeindeberatung';
    let message = 'Kosten senken und Dachpotenzial sichtbar machen';
    if (currentMode === 'volume') {
      channel = 'Adressierte Briefe + Installateur-Leadliste';
      message = 'Hoher Solarstrom-Ertrag pro Dach';
    }
    if (currentMode === 'efficiency') {
      channel = 'Geo-Targeted Social Ads + Landingpage';
      message = 'Sehr gute Eignung, geringe Streuverluste';
    }

    return {
      municipalities,
      roofs,
      top,
      totals,
      selectedMunicipality,
      selectedRoofs,
      recommendation: recommended
        ? {
            intro: `${recommended.name}: priorisierte Kampagne für Dächer ohne PV-Anlage mit hoher Eignung.`,
            segment: `${formatNumber(recommended.gap_roofs, 0)} Target-Dächer, ${formatPct(recommended.gap_rate_pct)} PV-Lücke`,
            channel,
            pilot: `${formatNumber(pilotCount, 0)} Top-Dächer, Ø ${formatNumber(avgPotential)} MWh/Jahr`,
            message,
          }
        : null,
    };
  }

  function deriveLiveUi() {
    if (!livePayload) {
      liveUi = null;
      return;
    }
    const roofFeatures = (livePayload.layers?.[LAYER_SOLAR_ROOFS] || []).map(featureToGeoJson).filter(Boolean);
    const plantFeatures = (livePayload.layers?.[LAYER_POWER_PLANTS] || []).map(featureToGeoJson).filter(Boolean);
    const stopFeatures = (livePayload.layers?.[LAYER_PUBLIC_TRANSPORT_STOPS] || []).map(featureToGeoJson).filter(Boolean);
    const roadFeatures = (livePayload.layers?.[LAYER_ROADS] || []).map(featureToGeoJson).filter(Boolean);
    const candidates = visibilityCandidates(roofFeatures, plantFeatures, stopFeatures, roadFeatures);
    const totalGap = candidates.reduce((sum, c) => sum + c.roof.potential_kwh, 0);
    liveUi = {
      roofFeatures,
      plantFeatures,
      stopFeatures,
      roadFeatures,
      candidates,
      totalGap,
      summary: livePayload.summary || summaryFor(roofFeatures, plantFeatures),
      transport_summary: livePayload.transport_summary || transportSummary(stopFeatures, roadFeatures),
    };
  }

  function resetDemoData() {
    liveMode = false;
    livePayload = null;
    clearLiveLayers();
    setApiStatus('Standort-Ansicht deaktiviert. Schweiz-Übersicht aktiv.');
  }

  async function searchAddress() {
    if (!searchQuery.trim()) return;
    searchLoading = true;
    searchError = '';
    try {
      const result = await geocodeAddress(searchQuery);
      liveLocationName = result.name.split(',')[0].trim();
      if (map) {
        map.setView([result.lat, result.lon], 16);
        liveMode = true;
        await refreshLiveData(true);
        setApiStatus(`Adresse gefunden: ${result.name}`);
      }
    } catch (error) {
      searchError = error.message;
      setApiStatus(`Fehler: ${error.message}`);
    } finally {
      searchLoading = false;
    }
  }

  onMount(() => {
    data = parseDemoData(demoDataRaw);

    map = L.map('map', {
      attributionControl: false,
      preferCanvas: true,
      zoomControl: true,
    }).setView([47.55, 9.15], 12);

    municipalityLayer.addTo(map);
    roofLayer.addTo(map);
    aspectLayer.addTo(map);
    labelLayer.addTo(map);
    apiLayer.addTo(map);
    heatmapLayer.addTo(map);
    transportLayer.addTo(map);
    hotspotLayer.addTo(map);

    const note = L.control({ position: 'bottomleft' });
    note.onAdd = function () {
      const element = L.DomUtil.create('div', 'map-note');
      element.textContent = 'Svelte-UI mit reaktivem State und live nachgeladenen GeoAdmin-Overlays.';
      return element;
    };
    note.addTo(map);

    const legend = L.control({ position: 'bottomright' });
    legend.onAdd = function () {
      const element = L.DomUtil.create('div', 'map-legend');
      element.innerHTML = `
        <strong>Dach-Sonnenseite</strong>
        <span><i style="background:#f0b429"></i>Süd / Südost / Südwest</span>
        <span><i style="background:#087f8c"></i>Ost / West</span>
        <span><i style="background:#64748b"></i>Nordseite</span>
        <span><i style="background:#087f8c"></i>GeoAdmin PV-Anlage</span>
        <span><i style="background:#dc2626"></i>Gap-Heatmap / Werbe-Hotspot</span>
        <span><i style="background:#2563eb"></i>ÖV-Haltestelle</span>
      `;
      return element;
    };
    legend.addTo(map);

    map.on('moveend', scheduleLiveRefresh);
    mapReady = true;

    ui = computeUi(data, municipality, score, mode);
    selectedRoof = null;
    renderDemoMap(ui?.municipalities || [], ui?.roofs || []);

    if (liveMode) {
      refreshLiveData(true);
      liveTimer = window.setInterval(() => refreshLiveData(), 30000);
    }

    return () => {
      window.clearTimeout(refreshTimer);
      if (liveTimer) window.clearInterval(liveTimer);
      map?.remove();
    };
  });

  $: ui = data ? computeUi(data, municipality, score, mode) : null;

  $: if (mapReady && ui) {
    renderDemoMap(ui.municipalities, ui.roofs);
  }

  $: if (livePayload) {
    deriveLiveUi();
  } else {
    liveUi = null;
  }

  $: if (mapReady && liveUi) {
    renderLiveMap(liveUi);
  }
</script>

<svelte:head>
  <title>SolarGap Schweiz</title>
  <meta
    name="description"
    content="Interaktive Identifikation von Gemeinden mit hohem ungenutztem PV-Potenzial und live angebundenen GeoAdmin-Daten."
  />
</svelte:head>

<header class="app-header">
  <div>
    <p class="eyebrow">Geomarketing Solar</p>
    <h1>SolarGap Schweiz</h1>
    <p class="subtitle">
      Reaktive Svelte-UI mit Live-GeoAdmin-Daten, stabiler Kartenkapselung und Filterung nach Gemeinde, Score und Kampagnenmodus.
    </p>
  </div>
</header>

<main>
  <section class="control-band">
    <label>
      Adresse / Ort
      <div style="display: flex; gap: 6px;">
        <input
          bind:value={searchQuery}
          type="text"
          placeholder="Zürich, Bern, etc."
          on:keydown={(e) => e.key === 'Enter' && searchAddress()}
          disabled={searchLoading}
        />
        <button type="button" on:click={searchAddress} disabled={searchLoading || !searchQuery.trim()}>
          {searchLoading ? '…' : '🔍'}
        </button>
      </div>
      {#if searchError}
        <span style="color: var(--red); font-size: 12px;">{searchError}</span>
      {/if}
    </label>

    <label>
      Gemeinde
      <select bind:value={municipality} on:change={(event) => selectMunicipality(event.currentTarget.value)}>
        <option value="all">Alle Gemeinden</option>
        {#if data}
          {#each data.municipalities.slice().sort((a, b) => a.name.localeCompare(b.name, 'de-CH')) as row}
            <option value={row.municipality_id}>{row.name}</option>
          {/each}
        {/if}
      </select>
    </label>

    <label>
      Mindestscore
      <input bind:value={score} type="range" min="0" max="100" step="5" />
      <span>{score}</span>
    </label>

    <label>
      Marketing-Modus
      <select bind:value={mode}>
        <option value="balanced">Balanced Campaign</option>
        <option value="volume">Max. kWh-Volumen</option>
        <option value="efficiency">Hohe Trefferquote</option>
      </select>
    </label>

    <label class="live-toggle">
      Live APIs
      <input bind:checked={liveMode} type="checkbox" />
      <span>{loadingLive ? 'lädt…' : liveMode ? 'aktiv' : 'aus'}</span>
    </label>
  </section>

  <section class="api-band">
    <div>
      <strong>GeoAdmin API</strong>
      <span class:error={apiStatus.toLowerCase().includes('nicht')}>{apiStatus}</span>
    </div>
    <button type="button" on:click={() => refreshLiveData(true)}>Live-Daten neu laden</button>
    <button type="button" on:click={resetDemoData}>Schweiz-Übersicht</button>
  </section>

  <section class="workspace">
    <div class="map-panel">
      <div id="map"></div>
      <div class="map-links">
        <a href="https://map.geo.admin.ch/?lang=de&topic=energie&bgLayer=ch.swisstopo.swissimage&layers=ch.bfe.solarenergie-eignung-daecher" target="_blank" rel="noopener">Vollbild auf map.geo.admin.ch</a>
        <span>|</span>
        <a href="https://map.geo.admin.ch/?lang=de&topic=energie&layers=ch.bfe.solarenergie-eignung-daecher" target="_blank" rel="noopener">Problem melden</a>
      </div>
    </div>

    <aside class="sonnen-panel">
      <h2>{selectedRoof?.address_label || 'Dach auswählen'}</h2>
      <div class="suitability-badge" style={`background:${suitabilityColor(selectedRoof?.suitability || '')}`}>Eignung: {selectedRoof?.suitability || '-'}</div>

      <div class="result-card">
        {#if selectedRoof}
          Solarstrom-Potenzial: <strong>{formatMwh(selectedRoof.potential_mwh)}</strong>
        {:else}
          Solarstrom-Potenzial wird nach Dachauswahl berechnet.
        {/if}
      </div>

      <div class="result-card">
        {#if selectedRoof}
          Solarwärme-Effekt: <strong>{Math.max(8, Math.min(28, Math.round(Number(selectedRoof.orientation_factor || 0.7) * 22)))}% weniger Heizkosten</strong>
        {:else}
          Solarwärme-Effekt wird nach Dachauswahl geschätzt.
        {/if}
      </div>

      <div class="roof-calculation">
        <h2>Sonnendach-Berechnung</h2>
        {#if selectedRoof}
          <strong>{selectedRoof.address_label}</strong>
          <dl>
            <div><dt>Koordinate (LV95)</dt><dd>{formatLv95(selectedRoof.lat, selectedRoof.lon)}</dd></div>
            <div><dt>Dachfläche</dt><dd>{formatNumber(selectedRoof.area_m2)} m²</dd></div>
            <div><dt>Nutzbare Fläche</dt><dd>{formatNumber(selectedRoof.usable_area_m2)} m²</dd></div>
            <div><dt>Sonnenseite</dt><dd>{selectedRoof.aspect_label}</dd></div>
            <div><dt>Neigung</dt><dd>{selectedRoof.tilt_deg}°</dd></div>
            <div><dt>Ertrag</dt><dd>{formatMwh(selectedRoof.potential_mwh)}</dd></div>
          </dl>
          <p class="formula">
            {formatNumber(selectedRoof.usable_area_m2)} m² × {formatNumber(selectedRoof.specific_yield_kwh_m2)} kWh/m² = {formatNumber(selectedRoof.potential_kwh, 0)} kWh/Jahr
          </p>
        {:else}
          <p>Ein Dach auf der Karte anklicken, um die Ertragslogik zu sehen.</p>
        {/if}
      </div>
    </aside>
  </section>

  <section class="kpi-grid" aria-label="Kennzahlen">
    <article>
      <span>Top-Gemeinde</span>
      <strong>{ui?.top?.name || '-'}</strong>
    </article>
    <article>
      <span>Ungenutztes Potenzial</span>
      <strong>{ui?.top ? formatMwh(ui.top.unused_potential_mwh) : '-'}</strong>
    </article>
    <article>
      <span>PV-Lücke</span>
      <strong>{ui?.top ? formatPct(ui.top.gap_rate_pct) : '-'}</strong>
    </article>
    <article>
      <span>Target-Dächer</span>
      <strong>{ui?.top ? formatNumber(ui.top.gap_roofs, 0) : '-'}</strong>
    </article>
  </section>

  <section class="market-section">
    <div class="ranking-panel">
      <div>
        <h2>Gemeinde-Ranking</h2>
        <p>{ui?.municipalities?.length ? 'Reactive Svelte rendering mit Live-Refresh und stabilen Layer-Updates.' : 'Keine Gemeinden geladen.'}</p>
      </div>
      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Gemeinde</th>
              <th>Score</th>
              <th>MWh Gap</th>
              <th>PV-Lücke</th>
            </tr>
          </thead>
          <tbody>
            {#each ui?.municipalities || [] as row}
              <tr on:click={() => selectMunicipality(row.municipality_id)}>
                <td>{row.name}</td>
                <td><strong>{formatNumber(row.market_score)}</strong></td>
                <td>{formatNumber(row.unused_potential_mwh)}</td>
                <td>{formatPct(row.gap_rate_pct)}</td>
              </tr>
            {:else}
              <tr><td colspan="4">Keine Gemeinden im aktuellen Filter.</td></tr>
            {/each}
          </tbody>
        </table>
      </div>
    </div>

    <div class="recommendation-panel">
      <div>
        <h2>Marketing-Empfehlung</h2>
        <p>{ui?.recommendation?.intro || 'Wähle eine Gemeinde im Ranking oder im Filter.'}</p>
      </div>
      <div class="recommendation-grid">
        <article>
          <span>Zielsegment</span>
          <strong>{ui?.recommendation?.segment || '-'}</strong>
        </article>
        <article>
          <span>Kanal</span>
          <strong>{ui?.recommendation?.channel || '-'}</strong>
        </article>
        <article>
          <span>Pilotumfang</span>
          <strong>{ui?.recommendation?.pilot || '-'}</strong>
        </article>
        <article>
          <span>Botschaft</span>
          <strong>{ui?.recommendation?.message || '-'}</strong>
        </article>
      </div>
    </div>

    <div class="visibility-panel">
      <div>
        <h2>Visibilitäts-Heatmap</h2>
        <p>
          {#if liveUi}
            {liveUi.candidates.length} ungenutzte sehr gute/hervorragende GeoAdmin-Dächer im Ausschnitt; Abgleich mit {liveUi.transport_summary.road_axis_count} Strassenachsen und {liveUi.transport_summary.stop_count} ÖV-Haltestellen.
          {:else}
            GeoAdmin-Daten laden, um Gap-Heatmap und Sichtbarkeitsabgleich zu berechnen.
          {/if}
        </p>
      </div>
      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Rang</th>
              <th>Score</th>
              <th>Gap kWh</th>
              <th>Strasse</th>
              <th>Haltestelle</th>
            </tr>
          </thead>
          <tbody>
            {#each liveUi?.candidates?.slice(0, 10) || [] as candidate, index}
              <tr on:click={() => selectRoof(candidate.roof)}>
                <td>{index + 1}</td>
                <td>{formatNumber(candidate.score, 1)}</td>
                <td>{formatNumber(candidate.roof.potential_kwh, 0)}</td>
                <td>{formatNumber(candidate.roadDistance, 0)} m</td>
                <td>{formatNumber(candidate.stopDistance, 0)} m</td>
              </tr>
            {:else}
              <tr><td colspan="5">Keine Live-Kandidaten verfügbar.</td></tr>
            {/each}
          </tbody>
        </table>
      </div>
      <p class="source-note">
        {#if liveUi}
          Daten: {LAYER_SOLAR_ROOFS}, {LAYER_POWER_PLANTS}, {LAYER_ROADS}, {LAYER_PUBLIC_TRANSPORT_STOPS}. Gesamt-Gap im Ausschnitt: {formatNumber(liveUi.totalGap || 0, 0)} kWh/Jahr.
        {:else}
          Nur GeoAdmin-Live-Daten werden für diese Heatmap verwendet.
        {/if}
      </p>
    </div>

    <div class="billboard-panel">
      <div>
        <h2>🎯 Werbetafel Hotspots</h2>
        <p>
          {#if liveUi && liveUi.candidates.length > 0}
            Top-Positionen für Aussenwerbung basierend auf ungenutztem Solarertrags-Potenzial, Verkehrsnähe und ÖV-Erreichbarkeit.
          {:else}
            Laden Sie Live-Daten für eine Adresse, um ideale Werbetafel-Positionen zu identifizieren.
          {/if}
        </p>
      </div>
      <div class="billboard-grid">
        {#each getLiveBillboards(liveUi?.candidates || []) as hotspot}
          <article class="billboard-card" class:top={hotspot.rank === 1}>
            <div class="billboard-header">
              <span class="billboard-rank">{hotspot.recommendation}</span>
              <strong>Platz {hotspot.rank}</strong>
            </div>
            <dl class="billboard-details">
              <div><dt>Sichtbarkeits-Score</dt><dd>{formatNumber(hotspot.score, 1)}</dd></div>
              <div><dt>Gap-Potenzial</dt><dd>{formatNumber(hotspot.roof.potential_kwh, 0)} kWh</dd></div>
              <div><dt>Zu Strasse</dt><dd>{formatNumber(hotspot.roadDistance, 0)} m</dd></div>
              <div><dt>Zu ÖV</dt><dd>{formatNumber(hotspot.stopDistance, 0)} m</dd></div>
            </dl>
            <p class="billboard-placement">{hotspot.placement}</p>
            <div class="billboard-links">
              <a href={googleMapsUrl(hotspot.roof.lat, hotspot.roof.lon)} target="_blank" rel="noopener" title="In Google Maps anschauen">
                📍 {formatLv95(hotspot.roof.lat, hotspot.roof.lon)}
              </a>
              <button type="button" on:click={() => selectRoof(hotspot.roof)}>Karte zoomen</button>
            </div>
          </article>
        {:else}
          <article class="billboard-card">
            <p style="text-align: center; color: var(--muted);">Keine Kandidaten verfügbar.</p>
          </article>
        {/each}
      </div>
    </div>
  </section>

  <section class="method-band">
    <article>
      <h2>Methodik</h2>
      <p>
        Sehr gute und hervorragende Dächer ohne registrierte PV-Anlage gelten als Marktlücke. Die App aggregiert das ungenutzte kWh-Potenzial auf Gemeindeebene und priorisiert Gemeinden mit einem gewichteten Marketing-Score.
      </p>
    </article>
    <article>
      <h2>Business Value</h2>
      <p>
        Der Output kann als Kampagnenliste für Direct Mailings, lokale Energieberatungen, geografisch eingeschränkte Social Ads oder sichtbare Aussenwerbung nahe Verkehrsachsen und ÖV-Haltestellen genutzt werden.
      </p>
    </article>
    <article>
      <h2>Datenstatus</h2>
      <p>{data?.meta?.data_note || 'Demo- und Live-Daten werden getrennt geladen.'}</p>
    </article>
  </section>
</main>