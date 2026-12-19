// Queries Geoapify's Places API — same underlying OpenStreetMap data as
// before, but served through Geoapify's own reliable infrastructure
// instead of free public Overpass mirrors (which is what was causing
// 2-minute hangs and failed fetches). Free tier: 3,000 requests/day, no
// credit card required. Category keys are verified against
// https://apidocs.geoapify.com/docs/places/#categories — not guessed.
//
// Works both client-side (SpinWidget, browser) and server-side (build-time
// area stats in getStaticProps) since it's just a plain fetch() call.
const API_KEY = process.env.NEXT_PUBLIC_GEOAPIFY_API_KEY;
const BASE_URL = "https://api.geoapify.com/v2/places";
const TIMEOUT_MS = 9000;

function haversineKm(lat1, lng1, lat2, lng2) {
  const R = 6371;
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLng = ((lng2 - lng1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLng / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

function buildUrl({ lat, lng, radiusMeters, categories, limit }) {
  const params = new URLSearchParams({
    categories: categories.join(","),
    filter: `circle:${lng},${lat},${radiusMeters}`, // Geoapify wants lon,lat order — easy to get backwards
    limit: String(limit || 100),
    apiKey: API_KEY,
  });
  return `${BASE_URL}?${params.toString()}`;
}

async function fetchWithTimeout(url, timeoutMs) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(url, { signal: controller.signal });
    if (!res.ok) throw new Error(`Geoapify request failed: ${res.status}`);
    return await res.json();
  } finally {
    clearTimeout(timer);
  }
}

// Normalizes a raw Geoapify GeoJSON feature into the flat venue shape the
// rest of the app expects (spin.js / reasoning.js / VenueCard.js are
// unchanged from the Overpass version — same field names).
function normalizeFeature(feature) {
  const p = feature.properties || {};
  if (typeof p.name !== "string" || !p.name.trim()) return null; // an unnamed listing isn't useful for a "surprise me" pick

  const lat = feature.geometry?.coordinates?.[1];
  const lng = feature.geometry?.coordinates?.[0];

  return {
    id: p.place_id,
    name: p.name.trim(),
    lat,
    lng,
    address: typeof p.address_line2 === "string" ? p.address_line2 : typeof p.formatted === "string" ? p.formatted : null,
    cuisine: typeof p.catering?.cuisine === "string" ? p.catering.cuisine : null,
    openingHours: p.opening_hours || null,
    outdoorSeating: p.outdoor_seating === true || p.catering?.outdoor_seating === true,
    wheelchair: p.wheelchair === "yes" || p.wheelchair === true,
    categories: p.categories || [],
    rawProperties: p,
  };
}

export async function fetchVenues({ lat, lng, radiusMeters, categories, limit }) {
  if (!API_KEY) {
    throw new Error(
      "Missing Geoapify API key — set NEXT_PUBLIC_GEOAPIFY_API_KEY in your environment."
    );
  }
  const url = buildUrl({ lat, lng, radiusMeters, categories, limit });
  const data = await fetchWithTimeout(url, TIMEOUT_MS);
  const venues = (data.features || [])
    .map(normalizeFeature)
    .filter(Boolean)
    .map((v) => ({ ...v, distanceKm: haversineKm(lat, lng, v.lat, v.lng) }));
  return venues;
}

// Build-time helper: fetches live Geoapify venues ONCE per page and returns
// both honest aggregate stats and up to 8 lean, well-mapped sample venues so
// Googlebot and visitors immediately see real local spots in the HTML.
// Fails soft (returns null) so a flaky API call never breaks the build.
function cleanCuisineLabel(raw) {
  if (typeof raw !== "string" || !raw) return null;
  const first = raw.split(";")[0]?.trim().replace(/_/g, " ");
  if (!first) return null;
  return first.replace(/\b\w/g, (ch) => ch.toUpperCase());
}

function venueCompletenessScore(v) {
  let score = 0;
  if (v.address) score += 2;
  if (v.cuisine) score += 2;
  if (v.openingHours) score += 2;
  if (v.outdoorSeating) score += 1;
  if (v.wheelchair) score += 1;
  return score;
}

export async function fetchAreaSnapshot({ lat, lng, radiusMeters, categories, sampleLimit = 8 }) {
  if (!API_KEY) return null;
  const url = buildUrl({ lat, lng, radiusMeters, categories, limit: 100 });

  let data = null;
  for (let attempt = 0; attempt < 2; attempt++) {
    try {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), 5000);
      try {
        const res = await fetch(url, { signal: controller.signal });
        if (res.status === 429 && attempt === 0) {
          await new Promise((r) => setTimeout(r, 350 + Math.random() * 400));
          continue;
        }
        if (!res.ok) return null;
        data = await res.json();
        break;
      } finally {
        clearTimeout(timer);
      }
    } catch {
      if (attempt === 1) return null;
    }
  }

  if (!data) return null;

  const venues = (data.features || [])
    .map(normalizeFeature)
    .filter(Boolean)
    .map((v) => ({ ...v, distanceKm: haversineKm(lat, lng, v.lat, v.lng) }));

  if (!venues.length) return null;

  const withOutdoor = venues.filter((v) => v.outdoorSeating).length;
  const withWheelchair = venues.filter((v) => v.wheelchair).length;
  const halfRadiusKm = radiusMeters / 1000 / 2;
  const withinHalfRadius = venues.filter((v) => v.distanceKm <= halfRadiusKm).length;

  const cuisineCounts = {};
  venues.forEach((v) => {
    if (!v.cuisine) return;
    v.cuisine.split(";").forEach((c) => {
      const clean = c.trim().replace(/_/g, " ");
      if (!clean) return;
      cuisineCounts[clean] = (cuisineCounts[clean] || 0) + 1;
    });
  });
  const topCuisines = Object.entries(cuisineCounts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 2)
    .map(([name]) => name);

  // Deduplicate by name and prefer the most completely mapped, closest spots
  const seenNames = new Set();
  const sampleVenues = [...venues]
    .sort((a, b) => {
      const diff = venueCompletenessScore(b) - venueCompletenessScore(a);
      return diff !== 0 ? diff : a.distanceKm - b.distanceKm;
    })
    .filter((v) => {
      if (typeof v.name !== "string") return false;
      const key = v.name.trim().toLowerCase();
      if (!key || seenNames.has(key)) return false;
      seenNames.add(key);
      return true;
    })
    .slice(0, sampleLimit)
    .map((v) => ({
      id: v.id,
      name: v.name,
      address: v.address || null,
      cuisine: cleanCuisineLabel(v.cuisine),
      distanceKm: Math.round(v.distanceKm * 10) / 10,
      outdoorSeating: Boolean(v.outdoorSeating),
      wheelchair: Boolean(v.wheelchair),
    }));

  return {
    stats: {
      count: venues.length,
      outdoorPct: Math.round((withOutdoor / venues.length) * 100),
      wheelchairPct: Math.round((withWheelchair / venues.length) * 100),
      closePct: Math.round((withinHalfRadius / venues.length) * 100),
      halfRadiusKm,
      topCuisines,
    },
    sampleVenues,
  };
}

