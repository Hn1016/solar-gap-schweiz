let data = null;
let demoData = null;

const LAYER_SOLAR_ROOFS = "ch.bfe.solarenergie-eignung-daecher";
const LAYER_POWER_PLANTS = "ch.bfe.elektrizitaetsproduktionsanlagen";
const LAYER_PUBLIC_TRANSPORT_STOPS = "ch.bav.haltestellen-oev";
const LAYER_ROADS = "ch.swisstopo.swisstlm3d-strassen";

const state = {
  municipality: "all",
  score: 0,
  mode: "balanced",
};

const map = L.map("map", {
  attributionControl: false,
  preferCanvas: true,
  zoomControl: true,
}).setView([47.55, 9.15], 12);

const municipalityLayer = L.layerGroup().addTo(map);
const roofLayer = L.layerGroup().addTo(map);
const aspectLayer = L.layerGroup().addTo(map);
const labelLayer = L.layerGroup().addTo(map);
const apiLayer = L.layerGroup().addTo(map);
const heatmapLayer = L.layerGroup().addTo(map);
const transportLayer = L.layerGroup().addTo(map);
const hotspotLayer = L.layerGroup().addTo(map);

const municipalitySelect = document.querySelector("#municipalityFilter");
const scoreFilter = document.querySelector("#scoreFilter");
const scoreValue = document.querySelector("#scoreValue");
const modeFilter = document.querySelector("#modeFilter");
const apiStatus = document.querySelector("#apiStatus");
const loadApiDataButton = document.querySelector("#loadApiData");
const resetDemoDataButton = document.querySelector("#resetDemoData");

function formatMwh(value) {
  return `${Number(value || 0).toLocaleString("de-CH", { maximumFractionDigits: 1 })} MWh`;
}

function formatPct(value) {
  return `${Number(value || 0).toLocaleString("de-CH", { maximumFractionDigits: 1 })}%`;
}

function formatNumber(value, digits = 1) {
  return Number(value || 0).toLocaleString("de-CH", { maximumFractionDigits: digits });
}

function scoreColor(score) {
  if (score >= 75) return "#c2410c";
  if (score >= 55) return "#f0b429";
  if (score >= 35) return "#087f8c";
  return "#6b7280";
}

function aspectColor(aspect) {
  if (["Süd", "Südost", "Südwest"].includes(aspect)) return "#f0b429";
  if (["Ost", "West"].includes(aspect)) return "#087f8c";
  return "#64748b";
}

function suitabilityColor(value) {
  if (["hervorragend", "sehr gut"].includes(String(value || "").toLowerCase())) return "#ff5a1f";
  if (String(value || "").toLowerCase() === "gut") return "#f0b429";
  return "#8ea4ad";
}

function suitabilityFromProperties(properties) {
  const text = String(properties.klasse_text || "").split("##")[0].trim();
  if (text) return text;
  const klasse = Number(properties.klasse || 0);
  if (klasse >= 5) return "Hervorragend";
  if (klasse === 4) return "Sehr gut";
  if (klasse === 3) return "Gut";
  if (klasse === 2) return "Mittel";
  return "Gering";
}

function aspectFromDegrees(value) {
  const deg = ((Number(value || 0) % 360) + 360) % 360;
  if (deg >= 337.5 || deg < 22.5) return "Nord";
  if (deg < 67.5) return "Nordost";
  if (deg < 112.5) return "Ost";
  if (deg < 157.5) return "Südost";
  if (deg < 202.5) return "Süd";
  if (deg < 247.5) return "Südwest";
  if (deg < 292.5) return "West";
  return "Nordwest";
}

function numeric(value) {
  const parsed = Number(String(value ?? 0).replace(" kW", "").replace("'", "").replace(",", "."));
  return Number.isFinite(parsed) ? parsed : 0;
}

