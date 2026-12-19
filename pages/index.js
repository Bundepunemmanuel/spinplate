import Head from "next/head";
import Link from "next/link";
import { useState, useMemo } from "react";
import {
  ALL_CITIES,
  COUNTRIES,
  SITE_URL,
  STATE_NAMES,
  UK_REGION_NAMES,
  getLocationShortLabel,
  withAlpha,
} from "../data";

const HOME_TITLE = "SpinPlate — Pick a Restaurant Nearby Without Scrolling";
const HOME_DESCRIPTION =
  "Can't decide where to eat? Pick a country, explore 106 cities across the US & UK, filter open now or distance, and spin one real nearby spot.";

export default function Home() {
  const [query, setQuery] = useState("");

  const q = query.trim().toLowerCase();
  const isSearching = q.length > 0;

  // Featured picks spanning both countries right on the global landing page.
  const featuredPicks = useMemo(
    () => [
      ...ALL_CITIES.filter((c) => c.country === "US" && c.flagship).slice(0, 3),
      ...ALL_CITIES.filter((c) => c.country === "UK" && c.flagship).slice(0, 3),
    ],
    []
  );

  // Global search across all 106 cities (US + UK), states, and UK regions.
  const searchResults = useMemo(() => {
    if (!isSearching) return [];
    return ALL_CITIES.filter((c) => {
      const regionName =
        c.country === "UK"
          ? (UK_REGION_NAMES[c.region] || "").toLowerCase()
          : (STATE_NAMES[c.state] || "").toLowerCase();
      const countryText = c.country === "UK" ? "united kingdom uk britain" : "united states us usa";
      return (
        c.name.toLowerCase().includes(q) ||
        (c.state || "").toLowerCase().includes(q) ||
        regionName.includes(q) ||
        countryText.includes(q)
      );
    }).sort((a, b) => a.name.localeCompare(b.name));
  }, [q, isSearching]);

  const webAppJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "SpinPlate",
    url: SITE_URL,
    applicationCategory: "FoodAndDrinkApplication",
    operatingSystem: "All",
    description: HOME_DESCRIPTION,
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
    },
  };

  const countryListJsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "SpinPlate countries",
    itemListElement: COUNTRIES.map((country, i) => ({
      "@type": "ListItem",
      position: i + 1,
      url: `${SITE_URL}${country.href}`,
      name: country.name,
    })),
  };

  return (
    <>
      <Head>
        <title>{HOME_TITLE}</title>
        <meta name="description" content={HOME_DESCRIPTION} />
        <link rel="canonical" href={`${SITE_URL}/`} />
        <meta property="og:url" content={`${SITE_URL}/`} />
        <meta property="og:title" content={HOME_TITLE} />
        <meta property="og:description" content={HOME_DESCRIPTION} />
        <meta name="twitter:title" content={HOME_TITLE} />
        <meta name="twitter:description" content={HOME_DESCRIPTION} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(webAppJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(countryListJsonLd) }}
        />
      </Head>

      <section className="mb-10">
        <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-gold/15 px-3 py-1 font-mono text-xs uppercase tracking-wide text-gold">
          <span className="inline-block animate-[plate-spin_2.2s_linear_infinite]">🍴</span>
          {COUNTRIES.length} countries · {ALL_CITIES.length} cities
        </div>
        <h1 className="font-display text-4xl font-semibold leading-tight text-cream sm:text-5xl">
          Just spin.
        </h1>
        <p className="mt-4 max-w-md text-cream/70">
          You don't need another list of 47 restaurants. Choose your country,
          pick an occasion, set your filters, and let SpinPlate pick one real spot nearby.
        </p>
      </section>

      <section className="mb-10 grid grid-cols-3 gap-3 sm:gap-4">
        {[
          { n: "01", t: "Pick a country & city" },
          { n: "02", t: "Set distance & open-now filters" },
          { n: "03", t: "Spin — get one real spot" },
        ].map((step) => (
          <div key={step.n} className="rounded-2xl bg-wine2 p-4">
            <div className="font-mono text-xs text-gold">{step.n}</div>
            <div className="mt-1.5 text-xs font-medium leading-snug text-cream/80 sm:text-sm">
              {step.t}
            </div>
          </div>
        ))}
      </section>

      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder={`Search ${ALL_CITIES.length} cities across the US & UK…`}
        className="mb-8 w-full rounded-2xl bg-wine2 px-4 py-3 text-sm text-cream placeholder-cream/40 outline-none ring-1 ring-transparent focus:ring-gold/50"
      />

      {isSearching ? (
        <>
          <div className="mb-3 text-xs font-semibold uppercase tracking-wide text-cream/50">
            {searchResults.length} match{searchResults.length === 1 ? "" : "es"}
          </div>
          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
            {searchResults.map((city) => {
              const href =
                city.country === "UK"
                  ? `/uk/${city.region}#${city.slug}`
                  : `/state/${city.state.toLowerCase()}#${city.slug}`;
              const subLabel =
                city.country === "UK"
                  ? `${UK_REGION_NAMES[city.region]} · UK`
                  : `${city.state} · US`;
              return (
                <Link
                  key={`${city.country}-${city.slug}`}
                  href={href}
                  className="rounded-2xl p-3.5 transition-transform active:scale-95"
                  style={{
                    backgroundColor: withAlpha(city.accent, 0.24),
                    borderLeft: `3px solid ${city.accent}`,
                  }}
                >
                  <div className="min-w-0">
                    <div className="truncate text-sm font-semibold text-cream">{city.name}</div>
                    <div className="truncate font-mono text-[10px] text-cream/50">{subLabel}</div>
                  </div>
                </Link>
              );
            })}
          </div>
          {searchResults.length === 0 && (
            <div className="rounded-2xl bg-wine2 px-4 py-6 text-center text-sm text-cream/60">
              No cities match "{query}" — try a different city, state, or UK region.
            </div>
          )}
        </>
      ) : (
        <>
          <div className="mb-3 text-xs font-semibold uppercase tracking-wide text-cream/50">
            Choose a country
          </div>
          <div className="mb-10 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {COUNTRIES.map((country) => (
              <Link
                key={country.code}
                href={country.href}
                className="group relative overflow-hidden rounded-card p-6 transition-transform active:scale-[0.98]"
                style={{
                  backgroundColor: withAlpha(country.accent, 0.28),
                  border: `1px solid ${withAlpha(country.accent, 0.5)}`,
                }}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-3xl leading-none">{country.flag}</span>
                  <span
                    className="font-mono text-[11px] uppercase tracking-wide"
                    style={{ color: country.accentText }}
                  >
                    {country.regionLabel} · {country.cityCount} cities
                  </span>
                </div>
                <div className="mt-4 font-display text-3xl font-semibold text-cream">
                  {country.name}
                </div>
                <p className="mt-2 text-sm text-cream/75">{country.blurb}</p>
                <div
                  className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold transition-transform group-hover:translate-x-0.5"
                  style={{ color: country.accentText }}
                >
                  Explore {country.shortName} cities →
                </div>
              </Link>
            ))}
          </div>

          <div className="mb-3 flex items-center justify-between">
            <div className="text-xs font-semibold uppercase tracking-wide text-cream/50">
              Featured cities
            </div>
            <div className="text-xs text-cream/40">US & UK flagship guides</div>
          </div>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {featuredPicks.map((city) => {
              const href =
                city.country === "UK"
                  ? `/uk/${city.region}#${city.slug}`
                  : `/state/${city.state.toLowerCase()}#${city.slug}`;
              return (
                <Link
                  key={`${city.country}-${city.slug}`}
                  href={href}
                  className="rounded-card p-4 transition-transform active:scale-[0.98]"
                  style={{ backgroundColor: city.accent }}
                >
                  <div className="font-mono text-[10px] uppercase tracking-wide text-cream/80">
                    {getLocationShortLabel(city)} · Guide
                  </div>
                  <div className="mt-1 font-display text-xl font-semibold text-cream">
                    {city.name}
                  </div>
                  <div className="mt-1.5 line-clamp-2 text-xs text-cream/85">{city.blurb}</div>
                </Link>
              );
            })}
          </div>
        </>
      )}
    </>
  );
}
