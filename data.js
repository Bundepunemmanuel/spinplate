// ============================================================
// SpinPlate data model
// 50 US states, one flagship city per state, 13 occasion/vertical
// categories. Backed by Geoapify Places API (OSM data via a
// reliable paid-free-tier pipe instead of public Overpass mirrors).
// ============================================================

import { UK_CITIES, UK_CITY_NOTES, UK_REGION_NAMES } from "./ukData";
import { CA_CITIES, CA_CITY_NOTES, CA_REGION_NAMES } from "./caData";
import { AU_CITIES, AU_CITY_NOTES, AU_REGION_NAMES } from "./auData";
import { IE_CITIES, IE_CITY_NOTES, IE_REGION_NAMES } from "./ieData";
import { NZ_CITIES, NZ_CITY_NOTES, NZ_REGION_NAMES } from "./nzData";

export {
  UK_CITIES,
  UK_CITY_NOTES,
  UK_REGION_NAMES,
  CA_CITIES,
  CA_CITY_NOTES,
  CA_REGION_NAMES,
  AU_CITIES,
  AU_CITY_NOTES,
  AU_REGION_NAMES,
  IE_CITIES,
  IE_CITY_NOTES,
  IE_REGION_NAMES,
  NZ_CITIES,
  NZ_CITY_NOTES,
  NZ_REGION_NAMES,
};

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://spinplate-com.vercel.app"
).replace(/\/$/, "");

