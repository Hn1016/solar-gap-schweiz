export function parseDemoData(rawText) {
  const prefix = 'window.SOLAR_GAP_DATA = ';
  const start = rawText.indexOf(prefix);
  if (start === -1) {
    throw new Error('data.js enthält keine SOLAR_GAP_DATA-Zuweisung');
  }
  const jsonText = rawText.slice(start + prefix.length).replace(/;\s*$/, '');
  return JSON.parse(jsonText);
}

export function formatMwh(value) {
  return `${Number(value || 0).toLocaleString('de-CH', { maximumFractionDigits: 1 })} MWh`;
}

export function formatPct(value) {
  return `${Number(value || 0).toLocaleString('de-CH', { maximumFractionDigits: 1 })}%`;
}

export function formatNumber(value, digits = 1) {
  return Number(value || 0).toLocaleString('de-CH', { maximumFractionDigits: digits });
}

export function wgs84ToLv95(lat, lon) {
  const phi = (lat * 3600 - 169028.66) / 10000;
  const lam = (lon * 3600 - 26782.5) / 10000;
  const E = 2600072.37 + 211455.93 * lam - 10938.51 * lam * phi - 0.36 * lam * phi * phi - 44.54 * lam * lam * lam;
  const N = 1200147.07 + 308807.95 * phi + 3745.25 * lam * lam + 76.63 * phi * phi - 194.56 * lam * lam * phi + 119.79 * phi * phi * phi;
  return { E: Math.round(E), N: Math.round(N) };
}

export function formatLv95(lat, lon) {
  const { E, N } = wgs84ToLv95(lat, lon);
  return `E ${E.toLocaleString('de-CH')} / N ${N.toLocaleString('de-CH')}`;
}

export function scoreColor(score) {
  if (score >= 75) return '#c2410c';
  if (score >= 55) return '#f0b429';
  if (score >= 35) return '#087f8c';
  return '#6b7280';
}

export function aspectColor(aspect) {
  if (['Süd', 'Südost', 'Südwest'].includes(aspect)) return '#f0b429';
  if (['Ost', 'West'].includes(aspect)) return '#087f8c';
  return '#64748b';
}

export function suitabilityColor(value) {
  const normalized = String(value || '').toLowerCase();
  if (['hervorragend', 'sehr gut'].includes(normalized)) return '#ff5a1f';
  if (normalized === 'gut') return '#f0b429';
  return '#8ea4ad';
}

export function suitabilityFromProperties(properties) {
  const text = String(properties.klasse_text || '').split('##')[0].trim();
  if (text) return text;
  const klasse = Number(properties.klasse || 0);
  if (klasse >= 5) return 'Hervorragend';
  if (klasse === 4) return 'Sehr gut';
  if (klasse === 3) return 'Gut';
  if (klasse === 2) return 'Mittel';
  return 'Gering';
}

export function aspectFromDegrees(value) {
  const deg = ((Number(value || 0) % 360) + 360) % 360;
  if (deg >= 337.5 || deg < 22.5) return 'Nord';
  if (deg < 67.5) return 'Nordost';
  if (deg < 112.5) return 'Ost';
  if (deg < 157.5) return 'Südost';
  if (deg < 202.5) return 'Süd';
  if (deg < 247.5) return 'Südwest';
  if (deg < 292.5) return 'West';
  return 'Nordwest';
}

export function numeric(value) {
  const parsed = Number(String(value ?? 0).replace(' kW', '').replace("'", '').replace(',', '.'));
  return Number.isFinite(parsed) ? parsed : 0;
}

