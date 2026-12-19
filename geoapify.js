// Queries Geoapify's Places API — same underlying OpenStreetMap data as
// before, but served through Geoapify's own reliable infrastructure
// instead of free public Overpass mirrors. Free tier: 3,000 requests/day,
// no credit card required. Category keys are verified against
// https://apidocs.geoapify.com/docs/places/#categories — not guessed.
//
// Works both client-side (SpinWidget, browser) and server-side (build-time
// & ISR area stats in getStaticProps).
const API_KEY = process.env.NEXT_PUBLIC_GEOAPIFY_API_KEY;
const BASE_URL = "https://api.geoapify.com/v2/places";
const TIMEOUT_MS = 9000;

export const HIDE_CUISINE_SUMMARY_SLUGS = new Set([
  "happy-hour",
  "bars",
  "breweries",
  "coffee",
  "bakeries",
  "dessert-ice-cream",
]);

const NOISY_CUISINE_TOKENS = new Set([
  "regional",
  "local",
  "yes",
  "no",
  "unknown",
  "other",
  "various",
  "takeaway",
  "fast food",
  "fast_food",
  "restaurant",
  "bar",
  "pub",
  "cafe",
  "coffee shop",
  "coffee_shop",
  "coffee",
  "bakery",
  "ice cream",
  "ice_cream",
  "dessert",
  "food",
  "diner",
  "international",
  "sandwich",
  "fish and chips",
  "fish_and_chips",
  "burger",
  "chicken",
  "kebab",
  "breakfast",
  "brunch",
  "lunch",
  "dinner",
]);