export const SITE_HOST = SITE_URL.replace(/^https?:\/\//, "");

export const STATE_NAMES = {
  AL: "Alabama",
  AK: "Alaska",
  AZ: "Arizona",
  AR: "Arkansas",
  CA: "California",
  CO: "Colorado",
  CT: "Connecticut",
  DE: "Delaware",
  FL: "Florida",
  GA: "Georgia",
  HI: "Hawaii",
  ID: "Idaho",
  IL: "Illinois",
  IN: "Indiana",
  IA: "Iowa",
  KS: "Kansas",
  KY: "Kentucky",
  LA: "Louisiana",
  ME: "Maine",
  MD: "Maryland",
  MA: "Massachusetts",
  MI: "Michigan",
  MN: "Minnesota",
  MS: "Mississippi",
  MO: "Missouri",
  MT: "Montana",
  NE: "Nebraska",
  NV: "Nevada",
  NH: "New Hampshire",
  NJ: "New Jersey",
  NM: "New Mexico",
  NY: "New York",
  NC: "North Carolina",
  ND: "North Dakota",
  OH: "Ohio",
  OK: "Oklahoma",
  OR: "Oregon",
  PA: "Pennsylvania",
  RI: "Rhode Island",
  SC: "South Carolina",
  SD: "South Dakota",
  TN: "Tennessee",
  TX: "Texas",
  UT: "Utah",
  VT: "Vermont",
  VA: "Virginia",
  WA: "Washington",
  WV: "West Virginia",
  WI: "Wisconsin",
  WY: "Wyoming",
};

// One flagship city per state. `flagship: true` cities (Austin, Denver,
// Nashville) get hand-written local-color content — cultural claims we
// actually know to be true. Every other city gets honest, data-driven
// content generated at build time from real Geoapify numbers, never
// invented prose (see [city]/[occasion].js getStaticProps).
export const CITIES = [
  {
    slug: "austin",
    name: "Austin",
    state: "TX",
    lat: 30.2672,
    lng: -97.7431,
    timezone: "America/Chicago",
    blurb: "Breakfast tacos, food truck parks, and patios with string lights.",
    accent: "#C1553A",
    accentText: "#E8977F",
    flagship: true,
  },
  {
    slug: "denver",
    name: "Denver",
    state: "CO",
    lat: 39.7392,
    lng: -104.9903,
    timezone: "America/Denver",
    blurb: "Serious coffee, mountain-view patios, and brunch that runs on mimosas.",
    accent: "#3E6B8A",
    accentText: "#8FC1DB",
    flagship: true,
  },
  {
    slug: "nashville",
    name: "Nashville",
    state: "TN",
    lat: 36.1627,
    lng: -86.7816,
    timezone: "America/Chicago",
    blurb: "Hot chicken, honky-tonk nights, and biscuits worth the wait.",
    accent: "#C97C2C",
    accentText: "#F0B463",
    flagship: true,
  },
  {
    slug: "birmingham",
    name: "Birmingham",
    state: "AL",
    lat: 33.5207,
    lng: -86.8025,
    timezone: "America/Chicago",
    blurb: "James Beard kitchens, barbecue joints, and Southside neighborhood dinners.",
    accent: "#9f5738",
    accentText: "#de9a7c",
    flagship: true,
  },
  {
    slug: "anchorage",
    name: "Anchorage",
    state: "AK",
    lat: 61.2181,
    lng: -149.9003,
    timezone: "America/Anchorage",
    blurb: "Alaskan seafood, late summer-sun patios, and cozy downtown pubs.",
    accent: "#389f75",
    accentText: "#7cdeb6",
    flagship: true,
  },
  {
    slug: "phoenix",
    name: "Phoenix",
    state: "AZ",
    lat: 33.4484,
    lng: -112.074,
    timezone: "America/Phoenix",
    blurb: "Real, live-mapped spots across Arizona.",
    accent: "#93389f",
    accentText: "#d37cde",
    flagship: false,
  },
  {
    slug: "little-rock",
    name: "Little Rock",
    state: "AR",
    lat: 34.7465,
    lng: -92.2896,
    timezone: "America/Chicago",
    blurb: "Real, live-mapped spots across Arkansas.",
    accent: "#8c9f38",
    accentText: "#cdde7c",
    flagship: false,
  },
  {
    slug: "los-angeles",
    name: "Los Angeles",
    state: "CA",
    lat: 34.0522,
    lng: -118.2437,
    timezone: "America/Los_Angeles",
    blurb: "Real, live-mapped spots across California.",
    accent: "#386e9f",
    accentText: "#7cb1de",
    flagship: false,
  },
  {
    slug: "hartford",
    name: "Hartford",
    state: "CT",
    lat: 41.7658,
    lng: -72.6734,
    timezone: "America/New_York",
    blurb: "Real, live-mapped spots across Connecticut.",
    accent: "#9f3850",
    accentText: "#de7c94",
    flagship: false,
  },
  {
    slug: "wilmington",
    name: "Wilmington",
    state: "DE",
    lat: 39.7447,
    lng: -75.5484,
    timezone: "America/New_York",
    blurb: "Real, live-mapped spots across Delaware.",
    accent: "#389f3d",
    accentText: "#7cde81",
    flagship: false,
  },
  {
    slug: "miami",
    name: "Miami",
    state: "FL",
    lat: 25.7617,
    lng: -80.1918,
    timezone: "America/New_York",
    blurb: "Real, live-mapped spots across Florida.",
    accent: "#5b389f",
    accentText: "#9e7cde",
    flagship: false,
  },
  {
    slug: "atlanta",
    name: "Atlanta",
    state: "GA",
    lat: 33.749,
    lng: -84.388,
    timezone: "America/New_York",
    blurb: "Real, live-mapped spots across Georgia.",
    accent: "#9f7938",
    accentText: "#debb7c",
    flagship: false,
  },
  {
    slug: "honolulu",
    name: "Honolulu",
    state: "HI",
    lat: 21.3069,
    lng: -157.8583,
    timezone: "Pacific/Honolulu",
    blurb: "Real, live-mapped spots across Hawaii.",
    accent: "#389f97",
    accentText: "#7cded7",
    flagship: false,
  },
  {
    slug: "boise",
    name: "Boise",
    state: "ID",
    lat: 43.615,
    lng: -116.2023,
    timezone: "America/Boise",
    blurb: "Real, live-mapped spots across Idaho.",
    accent: "#9f3888",
    accentText: "#de7cc9",
    flagship: false,
  },
  {
    slug: "chicago",
    name: "Chicago",
    state: "IL",
    lat: 41.8781,
    lng: -87.6298,
    timezone: "America/Chicago",
    blurb: "Real, live-mapped spots across Illinois.",
    accent: "#6a9f38",
    accentText: "#acde7c",
    flagship: false,
  },
  {
    slug: "indianapolis",
    name: "Indianapolis",
    state: "IN",
    lat: 39.7684,
    lng: -86.1581,
    timezone: "America/Indiana/Indianapolis",
    blurb: "Real, live-mapped spots across Indiana.",
    accent: "#384c9f",
    accentText: "#7c90de",
    flagship: false,
  },
  {
    slug: "des-moines",
    name: "Des Moines",
    state: "IA",
    lat: 41.5868,
    lng: -93.625,
    timezone: "America/Chicago",
    blurb: "Midwest bakeries, East Village lunches, and Iowa comfort food staples.",
    accent: "#9f4138",
    accentText: "#de867c",
    flagship: true,
  },
  {
    slug: "wichita",
    name: "Wichita",
    state: "KS",
    lat: 37.6872,
    lng: -97.3301,
    timezone: "America/Chicago",
    blurb: "Real, live-mapped spots across Kansas.",
    accent: "#389f5f",
    accentText: "#7cdea2",
    flagship: false,
  },
  {
    slug: "louisville",
    name: "Louisville",
    state: "KY",
    lat: 38.2527,
    lng: -85.7585,
    timezone: "America/New_York",
    blurb: "Real, live-mapped spots across Kentucky.",
    accent: "#7d389f",
    accentText: "#bf7cde",
    flagship: false,
  },
  {
    slug: "new-orleans",
    name: "New Orleans",
    state: "LA",
    lat: 29.9511,
    lng: -90.0715,
    timezone: "America/Chicago",
    blurb: "Real, live-mapped spots across Louisiana.",
    accent: "#9f9b38",
    accentText: "#dedb7c",
    flagship: false,
  },
  {
    slug: "portland-me",
    name: "Portland",
    state: "ME",
    lat: 43.6591,
    lng: -70.2568,
    timezone: "America/New_York",
    blurb: "Real, live-mapped spots across Maine.",
    accent: "#38849f",
    accentText: "#7cc5de",
    flagship: false,
  },
  {
    slug: "baltimore",
    name: "Baltimore",
    state: "MD",
    lat: 39.2904,
    lng: -76.6122,
    timezone: "America/New_York",
    blurb: "Real, live-mapped spots across Maryland.",
    accent: "#9f3866",
    accentText: "#de7ca8",
    flagship: false,
  },
  {
    slug: "boston",
    name: "Boston",
    state: "MA",
    lat: 42.3601,
    lng: -71.0589,
    timezone: "America/New_York",
    blurb: "Real, live-mapped spots across Massachusetts.",
    accent: "#489f38",
    accentText: "#8cde7c",
    flagship: false,
  },
  {
    slug: "detroit",
    name: "Detroit",
    state: "MI",
    lat: 42.3314,
    lng: -83.0458,
    timezone: "America/Detroit",
    blurb: "Real, live-mapped spots across Michigan.",
    accent: "#46389f",
    accentText: "#8a7cde",
    flagship: false,
  },
  {
    slug: "minneapolis",
    name: "Minneapolis",
    state: "MN",
    lat: 44.9778,
    lng: -93.265,
    timezone: "America/Chicago",
    blurb: "Real, live-mapped spots across Minnesota.",
    accent: "#9f6438",
    accentText: "#dea67c",
    flagship: false,
  },
  {
    slug: "jackson",
    name: "Jackson",
    state: "MS",
    lat: 32.2988,
    lng: -90.1848,
    timezone: "America/Chicago",
    blurb: "Fondren patios, Southern desserts, and classic Mississippi comfort spots.",
    accent: "#389f82",
    accentText: "#7cdec3",
    flagship: true,
  },
  {
    slug: "kansas-city",
    name: "Kansas City",
    state: "MO",
    lat: 39.0997,
    lng: -94.5786,
    timezone: "America/Chicago",
    blurb: "Real, live-mapped spots across Missouri.",
    accent: "#9f389d",
    accentText: "#de7cdd",
    flagship: false,
  },
  {
    slug: "billings",
    name: "Billings",
    state: "MT",
    lat: 45.7833,
    lng: -108.5007,
    timezone: "America/Denver",
    blurb: "Real, live-mapped spots across Montana.",
    accent: "#7f9f38",
    accentText: "#c1de7c",
    flagship: false,
  },
  {
    slug: "omaha",
    name: "Omaha",
    state: "NE",
    lat: 41.2565,
    lng: -95.9345,
    timezone: "America/Chicago",
    blurb: "Old Market date nights, family dinners, and easy downtown lunches.",
    accent: "#38619f",
    accentText: "#7ca4de",
    flagship: true,
  },
  {
    slug: "las-vegas",
    name: "Las Vegas",
    state: "NV",
    lat: 36.1699,
    lng: -115.1398,
    timezone: "America/Los_Angeles",
    blurb: "Real, live-mapped spots across Nevada.",
    accent: "#9f3843",
    accentText: "#de7c88",
    flagship: false,
  },
  {
    slug: "manchester",
    name: "Manchester",
    state: "NH",
    lat: 42.9956,
    lng: -71.4548,
    timezone: "America/New_York",
    blurb: "Real, live-mapped spots across New Hampshire.",
    accent: "#389f4a",
    accentText: "#7cde8e",
    flagship: false,
  },
  {
    slug: "newark",
    name: "Newark",
    state: "NJ",
    lat: 40.7357,
    lng: -74.1724,
    timezone: "America/New_York",
    blurb: "Real, live-mapped spots across New Jersey.",
    accent: "#68389f",
    accentText: "#ab7cde",
    flagship: false,
  },
  {
    slug: "albuquerque",
    name: "Albuquerque",
    state: "NM",
    lat: 35.0844,
    lng: -106.6504,
    timezone: "America/Denver",
    blurb: "Real, live-mapped spots across New Mexico.",
    accent: "#9f8638",
    accentText: "#dec77c",
    flagship: false,
  },
  {
    slug: "new-york",
    name: "New York",
    state: "NY",
    lat: 40.7128,
    lng: -74.006,
    timezone: "America/New_York",
    blurb: "Real, live-mapped spots across New York.",
    accent: "#38999f",
    accentText: "#7cd9de",
    flagship: false,
  },
  {
    slug: "charlotte",
    name: "Charlotte",
    state: "NC",
    lat: 35.2271,
    lng: -80.8431,
    timezone: "America/New_York",
    blurb: "Real, live-mapped spots across North Carolina.",
    accent: "#9f387b",
    accentText: "#de7cbc",
    flagship: false,
  },
  {
    slug: "fargo",
    name: "Fargo",
    state: "ND",
    lat: 46.8772,
    lng: -96.7898,
    timezone: "America/Chicago",
    blurb: "Broadway pubs, late-night bites, and surprisingly deep local coffee.",
    accent: "#5d9f38",
    accentText: "#a0de7c",
    flagship: true,
  },
  {
    slug: "columbus",
    name: "Columbus",
    state: "OH",
    lat: 39.9612,
    lng: -82.9988,
    timezone: "America/New_York",
    blurb: "Real, live-mapped spots across Ohio.",
    accent: "#383f9f",
    accentText: "#7c83de",
    flagship: false,
  },
  {
    slug: "oklahoma-city",
    name: "Oklahoma City",
    state: "OK",
    lat: 35.4676,
    lng: -97.5164,
    timezone: "America/Chicago",
    blurb: "Real, live-mapped spots across Oklahoma.",
    accent: "#9f4e38",
    accentText: "#de927c",
    flagship: false,
  },
  {
    slug: "portland-or",
    name: "Portland",
    state: "OR",
    lat: 45.5152,
    lng: -122.6784,
    timezone: "America/Los_Angeles",
    blurb: "Real, live-mapped spots across Oregon.",
    accent: "#389f6c",
    accentText: "#7cdeaf",
    flagship: false,
  },
  {
    slug: "philadelphia",
    name: "Philadelphia",
    state: "PA",
    lat: 39.9526,
    lng: -75.1652,
    timezone: "America/New_York",
    blurb: "Cheesesteaks, street food carts, corner bakeries, and neighborhood BYOBs.",
    accent: "#8a389f",
    accentText: "#cb7cde",
    flagship: true,
  },
  {
    slug: "providence",
    name: "Providence",
    state: "RI",
    lat: 41.824,
    lng: -71.4128,
    timezone: "America/New_York",
    blurb: "Real, live-mapped spots across Rhode Island.",
    accent: "#959f38",
    accentText: "#d5de7c",
    flagship: false,
  },
  {
    slug: "charleston-sc",
    name: "Charleston",
    state: "SC",
    lat: 32.7765,
    lng: -79.9311,
    timezone: "America/New_York",
    blurb: "Real, live-mapped spots across South Carolina.",
    accent: "#38779f",
    accentText: "#7cb8de",
    flagship: false,
  },
  {
    slug: "sioux-falls",
    name: "Sioux Falls",
    state: "SD",
    lat: 43.5446,
    lng: -96.7311,
    timezone: "America/Chicago",
    blurb: "Phillips Avenue lunches, Midwest taprooms, and relaxed weekend brunches.",
    accent: "#9f3859",
    accentText: "#de7c9c",
    flagship: true,
  },
  {
    slug: "salt-lake-city",
    name: "Salt Lake City",
    state: "UT",
    lat: 40.7608,
    lng: -111.891,
    timezone: "America/Denver",
    blurb: "Real, live-mapped spots across Utah.",
    accent: "#3b9f38",
    accentText: "#7fde7c",
    flagship: false,
  },
  {
    slug: "burlington",
    name: "Burlington",
    state: "VT",
    lat: 44.4759,
    lng: -73.2121,
    timezone: "America/New_York",
    blurb: "Real, live-mapped spots across Vermont.",
    accent: "#53389f",
    accentText: "#967cde",
    flagship: false,
  },
  {
    slug: "richmond",
    name: "Richmond",
    state: "VA",
    lat: 37.5407,
    lng: -77.436,
    timezone: "America/New_York",
    blurb: "Real, live-mapped spots across Virginia.",
    accent: "#9f7138",
    accentText: "#deb37c",
    flagship: false,
  },
  {
    slug: "seattle",
    name: "Seattle",
    state: "WA",
    lat: 47.6062,
    lng: -122.3321,
    timezone: "America/Los_Angeles",
    blurb: "Real, live-mapped spots across Washington.",
    accent: "#389f8f",
    accentText: "#7cdecf",
    flagship: false,
  },
  {
    slug: "charleston-wv",
    name: "Charleston",
    state: "WV",
    lat: 38.3498,
    lng: -81.6326,
    timezone: "America/New_York",
    blurb: "Real, live-mapped spots across West Virginia.",
    accent: "#9f3890",
    accentText: "#de7cd1",
    flagship: false,
  },
  {
    slug: "milwaukee",
    name: "Milwaukee",
    state: "WI",
    lat: 43.0389,
    lng: -87.9065,
    timezone: "America/Chicago",
    blurb: "Real, live-mapped spots across Wisconsin.",
    accent: "#729f38",
    accentText: "#b4de7c",
    flagship: false,
  },
  {
    slug: "cheyenne",
    name: "Cheyenne",
    state: "WY",
    lat: 41.14,
    lng: -104.8202,
    timezone: "America/Denver",
    blurb: "Real, live-mapped spots across Wyoming.",
    accent: "#38549f",
    accentText: "#7c98de",
    flagship: false,
  },
  // ---------- Multi-city expansion: 21 mid-sized US cities ----------
  {
    slug: "cedar-rapids",
    name: "Cedar Rapids",
    state: "IA",
    lat: 41.9779,
    lng: -91.6656,
    timezone: "America/Chicago",
    blurb: "NewBo Market eats, Czech Village bakeries, and laid-back corridor pubs.",
    accent: "#8f4a3c",
    accentText: "#d99b8c",
    flagship: false,
  },
  {
    slug: "iowa-city",
    name: "Iowa City",
    state: "IA",
    lat: 41.6611,
    lng: -91.5302,
    timezone: "America/Chicago",
    blurb: "Walkable Ped Mall lunches, late-night slices, and independent coffee shops.",
    accent: "#b07d2c",
    accentText: "#e6c17d",
    flagship: false,
  },
  {
    slug: "lincoln",
    name: "Lincoln",
    state: "NE",
    lat: 40.8136,
    lng: -96.7026,
    timezone: "America/Chicago",
    blurb: "Haymarket patios, game-day pubs, and easy downtown lunch spots.",
    accent: "#8e3f47",
    accentText: "#d98f96",
    flagship: false,
  },
  {
    slug: "grand-forks",
    name: "Grand Forks",
    state: "ND",
    lat: 47.9253,
    lng: -97.0329,
    timezone: "America/Chicago",
    blurb: "Red River downtown diners, college-town late bites, and warm local cafes.",
    accent: "#4a7f5f",
    accentText: "#8fc4a4",
    flagship: false,
  },
  {
    slug: "rapid-city",
    name: "Rapid City",
    state: "SD",
    lat: 44.0805,
    lng: -103.231,
    timezone: "America/Denver",
    blurb: "Black Hills taprooms, Main Street lunches, and post-trail family dinners.",
    accent: "#4f6d8a",
    accentText: "#97b4cf",
    flagship: false,
  },
  {
    slug: "biloxi",
    name: "Biloxi",
    state: "MS",
    lat: 30.396,
    lng: -88.8853,
    timezone: "America/Chicago",
    blurb: "Gulf Coast seafood, breezy outdoor patios, and late-night bites.",
    accent: "#2f7f8c",
    accentText: "#7cc5d1",
    flagship: false,
  },
  {
    slug: "huntsville",
    name: "Huntsville",
    state: "AL",
    lat: 34.7304,
    lng: -86.5861,
    timezone: "America/Chicago",
    blurb: "Campus 805 taprooms, downtown lunch counters, and easy family dining.",
    accent: "#3f6a87",
    accentText: "#8bb3cf",
    flagship: false,
  },
  {
    slug: "chattanooga",
    name: "Chattanooga",
    state: "TN",
    lat: 35.0456,
    lng: -85.3097,
    timezone: "America/New_York",
    blurb: "Southside kitchens, North Shore coffee, and riverside outdoor patios.",
    accent: "#4b7b63",
    accentText: "#92c2aa",
    flagship: false,
  },
  {
    slug: "knoxville",
    name: "Knoxville",
    state: "TN",
    lat: 35.9606,
    lng: -83.9207,
    timezone: "America/New_York",
    blurb: "Market Square brunches, Old City bars, and casual East Tennessee plates.",
    accent: "#b56934",
    accentText: "#e6ab80",
    flagship: false,
  },
  {
    slug: "pittsburgh",
    name: "Pittsburgh",
    state: "PA",
    lat: 40.4406,
    lng: -79.9959,
    timezone: "America/New_York",
    blurb: "Strip District bakeries, neighborhood taverns, and stacked diner lunches.",
    accent: "#b0842c",
    accentText: "#e5c47c",
    flagship: false,
  },
  {
    slug: "colorado-springs",
    name: "Colorado Springs",
    state: "CO",
    lat: 38.8339,
    lng: -104.8214,
    timezone: "America/Denver",
    blurb: "Front Range taprooms, Old Colorado City patios, and hearty weekend brunch.",
    accent: "#3d7a80",
    accentText: "#87c2c7",
    flagship: false,
  },
  {
    slug: "fort-collins",
    name: "Fort Collins",
    state: "CO",
    lat: 40.5853,
    lng: -105.0844,
    timezone: "America/Denver",
    blurb: "Old Town bike-to-brewery runs, coffee shops, and casual patio dinners.",
    accent: "#607d40",
    accentText: "#a5bf86",
    flagship: false,
  },
  {
    slug: "san-antonio",
    name: "San Antonio",
    state: "TX",
    lat: 29.4241,
    lng: -98.4936,
    timezone: "America/Chicago",
    blurb: "Tex-Mex staples, Pearl district date nights, and shaded outdoor patios.",
    accent: "#a84a3c",
    accentText: "#de958a",
    flagship: false,
  },
  {
    slug: "tucson",
    name: "Tucson",
    state: "AZ",
    lat: 32.2226,
    lng: -110.9747,
    timezone: "America/Phoenix",
    blurb: "Sonoran tacos, 4th Avenue late bites, and desert-warm evening patios.",
    accent: "#a65d3f",
    accentText: "#dba088",
    flagship: false,
  },
  {
    slug: "asheville",
    name: "Asheville",
    state: "NC",
    lat: 35.5951,
    lng: -82.5515,
    timezone: "America/New_York",
    blurb: "Mountain-town breweries, South Slope eats, and scratch-made bakeries.",
    accent: "#5e6f8f",
    accentText: "#a3b3cf",
    flagship: false,
  },
  {
    slug: "greenville",
    name: "Greenville",
    state: "SC",
    lat: 34.8526,
    lng: -82.394,
    timezone: "America/New_York",
    blurb: "Main Street sidewalks, casual lunch spots, and lively weekend patios.",
    accent: "#467a6b",
    accentText: "#8cc0b1",
    flagship: false,
  },
  {
    slug: "savannah",
    name: "Savannah",
    state: "GA",
    lat: 32.0809,
    lng: -81.0912,
    timezone: "America/New_York",
    blurb: "Historic-square brunches, Southern comfort tables, and shaded courtyards.",
    accent: "#5e7d52",
    accentText: "#a4c298",
    flagship: false,
  },
  {
    slug: "madison",
    name: "Madison",
    state: "WI",
    lat: 43.0731,
    lng: -89.4012,
    timezone: "America/Chicago",
    blurb: "Capitol Square cafes, State Street lunches, and classic supper-club vibes.",
    accent: "#964652",
    accentText: "#d9919c",
    flagship: false,
  },
  {
    slug: "duluth",
    name: "Duluth",
    state: "MN",
    lat: 46.7867,
    lng: -92.1005,
    timezone: "America/Chicago",
    blurb: "Canal Park pubs, lakeside coffee roasters, and cozy North Shore dinners.",
    accent: "#3b6c8c",
    accentText: "#84b3d1",
    flagship: false,
  },
  {
    slug: "spokane",
    name: "Spokane",
    state: "WA",
    lat: 47.6588,
    lng: -117.426,
    timezone: "America/Los_Angeles",
    blurb: "Downtown coffee, riverfront patios, and Inland Northwest craft taprooms.",
    accent: "#487366",
    accentText: "#8eb8ab",
    flagship: false,
  },
  {
    slug: "eugene",
    name: "Eugene",
    state: "OR",
    lat: 44.0521,
    lng: -123.0868,
    timezone: "America/Los_Angeles",
    blurb: "Food-cart pods, local roasters, and relaxed Willamette Valley taprooms.",
    accent: "#4b7d4e",
    accentText: "#92c495",
    flagship: false,
  },
];

// Occasions (time/reason-based) and verticals (venue-type based) live in
// the same flat array on purpose — cross-multiplying occasion x vertical
// would produce near-duplicate pages (e.g. "Bars for Happy Hour") that
// read as thin/duplicate content to search engines.
//
// `categories` are real Geoapify Places API category keys, verified
// against https://apidocs.geoapify.com/docs/places/#categories —
// not guessed. `extraFilter` flags occasions that need special client-side
// filtering logic beyond distance/open-now (see spin.js).
export const OCCASIONS = [
  {
    slug: "brunch",
    name: "Brunch",
    tagline: "Late mornings, good coffee, and something worth waiting for.",
    radiusMeters: 4000,
    categories: ["catering.restaurant", "catering.cafe"],
    extraFilter: null,
  },
  {
    slug: "date-night",
    name: "Date Night",
    tagline: "Somewhere you haven't both already been ten times.",
    radiusMeters: 5000,
    categories: ["catering.restaurant"],
    extraFilter: null,
  },
  {
    slug: "coffee",
    name: "Coffee",
    tagline: "A real cup, not just the nearest chain.",
    radiusMeters: 3000,
    categories: ["catering.cafe", "catering.cafe.coffee_shop"],
    extraFilter: null,
  },
  {
    slug: "food-trucks",
    name: "Quick Bites",
    tagline: "Street food, market stalls, and fast local counters.",
    radiusMeters: 4000,
    categories: ["catering.fast_food"],
    extraFilter: null,
  },
  {
    slug: "happy-hour",
    name: "Happy Hour",
    tagline: "That window between work and the rest of the night.",
    radiusMeters: 3000,
    categories: ["catering.bar", "catering.pub"],
    extraFilter: null,
  },
  {
    slug: "lunch",
    name: "Lunch",
    tagline: "Something fast, real, and not another desk sandwich.",
    radiusMeters: 2000,
    categories: ["catering.restaurant", "catering.fast_food"],
    extraFilter: null,
  },
  {
    slug: "late-night",
    name: "Late Night",
    tagline: "For whenever the kitchen everyone else has closed.",
    radiusMeters: 4000,
    categories: ["catering.bar", "catering.fast_food", "catering.pub"],
    extraFilter: "lateNight",
  },
  {
    slug: "family-dinner",
    name: "Family Dinner",
    tagline: "Everyone agrees, or at least nobody complains twice.",
    radiusMeters: 5000,
    categories: ["catering.restaurant"],
    extraFilter: null,
  },
  {
    slug: "patio-outdoor",
    name: "Patio & Outdoor",
    tagline: "Good weather doesn't come with a guarantee it'll last.",
    radiusMeters: 4000,
    categories: ["catering.restaurant", "catering.cafe", "catering.bar"],
    extraFilter: "outdoorOnly",
  },
  {
    slug: "bars",
    name: "Bars",
    tagline: "No cover charge, no guest list, just a spin.",
    radiusMeters: 3000,
    categories: ["catering.bar", "catering.pub", "catering.biergarten"],
    extraFilter: null,
  },
  {
    slug: "dessert-ice-cream",
    name: "Dessert & Ice Cream",
    tagline: "You've earned it, or you haven't, doesn't matter.",
    radiusMeters: 3000,
    categories: ["catering.cafe.ice_cream", "catering.cafe.dessert"],
    extraFilter: null,
  },
  {
    slug: "bakeries",
    name: "Bakeries",
    tagline: "Something that was baked this morning, not shipped in.",
    radiusMeters: 3000,
    categories: ["commercial.food_and_drink.bakery"],
    extraFilter: null,
  },
  {
    slug: "breweries",
    name: "Breweries",
    tagline: "A real taproom, not just a bar with a brewery logo on it.",
    radiusMeters: 5000,
    categories: ["catering.taproom"],
    extraFilter: null,
  },
];

// Hand-written local color — 11 flagship cities (Austin, Denver, Nashville,
// plus Fargo, Des Moines, Jackson, Omaha, Sioux Falls, Birmingham, Anchorage,
// and Philadelphia), 13 occasions each. Combined at build time with live
// Geoapify stats and crawlable mapped spots so every flagship page carries
// both authentic local context and real venue data.
const CITY_NOTES = {
  "brunch": {
    austin: "Austin's brunch scene leans casual — breakfast tacos, patio seating, and lines that start before 10am on weekends.",
    denver: "Denver's brunch culture runs on mimosas and altitude — expect bottomless drink specials and plenty of outdoor seating while the weather holds.",
    nashville: "Nashville brunch usually means biscuits, some version of hot chicken, and a wait if you're anywhere near Five Points or 12 South.",
    fargo: "Fargo brunch centers around downtown Broadway, with hearty Midwest classics alongside newer cafes that fill up quickly on cold weekend mornings.",
    "des-moines": "Des Moines brunch skews neighborhood-first around the East Village, Court Avenue, and Ingersoll — expect classic diners next to modern pastry-forward cafes.",
    jackson: "Jackson brunch leans heavily into Southern comfort — biscuits, shrimp and grits, and relaxed weekend dining around Fondren and Belhaven.",
    omaha: "Omaha's brunch crowd gathers around the Old Market, Benson, and Dundee, where casual cafes and sit-down spots keep weekends lively.",
    "sioux-falls": "Sioux Falls keeps brunch grounded around Phillips Avenue downtown, pairing classic Midwest breakfasts with newer coffee-first spots.",
    birmingham: "Birmingham brunch mixes Southern biscuits and patio dining across Five Points South, Avondale, and downtown neighborhoods.",
    anchorage: "Anchorage brunch rewards starting early on summer weekends, with downtown cafes and bakeries mixing hearty plates with Alaskan seafood specials.",
    philadelphia: "Philly brunch ranges from corner neighborhood diners to sit-down cafes across Center City, Fishtown, and South Philly — lines build early on Sundays.",
  },
  "date-night": {
    austin: "Austin's date-night spots skew low-key — think string lights on a patio rather than white tablecloths.",
    denver: "Denver pairs a lot of its date-night restaurants with mountain views or rooftop patios, especially around RiNo and LoHi.",
    nashville: "Nashville does date night two ways: quiet neighborhood spot, or dinner before a show downtown — both are easy to find here.",
    fargo: "Fargo's best date-night cluster sits right along Broadway downtown, where cozy dining rooms and walkable cocktail stops keep an evening easy to plan.",
    "des-moines": "Des Moines makes date night easy around the East Village and Ingersoll, with walkable stretches that pair sit-down restaurants with dessert or drinks.",
    jackson: "Jackson date nights concentrate around Fondren and Highland Village, blending relaxed Southern kitchens with quieter neighborhood dining rooms.",
    omaha: "Omaha's Old Market brick streets are the classic date-night backdrop, though Dundee and Blackstone offer equally strong quieter neighborhood tables.",
    "sioux-falls": "Sioux Falls date night centers on downtown's Phillips Avenue, making it simple to grab dinner and walk a block or two for dessert or a drink.",
    birmingham: "Birmingham's dining scene punches well above its size — Five Points South, Lakeview, and downtown hold plenty of memorable date-night rooms.",
    anchorage: "Anchorage date nights lean cozy and unhurried downtown, with fresh seafood menus and warm dining rooms that feel especially good when it's cold out.",
    philadelphia: "Philadelphia thrives on neighborhood BYOBs and moody dining rooms across Rittenhouse, Old City, East Passyunk, and Fishtown.",
  },
  "coffee": {
    austin: "Austin has one of the more saturated independent coffee scenes in Texas — East Austin alone has a dozen worth trying.",
    denver: "Denver's coffee culture is serious about sourcing, and a lot of shops double as informal coworking spots.",
    nashville: "Nashville's coffee shops are scattered through Germantown, East Nashville, and the Gulch, often inside converted buildings.",
    fargo: "Fargo's independent coffee shops cluster downtown and near university corridors — warm, sturdy hangout spots built for long North Dakota winters.",
    "des-moines": "Des Moines supports a lively coffee scene stretching from East Village through Ingersoll and Sherman Hill, with plenty of local roasters.",
    jackson: "Jackson's independent cafes cluster mainly around Fondren and Belhaven, serving as relaxed weekday work spots and weekend meetups.",
    omaha: "Omaha's coffee culture runs strong through Dundee, Blackstone, and the Old Market, mixing independent roasters with cozy neighborhood shops.",
    "sioux-falls": "Sioux Falls coffee shops anchor downtown streets around Phillips Avenue, offering dependable espresso and quiet weekday mornings.",
    birmingham: "Birmingham's coffee scene has expanded across downtown, Avondale, and Five Points South, pairing local roasters with bakery counters.",
    anchorage: "Anchorage takes coffee seriously year-round — alongside drive-thru espresso huts, downtown hosts cozy sit-down cafes built for long dark mornings.",
    philadelphia: "Philly is packed with neighborhood espresso bars across Center City, Fishtown, Graduate Hospital, and South Philly — rarely more than a few blocks away.",
  },
  "food-trucks": {
    austin: "Austin basically helped popularize the modern food truck park — trailers here range from tacos to Detroit-style pizza.",
    denver: "Denver's food truck scene clusters around breweries and outdoor markets, especially in the warmer months.",
    nashville: "Nashville's food trucks show up heaviest around events and breweries, though mapping coverage varies more here than for sit-down spots.",
    fargo: "Fargo's quick-bite and food truck scene peaks in warmer months around downtown events and taprooms, tapering off sharply in deep winter.",
    "des-moines": "Des Moines food trucks and fast-casual spots concentrate around downtown lunch corridors, breweries, and seasonal market weekends.",
    jackson: "Jackson's quick-bite spots run from classic drive-thrus to casual counters across downtown and Fondren, so hours are worth double-checking.",
    omaha: "Omaha's fast-casual and truck scene leans toward lunchtime downtown corridors, breweries, and weekend neighborhood gatherings.",
    "sioux-falls": "Sioux Falls fast-casual options line downtown and nearby commercial stretches, with trucks showing up heaviest during warmer outdoor seasons.",
    birmingham: "Birmingham's food trucks and quick counters frequently park near breweries in Avondale and downtown weekday office blocks.",
    anchorage: "Anchorage's seasonal food carts and quick-bite counters burst to life during the long summer days, especially near downtown parks and breweries.",
    philadelphia: "Philly's street-food culture is legendary — halal carts, cheesesteak windows, and food trucks cluster heavily around Center City and University City.",
  },
  "happy-hour": {
    austin: "Austin's happy hours tend to run long on weekdays, especially around Rainey Street and South Congress, where patios fill up right after work.",
    denver: "Denver happy hour culture leans toward craft beer specials over cocktails — a lot of breweries treat their taproom hours as an unofficial happy hour.",
    nashville: "Nashville happy hour often overlaps with live music start times downtown, so expect crowds to build fast after 5pm near Broadway.",
    fargo: "Fargo's after-work crowd gathers along Broadway and nearby downtown pubs, where casual beer-and-burger spots keep early evenings relaxed.",
    "des-moines": "Des Moines happy hours split cleanly between Court Avenue bars, East Village pubs, and laid-back Ingersoll neighborhood spots.",
    jackson: "Jackson's early-evening drink stops center around Fondren and downtown, leaning casual and welcoming rather than velvet-rope.",
    omaha: "Omaha's post-work spots cluster through the Old Market, Blackstone, and Benson — easy to walk between a couple of pubs in one stop.",
    "sioux-falls": "Sioux Falls happy hour stays walkable downtown along Phillips Avenue, with neighborhood pubs filling steadily right after 5pm.",
    birmingham: "Birmingham's happy-hour energy spans Lakeview, Five Points South, and downtown rooftops where patios fill quickly in warm weather.",
    anchorage: "Anchorage downtown pubs stay lively right after work, especially during bright summer evenings when happy hour stretches well past dusk.",
    philadelphia: "Philadelphia is one of the best happy-hour cities on the East Coast — Center City, Midtown Village, and Old City all pack in dense pub options.",
  },
  "lunch": {
    austin: "Austin lunch spots skew fast and casual on weekdays — food trucks and taquerias handle a lot of the midday crowd downtown.",
    denver: "Denver's lunch scene downtown leans toward quick-service spots near the business district, with more sit-down options once you're outside the core.",
    nashville: "Nashville lunch downtown often means grabbing something quick between tourist stops on Broadway, with quieter sit-down options a few blocks out.",
    fargo: "Fargo lunch spots cluster tightly around Broadway and downtown office blocks, keeping quick midday pickups genuinely walkable.",
    "des-moines": "Des Moines has a strong, walkable weekday lunch core stretching from downtown skywalks and Court Avenue over to the East Village.",
    jackson: "Jackson lunches lean classic and filling — downtown counters, meat-and-three style plates, and quick sandwiches across Fondren and Belhaven.",
    omaha: "Omaha lunch spans Old Market cafes, fast downtown counters, and casual neighborhood spots across Midtown and Blackstone — easy on a tight break.",
    "sioux-falls": "Sioux Falls keeps weekday lunch concentrated downtown along Phillips Avenue, mixing quick sandwich shops with sit-down Midwest diners.",
    birmingham: "Birmingham lunch covers downtown office corridors, Five Points South, and Lakeview — Southern meat-and-threes sit right next to quick taco and sandwich shops.",
    anchorage: "Anchorage lunch downtown pairs fast-casual bowls and delis with hearty seafood chowders and pub lunches built for cold afternoons.",
    philadelphia: "Philadelphia excels at lunch — roast pork, cheesesteaks, hoagies, and fast-casual counters sit on nearly every block around Center City.",
  },
  "late-night": {
    austin: "Austin's late-night scene is real — this is a city that keeps kitchens open past midnight on weekends, especially near the entertainment district.",
    denver: "Denver's late-night options thin out faster than you'd expect on weeknights — weekends near downtown and RiNo are a safer bet.",
    nashville: "Nashville stays open late around Broadway thanks to the honky-tonks, though options fade quickly the further you get from downtown.",
    fargo: "Fargo stays livelier late than its size suggests thanks to its university crowd — downtown Broadway pubs and fast-food strips carry the night past 10pm.",
    "des-moines": "Des Moines late-night eating narrows sharply after 10pm on weeknights, concentrating around Court Avenue bars and downtown fast-food spots.",
    jackson: "Jackson late-night dining gets selective past dinner, with downtown bars, Fondren hangouts, and late fast-food drives handling most of the crowd.",
    omaha: "Omaha keeps late-night kitchens going around the Old Market, Benson, and Blackstone — turning on the late-night filter avoids places that close at 9.",
    "sioux-falls": "Sioux Falls late-night picks concentrate around downtown pubs and nearby fast-food corridors, with fuller options on Friday and Saturday nights.",
    birmingham: "Birmingham's late-night scene clusters near Five Points South, Lakeview, and downtown — mostly bars and casual late-night counters.",
    anchorage: "Anchorage late-night dining centers on downtown pubs and 24-hour style diners, especially busy during long bright summer weekends.",
    philadelphia: "Philadelphia stays genuinely late-night friendly — Center City, South Philly, and Fishtown keep pizza windows, bars, and late kitchens running past midnight.",
  },
  "family-dinner": {
    austin: "Austin has a lot of casual, patio-heavy restaurants that work fine for families — just don't expect much in the way of formal kids' menus.",
    denver: "Denver's family dinner spots often lean brewery-adjacent, since a lot of breweries here are explicitly family-friendly before a certain hour.",
    nashville: "Nashville family dinner options are heavy on Southern comfort food — filling, casual, and generally easy with kids.",
    fargo: "Fargo is easy for family dinners — casual Midwest dining rooms, generous portions, and approachable menus across downtown and south-side corridors.",
    "des-moines": "Des Moines family dinners blend classic neighborhood pizzerias, American grills, and relaxed dining rooms around downtown and nearby suburbs.",
    jackson: "Jackson family dining centers on generous Southern comfort plates and casual sit-down spots where kids and large tables fit right in.",
    omaha: "Omaha's family dinner options span classic steakhouses, Italian staples, and laid-back neighborhood restaurants across Midtown, Dundee, and Old Market.",
    "sioux-falls": "Sioux Falls makes group dining straightforward — roomy casual spots downtown and nearby keep dinner stress-free for mixed ages.",
    birmingham: "Birmingham's family-friendly staples run heavy on barbecue, Southern plates, and casual pizzerias across Five Points South and nearby neighborhoods.",
    anchorage: "Anchorage family dinners skew relaxed and filling — pizza parlors, casual diners, and welcoming seafood grills dominate around downtown.",
    philadelphia: "Philly neighborhood Italian joints, classic diners, and casual burger spots make family dinner easy outside the busiest late-night bar strips.",
  },
  "patio-outdoor": {
    austin: "Patio culture basically defines Austin dining — string lights, outdoor bars, and warm evenings most of the year.",
    denver: "Denver's patio season runs hard whenever the weather cooperates, and a lot of restaurants here are built around rooftop or mountain-facing seating.",
    nashville: "Nashville patios cluster around East Nashville and 12 South, often attached to a bar as much as a kitchen.",
    fargo: "Fargo makes the most of warm-weather patio season along Broadway — summer evenings bring outdoor tables out fast before winter returns.",
    "des-moines": "Des Moines patios light up from late spring through early fall around East Village, Court Avenue, and Gray's Lake-adjacent spots.",
    jackson: "Jackson's long warm season makes patio dining a big draw around Fondren and downtown — shade and evening breezes matter in midsummer.",
    omaha: "Omaha patios line the Old Market cobblestones, Blackstone, and Benson — busy whenever Midwest evenings stay warm.",
    "sioux-falls": "Sioux Falls outdoor seating peaks from May through September, clustering around downtown Phillips Avenue and riverfront-adjacent streets.",
    birmingham: "Birmingham patios stay usable much of the year, especially around Avondale, Lakeview, and Five Points South on mild Southern evenings.",
    anchorage: "Anchorage patios shine brightest during the endless daylight of summer — worth double-checking seasonal patio availability outside May–August.",
    philadelphia: "Philly's outdoor dining spans cobblestone alleys in Old City, sidewalk tables in Rittenhouse, and lively beer gardens across the city.",
  },
  "bars": {
    austin: "Austin's bar scene splits pretty cleanly between the loud energy of Sixth Street and the quieter dive bars scattered through East Austin.",
    denver: "Denver has one of the highest breweries-per-capita counts in the country, so \"bar\" here often really means \"taproom.\"",
    nashville: "Nashville bars mean honky-tonks on Broadway if you want live music, or quieter neighborhood spots if you don't.",
    fargo: "Fargo's bar scene mixes classic dive bars, college hangouts, and sleeker cocktail lounges within a few walkable blocks of Broadway.",
    "des-moines": "Des Moines bars span Court Avenue's busy weekend strip, laid-back neighborhood pubs on Ingersoll, and relaxed cocktail rooms in the East Village.",
    jackson: "Jackson bars stay friendly and unpretentious, anchored by neighborhood pubs and live-music spots around Fondren and downtown.",
    omaha: "Omaha's bar map splits naturally between the Old Market's classic pubs, Benson's music rooms, and Blackstone's busy cocktail strip.",
    "sioux-falls": "Sioux Falls keeps most of its best bars within walking distance downtown, ranging from quiet taverns to lively weekend pubs.",
    birmingham: "Birmingham bars stretch from classic dives in Five Points South to lively Lakeview spots and sleeker downtown cocktail lounges.",
    anchorage: "Anchorage bars skew warm, casual, and storytelling-friendly — classic downtown pubs sit steps from craft cocktail spots.",
    philadelphia: "Philadelphia is a great bar town at every level, from historic corner taverns and cash-only dives to sharp cocktail bars in Center City and Fishtown.",
  },
  "dessert-ice-cream": {
    austin: "Austin's dessert scene leans toward paletas and Texas-size ice cream scoops — perfect for the heat most of the year.",
    denver: "Denver's dessert spots often double as coffee shops, so don't be surprised if the best ice cream stop is also a cafe.",
    nashville: "Nashville has a real soft-serve and biscuit-dessert culture — worth trying something region-specific over a standard cone.",
    fargo: "Fargo still turns out for ice cream even when it's chilly — seasonal scoop stands sit alongside indoor dessert cafes near downtown.",
    "des-moines": "Des Moines dessert spots mix classic Midwest ice cream parlors with bakery-cafes across the East Village and Ingersoll.",
    jackson: "Jackson's long hot summers make dedicated ice cream shops, snoballs, and Southern dessert counters a real afternoon staple around Fondren and downtown.",
    omaha: "Omaha's dessert stops span classic scoop shops around the Old Market and Dundee alongside cupcake and pastry counters.",
    "sioux-falls": "Sioux Falls keeps ice cream and dessert shops concentrated near downtown and summer stroll corridors — a classic post-dinner walk stop.",
    birmingham: "Birmingham dessert options combine handmade ice cream shops, bakeries, and Southern sweets across Five Points South and Homewood-adjacent corridors.",
    anchorage: "Anchorage ice cream and dessert counters serve locals year-round, mixing fudge, gelato, and sweet bakery treats right downtown.",
    philadelphia: "Philly does dessert deeply — classic water ice windows, Italian cannoli counters, and artisan scoop shops pack South Philly and Center City.",
  },
  "bakeries": {
    austin: "Austin bakeries range from Texas-German kolache shops to modern sourdough spots — a wider range than you'd expect.",
    denver: "Denver's bakery scene has grown fast alongside its coffee culture, with a lot of overlap between the two.",
    nashville: "Nashville bakeries lean hard into biscuits and Southern baking traditions, alongside a newer wave of specialty sourdough shops.",
    fargo: "Fargo bakeries blend Upper Midwest classics — lefse, rolls, and doughnuts — with fresh bread and pastry counters around downtown.",
    "des-moines": "Des Moines punches above its weight for bakeries, mixing neighborhood doughnut shops, sourdough counters, and European-style pastry cafes.",
    jackson: "Jackson bakeries lean into Southern baking traditions — cakes, pies, and morning pastries — with early hours worth checking before you head out.",
    omaha: "Omaha bakeries range from longtime neighborhood pastry and doughnut shops to artisan bread counters near the Old Market and Dundee.",
    "sioux-falls": "Sioux Falls bakeries keep mornings cozy downtown, turning out classic Midwest doughnuts, pastries, and fresh loaves.",
    birmingham: "Birmingham bakeries mix classic Southern cakes, flaky biscuits, and modern laminated pastries across downtown and nearby neighborhoods.",
    anchorage: "Anchorage bakeries turn out hearty sourdough loaves, pastries, and warm morning goods — especially popular before early weekend hikes.",
    philadelphia: "Philadelphia is one of America's great bakery cities — crusty Italian bread, Jewish delis, soft pretzels, and corner pastry shops sit across South Philly and Center City.",
  },
  "breweries": {
    austin: "Austin's brewery scene is spread out — expect a short drive between taprooms rather than a walkable cluster.",
    denver: "Denver is arguably the best brewery city in the country per capita — taprooms are everywhere, especially in RiNo.",
    nashville: "Nashville's brewery scene is newer and smaller than its honky-tonk reputation suggests, concentrated mostly around Wedgewood-Houston.",
    fargo: "Fargo's craft breweries anchor the downtown social calendar, pairing spacious taprooms with rotating seasonal pours and occasional food trucks.",
    "des-moines": "Des Moines has built a genuinely fun taproom trail around downtown and the East Village, easy to pair with nearby lunch or patio stops.",
    jackson: "Jackson's taproom scene is compact and community-driven — fewer stops than big beer hubs, making it easy to try them all.",
    omaha: "Omaha supports a steady craft beer scene spread across the Old Market, Benson, and Midtown, with relaxed taprooms built for lingering.",
    "sioux-falls": "Sioux Falls packs an approachable cluster of craft taprooms around downtown and nearby blocks, especially lively on weekends.",
    birmingham: "Birmingham's brewery revival centers around Avondale and downtown, where big outdoor taprooms regularly host food trucks and live music.",
    anchorage: "Anchorage's craft breweries are famously proud of their local ingredients and big taprooms — easy stops after a day outdoors.",
    philadelphia: "Philadelphia's brewing heritage runs deep, from historic neighborhood beer halls to modern craft taprooms across Fishtown, Kensington, and Center City.",
  },
};

// Hand-written long-tail FAQ for flagship cities.
const FLAGSHIP_FAQ = {
  "brunch": {
    austin: { q: "What's the best brunch in Austin with a view?", a: "SpinPlate doesn't tag venues for \"view\" specifically — OpenStreetMap doesn't reliably track that. What we can filter on is outdoor seating, which is often the closest honest proxy. Toggle it on if a patio matters more than a specific skyline." },
    denver: { q: "What's the best brunch in Denver with a view?", a: "SpinPlate doesn't tag venues for \"view\" specifically — OpenStreetMap doesn't reliably track that. What we can filter on is outdoor seating, which is often the closest honest proxy. Toggle it on if a mountain-facing patio matters more than a specific view." },
    nashville: { q: "What's the best brunch in Nashville with a view?", a: "SpinPlate doesn't tag venues for \"view\" specifically — OpenStreetMap doesn't reliably track that. What we can filter on is outdoor seating, which is often the closest honest proxy. Toggle it on if a patio matters more than a specific skyline." },
  },
  "date-night": {
    austin: { q: "What's a good romantic date night spot in Austin?", a: "\"Romantic\" isn't something OpenStreetMap tags, so we can't filter for it directly. What tends to get closest is a quieter spot with outdoor seating — toggle that filter and set a tighter distance for something walkable and low-key." },
    denver: { q: "What's a good romantic date night spot in Denver?", a: "\"Romantic\" isn't something OpenStreetMap tags, so we can't filter for it directly. What tends to get closest is a quieter spot with outdoor seating — toggle that filter and set a tighter distance for something walkable and low-key." },
    nashville: { q: "What's a good romantic date night spot in Nashville?", a: "\"Romantic\" isn't something OpenStreetMap tags, so we can't filter for it directly. What tends to get closest is a quieter spot with outdoor seating — toggle that filter and set a tighter distance for something walkable and low-key." },
    omaha: { q: "Where should I go for date night in Omaha?", a: "Set distance to 3km centered on downtown to pull Old Market and Midtown restaurants, then turn on \"open now\" before heading out. Spin again if you want a different cuisine without scrolling through review lists." },
  },
  "coffee": {
    austin: { q: "What's a good coffee shop in Austin for working?", a: "We don't have a reliable \"has wifi\" or \"laptop-friendly\" tag to filter on — OSM/Geoapify coverage for that is spotty. Outdoor seating is the one proxy we do have, so it's worth toggling if you want options beyond a counter and two stools." },
    denver: { q: "What's a good coffee shop in Denver for working?", a: "We don't have a reliable \"has wifi\" or \"laptop-friendly\" tag to filter on — coverage for that is spotty. Outdoor seating is the one proxy we do have, so it's worth toggling if you want options beyond a counter and two stools." },
    nashville: { q: "What's a good coffee shop in Nashville for working?", a: "We don't have a reliable \"has wifi\" or \"laptop-friendly\" tag to filter on — coverage for that is spotty. Outdoor seating is the one proxy we do have, so it's worth toggling if you want options beyond a counter and two stools." },
  },
  "food-trucks": {
    austin: { q: "Are there food trucks near me in Austin open late?", a: "Depends entirely on how well the truck's hours are mapped — a lot of trucks don't list hours at all. Turn on \"open now\" to filter out the ones marked closed, but treat anything marked \"unknown\" as worth a quick call first." },
    denver: { q: "Are there food trucks near me in Denver open late?", a: "Depends entirely on how well the truck's hours are mapped — a lot of trucks don't list hours at all. Turn on \"open now\" to filter out the ones marked closed, but treat anything marked \"unknown\" as worth a quick call first." },
    nashville: { q: "Are there food trucks near me in Nashville open late?", a: "Depends entirely on how well the truck's hours are mapped — a lot of trucks don't list hours at all. Turn on \"open now\" to filter out the ones marked closed, but treat anything marked \"unknown\" as worth a quick call first." },
    philadelphia: { q: "Where can I find food trucks and quick street food in Philadelphia?", a: "Center City and University City hold the densest concentration of mapped quick-service carts and counters. Tighten the radius to 1km for walkable midday options, and double-check hours since many carts don't publish fixed schedules." },
  },
  "happy-hour": {
    austin: { q: "What's the best happy hour in Austin?", a: "SpinPlate doesn't track drink specials or pricing — that's not in the map data. What it can tell you is which bars near Rainey Street or South Congress are actually open right now; the pricing part is still on you to check." },
    denver: { q: "What's the best happy hour in Denver?", a: "SpinPlate doesn't track drink specials or pricing — that's not in the map data. Since a lot of Denver's happy hour culture happens in taprooms rather than bars, it's worth toggling into the Breweries category too if a bar search comes up thin." },
    nashville: { q: "What's the best happy hour in Nashville?", a: "SpinPlate doesn't track drink specials or pricing — that's not in the map data. Near Broadway, \"open now\" matters more than usual since crowds build fast right after 5pm." },
  },
  "lunch": {
    austin: { q: "Where's a quick lunch spot in Austin?", a: "Set the distance to 1km and turn on open-now — Austin's fastest lunch options downtown are food trucks, which this occasion pulls in alongside sit-down spots." },
    denver: { q: "Where's a quick lunch spot in Denver?", a: "Set the distance to 1km and turn on open-now. Downtown Denver's lunch crowd moves fast on weekdays, so anywhere marked \"unknown\" hours is worth a quick call first." },
    nashville: { q: "Where's a quick lunch spot in Nashville?", a: "Set the distance to 1km and turn on open-now. Near Broadway, lunch spots get busy fast with the tourist crowd — a block or two off the main strip usually means a shorter wait." },
    "des-moines": { q: "Where should I grab lunch in downtown Des Moines?", a: "Keep distance at 1km to stay inside the walkable Court Avenue and East Village core, and turn on \"open now\" to skip dinner-only kitchens during a midday break." },
    omaha: { q: "Where can I find a quick lunch near downtown Omaha?", a: "Filter to 1km or 3km and turn on \"open now\" to pull open cafes and fast-casual restaurants around the Old Market and downtown without wading through closed dinner spots." },
    "sioux-falls": { q: "What's open for lunch in downtown Sioux Falls?", a: "Setting the radius to 1km focuses right on Phillips Avenue and surrounding downtown blocks, pulling real mapped restaurants and fast-casual lunch stops." },
  },
  "late-night": {
    austin: { q: "What's open late in Austin?", a: "Toggle \"stays open late\" — Austin genuinely has more mapped late-night options than most cities on this list, especially near the entertainment district downtown." },
    denver: { q: "What's open late in Denver?", a: "Toggle \"stays open late.\" Denver thins out faster on weeknights than you'd expect — this filter matters more here than in a city that never really closes." },
    nashville: { q: "What's open late in Nashville?", a: "Toggle \"stays open late.\" Broadway's honky-tonks keep kitchens running later than most of the city, so distance from downtown matters a lot for this one." },
    fargo: { q: "What's open late in Fargo, ND?", a: "Toggle \"stays open late\" to narrow to mapped bars, pubs, and fast-food spots with hours past 10pm. Most late-night choices cluster around downtown Broadway and major corridors — if a spot lists unknown hours, call ahead before heading out." },
    anchorage: { q: "What food is open late in Anchorage, AK?", a: "Use the \"stays open late\" toggle to filter for pubs and fast-casual kitchens mapped past 10pm. Hours can shift between summer peak season and winter, so treat unmapped hours as worth a quick check." },
  },
  "family-dinner": {
    austin: { q: "Is there a good family dinner spot in Austin?", a: "There's no \"kid-friendly\" tag to filter on, so this pulls the same restaurant pool as any dinner search. Austin's patio-heavy, casual restaurants tend to work fine for families even without a dedicated kids' menu." },
    denver: { q: "Is there a good family dinner spot in Denver?", a: "There's no \"kid-friendly\" tag to filter on. If a restaurant search comes up thin, Denver's family-hour brewery scene is worth checking under Breweries instead." },
    nashville: { q: "Is there a good family dinner spot in Nashville?", a: "There's no \"kid-friendly\" tag to filter on. Nashville's Southern comfort food restaurants tend to be casual and filling, which usually works fine with kids in tow." },
    omaha: { q: "Where's an easy family dinner spot in Omaha, NE?", a: "There's no \"kid-friendly\" tag in OpenStreetMap, so SpinPlate gently favors fully mapped sit-down restaurants across Omaha's core — use the cuisine filter to narrow quickly to pizza, Italian, or American classics." },
    birmingham: { q: "Where can I take the family for dinner in Birmingham, AL?", a: "Use the cuisine chips right above the spin button to agree on a style fast. Because OpenStreetMap doesn't carry kid-friendly tags, picking a well-mapped casual restaurant gives the most reliable result." },
  },
  "patio-outdoor": {
    austin: { q: "Where can I eat outside in Austin?", a: "This filters for the outdoor_seating tag specifically. Austin has more of these mapped than most cities here — patio dining is basically the default, not the exception." },
    denver: { q: "Where can I eat outside in Denver?", a: "This filters for the outdoor_seating tag specifically. Denver's patio season is real but seasonal — worth double-checking that a spot's patio is actually open if you're spinning outside of summer." },
    nashville: { q: "Where can I eat outside in Nashville?", a: "This filters for the outdoor_seating tag specifically. East Nashville and 12 South have the highest concentration of mapped outdoor seating in the city." },
    jackson: { q: "Where can I eat outside in Jackson, MS?", a: "This pulls restaurants, cafes, and bars explicitly tagged with outdoor seating around Jackson and Fondren. Always worth checking shade or weather hours during peak summer heat." },
  },
  "bars": {
    austin: { q: "What's a good bar in Austin?", a: "No ratings here — just mapped bars and pubs within your radius. Sixth Street will skew loud and crowded; East Austin picks tend to be quieter." },
    denver: { q: "What's a good bar in Denver?", a: "No ratings here. Worth knowing: a lot of what Denver calls a \"bar\" is really a brewery taproom — check the Breweries category too if this one feels thin." },
    nashville: { q: "What's a good bar in Nashville?", a: "No ratings here. Broadway bars mean live music and crowds; anywhere else in the city will be noticeably quieter." },
  },
  "dessert-ice-cream": {
    austin: { q: "Where's good ice cream in Austin?", a: "This searches ice cream shops and dessert cafes specifically, not restaurants with a dessert menu. Texas heat means Austin has more of these mapped than you'd guess." },
    denver: { q: "Where's good ice cream in Denver?", a: "This searches ice cream shops and dessert cafes specifically. A lot of Denver's dessert spots double as coffee shops, so some overlap with the Coffee category is normal." },
    nashville: { q: "Where's good ice cream in Nashville?", a: "This searches ice cream shops and dessert cafes specifically. Worth trying a soft-serve or biscuit-dessert spot here over a standard scoop shop if one comes up." },
    jackson: { q: "Where can I get ice cream or dessert in Jackson, MS?", a: "This searches dedicated ice cream parlors and dessert cafes in Jackson — not general restaurants with a dessert menu. Widen the distance filter to 5km+ if you want the widest pool of scoop shops." },
  },
  "bakeries": {
    austin: { q: "What's a good bakery in Austin?", a: "This filters for shops tagged specifically as bakeries, not cafes that sell pastries on the side. Austin's range runs from Texas-German kolache shops to modern sourdough." },
    denver: { q: "What's a good bakery in Denver?", a: "This filters for shops tagged specifically as bakeries. Denver's bakery scene has grown alongside its coffee culture — some overlap with the Coffee category is normal." },
    nashville: { q: "What's a good bakery in Nashville?", a: "This filters for shops tagged specifically as bakeries. Nashville leans hard into biscuits and Southern baking traditions here." },
    "des-moines": { q: "What's a good bakery in Des Moines, IA?", a: "This pulls dedicated bakeries mapped in Des Moines — bread, pastry, and doughnut shops rather than general cafes. Turn on \"open now\" early in the day since many bakeries sell out or close by mid-afternoon." },
  },
  "breweries": {
    austin: { q: "What breweries are near me in Austin?", a: "This looks for taprooms specifically, not brewing facilities without public seating. Austin's scene is spread out, so expect a short drive between stops rather than a walkable cluster." },
    denver: { q: "What breweries are near me in Denver?", a: "This looks for taprooms specifically. Denver is arguably the best brewery city in the country per capita — RiNo alone has a dense cluster worth a wider radius." },
    nashville: { q: "What breweries are near me in Nashville?", a: "This looks for taprooms specifically. Nashville's brewery scene is newer and smaller than the honky-tonk reputation suggests — Wedgewood-Houston is the area to check." },
  },
};

// Clean, grammatically natural labels per occasion for SEO titles,
// descriptions, and FAQs — avoids awkward phrases like "Bakeries spots"
// or "Late Night spots".
export const OCCASION_SEO = {
  brunch: { title: "Brunch Spots", noun: "brunch spots", shortNoun: "brunch" },
  "date-night": { title: "Date Night Restaurants", noun: "date-night restaurants", shortNoun: "date night" },
  coffee: { title: "Coffee Shops", noun: "coffee shops", shortNoun: "coffee" },
  "food-trucks": { title: "Quick Bites & Street Food", noun: "quick-bite and street-food spots", shortNoun: "quick bites" },
  "happy-hour": { title: "Happy Hour Bars", noun: "happy-hour bars and pubs", shortNoun: "happy hour" },
  lunch: { title: "Lunch Spots", noun: "lunch spots", shortNoun: "lunch" },
  "late-night": { title: "Late Night Food", noun: "late-night food spots", shortNoun: "late-night food" },
  "family-dinner": { title: "Family Dinner Restaurants", noun: "family-friendly restaurants", shortNoun: "family dinner" },
  "patio-outdoor": { title: "Patio & Outdoor Dining", noun: "patio and outdoor dining spots", shortNoun: "outdoor dining" },
  bars: { title: "Bars & Pubs", noun: "bars and pubs", shortNoun: "bars" },
  "dessert-ice-cream": { title: "Ice Cream & Desserts", noun: "ice cream and dessert shops", shortNoun: "ice cream and dessert" },
  bakeries: { title: "Bakeries", noun: "bakeries", shortNoun: "bakeries" },
  breweries: { title: "Breweries & Taprooms", noun: "brewery taprooms", shortNoun: "breweries" },
};

const UK_OCCASION_SEO_OVERRIDES = {
  "food-trucks": { title: "Street Food & Quick Bites", noun: "street-food and takeaway spots", shortNoun: "street food" },
  "patio-outdoor": { title: "Beer Gardens & Outdoor Dining", noun: "beer gardens and outdoor dining spots", shortNoun: "outdoor dining" },
  bars: { title: "Pubs & Bars", noun: "pubs and bars", shortNoun: "pubs" },
  "happy-hour": { title: "Pubs & Happy Hour Bars", noun: "pubs and early-evening bars", shortNoun: "happy hour" },
};

const AU_OCCASION_SEO_OVERRIDES = {
  coffee: { title: "Cafes & Coffee Shops", noun: "cafes and coffee shops", shortNoun: "coffee" },
  "food-trucks": { title: "Street Food & Quick Bites", noun: "street-food and takeaway spots", shortNoun: "street food" },
  "patio-outdoor": { title: "Beer Gardens & Outdoor Dining", noun: "beer gardens and outdoor dining spots", shortNoun: "outdoor dining" },
  bars: { title: "Pubs & Bars", noun: "pubs and bars", shortNoun: "pubs" },
  "happy-hour": { title: "Pubs & Happy Hour Bars", noun: "pubs and happy-hour bars", shortNoun: "happy hour" },
};

const IE_OCCASION_SEO_OVERRIDES = {
  coffee: { title: "Cafes & Coffee Shops", noun: "cafes and coffee shops", shortNoun: "coffee" },
  "food-trucks": { title: "Street Food & Quick Bites", noun: "street-food and takeaway spots", shortNoun: "street food" },
  "patio-outdoor": { title: "Beer Gardens & Outdoor Dining", noun: "beer gardens and outdoor dining spots", shortNoun: "outdoor dining" },
  bars: { title: "Pubs & Bars", noun: "pubs and bars", shortNoun: "pubs" },
  "happy-hour": { title: "Pubs & Early Evening Drinks", noun: "pubs and lively bars", shortNoun: "evening drinks" },
};

const NZ_OCCASION_SEO_OVERRIDES = {
  coffee: { title: "Cafes & Coffee Shops", noun: "cafes and coffee shops", shortNoun: "coffee" },
  "food-trucks": { title: "Street Food & Quick Bites", noun: "street-food and takeaway spots", shortNoun: "street food" },
  "patio-outdoor": { title: "Outdoor Dining & Beer Gardens", noun: "outdoor dining spots and beer gardens", shortNoun: "outdoor dining" },
  bars: { title: "Bars & Pubs", noun: "bars and pubs", shortNoun: "bars" },
};

const COUNTRY_OCCASION_SEO_OVERRIDES = {
  UK: UK_OCCASION_SEO_OVERRIDES,
  AU: AU_OCCASION_SEO_OVERRIDES,
  IE: IE_OCCASION_SEO_OVERRIDES,
  NZ: NZ_OCCASION_SEO_OVERRIDES,
};

export function getOccasionSeo(city, occasion) {
  const countryOverrides = COUNTRY_OCCASION_SEO_OVERRIDES[city?.country];
  if (countryOverrides && countryOverrides[occasion.slug]) {
    return countryOverrides[occasion.slug];
  }
  return (
    OCCASION_SEO[occasion.slug] || {
      title: occasion.name,
      noun: `${occasion.name.toLowerCase()} spots`,
      shortNoun: occasion.name.toLowerCase(),
    }
  );
}

const META_NO_CUISINE_SLUGS = new Set([
  "happy-hour",
  "bars",
  "breweries",
  "coffee",
  "bakeries",
  "dessert-ice-cream",
]);

function stableHash(str) {
  let h = 0;
  for (let i = 0; i < str.length; i++) h = (h * 31 + str.charCodeAt(i)) >>> 0;
  return h;
}

// Builds click-worthy, length-checked <title> (<= ~60 chars) and
// <meta name="description"> (120-160 chars) using real live Geoapify counts
// and top cuisines when available — never invents fake numbers.
export function getCenterWord(city) {
  return ["UK", "AU", "IE", "NZ"].includes(city?.country) ? "central" : "downtown";
}

export function getLocationShortLabel(city) {
  if (city?.country === "UK") return "UK";
  if (city?.country === "CA") return city.province || "CA";
  if (city?.country === "AU") return city.state || "AU";
  if (city?.country === "IE") return "IE";
  if (city?.country === "NZ") return "NZ";
  return city?.state || "";
}

export function getCountryName(city) {
  if (city?.country === "UK") return "United Kingdom";
  if (city?.country === "CA") return "Canada";
  if (city?.country === "AU") return "Australia";
  if (city?.country === "IE") return "Ireland";
  if (city?.country === "NZ") return "New Zealand";
  return "United States";
}

export function getCountryHref(city) {
  if (city?.country === "UK") return "/uk";
  if (city?.country === "CA") return "/ca";
  if (city?.country === "AU") return "/au";
  if (city?.country === "IE") return "/ie";
  if (city?.country === "NZ") return "/nz";
  return "/us";
}

export function getCityRegionName(city) {
  if (city?.country === "UK") return UK_REGION_NAMES[city.region] || city.region;
  if (city?.country === "CA") return CA_REGION_NAMES[city.region] || city.region;
  if (city?.country === "AU") return AU_REGION_NAMES[city.region] || city.region;
  if (city?.country === "IE") return IE_REGION_NAMES[city.region] || city.region;
  if (city?.country === "NZ") return NZ_REGION_NAMES[city.region] || city.region;
  return STATE_NAMES[city?.state] || city?.state || "";
}

export function getCityRegionHref(city) {
  if (city?.country === "UK") return `/uk/${city.region}`;
  if (city?.country === "CA") return `/ca/${city.region}`;
  if (city?.country === "AU") return `/au/${city.region}`;
  if (city?.country === "IE") return `/ie/${city.region}`;
  if (city?.country === "NZ") return `/nz/${city.region}`;
  return `/state/${city.state.toLowerCase()}`;
}

export function getCityOccasionHref(city, occasion) {
  const occasionSlug = typeof occasion === "string" ? occasion : occasion.slug;
  if (city?.country === "UK") return `/uk/${city.slug}/${occasionSlug}`;
  if (city?.country === "CA") return `/ca/${city.slug}/${occasionSlug}`;
  if (city?.country === "AU") return `/au/${city.slug}/${occasionSlug}`;
  if (city?.country === "IE") return `/ie/${city.slug}/${occasionSlug}`;
  if (city?.country === "NZ") return `/nz/${city.slug}/${occasionSlug}`;
  return `/${city.slug}/${occasionSlug}`;
}

export function buildSeoMeta(city, occasion, stats) {
  const seo = getOccasionSeo(city, occasion);
  const count = stats?.count || 0;
  const countLabel = stats?.capped ? "100+" : String(count);
  const placeTag = getLocationShortLabel(city);

  let title = count > 0
    ? `${seo.title} in ${city.name}, ${placeTag} (${countLabel} Mapped)`
    : `${seo.title} in ${city.name}, ${placeTag} — SpinPlate`;
  if (title.length > 62) {
    title = count > 0
      ? `${seo.title} in ${city.name} (${countLabel}) | SpinPlate`
      : `${seo.title} in ${city.name} | SpinPlate`;
  }

  let description;
  if (count > 0) {
    const showCuisines = !META_NO_CUISINE_SLUGS.has(occasion.slug);
    const cuisines = showCuisines ? (stats?.topCuisines || []).slice(0, 2) : [];
    const hoods = (stats?.topNeighborhoods || []).slice(0, 2);

    let detailBit = "";
    if (cuisines.length) {
      detailBit = `, including ${cuisines.join(" & ")}`;
    } else if (hoods.length) {
      detailBit = ` around ${hoods.join(" & ")}`;
    }

    const extraFilterBit =
      occasion.extraFilter === "lateNight"
        ? "Filter open late"
        : occasion.extraFilter === "outdoorOnly"
        ? "Filter outdoor seating"
        : "Filter open now";
    description = `Explore ${countLabel} real ${seo.noun} near ${city.name}, ${placeTag}${detailBit}. ${extraFilterBit} or distance & spin one pick instantly.`;
    if (description.length > 160) {
      description = `Explore ${countLabel} real ${seo.noun} near ${city.name}, ${placeTag}${detailBit}. ${extraFilterBit} & spin one pick.`;
    }
  } else {
    description = `Find real ${seo.noun} near ${city.name}, ${placeTag} from live map data. Filter open now or distance, browse nearby picks, and spin one spot.`;
  }

  if (description.length > 160) {
    const sliced = description.slice(0, 157);
    const lastSpace = sliced.lastIndexOf(" ");
    description = `${(lastSpace > 100 ? sliced.slice(0, lastSpace) : sliced).trimEnd()}…`;
  }

  return { title, description, seo };
}

// Long-tail FAQ template for non-flagship cities — {city} interpolated
// at render time. Honest about underlying map coverage.
const GENERIC_FAQ_TEMPLATE = {
  brunch: { q: "What's the best brunch in {city} with a view?", a: "SpinPlate doesn't tag venues for \"view\" specifically — open map data rarely tracks that. Outdoor seating is the closest honest proxy; toggle it on if fresh air matters more than a specific skyline." },
  "date-night": { q: "What's a good romantic date night spot in {city}?", a: "\"Romantic\" isn't something the map data tags directly. Tightening the radius to a walkable area and prioritizing sit-down kitchens with full details tends to surface stronger date-night picks." },
  coffee: { q: "What's a good coffee shop in {city} for working?", a: "There's no reliable wifi or laptop-friendly tag to filter on. Check each sample card's website link or opening hours before heading over to work." },
  "food-trucks": { q: "Does this {city} page include food trucks and quick counters?", a: "Yes — it pulls street food, takeaway counters, and fast-casual spots mapped within the search radius. Local independents are prioritized over major chains, and hours are worth a quick check." },
  "happy-hour": { q: "Where's a good happy hour in {city}?", a: "SpinPlate doesn't track drink specials or pricing. What it does give you is which mapped bars and pubs are nearby and open now so you can pick a spot quickly." },
  lunch: { q: "Where can I get a quick lunch near me in {city}?", a: "Keep distance at 1km and switch on \"open now\" so dinner-only kitchens don't clutter your midday break." },
  "late-night": { q: "What's open late near me in {city}?", a: "Toggle \"stays open late\" to restrict the pool to mapped spots whose hours run past 10pm. Anything without listed hours is worth confirming before you head out." },
  "family-dinner": { q: "What's a good family-friendly dinner spot in {city}?", a: "Open map data doesn't carry a kid-friendly flag, so SpinPlate surfaces well-mapped sit-down restaurants with accessible and outdoor-seating tags where available." },
  "patio-outdoor": { q: "Where can I eat outside in {city}?", a: "This filters specifically for venues tagged with outdoor seating — actual map tags rather than guesses, though coverage varies by area." },
  bars: { q: "What's a good bar or pub near me in {city}?", a: "No star ratings here — just mapped bars, pubs, and biergartens within your radius. Use distance and open-now filters, then spin again if the vibe isn't right." },
  "dessert-ice-cream": { q: "Where can I get dessert or ice cream near me in {city}?", a: "This focuses specifically on dedicated ice cream shops and dessert cafes — not general restaurants that happen to carry a dessert menu." },
  bakeries: { q: "What's a good bakery in {city}?", a: "This filters for shops tagged specifically as bakeries — bread, pastry, and morning bake shops rather than sit-down cafes." },
  breweries: { q: "Are there any breweries near me in {city}?", a: "This searches mapped taprooms set up for on-site drinks rather than production-only breweries without a tasting room." },
};

// Generates 4 concise, varied, data-grounded FAQs per page instead of
// repeating the exact same 6 boilerplate questions across 1,768 URLs.
function getStandardFaqs(city, occasion, stats) {
  const seo = getOccasionSeo(city, occasion);
  const radiusKm = occasion.radiusMeters / 1000;
  const h = stableHash(`${city.slug}:${occasion.slug}`);
  const centerWord = getCenterWord(city);
  const countLabel = stats?.capped ? "100+" : String(stats?.count || 0);
  const hoods = stats?.topNeighborhoods || [];
  const hoodLine =
    hoods.length >= 2
      ? ` The densest mapped pockets sit around ${hoods.slice(0, 3).join(", ")}.`
      : hoods.length === 1
      ? ` Many mapped listings sit around ${hoods[0]}.`
      : "";

  const qCountVariants = [
    `How many ${seo.noun} are mapped in ${city.name}?`,
    `What does the ${city.name} ${seo.shortNoun} pool cover?`,
    `How big is the ${seo.shortNoun} list around ${city.name}?`,
  ];
  const aCount = stats?.count
    ? `SpinPlate currently pulls ${countLabel} real ${seo.noun} within ${radiusKm}km of ${centerWord} ${city.name} from OpenStreetMap via Geoapify.${hoodLine} ${stats.closePct >= 40 ? `${stats.closePct}% sit inside ${stats.halfRadiusKm}km.` : ""}`.trim()
    : `SpinPlate queries live OpenStreetMap listings within ${radiusKm}km of ${centerWord} ${city.name} every time you spin, so counts stay aligned with the map rather than a stale list.`;

  const qHoursVariants = [
    `Can I filter ${city.name} ${seo.shortNoun} by what's open now?`,
    `Are the ${seo.noun} shown in ${city.name} actually open?`,
    `How do opening hours work for ${seo.shortNoun} in ${city.name}?`,
  ];
  const hoursPctBit = stats?.hoursPct >= 20 ? ` Roughly ${stats.hoursPct}% of mapped spots here include posted hours.` : "";
  const aHours = `Turn on "open now" to exclude places marked closed in ${city.name}'s local time.${hoursPctBit} Spots without mapped hours stay labeled as unknown rather than dropped automatically.`;

  const qPickVariants = [
    `Why doesn't SpinPlate rank ${city.name} ${seo.noun} by star ratings?`,
    `How does the spinner choose one ${seo.shortNoun} spot in ${city.name}?`,
    `How are ${seo.noun} selected on this ${city.name} page?`,
  ];
  const outdoorBit = stats?.outdoorPct >= 15 ? ` About ${stats.outdoorPct}% also carry outdoor-seating tags.` : "";
  const aPick =
    h % 2 === 0
      ? `Open map data doesn't carry reliable review scores, so we don't invent ratings. The spinner picks randomly from your filtered pool with a gentle nudge toward fuller listings — name, address, hours, and website.${outdoorBit}`
      : `After you set distance (1km, 3km, or 5km+) and filters, SpinPlate picks one spot at random instead of giving you another ranked list to scroll through.${outdoorBit}`;

  return [
    { q: qCountVariants[h % qCountVariants.length], a: aCount },
    { q: qHoursVariants[(h + 1) % qHoursVariants.length], a: aHours },
    { q: qPickVariants[(h + 2) % qPickVariants.length], a: aPick },
  ];
}

function getLongTailFaq(city, occasion) {
  const isUs = !city.country || city.country === "US";
  if (isUs && city.flagship && FLAGSHIP_FAQ[occasion.slug]?.[city.slug]) {
    return FLAGSHIP_FAQ[occasion.slug][city.slug];
  }
  const template = GENERIC_FAQ_TEMPLATE[occasion.slug];
  return {
    q: template.q.replace("{city}", city.name),
    a: template.a.replace("{city}", city.name),
  };
}

export function getFaqs(city, occasion, stats = null) {
  return [...getStandardFaqs(city, occasion, stats), getLongTailFaq(city, occasion)];
}

export function getCityNote(city, occasion) {
  if (!city.flagship) return null;
  if (city.country === "UK") {
    return UK_CITY_NOTES[occasion.slug]?.[city.slug] || null;
  }
  if (city.country === "CA") {
    return CA_CITY_NOTES[occasion.slug]?.[city.slug] || null;
  }
  if (city.country === "AU") {
    return AU_CITY_NOTES[occasion.slug]?.[city.slug] || null;
  }
  if (city.country === "IE") {
    return IE_CITY_NOTES[occasion.slug]?.[city.slug] || null;
  }
  if (city.country === "NZ") {
    return NZ_CITY_NOTES[occasion.slug]?.[city.slug] || null;
  }
  return CITY_NOTES[occasion.slug]?.[city.slug] || null;
}

const OCCASION_TIP_VARIANTS = {
  brunch: [
    "Spinning earlier on weekends usually means shorter waits at popular cafes.",
    "Narrowing to 1km helps turn brunch into a walkable morning instead of a drive.",
    "Use the outdoor-seating toggle if you're hoping to sit outside when weather cooperates.",
  ],
  "date-night": [
    "If atmosphere matters most, toggle outdoor seating and tighten the distance for a walkable stop.",
    "Check each sample card's website link if you want to peek at menus or book ahead.",
    "Date-night picks lean toward sit-down restaurants with fuller details rather than fast-casual spots.",
  ],
  coffee: [
    "Because wifi and seating aren't reliably tagged, peeking at the map pin or website helps if you plan to work.",
    "Keep the radius at 1km to surface independents actually on your walk.",
    "Turn on open-now early or late in the day since smaller roasters often close mid-afternoon.",
  ],
  "food-trucks": [
    "Street-food and quick-counter hours vary a lot — verify listings without posted hours before heading out.",
    "SpinPlate ranks independent stalls, markets, and local counters ahead of major fast-food chains in the sample list.",
    "Tighten to 1–3km to find quick walkable bites rather than highway drive-thrus.",
  ],
  "happy-hour": [
    "Drink specials and prices aren't tracked in open map data — confirm deals on the venue's website or at the bar.",
    "Switch on open-now right after work so early-evening choices match who's actually pouring.",
    "Widen to 5km+ if you want to explore neighbourhoods beyond the core bar strip.",
  ],
  lunch: [
    "A tight 1km distance filter makes the biggest difference when your lunch break is short.",
    "Turning on open-now helps skip dinner-only kitchens that aren't open midday.",
    "Use cuisine chips above the spin button to settle a group lunch in one tap.",
  ],
  "late-night": [
    "Switch on \"stays open late\" so early-closing kitchens drop out of the pool automatically.",
    "Late-night hours shift between weeknights and weekends — check posted hours when listed.",
    "Fewer spots list exact late closing times, so confirm anything marked unknown before walking over.",
  ],
  "family-dinner": [
    "No kid-friendly tag exists in open map data, so well-mapped sit-down restaurants and accessible listings are surfaced first.",
    "Use cuisine filters to pick a style everyone agrees on before spinning.",
    "Outdoor seating can make noisy or larger group dinners much easier in warm weather.",
  ],
  "patio-outdoor": [
    "Results rely on explicit outdoor-seating tags, so a shorter list can simply mean fewer venues have that detail mapped.",
    "Always double-check seasonal patio status outside warmer months.",
    "Pair with open-now so afternoon and evening picks match current service hours.",
  ],
  bars: [
    "No ratings factor into the spin — if the first pub or bar doesn't fit the mood, spin again.",
    "Switch between 1km for a walkable crawl or 3–5km+ to explore another neighbourhood.",
    "Pubs, biergartens, and cocktail bars all live in this pool — check the venue link if you care about vibe.",
  ],
  "dessert-ice-cream": [
    "This keeps dedicated ice cream, gelato, and dessert shops separate from full restaurants.",
    "Open-now helps catch seasonal scoop stands that close early or take winter breaks.",
    "Widen to 5km+ if a tight radius only turns up a couple of sweet shops.",
  ],
  bakeries: [
    "Filters specifically for dedicated bakeries and bread shops rather than general cafes.",
    "Morning visits give you the widest selection before popular pastries sell out.",
    "Turn on open-now in the afternoon — many independent bakeries close once daily batches run out.",
  ],
  breweries: [
    "Focuses on mapped taprooms open for drinks on-site rather than production-only breweries.",
    "Because taprooms spread out in many cities, 5km+ usually returns the strongest pool.",
    "Check posted hours before visiting, since smaller taprooms often open later midweek.",
  ],
};

export function getOccasionTip(occasionSlug, citySlug = "") {
  const variants = OCCASION_TIP_VARIANTS[occasionSlug];
  if (!variants || !variants.length) return "";
  const idx = citySlug ? stableHash(`${citySlug}:${occasionSlug}:tip`) % variants.length : 0;
  return variants[idx];
}

// Converts a hex color like "#C1553A" into an rgba() string with the given
// alpha, for tinted backgrounds/borders derived from a city's accent color.
export function withAlpha(hex, alpha) {
  const clean = hex.replace("#", "");
  const r = parseInt(clean.substring(0, 2), 16);
  const g = parseInt(clean.substring(2, 4), 16);
  const b = parseInt(clean.substring(4, 6), 16);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

export function getCityBySlug(slug) {
  return CITIES.find((c) => c.slug === slug);
}

export function getOccasionBySlug(slug) {
  return OCCASIONS.find((o) => o.slug === slug);
}

export function getAllCityOccasionPaths() {
  const paths = [];
  CITIES.forEach((city) => {
    OCCASIONS.forEach((occasion) => {
      paths.push({ city: city.slug, occasion: occasion.slug });
    });
  });
  return paths;
}

// ---------- Multi-city state hub helpers ----------
// Supports both single-city and multi-city states cleanly. Primary city
// favors flagship cities first, then preserves declaration order so existing
// URLs and featured placements remain completely stable.
export function getCitiesByState(stateSlug) {
  const abbr = stateSlug.toUpperCase();
  return CITIES
    .filter((c) => c.state === abbr)
    .sort((a, b) => Number(Boolean(b.flagship)) - Number(Boolean(a.flagship)));
}

export function getAllStateSlugs() {
  return [...new Set(CITIES.map((c) => c.state.toLowerCase()))];
}

export function getStateBySlug(stateSlug) {
  const slug = stateSlug.toLowerCase();
  const cities = getCitiesByState(slug);
  if (!cities.length) return null;
  const primary = cities[0];
  return {
    slug,
    abbr: primary.state,
    name: STATE_NAMES[primary.state],
    city: primary,
    cities,
  };
}

export function getAllStates() {
  return getAllStateSlugs().map((slug) => getStateBySlug(slug)).filter(Boolean);
}

// ---------- Multi-country & regional helpers ----------
export const ALL_CITIES = [
  ...CITIES.map((c) => ({ ...c, country: "US" })),
  ...UK_CITIES,
  ...CA_CITIES,
  ...AU_CITIES,
  ...IE_CITIES,
  ...NZ_CITIES,
];

export const COUNTRIES = [
  {
    code: "US",
    slug: "us",
    name: "United States",
    shortName: "US",
    flag: "🇺🇸",
    href: "/us",
    regionLabel: "50 states",
    cityCount: CITIES.length,
    accent: "#C1553A",
    accentText: "#E8977F",
    blurb: "All 50 states, flagship city guides, and 21 mid-sized food towns.",
  },
  {
    code: "UK",
    slug: "uk",
    name: "United Kingdom",
    shortName: "UK",
    flag: "🇬🇧",
    href: "/uk",
    regionLabel: "12 regions",
    cityCount: UK_CITIES.length,
    accent: "#3A7D7C",
    accentText: "#8AD1CF",
    blurb: "England, Scotland, Wales, and Northern Ireland — from Bristol to Edinburgh.",
  },
  {
    code: "CA",
    slug: "ca",
    name: "Canada",
    shortName: "Canada",
    flag: "🇨🇦",
    href: "/ca",
    regionLabel: "11 provinces & territories",
    cityCount: CA_CITIES.length,
    accent: "#B0423A",
    accentText: "#EB9088",
    blurb: "Coast to coast — Toronto, Vancouver, Montreal, Halifax, and Whitehorse.",
  },
  {
    code: "AU",
    slug: "au",
    name: "Australia",
    shortName: "Australia",
    flag: "🇦🇺",
    href: "/au",
    regionLabel: "8 states & territories",
    cityCount: AU_CITIES.length,
    accent: "#2E6F8C",
    accentText: "#82C2DE",
    blurb: "Sydney, Melbourne, Brisbane, Perth, Adelaide, Hobart & Darwin.",
  },
  {
    code: "IE",
    slug: "ie",
    name: "Ireland",
    shortName: "Ireland",
    flag: "🇮🇪",
    href: "/ie",
    regionLabel: "4 provinces",
    cityCount: IE_CITIES.length,
    accent: "#3B7A57",
    accentText: "#8FD1AC",
    blurb: "Dublin, Cork, Galway, Kilkenny & more across all four provinces.",
  },
  {
    code: "NZ",
    slug: "nz",
    name: "New Zealand",
    shortName: "NZ",
    flag: "🇳🇿",
    href: "/nz",
    regionLabel: "10 regions",
    cityCount: NZ_CITIES.length,
    accent: "#497A64",
    accentText: "#94C4AE",
    blurb: "Auckland, Wellington, Christchurch, Queenstown & regional favourites.",
  },
];

export function getUkCityBySlug(slug) {
  return UK_CITIES.find((c) => c.slug === slug);
}

export function getAllUkCityOccasionPaths() {
  const paths = [];
  UK_CITIES.forEach((city) => {
    OCCASIONS.forEach((occasion) => {
      paths.push({ city: city.slug, occasion: occasion.slug });
    });
  });
  return paths;
}

export function getUkCitiesByRegion(regionSlug) {
  const slug = regionSlug.toLowerCase();
  return UK_CITIES
    .filter((c) => c.region === slug)
    .sort((a, b) => Number(Boolean(b.flagship)) - Number(Boolean(a.flagship)));
}

export function getAllUkRegionSlugs() {
  return Object.keys(UK_REGION_NAMES);
}

export function getUkRegionBySlug(regionSlug) {
  const slug = regionSlug.toLowerCase();
  const cities = getUkCitiesByRegion(slug);
  if (!cities.length) return null;
  const primary = cities[0];
  return {
    slug,
    name: UK_REGION_NAMES[slug],
    country: "UK",
    city: primary,
    cities,
  };
}

export function getAllUkRegions() {
  return getAllUkRegionSlugs().map((slug) => getUkRegionBySlug(slug)).filter(Boolean);
}

export function getCaCityBySlug(slug) {
  return CA_CITIES.find((c) => c.slug === slug);
}

export function getAllCaCityOccasionPaths() {
  const paths = [];
  CA_CITIES.forEach((city) => {
    OCCASIONS.forEach((occasion) => {
      paths.push({ city: city.slug, occasion: occasion.slug });
    });
  });
  return paths;
}

export function getCaCitiesByRegion(regionSlug) {
  const slug = regionSlug.toLowerCase();
  return CA_CITIES
    .filter((c) => c.region === slug)
    .sort((a, b) => Number(Boolean(b.flagship)) - Number(Boolean(a.flagship)));
}

export function getAllCaRegionSlugs() {
  return Object.keys(CA_REGION_NAMES);
}

export function getCaRegionBySlug(regionSlug) {
  const slug = regionSlug.toLowerCase();
  const cities = getCaCitiesByRegion(slug);
  if (!cities.length) return null;
  const primary = cities[0];
  return {
    slug,
    name: CA_REGION_NAMES[slug],
    country: "CA",
    city: primary,
    cities,
  };
}

export function getAllCaRegions() {
  return getAllCaRegionSlugs().map((slug) => getCaRegionBySlug(slug)).filter(Boolean);
}

// ---------- Australia helpers ----------
export function getAuCityBySlug(slug) {
  return AU_CITIES.find((c) => c.slug === slug);
}

export function getAllAuCityOccasionPaths() {
  const paths = [];
  AU_CITIES.forEach((city) => {
    OCCASIONS.forEach((occasion) => {
      paths.push({ city: city.slug, occasion: occasion.slug });
    });
  });
  return paths;
}

export function getAuCitiesByRegion(regionSlug) {
  const slug = regionSlug.toLowerCase();
  return AU_CITIES
    .filter((c) => c.region === slug)
    .sort((a, b) => Number(Boolean(b.flagship)) - Number(Boolean(a.flagship)));
}

export function getAllAuRegionSlugs() {
  return Object.keys(AU_REGION_NAMES);
}

export function getAuRegionBySlug(regionSlug) {
  const slug = regionSlug.toLowerCase();
  const cities = getAuCitiesByRegion(slug);
  if (!cities.length) return null;
  const primary = cities[0];
  return {
    slug,
    name: AU_REGION_NAMES[slug],
    country: "AU",
    city: primary,
    cities,
  };
}

export function getAllAuRegions() {
  return getAllAuRegionSlugs().map((slug) => getAuRegionBySlug(slug)).filter(Boolean);
}

// ---------- Ireland helpers ----------
export function getIeCityBySlug(slug) {
  return IE_CITIES.find((c) => c.slug === slug);
}

export function getAllIeCityOccasionPaths() {
  const paths = [];
  IE_CITIES.forEach((city) => {
    OCCASIONS.forEach((occasion) => {
      paths.push({ city: city.slug, occasion: occasion.slug });
    });
  });
  return paths;
}

export function getIeCitiesByRegion(regionSlug) {
  const slug = regionSlug.toLowerCase();
  return IE_CITIES
    .filter((c) => c.region === slug)
    .sort((a, b) => Number(Boolean(b.flagship)) - Number(Boolean(a.flagship)));
}

export function getAllIeRegionSlugs() {
  return Object.keys(IE_REGION_NAMES);
}

export function getIeRegionBySlug(regionSlug) {
  const slug = regionSlug.toLowerCase();
  const cities = getIeCitiesByRegion(slug);
  if (!cities.length) return null;
  const primary = cities[0];
  return {
    slug,
    name: IE_REGION_NAMES[slug],
    country: "IE",
    city: primary,
    cities,
  };
}

export function getAllIeRegions() {
  return getAllIeRegionSlugs().map((slug) => getIeRegionBySlug(slug)).filter(Boolean);
}

// ---------- New Zealand helpers ----------
export function getNzCityBySlug(slug) {
  return NZ_CITIES.find((c) => c.slug === slug);
}

export function getAllNzCityOccasionPaths() {
  const paths = [];
  NZ_CITIES.forEach((city) => {
    OCCASIONS.forEach((occasion) => {
      paths.push({ city: city.slug, occasion: occasion.slug });
    });
  });
  return paths;
}

export function getNzCitiesByRegion(regionSlug) {
  const slug = regionSlug.toLowerCase();
  return NZ_CITIES
    .filter((c) => c.region === slug)
    .sort((a, b) => Number(Boolean(b.flagship)) - Number(Boolean(a.flagship)));
}

export function getAllNzRegionSlugs() {
  return Object.keys(NZ_REGION_NAMES);
}

export function getNzRegionBySlug(regionSlug) {
  const slug = regionSlug.toLowerCase();
  const cities = getNzCitiesByRegion(slug);
  if (!cities.length) return null;
  const primary = cities[0];
  return {
    slug,
    name: NZ_REGION_NAMES[slug],
    country: "NZ",
    city: primary,
    cities,
  };
}

export function getAllNzRegions() {
  return getAllNzRegionSlugs().map((slug) => getNzRegionBySlug(slug)).filter(Boolean);
}