export function distanceMeters(lat1, lon1, lat2, lon2) {
  const earthRadius = 6371000;
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos((lat1 * Math.PI) / 180) * Math.cos((lat2 * Math.PI) / 180) * Math.sin(dLon / 2) ** 2;
  return 2 * earthRadius * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

export function toLocalMeters(lat, lon, refLat) {
  return {
    x: lon * 111320 * Math.cos((refLat * Math.PI) / 180),
    y: lat * 110540,
  };
}

export function pointToSegmentDistanceMeters(lat, lon, start, end) {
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

export function lineCoordinateSequences(geometry) {
  if (!geometry) return [];
  if (geometry.type === 'LineString') return [geometry.coordinates];
  if (geometry.type === 'MultiLineString') return geometry.coordinates;
  return [];
}

export function distanceToLineGeometryMeters(lat, lon, geometry) {
  const sequences = lineCoordinateSequences(geometry);
  let nearest = Infinity;
  sequences.forEach((sequence) => {
    for (let index = 1; index < sequence.length; index += 1) {
      nearest = Math.min(nearest, pointToSegmentDistanceMeters(lat, lon, sequence[index - 1], sequence[index]));
    }
  });
  return nearest;
}

export function featureCoordinates(geometry) {
  if (!geometry) return [];
  if (geometry.type === 'Point') return [geometry.coordinates];
  if (geometry.type === 'MultiPoint') return geometry.coordinates;
  if (geometry.type === 'LineString') return geometry.coordinates;
  if (geometry.type === 'MultiLineString') return geometry.coordinates.flat();
  if (geometry.type === 'Polygon') return geometry.coordinates.flat();
  if (geometry.type === 'MultiPolygon') return geometry.coordinates.flat(2);
  return [];
}

export function geometryCenter(geometry) {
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

export function featureToGeoJson(feature) {
  if (!feature.geometry) return null;
  return {
    type: 'Feature',
    geometry: feature.geometry,
    properties: feature.properties || feature.attributes || {},
  };
}

export function apiRoofFromFeature(feature) {
  const properties = feature.properties || {};
  const [lat, lon] = geometryCenter(feature.geometry);
  const potentialKwh = numeric(properties.stromertrag);
  const area = numeric(properties.flaeche);
  const suitability = suitabilityFromProperties(properties);
  return {
    address_label: `GeoAdmin-Dach ${properties.label || feature.id || ''}`.trim(),
    municipality_id: 'Live API',
    lat,
    lon,
    area_m2: area,
    usable_area_m2: Math.round(area * 0.72 * 10) / 10,
    specific_yield_kwh_m2: area ? potentialKwh / (area * 0.72) : 0,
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
    source: 'GeoAdmin Sonnendach',
  };
}

export function nearestPointDistanceMeters(lat, lon, features) {
  return features.reduce((nearest, feature) => {
    const [pointLat, pointLon] = geometryCenter(feature.geometry);
    if (!pointLat || !pointLon) return nearest;
    return Math.min(nearest, distanceMeters(lat, lon, pointLat, pointLon));
  }, Infinity);
}

export function nearestRoadDistanceMeters(lat, lon, roadFeatures) {
  return roadFeatures.reduce((nearest, feature) => {
    const distance = distanceToLineGeometryMeters(lat, lon, feature.geometry);
    return Number.isFinite(distance) ? Math.min(nearest, distance) : nearest;
  }, Infinity);
}

export function proximityFactor(distance, maxDistance) {
  if (!Number.isFinite(distance)) return 0;
  return Math.max(0, 1 - distance / maxDistance);
}

export function hasNearbyPlant(roofFeature, plantFeatures) {
  const properties = roofFeature.properties || {};
  const egid = properties.gwr_egid ? String(properties.gwr_egid) : '';
  if (egid) {
    const sameBuilding = plantFeatures.some((plant) => String((plant.properties || {}).egid || '') === egid);
    if (sameBuilding) return true;
  }
  const [lat, lon] = geometryCenter(roofFeature.geometry);
  return nearestPointDistanceMeters(lat, lon, plantFeatures) <= 35;
}

export function visibilityCandidates(roofFeatures, plantFeatures, stopFeatures, roadFeatures) {
  return roofFeatures
    .map((feature) => ({ feature, roof: apiRoofFromFeature(feature) }))
    .filter(({ feature, roof }) => numeric((feature.properties || {}).klasse) >= 4 && roof.potential_kwh > 0)
    .filter(({ feature }) => !hasNearbyPlant(feature, plantFeatures))
    .map(({ roof }) => {
      const stopDistance = nearestPointDistanceMeters(roof.lat, roof.lon, stopFeatures);
      const roadDistance = nearestRoadDistanceMeters(roof.lat, roof.lon, roadFeatures);
      const stopFactor = proximityFactor(stopDistance, 350);
      const roadFactor = proximityFactor(roadDistance, 450);
      const score = roof.potential_kwh * (0.45 + stopFactor * 0.25 + roadFactor * 0.3);
      return { roof, stopDistance, roadDistance, score };
    })
    .sort((a, b) => b.score - a.score);
}

export function summaryFor(roofFeatures, plantFeatures) {
  const roofs = roofFeatures.map((feature) => feature.properties || {});
  const plants = plantFeatures.map((feature) => feature.properties || {});
  const highRoofs = roofs.filter((roof) => numeric(roof.klasse) >= 4);
  return {
    roof_count: roofs.length,
    high_roof_count: highRoofs.length,
    plant_count: plants.length,
    total_stromertrag_kwh: Math.round(roofs.reduce((sum, roof) => sum + numeric(roof.stromertrag), 0) * 10) / 10,
    high_stromertrag_kwh: Math.round(highRoofs.reduce((sum, roof) => sum + numeric(roof.stromertrag), 0) * 10) / 10,
    installed_power_kw: Math.round(plants.reduce((sum, plant) => sum + numeric(plant.total_power), 0) * 10) / 10,
  };
}

export function transportSummary(stopFeatures, roadFeatures) {
  return {
    stop_count: stopFeatures.length,
    road_axis_count: roadFeatures.length,
  };
}

export function googleStreetViewUrl(roof) {
  const params = new URLSearchParams({
    api: '1',
    map_action: 'pano',
    viewpoint: `${roof.lat},${roof.lon}`,
  });
  return `https://www.google.com/maps/@?${params.toString()}`;
}

export function googleMapsUrl(lat, lon) {
  return `https://www.google.com/maps/search/?api=1&query=${lat},${lon}`;
}

export async function geocodeAddress(address) {
  const params = new URLSearchParams({
    q: `${address}, Switzerland`,
    format: 'json',
    limit: 1,
  });
  const response = await fetch(`https://nominatim.openstreetmap.org/search?${params.toString()}`);
  if (!response.ok) throw new Error(`Nominatim geocoding failed: ${response.status}`);
  const results = await response.json();
  if (!results.length) throw new Error(`Adresse nicht gefunden: ${address}`);
  const result = results[0];
  return {
    lat: parseFloat(result.lat),
    lon: parseFloat(result.lon),
    name: result.display_name,
    boundingbox: {
      south: parseFloat(result.boundingbox[0]),
      north: parseFloat(result.boundingbox[1]),
      west: parseFloat(result.boundingbox[2]),
      east: parseFloat(result.boundingbox[3]),
    },
  };
}

export function getLiveBillboards(candidates) {
  if (!candidates) return [];
  return candidates
    .slice(0, 5)
    .map((candidate, index) => ({
      rank: index + 1,
      roof: candidate.roof,
      score: candidate.score,
      roadDistance: candidate.roadDistance,
      stopDistance: candidate.stopDistance,
      recommendation: index === 0 ? '🏆 Beste Position' : index < 3 ? '⭐ Sehr geeignet' : '✓ Geeignet',
      placement: `${candidate.roadDistance < 100 ? 'Direkt an Strasse' : 'Nah an Verkehrsachse'}, ${candidate.stopDistance < 150 ? 'bei ÖV-Haltestelle' : 'gutes Verbreitungsgebiet'}.`,
    }));
}