const CHAIN_NAME_REGEX =
  /\b(mcdonald'?s|burger king|subway|kfc|wendy'?s|taco bell|domino'?s|pizza hut|starbucks|dunkin'?|tim hortons|popeyes|chipotle|greggs|nando'?s|five guys|panera|panda express|sonic drive-in|arby'?s|jack in the box|dairy queen|jimmy john'?s|papa john'?s|costa coffee|pret a manger|caffe nero|wetherspoon|sainsbury'?s|tesco|hungry jack'?s|red rooster|oporto|zambrero|guzman y gomez|gloria jean'?s|muffin break|supermac'?s|insomnia coffee|hell pizza|burgerfuel|st pierre'?s)\b/i;

const DATE_NIGHT_CUISINES = /italian|french|japanese|steak|seafood|bistro|wine|tapas|mediterranean|thai|indian|korean|spanish|greek|vietnamese|sushi|oyster|argentinian|brazilian|lebanese|persian/i;
const QUICK_OR_CASUAL_CUISINES = /burger|fast[_\s]food|sandwich|kebab|chicken|hot[_\s]dog|donut|doughnut|wings/i;
const FAMILY_CUISINES = /pizza|italian|american|mexican|chinese|bbq|barbecue|greek|tex[-_\s]mex|family|diner/i;
const LUNCH_CUISINES = /sandwich|deli|salad|sushi|ramen|mexican|vietnamese|thai|mediterranean|wrap|bagel|pho|poke|noodle|taco/i;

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
    filter: `circle:${lng},${lat},${radiusMeters}`, // Geoapify wants lon,lat order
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

function sanitizeSafeUrl(raw) {
  if (typeof raw !== "string" || !raw.trim()) return null;
  try {
    const parsed = new URL(raw.trim());
    if (parsed.protocol === "http:" || parsed.protocol === "https:") {
      return parsed.href;
    }
    return null;
  } catch {
    return null;
  }
}

function extractNeighborhood(p) {
  const candidate = p.suburb || p.district || p.neighbourhood || p.neighborhood || null;
  if (typeof candidate !== "string") return null;
  const trimmed = candidate.trim();
  if (!trimmed || trimmed.length > 40) return null;
  if (
    /\b(ward|electoral|census|tract|precinct|division)\b/i.test(trimmed) ||
    /\bED\b/.test(trimmed) ||
    /\b(19|20)\d{2}\b/.test(trimmed)
  ) {
    return null;
  }
  return trimmed;
}

function cleanOpeningHours(raw) {
  if (typeof raw !== "string") return null;
  const trimmed = raw.trim().replace(/\s+/g, " ");
  if (!trimmed || trimmed.length > 100) return null;
  return trimmed;
}

function normalizeFeature(feature) {
  const p = feature.properties || {};
  if (typeof p.name !== "string" || !p.name.trim()) return null;

  const lat = feature.geometry?.coordinates?.[1];
  const lng = feature.geometry?.coordinates?.[0];
  const website = sanitizeSafeUrl(p.website || p.contact?.website || p.datasource?.raw?.website);

  return {
    id: p.place_id,
    name: p.name.trim(),
    lat,
    lng,
    address:
      typeof p.address_line2 === "string"
        ? p.address_line2
        : typeof p.formatted === "string"
        ? p.formatted
        : null,
    neighborhood: extractNeighborhood(p),
    cuisine: typeof p.catering?.cuisine === "string" ? p.catering.cuisine : null,
    openingHours: cleanOpeningHours(p.opening_hours),
    website,
    outdoorSeating: p.outdoor_seating === true || p.catering?.outdoor_seating === true,
    wheelchair: p.wheelchair === "yes" || p.wheelchair === true,
    categories: Array.isArray(p.categories) ? p.categories : [],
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
  return (data.features || [])
    .map(normalizeFeature)
    .filter(Boolean)
    .map((v) => ({ ...v, distanceKm: haversineKm(lat, lng, v.lat, v.lng) }));
}

function cleanCuisineLabel(raw) {
  if (typeof raw !== "string" || !raw) return null;
  const parts = raw
    .split(";")
    .map((c) => c.trim().replace(/_/g, " "))
    .filter((c) => c && c.toLowerCase() !== "yes" && c.toLowerCase() !== "no" && c.toLowerCase() !== "regional");
  if (!parts.length) return null;
  return parts[0].replace(/\b\w/g, (ch) => ch.toUpperCase());
}

function venueCompletenessScore(v) {
  let score = 0;
  if (v.address) score += 2;
  if (v.neighborhood) score += 1;
  if (v.cuisine) score += 2;
  if (v.openingHours) score += 2;
  if (v.website) score += 2;
  if (v.outdoorSeating) score += 1;
  if (v.wheelchair) score += 1;
  return score;
}

// Differentiates sample showcases across overlapping Geoapify queries
// (e.g. date-night vs family-dinner, happy-hour vs bars) and de-ranks
// big fast-food chains on quick-bite pages so local spots appear first.
function occasionAffinityScore(v, occasionSlug) {
  let bonus = venueCompletenessScore(v);
  const name = v.name || "";
  const cuisine = v.cuisine || "";
  const cats = Array.isArray(v.categories) ? v.categories.join(" ") : "";
  const isChain = CHAIN_NAME_REGEX.test(name);

  if (isChain) {
    bonus -= occasionSlug === "food-trucks" ? 6 : 4;
  }

  switch (occasionSlug) {
    case "date-night":
      if (DATE_NIGHT_CUISINES.test(cuisine)) bonus += 4;
      if (QUICK_OR_CASUAL_CUISINES.test(cuisine)) bonus -= 3;
      if (v.website) bonus += 1;
      break;
    case "family-dinner":
      if (FAMILY_CUISINES.test(cuisine)) bonus += 3;
      if (v.wheelchair) bonus += 2;
      if (v.outdoorSeating) bonus += 1;
      if (/\b(wine bar|cocktail|lounge|speakeasy|nightclub)\b/i.test(name)) bonus -= 3;
      break;
    case "happy-hour":
      if (/\b(bar|cocktail|wine|lounge|taproom|craft|social)\b/i.test(name) || cats.includes("catering.bar")) {
        bonus += 3;
      }
      if (v.outdoorSeating) bonus += 1;
      if (v.openingHours) bonus += 1;
      break;
    case "bars":
      if (/\b(pub|tavern|ale|inn|biergarten|brewery|arms|tap)\b/i.test(name) || cats.includes("catering.pub") || cats.includes("biergarten")) {
        bonus += 3;
      }
      if (/\b(hotel|lounge)\b/i.test(name)) bonus -= 1;
      break;
    case "lunch":
      if (v.distanceKm <= 1.5) bonus += 2;
      if (LUNCH_CUISINES.test(cuisine)) bonus += 3;
      break;
    case "food-trucks":
      if (/\b(truck|cart|stall|market|street|taco|bistro|stand|kiosk|shack|kitchen)\b/i.test(name)) {
        bonus += 4;
      }
      break;
    default:
      break;
  }

  return bonus;
}

export async function fetchAreaSnapshot({
  lat,
  lng,
  radiusMeters,
  categories,
  sampleLimit = 8,
  occasionSlug = null,
}) {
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
  const withHours = venues.filter((v) => v.openingHours).length;
  const halfRadiusKm = radiusMeters / 1000 / 2;
  const withinHalfRadius = venues.filter((v) => v.distanceKm <= halfRadiusKm).length;

  // Clean cuisine counts — suppress noisy/generic OSM tags and skip
  // cuisine summaries on drink/pub/coffee/bakery/dessert pages.
  let topCuisines = [];
  if (!HIDE_CUISINE_SUMMARY_SLUGS.has(occasionSlug)) {
    const cuisineCounts = {};
    venues.forEach((v) => {
      if (!v.cuisine) return;
      v.cuisine.split(";").forEach((c) => {
        const clean = c.trim().replace(/_/g, " ").toLowerCase();
        if (!clean || NOISY_CUISINE_TOKENS.has(clean)) return;
        cuisineCounts[clean] = (cuisineCounts[clean] || 0) + 1;
      });
    });
    topCuisines = Object.entries(cuisineCounts)
      .filter(([, count]) => count >= 2)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 2)
      .map(([name]) => name);
  }

  // Extract real top neighborhoods/districts from Geoapify features.
  const hoodCounts = {};
  venues.forEach((v) => {
    if (!v.neighborhood) return;
    hoodCounts[v.neighborhood] = (hoodCounts[v.neighborhood] || 0) + 1;
  });
  const topNeighborhoods = Object.entries(hoodCounts)
    .filter(([, count]) => count >= 2)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 3)
    .map(([name]) => name);

  // Deduplicate by name and score with occasion-specific affinity so
  // overlapping pages surface genuinely distinct sample spots.
  const seenNames = new Set();
  const sampleVenues = [...venues]
    .sort((a, b) => {
      const diff = occasionAffinityScore(b, occasionSlug) - occasionAffinityScore(a, occasionSlug);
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
      neighborhood: v.neighborhood || null,
      cuisine: cleanCuisineLabel(v.cuisine),
      openingHours: v.openingHours || null,
      website: v.website || null,
      lat: Number.isFinite(v.lat) ? Math.round(v.lat * 100000) / 100000 : null,
      lng: Number.isFinite(v.lng) ? Math.round(v.lng * 100000) / 100000 : null,
      distanceKm: Math.round(v.distanceKm * 10) / 10,
      outdoorSeating: Boolean(v.outdoorSeating),
      wheelchair: Boolean(v.wheelchair),
    }));

  return {
    stats: {
      count: venues.length,
      capped: venues.length >= 100,
      outdoorPct: Math.round((withOutdoor / venues.length) * 100),
      wheelchairPct: Math.round((withWheelchair / venues.length) * 100),
      hoursPct: Math.round((withHours / venues.length) * 100),
      closePct: Math.round((withinHalfRadius / venues.length) * 100),
      halfRadiusKm,
      topCuisines,
      topNeighborhoods,
    },
    sampleVenues,
  };
}

