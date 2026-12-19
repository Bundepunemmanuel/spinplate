import Head from "next/head";
import Link from "next/link";
import { useState, useMemo } from "react";
import { CITIES, SITE_URL, STATE_NAMES, getAllStates, withAlpha } from "../../data";

const US_TITLE = "United States — SpinPlate Restaurant Spinner (50 States)";
const US_DESCRIPTION =
  "Pick from 71 US cities across all 50 states, filter open now or distance, and spin one real nearby restaurant, cafe, or bar.";

export default function UsCountryPage() {
  const [query, setQuery] = useState("");

  const allStates = useMemo(() => getAllStates(), []);
  const cityCountByState = useMemo(() => {
    const counts = {};
    allStates.forEach((s) => {
      counts[s.abbr] = s.cities.length;
    });
    return counts;
  }, [allStates]);

  const flagship = CITIES.filter((c) => c.flagship);
  const heroFlagship = flagship.slice(0, 3);
  const trendingFlagship = flagship.slice(3);
  const restStates = allStates
    .filter((s) => !s.city.flagship)
    .sort((a, b) => a.city.name.localeCompare(b.city.name));

  const q = query.trim().toLowerCase();
  const isSearching = q.length > 0;

  const searchResults = useMemo(() => {
    if (!isSearching) return [];
    return CITIES.filter((c) => {
      const stateName = (STATE_NAMES[c.state] || "").toLowerCase();
      return (
        c.name.toLowerCase().includes(q) ||
        c.state.toLowerCase().includes(q) ||
        stateName.includes(q)
      );
    }).sort((a, b) => a.name.localeCompare(b.name));
  }, [q, isSearching]);

  const canonicalUrl = `${SITE_URL}/us`;

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "SpinPlate", item: `${SITE_URL}/` },
      { "@type": "ListItem", position: 2, name: "United States", item: canonicalUrl },
    ],
  };

  const itemListJsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "US states on SpinPlate",
    itemListElement: allStates.map((st, i) => ({
      "@type": "ListItem",
      position: i + 1,
      url: `${SITE_URL}/state/${st.slug}`,
      name: st.name,
    })),
  };

  return (
    <>
      <Head>
        <title>{US_TITLE}</title>
        <meta name="description" content={US_DESCRIPTION} />
        <link rel="canonical" href={canonicalUrl} />
        <meta property="og:url" content={canonicalUrl} />
        <meta property="og:title" content={US_TITLE} />
        <meta property="og:description" content={US_DESCRIPTION} />
        <meta name="twitter:title" content={US_TITLE} />
        <meta name="twitter:description" content={US_DESCRIPTION} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListJsonLd) }}
        />
      </Head>

      <Link
        href="/"
        className="mb-5 inline-flex items-center gap-1.5 text-sm font-medium text-cream/60 hover:text-gold"
      >
        ← All countries
      </Link>

      <section className="mb-8">
        <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-gold/15 px-3 py-1 font-mono text-xs uppercase tracking-wide text-gold">
          <span>🇺🇸</span>
          All 50 states · {CITIES.length} cities
        </div>
        <h1 className="font-display text-4xl font-semibold leading-tight text-cream sm:text-5xl">
          United States
        </h1>
        <p className="mt-4 max-w-md text-cream/70">
          Pick a US state or search any city below, choose an occasion, and spin one real nearby spot.
        </p>
      </section>

      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder={`Search ${CITIES.length} US cities or any state…`}
        className="mb-8 w-full rounded-2xl bg-wine2 px-4 py-3 text-sm text-cream placeholder-cream/40 outline-none ring-1 ring-transparent focus:ring-gold/50"
      />

      {isSearching ? (
        <>
          <div className="mb-3 text-xs font-semibold uppercase tracking-wide text-cream/50">
            {searchResults.length} match{searchResults.length === 1 ? "" : "es"}
          </div>
          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
            {searchResults.map((city) => (
              <StateCityCard
                key={city.slug}
                city={city}
                href={`/state/${city.state.toLowerCase()}#${city.slug}`}
              />
            ))}
          </div>
          {searchResults.length === 0 && (
            <div className="rounded-2xl bg-wine2 px-4 py-6 text-center text-sm text-cream/60">
              No US cities match "{query}" — try a different city or state name.
            </div>
          )}
        </>
      ) : (
        <>
          <div className="mb-3 text-xs font-semibold uppercase tracking-wide text-cream/50">
            Featured cities
          </div>
          <div className="mb-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
            {heroFlagship.map((city) => {
              const count = cityCountByState[city.state] || 1;
              return (
                <Link
                  key={city.slug}
                  href={`/state/${city.state.toLowerCase()}`}
                  className="group relative overflow-hidden rounded-card p-5 transition-transform active:scale-[0.98]"
                  style={{ backgroundColor: city.accent }}
                >
                  <div className="font-mono text-[10px] uppercase tracking-wide text-cream/80">
                    {city.state} · {count > 1 ? `${count} cities` : "Full local guide"}
                  </div>
                  <div className="mt-1 font-display text-2xl font-semibold text-cream">
                    {city.name}
                  </div>
                  <div className="mt-2 text-sm text-cream/85">{city.blurb}</div>
                </Link>
              );
            })}
          </div>

          {trendingFlagship.length > 0 && (
            <>
              <div className="mb-3 flex items-center justify-between">
                <div className="text-xs font-semibold uppercase tracking-wide text-cream/50">
                  More flagship guides
                </div>
                <div className="text-xs text-cream/40">{trendingFlagship.length} cities</div>
              </div>
              <div className="mb-8 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                {trendingFlagship.map((city) => {
                  const count = cityCountByState[city.state] || 1;
                  return (
                    <Link
                      key={city.slug}
                      href={`/state/${city.state.toLowerCase()}`}
                      className="rounded-2xl p-3.5 transition-transform active:scale-95"
                      style={{
                        backgroundColor: withAlpha(city.accent, 0.34),
                        borderLeft: `3px solid ${city.accent}`,
                      }}
                    >
                      <div className="font-mono text-[10px] uppercase tracking-wide text-cream/65">
                        {city.state} · {count > 1 ? `${count} cities` : "Guide"}
                      </div>
                      <div className="mt-0.5 truncate text-sm font-semibold text-cream">
                        {city.name}
                      </div>
                    </Link>
                  );
                })}
              </div>
            </>
          )}

          <div className="mb-3 flex items-center justify-between">
            <div className="text-xs font-semibold uppercase tracking-wide text-cream/50">
              Every other state
            </div>
            <div className="text-xs text-cream/40">{restStates.length} states</div>
          </div>
          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
            {restStates.map((st) => (
              <StateCityCard
                key={st.slug}
                city={st.city}
                cityCount={st.cities.length}
                href={`/state/${st.slug}`}
              />
            ))}
          </div>
        </>
      )}
    </>
  );
}

function StateCityCard({ city, cityCount = 1, href }) {
  return (
    <Link
      href={href || `/state/${city.state.toLowerCase()}`}
      className="rounded-2xl p-3.5 transition-transform active:scale-95"
      style={{
        backgroundColor: withAlpha(city.accent, 0.24),
        borderLeft: `3px solid ${city.accent}`,
      }}
    >
      <div className="min-w-0">
        <div className="truncate text-sm font-semibold text-cream">{city.name}</div>
        <div className="font-mono text-[10px] text-cream/50">
          {city.state}
          {cityCount > 1 ? ` · ${cityCount} cities` : ""}
        </div>
      </div>
    </Link>
  );
}