export async function fetchAreaStats({ lat, lng, radiusMeters, categories }) {
  const snapshot = await fetchAreaSnapshot({ lat, lng, radiusMeters, categories, sampleLimit: 0 });
  return snapshot ? snapshot.stats : null;
}

// Turns real Geoapify stats into a sentence — every number here is real
// and traceable to the actual fetch; nothing is invented. Template choice
// is deterministic (hashed from city+occasion) so pages read consistently.
function hashString(s) {
  let h = 0;
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0;
  return h;
}

const STAT_TEMPLATES = [
  ({ count, label, radiusKm, city, centerPhrase }) =>
    `${count} ${label} ${count === 1 ? "is" : "are"} currently mapped within ${radiusKm}km of ${centerPhrase} ${city}.`,
  ({ count, label, radiusKm, city }) =>
    `${city} has ${count} mapped ${label} within ${radiusKm}km.`,
  ({ count, label, radiusKm, city }) =>
    `Within ${radiusKm}km of ${city}, there ${count === 1 ? "is" : "are"} ${count} mapped ${label}.`,
];

export function buildStatSentence(city, occasion, stats, nounOverride) {
  const label = nounOverride || occasion.name.toLowerCase();
  const radiusKm = occasion.radiusMeters / 1000;
  const centerPhrase = city.country === "UK" ? "central" : "downtown";

  if (!stats || stats.count === 0) {
    return `SpinPlate pulls live ${label} from OpenStreetMap around ${city.name} — spin to see what's actually mapped nearby.`;
  }

  const templateIndex = hashString(`${city.slug}:${occasion.slug}`) % STAT_TEMPLATES.length;
  let sentence = STAT_TEMPLATES[templateIndex]({
    count: stats.count,
    label,
    radiusKm,
    city: city.name,
    centerPhrase,
  });

  if (stats.outdoorPct > 0) {
    sentence += ` About ${stats.outdoorPct}% list outdoor seating.`;
  }
  if (stats.closePct >= 40) {
    sentence += ` ${stats.closePct}% of those are within ${stats.halfRadiusKm}km — genuinely close, not just technically in range.`;
  }
  if (stats.wheelchairPct >= 20) {
    sentence += ` ${stats.wheelchairPct}% are tagged wheelchair accessible.`;
  }
  if (stats.topCuisines.length) {
    sentence += ` The most common cuisine${stats.topCuisines.length > 1 ? "s" : ""} mapped ${
      stats.topCuisines.length > 1 ? "are" : "is"
    } ${stats.topCuisines.join(" and ")}.`;
  }

  return sentence;
}