export async function fetchAreaStats({ lat, lng, radiusMeters, categories, occasionSlug }) {
  const snapshot = await fetchAreaSnapshot({
    lat,
    lng,
    radiusMeters,
    categories,
    sampleLimit: 0,
    occasionSlug,
  });
  return snapshot ? snapshot.stats : null;
}

function hashString(s) {
  let h = 0;
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0;
  return h;
}

const STAT_TEMPLATES = [
  ({ countLabel, label, radiusKm, city, centerPhrase }) =>
    `${countLabel} ${label} are currently mapped within ${radiusKm}km of ${centerPhrase} ${city}.`,
  ({ countLabel, label, radiusKm, city }) =>
    `${city} has ${countLabel} mapped ${label} within ${radiusKm}km.`,
  ({ countLabel, label, radiusKm, city }) =>
    `Within ${radiusKm}km of ${city}, ${countLabel} ${label} appear on open map data.`,
];

export function buildStatSentence(city, occasion, stats, nounOverride) {
  const label = nounOverride || occasion.name.toLowerCase();
  const radiusKm = occasion.radiusMeters / 1000;
  const centerPhrase = ["UK", "AU", "IE", "NZ"].includes(city.country) ? "central" : "downtown";

  if (!stats || stats.count === 0) {
    return `SpinPlate pulls live ${label} from OpenStreetMap around ${city.name} — spin to see what's currently mapped nearby.`;
  }

  const countLabel = stats.capped ? "100+" : String(stats.count);
  const templateIndex = hashString(`${city.slug}:${occasion.slug}`) % STAT_TEMPLATES.length;
  let sentence = STAT_TEMPLATES[templateIndex]({
    countLabel,
    label,
    radiusKm,
    city: city.name,
    centerPhrase,
  });

  if (stats.topNeighborhoods?.length >= 2) {
    const hoods = stats.topNeighborhoods;
    const hoodStr =
      hoods.length === 2
        ? `${hoods[0]} and ${hoods[1]}`
        : `${hoods.slice(0, -1).join(", ")}, and ${hoods[hoods.length - 1]}`;
    sentence += ` Mapped spots cluster around ${hoodStr}.`;
  }
  if (stats.outdoorPct > 0) {
    sentence += ` About ${stats.outdoorPct}% list outdoor seating.`;
  }
  if (stats.closePct >= 40) {
    sentence += ` ${stats.closePct}% sit within ${stats.halfRadiusKm}km.`;
  }
  if (stats.wheelchairPct >= 20) {
    sentence += ` ${stats.wheelchairPct}% are marked wheelchair accessible.`;
  }
  if (!HIDE_CUISINE_SUMMARY_SLUGS.has(occasion.slug) && stats.topCuisines?.length) {
    sentence += ` Common mapped cuisines include ${stats.topCuisines.join(" and ")}.`;
  }

  return sentence;
}