function distanceMeters(lat1, lon1, lat2, lon2) {
  const earthRadius = 6371000;
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos((lat1 * Math.PI) / 180) * Math.cos((lat2 * Math.PI) / 180) * Math.sin(dLon / 2) ** 2;
  return 2 * earthRadius * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

function toLocalMeters(lat, lon, refLat) {
  return {
    x: lon * 111320 * Math.cos((refLat * Math.PI) / 180),
    y: lat * 110540,
  };
}

function pointToSegmentDistanceMeters(lat, lon, start, end) {
  const refLat = lat;
  const point = toLocalMeters(lat, lon, refLat);
  const a = toLocalMeters(start[1], start[0], refLat);
  const b = toLocalMeters(end[1], end[0], refLat);
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  if (dx === 0 && dy === 0) return Math.hypot(point.x - a.x, point.y - a.y);
  const t = Math.max(0, Math.min(1, ((point.x - a.x) * dx + (point.y - a.y) * dy) / (dx * dx + dy * dy)));
  return Math.hypot(point.x - (a.x + t * dx), point.y - (a.y + t * dy));
}

function lineCoordinateSequences(geometry) {
  if (!geometry) return [];
  if (geometry.type === "LineString") return [geometry.coordinates];
  if (geometry.type === "MultiLineString") return geometry.coordinates;
  return [];
}

function distanceToLineGeometryMeters(lat, lon, geometry) {
  const sequences = lineCoordinateSequences(geometry);
  let nearest = Infinity;
  sequences.forEach((sequence) => {
    for (let index = 1; index < sequence.length; index += 1) {
      nearest = Math.min(nearest, pointToSegmentDistanceMeters(lat, lon, sequence[index - 1], sequence[index]));
    }
  });
  return nearest;
}

function nearestPointDistanceMeters(lat, lon, features) {
  return features.reduce((nearest, feature) => {
    const [pointLat, pointLon] = geometryCenter(feature.geometry);
    if (!pointLat || !pointLon) return nearest;
    return Math.min(nearest, distanceMeters(lat, lon, pointLat, pointLon));
  }, Infinity);
}

function nearestRoadDistanceMeters(lat, lon, roadFeatures) {
  return roadFeatures.reduce((nearest, feature) => {
    const distance = distanceToLineGeometryMeters(lat, lon, feature.geometry);
    return Number.isFinite(distance) ? Math.min(nearest, distance) : nearest;
  }, Infinity);
}

function proximityFactor(distance, maxDistance) {
  if (!Number.isFinite(distance)) return 0;
  return Math.max(0, 1 - distance / maxDistance);
}

function bringGroupToFront(group) {
  group.eachLayer((layer) => {
    if (typeof layer.bringToFront === "function") layer.bringToFront();
  });
}

function bringGroupToBack(group) {
  group.eachLayer((layer) => {
    if (typeof layer.bringToBack === "function") layer.bringToBack();
  });
}

function setApiStatus(message, isError = false) {
  apiStatus.textContent = message;
  apiStatus.classList.toggle("error", isError);
}

function parseDataAssignment(text) {
  const prefix = "window.SOLAR_GAP_DATA = ";
  const start = text.indexOf(prefix);
  if (start === -1) throw new Error("data.js enthält keine SOLAR_GAP_DATA-Zuweisung");
  const jsonText = text.slice(start + prefix.length).replace(/;\s*$/, "");
  return JSON.parse(jsonText);
}

async function loadDemoData() {
  if (window.SOLAR_GAP_DATA?.municipalities?.length) {
    return window.SOLAR_GAP_DATA;
  }
  const response = await fetch(`data.js?v=${Date.now()}`);
  if (!response.ok) throw new Error(`data.js ${response.status}`);
  return parseDataAssignment(await response.text());
}

function googleStreetViewUrl(roof) {
  const params = new URLSearchParams({
    api: "1",
    map_action: "pano",
    viewpoint: `${roof.lat},${roof.lon}`,
  });
  return `https://www.google.com/maps/@?${params.toString()}`;
}

function geoAdminProxyUrl(bounds, limit = 120) {
  const bbox = [bounds.getWest(), bounds.getSouth(), bounds.getEast(), bounds.getNorth()].join(",");
  const params = new URLSearchParams({ bbox, limit: String(limit) });
  return `/api/geoadmin?${params.toString()}`;
}

async function fetchGeoAdmin(bounds, limit = 120) {
  const response = await fetch(geoAdminProxyUrl(bounds, limit));
  if (!response.ok) throw new Error(`GeoAdmin API ${response.status}`);
  return response.json();
}

function featureToGeoJson(feature) {
  if (!feature.geometry) return null;
  return {
    type: "Feature",
    geometry: feature.geometry,
    properties: feature.properties || feature.attributes || {},
  };
}

function featureCoordinates(geometry) {
  if (!geometry) return [];
  if (geometry.type === "Point") return [geometry.coordinates];
  if (geometry.type === "MultiPoint") return geometry.coordinates;
  if (geometry.type === "LineString") return geometry.coordinates;
  if (geometry.type === "MultiLineString") return geometry.coordinates.flat();
  if (geometry.type === "Polygon") return geometry.coordinates.flat();
  if (geometry.type === "MultiPolygon") return geometry.coordinates.flat(2);
  return [];
}

function geometryCenter(geometry) {
  const coords = featureCoordinates(geometry);
  if (!coords.length) return [0, 0];
  const sums = coords.reduce(
    (acc, coord) => {
      acc.lon += Number(coord[0] || 0);
      acc.lat += Number(coord[1] || 0);
      return acc;
    },
    { lon: 0, lat: 0 },
  );
  return [sums.lat / coords.length, sums.lon / coords.length];
}

function apiRoofFromFeature(feature) {
  const properties = feature.properties || {};
  const [lat, lon] = geometryCenter(feature.geometry);
  const potentialKwh = numeric(properties.stromertrag);
  const area = numeric(properties.flaeche);
  const suitability = suitabilityFromProperties(properties);
  return {
    address_label: `GeoAdmin-Dach ${properties.label || feature.id || ""}`,
    municipality_id: "Live API",
    lat,
    lon,
    area_m2: area,
    usable_area_m2: area,
    specific_yield_kwh_m2: area ? potentialKwh / area : 0,
    potential_kwh: potentialKwh,
    potential_mwh: potentialKwh / 1000,
    suitability,
    aspect_label: aspectFromDegrees(properties.ausrichtung),
    aspect_deg: numeric(properties.ausrichtung),
    tilt_deg: numeric(properties.neigung),
    orientation_factor: Math.min(1, Math.max(0.45, numeric(properties.klasse) / 5)),
    gstrahlung: numeric(properties.gstrahlung),
    mstrahlung: numeric(properties.mstrahlung),
    winter_kwh: numeric(properties.stromertrag_winterhalbjahr),
    summer_kwh: numeric(properties.stromertrag_sommerhalbjahr),
    financial_yield_chf: numeric(properties.finanzertrag),
    heat_yield_kwh: numeric(properties.waermeertrag),
    source: "GeoAdmin Sonnendach",
  };
}

function renderApiRoofCalculation(feature) {
  const roof = apiRoofFromFeature(feature);
  renderRoofCalculation(roof);
  document.querySelector("#roofCalculation").insertAdjacentHTML(
    "beforeend",
    `
      <dl class="api-extra">
        <div><dt>Globalstrahlung</dt><dd>${formatNumber(roof.gstrahlung, 0)} kWh</dd></div>
        <div><dt>Mittlere Einstrahlung</dt><dd>${formatNumber(roof.mstrahlung, 0)} kWh/m²</dd></div>
        <div><dt>Winterhalbjahr</dt><dd>${formatNumber(roof.winter_kwh, 0)} kWh</dd></div>
        <div><dt>Sommerhalbjahr</dt><dd>${formatNumber(roof.summer_kwh, 0)} kWh</dd></div>
      </dl>
    `,
  );
}

function hasNearbyPlant(roofFeature, plantFeatures) {
  const properties = roofFeature.properties || {};
  const egid = properties.gwr_egid ? String(properties.gwr_egid) : "";
  if (egid) {
    const sameBuilding = plantFeatures.some((plant) => String((plant.properties || {}).egid || "") === egid);
    if (sameBuilding) return true;
  }
  const [lat, lon] = geometryCenter(roofFeature.geometry);
  return nearestPointDistanceMeters(lat, lon, plantFeatures) <= 35;
}

function visibilityCandidates(roofFeatures, plantFeatures, stopFeatures, roadFeatures) {
  return roofFeatures
    .map((feature) => ({ feature, roof: apiRoofFromFeature(feature) }))
    .filter(({ feature, roof }) => numeric((feature.properties || {}).klasse) >= 4 && roof.potential_kwh > 0)
    .filter(({ feature }) => !hasNearbyPlant(feature, plantFeatures))
    .map(({ feature, roof }) => {
      const stopDistance = nearestPointDistanceMeters(roof.lat, roof.lon, stopFeatures);
      const roadDistance = nearestRoadDistanceMeters(roof.lat, roof.lon, roadFeatures);
      const stopFactor = proximityFactor(stopDistance, 350);
      const roadFactor = proximityFactor(roadDistance, 450);
      const visibilityFactor = 0.55 * roadFactor + 0.45 * stopFactor;
      return {
        feature,
        roof,
        stopDistance,
        roadDistance,
        visibilityFactor,
        score: (roof.potential_kwh / 1000) * Math.max(0.08, visibilityFactor),
      };
    })
    .sort((a, b) => b.score - a.score);
}

function renderTransportFeatures(stopFeatures, roadFeatures) {
  transportLayer.clearLayers();

  L.geoJSON(roadFeatures, {
    style: {
      color: "#334155",
      weight: 3,
      opacity: 0.62,
    },
    onEachFeature: (feature, layer) => {
      const properties = feature.properties || {};
      layer.bindPopup(`<strong>Hauptverkehrsachse</strong><br>${properties.strassenname || "swissTLM3D-Strasse"}`);
    },
  }).addTo(transportLayer);

  L.geoJSON(stopFeatures, {
    pointToLayer: (feature, latlng) =>
      L.circleMarker(latlng, {
        radius: 5,
        color: "#ffffff",
        weight: 2,
        fillColor: "#2563eb",
        fillOpacity: 0.92,
      }),
    onEachFeature: (feature, layer) => {
      const properties = feature.properties || {};
      layer.bindPopup(`<strong>ÖV-Haltestelle</strong><br>${properties.bezeichnung_de || properties.haltestelle || "GeoAdmin Haltestelle"}`);
    },
  }).addTo(transportLayer);
}

function renderVisibilityHeatmap(candidates, stopFeatures, roadFeatures) {
  heatmapLayer.clearLayers();
  hotspotLayer.clearLayers();

  const maxScore = Math.max(1, ...candidates.map((candidate) => candidate.score));
  candidates.slice(0, 140).forEach((candidate) => {
    const intensity = Math.max(0.12, candidate.score / maxScore);
    L.circle([candidate.roof.lat, candidate.roof.lon], {
      radius: 70 + intensity * 190,
      stroke: false,
      fillColor: intensity > 0.66 ? "#dc2626" : intensity > 0.34 ? "#f97316" : "#facc15",
      fillOpacity: 0.16 + intensity * 0.24,
      interactive: false,
    }).addTo(heatmapLayer);
  });

  const topCandidates = candidates.slice(0, 7);
  topCandidates.forEach((candidate, index) => {
    L.circleMarker([candidate.roof.lat, candidate.roof.lon], {
      radius: 7,
      color: "#ffffff",
      weight: 2,
      fillColor: "#dc2626",
      fillOpacity: 0.96,
    })
      .bindPopup(
        `<strong>Werbe-Hotspot ${index + 1}</strong><br>
         Gap: ${formatNumber(candidate.roof.potential_kwh, 0)} kWh/Jahr<br>
         Sichtbarkeits-Score: ${formatNumber(candidate.score, 1)}<br>
         Distanz Strasse: ${formatNumber(candidate.roadDistance, 0)} m<br>
         Distanz Haltestelle: ${formatNumber(candidate.stopDistance, 0)} m`,
      )
      .addTo(hotspotLayer);
  });

  const totalGap = candidates.reduce((sum, candidate) => sum + candidate.roof.potential_kwh, 0);
  document.querySelector("#visibilityIntro").textContent =
    candidates.length > 0
      ? `${candidates.length} ungenutzte sehr gute/hervorragende GeoAdmin-Dächer im Ausschnitt; Abgleich mit ${roadFeatures.length} Strassenachsen und ${stopFeatures.length} ÖV-Haltestellen.`
      : "Im aktuellen API-Ausschnitt wurden keine geeigneten, ungenutzten Dachflächen für die Visibilitätsbewertung gefunden.";
  document.querySelector("#visibilitySource").textContent =
    `Daten: ${LAYER_SOLAR_ROOFS}, ${LAYER_POWER_PLANTS}, ${LAYER_ROADS}, ${LAYER_PUBLIC_TRANSPORT_STOPS}. Gesamt-Gap im Ausschnitt: ${formatNumber(totalGap, 0)} kWh/Jahr.`;
  document.querySelector("#visibilityTable").innerHTML = topCandidates
    .map(
      (candidate, index) => `<tr data-lat="${candidate.roof.lat}" data-lon="${candidate.roof.lon}">
        <td>${index + 1}</td>
        <td>${formatNumber(candidate.score, 1)}</td>
        <td>${formatNumber(candidate.roof.potential_kwh, 0)}</td>
        <td>${formatNumber(candidate.roadDistance, 0)} m</td>
        <td>${formatNumber(candidate.stopDistance, 0)} m</td>
      </tr>`,
    )
    .join("");

  document.querySelectorAll("#visibilityTable tr").forEach((row) => {
    row.addEventListener("click", () => {
      map.setView([Number(row.dataset.lat), Number(row.dataset.lon)], 18);
    });
  });
}

function renderApiFeatures(roofFeatures, plantFeatures, stopFeatures = [], roadFeatures = []) {
  apiLayer.clearLayers();

  const roofs = roofFeatures.map(featureToGeoJson).filter(Boolean);
  const plants = plantFeatures.map(featureToGeoJson).filter(Boolean);
  const stops = stopFeatures.map(featureToGeoJson).filter(Boolean);
  const roads = roadFeatures.map(featureToGeoJson).filter(Boolean);

  L.geoJSON(roofs, {
    style: (feature) => {
      const suitability = suitabilityFromProperties(feature.properties || {});
      return {
        color: "#17212b",
        weight: 1,
        fillColor: suitabilityColor(suitability),
        fillOpacity: ["Hervorragend", "Sehr gut"].includes(suitability) ? 0.72 : 0.42,
      };
    },
    pointToLayer: (feature, latlng) =>
      L.circleMarker(latlng, {
        radius: 5,
        color: "#7c2d12",
        weight: 1,
        fillColor: "#f0b429",
        fillOpacity: 0.8,
      }),
    onEachFeature: (feature, layer) => {
      const roof = apiRoofFromFeature(feature);
      layer.on("click", () => renderApiRoofCalculation(feature));
      layer.bindPopup(
        `<strong>${roof.address_label}</strong><br>
         Eignung: ${roof.suitability}<br>
         Sonnenseite: ${roof.aspect_label}<br>
         Dachfläche: ${formatNumber(roof.area_m2)} m²<br>
         Stromertrag: ${formatNumber(roof.potential_kwh, 0)} kWh/Jahr`,
      );
    },
  }).addTo(apiLayer);

  L.geoJSON(plants, {
    pointToLayer: (feature, latlng) =>
      L.circleMarker(latlng, {
        radius: 4,
        color: "#ffffff",
        weight: 2,
        fillColor: "#087f8c",
        fillOpacity: 0.95,
      }),
    onEachFeature: (feature, layer) => {
      layer.bindPopup(`<strong>GeoAdmin Produktionsanlage</strong><br>${LAYER_POWER_PLANTS}`);
    },
  }).addTo(apiLayer);

  renderTransportFeatures(stops, roads);
  renderVisibilityHeatmap(visibilityCandidates(roofs, plants, stops, roads), stops, roads);

  bringGroupToBack(heatmapLayer);
  bringGroupToFront(transportLayer);
  bringGroupToFront(apiLayer);
  bringGroupToFront(hotspotLayer);
}

async function loadGeoAdminData() {
  loadApiDataButton.disabled = true;
  setApiStatus("GeoAdmin API wird im aktuellen Kartenausschnitt abgefragt...");
  try {
    const bounds = map.getBounds();
    const payload = await fetchGeoAdmin(bounds, 160);
    const roofFeatures = payload.layers?.[LAYER_SOLAR_ROOFS] || [];
    const plantFeatures = payload.layers?.[LAYER_POWER_PLANTS] || [];
    const stopFeatures = payload.layers?.[LAYER_PUBLIC_TRANSPORT_STOPS] || [];
    const roadFeatures = payload.layers?.[LAYER_ROADS] || [];
    renderApiFeatures(roofFeatures, plantFeatures, stopFeatures, roadFeatures);
    const summary = payload.summary || {};
    setApiStatus(
      `GeoAdmin API via lokalem Proxy geladen: ${roofFeatures.length} Sonnendach-Dächer (${summary.high_roof_count || 0} sehr gut/hervorragend), ${plantFeatures.length} PV-Anlagen, ${roadFeatures.length} Strassenachsen, ${stopFeatures.length} ÖV-Haltestellen. Live-Ertrag im Ausschnitt: ${formatNumber(summary.high_stromertrag_kwh || 0, 0)} kWh/Jahr.`,
    );
  } catch (error) {
    setApiStatus("GeoAdmin API konnte über den lokalen Proxy nicht geladen werden. Läuft scripts/serve_app.py?", true);
  } finally {
    loadApiDataButton.disabled = false;
  }
}

function resetDemoData() {
  apiLayer.clearLayers();
  heatmapLayer.clearLayers();
  transportLayer.clearLayers();
  hotspotLayer.clearLayers();
  document.querySelector("#visibilityIntro").textContent = "GeoAdmin-Daten laden, um Gap-Heatmap und Sichtbarkeitsabgleich zu berechnen.";
  document.querySelector("#visibilitySource").textContent = "Nur GeoAdmin-Live-Daten werden für diese Heatmap verwendet.";
  document.querySelector("#visibilityTable").innerHTML = "";
  renderRoofCalculation(null);
  setApiStatus("Demo-Daten geladen. API-Abfrage nutzt den aktuellen Kartenausschnitt.");
  render();
}

function filteredMunicipalities() {
  if (!data?.municipalities) return [];
  let rows = data.municipalities.filter((row) => Number(row.market_score || 0) >= state.score);
  if (state.municipality !== "all") {
    rows = rows.filter((row) => row.municipality_id === state.municipality);
  }
  if (state.mode === "volume") {
    return rows.sort((a, b) => b.unused_potential_kwh - a.unused_potential_kwh);
  }
  if (state.mode === "efficiency") {
    return rows.sort((a, b) => b.gap_rate - a.gap_rate);
  }
  return rows.sort((a, b) => b.market_score - a.market_score);
}

function filteredRoofs(municipalityIds) {
  if (!data?.roofs) return [];
  const allowed = new Set(municipalityIds);
  return data.roofs.filter((roof) => allowed.has(roof.municipality_id));
}

function setKpis(rows) {
  const top = rows[0];
  const totals = rows.reduce(
    (acc, row) => {
      acc.unused += Number(row.unused_potential_kwh || 0);
      acc.high += Number(row.high_potential_kwh || 0);
      acc.roofs += Number(row.gap_roofs || 0);
      return acc;
    },
    { unused: 0, high: 0, roofs: 0 },
  );

  document.querySelector("#topMunicipality").textContent = top ? top.name : "-";
  document.querySelector("#unusedPotential").textContent = formatMwh(totals.unused / 1000);
  document.querySelector("#gapRate").textContent = totals.high ? formatPct((totals.unused / totals.high) * 100) : "-";
  document.querySelector("#targetRoofs").textContent = totals.roofs.toLocaleString("de-CH");
}

function renderRanking(rows) {
  document.querySelector("#rankingTable").innerHTML = rows
    .map(
      (row) => `<tr data-municipality="${row.municipality_id}">
        <td>${row.name}</td>
        <td><strong>${formatNumber(row.market_score)}</strong></td>
        <td>${formatNumber(row.unused_potential_mwh)}</td>
        <td>${formatPct(row.gap_rate_pct)}</td>
      </tr>`,
    )
    .join("");
  document.querySelector("#rankingCaption").textContent =
    rows.length > 0
      ? "Demo-Daten und API-Overlays werden als Geometrien über Koordinaten angezeigt."
      : "Keine Gemeinden im aktuellen Filter. Mindestscore senken oder Demo-Daten neu laden.";
  document.querySelectorAll("#rankingTable tr").forEach((row) => {
    row.addEventListener("click", () => {
      state.municipality = row.dataset.municipality;
      municipalitySelect.value = state.municipality;
      render();
    });
  });
}

function renderMarketingRecommendation(rows, roofs) {
  const selected =
    rows.find((row) => row.municipality_id === state.municipality) ||
    rows[0] ||
    null;
  if (!selected) {
    document.querySelector("#recommendationIntro").textContent = "Keine Empfehlung im aktuellen Filter.";
    ["#recSegment", "#recChannel", "#recPilot", "#recMessage"].forEach((selector) => {
      document.querySelector(selector).textContent = "-";
    });
    return;
  }

  const targetRoofs = roofs.filter((roof) => roof.municipality_id === selected.municipality_id);
  const topRoofs = targetRoofs
    .slice()
    .sort((a, b) => b.potential_kwh - a.potential_kwh)
    .slice(0, Math.min(60, Math.max(15, Math.round(selected.gap_roofs * 0.35))));
  const pilotCount = topRoofs.length || Math.min(40, Number(selected.gap_roofs || 0));
  const avgPotential = topRoofs.length
    ? topRoofs.reduce((sum, roof) => sum + Number(roof.potential_kwh || 0), 0) / topRoofs.length / 1000
    : Number(selected.unused_potential_mwh || 0) / Math.max(1, Number(selected.gap_roofs || 1));

  let channel = "Direct Mailing + Gemeindeberatung";
  let message = "Kosten senken und Dachpotenzial sichtbar machen";
  if (state.mode === "volume") {
    channel = "Adressierte Briefe + Installateur-Leadliste";
    message = "Hoher Solarstrom-Ertrag pro Dach";
  }
  if (state.mode === "efficiency") {
    channel = "Geo-Targeted Social Ads + Landingpage";
    message = "Sehr gute Eignung, geringe Streuverluste";
  }

  document.querySelector("#recommendationIntro").textContent =
    `${selected.name}: priorisierte Kampagne für Dächer ohne PV-Anlage mit hoher Eignung.`;
  document.querySelector("#recSegment").textContent =
    `${formatNumber(selected.gap_roofs, 0)} Target-Dächer, ${formatPct(selected.gap_rate_pct)} PV-Lücke`;
  document.querySelector("#recChannel").textContent = channel;
  document.querySelector("#recPilot").textContent =
    `${formatNumber(pilotCount, 0)} Top-Dächer, Ø ${formatNumber(avgPotential)} MWh/Jahr`;
  document.querySelector("#recMessage").textContent = message;
}

function renderRoofCalculation(roof) {
  const container = document.querySelector("#roofCalculation");
  if (!roof) {
    document.querySelector("#selectedAddress").textContent = "Dach auswählen";
    document.querySelector("#suitabilityBadge").textContent = "Eignung: -";
    document.querySelector("#pvSummary").textContent = "Solarstrom-Potenzial wird nach Dachauswahl berechnet.";
    document.querySelector("#heatSummary").textContent = "Solarwärme-Effekt wird nach Dachauswahl geschätzt.";
    container.innerHTML = `
      <h2>Sonnendach-Berechnung</h2>
      <p>Ein Dach auf der Karte anklicken, um die Ertragslogik zu sehen.</p>
    `;
    return;
  }
  const pvValueChf = Math.round(Number(roof.potential_kwh || 0) * 0.18 / 100) * 100;
  const heatSavingsPct = Math.max(8, Math.min(28, Math.round(Number(roof.orientation_factor || 0.7) * 22)));
  document.querySelector("#selectedAddress").innerHTML = `${roof.address_label}<br>${roof.municipality_id.replace("tg-", "")}`;
  document.querySelector("#suitabilityBadge").textContent = `Eignung: ${roof.suitability}`;
  document.querySelector("#pvSummary").innerHTML =
    `Entweder Solarstrom im Wert von bis zu <strong>${formatNumber(pvValueChf, 0)} Franken</strong> pro Jahr.`;
  document.querySelector("#heatSummary").innerHTML =
    `...oder Solarwärme für ungefähr <strong>${heatSavingsPct}% weniger Heizkosten</strong>.`;
  container.innerHTML = `
    <h2>Sonnendach-Berechnung</h2>
    <strong>${roof.address_label}</strong>
    <dl>
      <div><dt>Koordinate</dt><dd>${formatNumber(roof.lat, 5)}, ${formatNumber(roof.lon, 5)}</dd></div>
      <div><dt>Dachfläche</dt><dd>${formatNumber(roof.area_m2)} m²</dd></div>
      <div><dt>Nutzbare Fläche</dt><dd>${formatNumber(roof.usable_area_m2)} m²</dd></div>
      <div><dt>Sonnenseite</dt><dd>${roof.aspect_label}</dd></div>
      <div><dt>Neigung</dt><dd>${roof.tilt_deg}°</dd></div>
      <div><dt>Ertrag</dt><dd>${formatMwh(roof.potential_mwh)}</dd></div>
    </dl>
    <p class="formula">
      ${formatNumber(roof.usable_area_m2)} m² × ${formatNumber(roof.specific_yield_kwh_m2)} kWh/m²
      = ${formatNumber(roof.potential_kwh, 0)} kWh/Jahr
    </p>
  `;
}

function renderMap(rows, roofs) {
  municipalityLayer.clearLayers();
  roofLayer.clearLayers();
  aspectLayer.clearLayers();
  labelLayer.clearLayers();

  rows.forEach((row) => {
    L.polygon(row.polygon.map(([lon, lat]) => [lat, lon]), {
      color: scoreColor(row.market_score),
      weight: 2,
      fillColor: scoreColor(row.market_score),
      fillOpacity: 0.14,
    })
      .bindPopup(
        `<strong>${row.name}</strong><br>
         Score: ${formatNumber(row.market_score)}<br>
         Gap: ${formatMwh(row.unused_potential_mwh)}<br>
         Koordinate: ${formatNumber(row.center_lat, 4)}, ${formatNumber(row.center_lon, 4)}`,
      )
      .addTo(municipalityLayer);

    L.marker([row.center_lat, row.center_lon], {
      interactive: false,
      icon: L.divIcon({
        className: "map-label",
        html: `${row.name}<br>${formatNumber(row.market_score)}`,
        iconSize: [92, 34],
        iconAnchor: [46, 17],
      }),
    }).addTo(labelLayer);
  });

  roofs.forEach((roof) => {
    const color = aspectColor(roof.aspect_label);
    L.polygon(roof.roof_polygon.map(([lon, lat]) => [lat, lon]), {
      color: "#17212b",
      weight: 1,
      fillColor: color,
      fillOpacity: roof.suitability === "hervorragend" ? 0.86 : 0.68,
    })
      .on("click", () => renderRoofCalculation(roof))
      .bindPopup(
        `<strong>${roof.address_label}</strong><br>
         Eignung: ${roof.suitability}<br>
         Sonnenseite: ${roof.aspect_label}<br>
         Koordinate: ${formatNumber(roof.lat, 5)}, ${formatNumber(roof.lon, 5)}<br>
         Potenzial: ${formatMwh(roof.potential_mwh)}<br>
         <a href="${googleStreetViewUrl(roof)}" target="_blank" rel="noopener">Street View öffnen</a>`,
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

  if (roofs.length > 0) {
    const detailRoof = roofs.slice().sort((a, b) => b.potential_kwh - a.potential_kwh)[0];
    map.setView([detailRoof.lat, detailRoof.lon], 18);
    renderRoofCalculation(detailRoof);
  } else if (rows.length > 0) {
    const bounds = L.latLngBounds(rows.flatMap((row) => row.polygon.map(([lon, lat]) => [lat, lon])));
    map.fitBounds(bounds.pad(0.18));
  }

  bringGroupToFront(apiLayer);
  window.requestAnimationFrame(() => map.invalidateSize());
}

function render() {
  scoreValue.textContent = state.score;
  const rows = filteredMunicipalities();
  const roofs = filteredRoofs(rows.map((row) => row.municipality_id));
  setKpis(rows);
  renderRanking(rows);
  renderMarketingRecommendation(rows, roofs);
  renderMap(rows, roofs);
}

function populateMunicipalities() {
  municipalitySelect.innerHTML =
    '<option value="all">Alle Gemeinden</option>' +
    data.municipalities
      .slice()
      .sort((a, b) => a.name.localeCompare(b.name, "de-CH"))
      .map((row) => `<option value="${row.municipality_id}">${row.name}</option>`)
      .join("");
}

async function initialise() {
  const note = L.control({ position: "bottomleft" });
  note.onAdd = function () {
    const element = L.DomUtil.create("div", "map-note");
    element.textContent = "Schlanke Geodatenkarte: keine Rasterkacheln, nur Koordinaten, Dachflächen und API-Overlays.";
    return element;
  };
  note.addTo(map);

  const legend = L.control({ position: "bottomright" });
  legend.onAdd = function () {
    const element = L.DomUtil.create("div", "map-legend");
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

  try {
    demoData = await loadDemoData();
    data = demoData;
    populateMunicipalities();
    document.querySelector("#dataNote").textContent = data.meta.data_note;
    setApiStatus("Demo-Daten geladen. API-Abfrage nutzt den aktuellen Kartenausschnitt.");
    render();
  } catch (error) {
    setApiStatus("data.js konnte nicht geladen werden. Bitte Demo-Daten neu generieren.", true);
  }

  loadApiDataButton.addEventListener("click", loadGeoAdminData);
  resetDemoDataButton.addEventListener("click", resetDemoData);
  municipalitySelect.addEventListener("change", (event) => {
    state.municipality = event.target.value;
    render();
  });
  scoreFilter.addEventListener("input", (event) => {
    state.score = Number(event.target.value);
    render();
  });
  modeFilter.addEventListener("change", (event) => {
    state.mode = event.target.value;
    render();
  });
}

initialise();
