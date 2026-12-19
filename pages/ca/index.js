import Head from "next/head";
import Link from "next/link";
import { useState, useMemo } from "react";
import {
  CA_CITIES,
  CA_REGION_NAMES,
  SITE_URL,
  getAllCaRegions,
  withAlpha,
} from "../../data";

const CA_TITLE = "Canada — SpinPlate Restaurant Spinner (30 Cities)";
const CA_DESCRIPTION =
  "Pick from 30 Canadian cities across 11 provinces & territories. Filter open now or distance and spin one real nearby restaurant, cafe, or bar.";

export default function CaCountryPage() {
  const [query, setQuery] = useState("");

  const allRegions = useMemo(() => getAllCaRegions(), []);
  const cityCountByRegion = useMemo(() => {
    const counts = {};
    allRegions.forEach((r) => {
      counts[r.slug] = r.cities.length;
    });
    return counts;
  }, [allRegions]);

  const flagship = CA_CITIES.filter((c) => c.flagship);
  const heroFlagship = flagship.slice(0, 3);
  const moreFlagship = flagship.slice(3);

  const q = query.trim().toLowerCase();
  const isSearching = q.length > 0;

  const searchResults = useMemo(() => {
    if (!isSearching) return [];
    return CA_CITIES.filter((c) => {
      const regionName = (CA_REGION_NAMES[c.region] || "").toLowerCase();
      return (
        c.name.toLowerCase().includes(q) ||
        c.province.toLowerCase().includes(q) ||
        regionName.includes(q) ||
        c.region.toLowerCase().includes(q)
      );
    }).sort((a, b) => a.name.localeCompare(b.name));
  }, [q, isSearching]);

  const canonicalUrl = `${SITE_URL}/ca`;

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "SpinPlate", item: `${SITE_URL}/` },
      { "@type": "ListItem", position: 2, name: "Canada", item: canonicalUrl },
    ],
  };

  const itemListJsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Canadian provinces and territories on SpinPlate",
    itemListElement: allRegions.map((reg, i) => ({
      "@type": "ListItem",
      position: i + 1,
      url: `${SITE_URL}/ca/${reg.slug}`,
      name: reg.name,
    })),
  };

  return (
    <>
      <Head>
        <title>{CA_TITLE}</title>
        <meta name="description" content={CA_DESCRIPTION} />
        <link rel="canonical" href={canonicalUrl} />
        <meta property="og:url" content={canonicalUrl} />
        <meta property="og:title" content={CA_TITLE} />
        <meta property="og:description" content={CA_DESCRIPTION} />
        <meta name="twitter:title" content={CA_TITLE} />
        <meta name="twitter:description" content={CA_DESCRIPTION} />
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
          <span>🇨🇦</span>
          {allRegions.length} provinces &amp; territories · {CA_CITIES.length} cities
        </div>
        <h1 className="font-display text-4xl font-semibold leading-tight text-cream sm:text-5xl">
          Canada
        </h1>
        <p className="mt-4 max-w-md text-cream/70">
          Coast to coast from Halifax to Victoria — plus Whitehorse. Pick a province or search a city below, choose an occasion, and spin one real spot.
        </p>
      </section>

      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder={`Search ${CA_CITIES.length} Canadian cities or any province…`}
        className="mb-8 w-full rounded-2xl bg-wine2 px-4 py-3 text-sm text-cream placeholder-cream/40 outline-none ring-1 ring-transparent focus:ring-gold/50"
      />

      {isSearching ? (
        <>
          <div className="mb-3 text-xs font-semibold uppercase tracking-wide text-cream/50">
            {searchResults.length} match{searchResults.length === 1 ? "" : "es"}
          </div>
          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
            {searchResults.map((city) => (
              <Link
                key={city.slug}
                href={`/ca/${city.region}#${city.slug}`}
                className="rounded-2xl p-3.5 transition-transform active:scale-95"
                style={{
                  backgroundColor: withAlpha(city.accent, 0.24),
                  borderLeft: `3px solid ${city.accent}`,
                }}
              >
                <div className="min-w-0">
                  <div className="truncate text-sm font-semibold text-cream">{city.name}</div>
                  <div className="truncate font-mono text-[10px] text-cream/50">
                    {city.province} · {CA_REGION_NAMES[city.region]}
                  </div>
                </div>
              </Link>
            ))}
          </div>
          {searchResults.length === 0 && (
            <div className="rounded-2xl bg-wine2 px-4 py-6 text-center text-sm text-cream/60">
              No Canadian cities match "{query}" — try a different city or province name.
            </div>
          )}
        </>
      ) : (
        <>
          <div className="mb-3 text-xs font-semibold uppercase tracking-wide text-cream/50">
            Featured Canadian cities
          </div>
          <div className="mb-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
            {heroFlagship.map((city) => {
              const count = cityCountByRegion[city.region] || 1;
              return (
                <Link
                  key={city.slug}
                  href={`/ca/${city.region}#${city.slug}`}
                  className="group relative overflow-hidden rounded-card p-5 transition-transform active:scale-[0.98]"
                  style={{ backgroundColor: city.accent }}
                >
                  <div className="font-mono text-[10px] uppercase tracking-wide text-cream/80">
                    {city.province} · {count > 1 ? `${count} cities` : "Full local guide"}
                  </div>
                  <div className="mt-1 font-display text-2xl font-semibold text-cream">
                    {city.name}
                  </div>
                  <div className="mt-2 text-sm text-cream/85">{city.blurb}</div>
                </Link>
              );
            })}
          </div>

          {moreFlagship.length > 0 && (
            <>
              <div className="mb-3 flex items-center justify-between">
                <div className="text-xs font-semibold uppercase tracking-wide text-cream/50">
                  More flagship guides
                </div>
                <div className="text-xs text-cream/40">{moreFlagship.length} cities</div>
              </div>
              <div className="mb-8 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                {moreFlagship.map((city) => (
                  <Link
                    key={city.slug}
                    href={`/ca/${city.region}#${city.slug}`}
                    className="rounded-2xl p-3.5 transition-transform active:scale-95"
                    style={{
                      backgroundColor: withAlpha(city.accent, 0.34),
                      borderLeft: `3px solid ${city.accent}`,
                    }}
                  >
                    <div className="truncate font-mono text-[10px] uppercase tracking-wide text-cream/65">
                      {city.province} · Guide
                    </div>
                    <div className="mt-0.5 truncate text-sm font-semibold text-cream">
                      {city.name}
                    </div>
                  </Link>
                ))}
              </div>
            </>
          )}

          <div className="mb-3 flex items-center justify-between">
            <div className="text-xs font-semibold uppercase tracking-wide text-cream/50">
              Provinces &amp; territories
            </div>
            <div className="text-xs text-cream/40">{allRegions.length} regions</div>
          </div>
          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
            {allRegions.map((reg) => (
              <Link
                key={reg.slug}
                href={`/ca/${reg.slug}`}
                className="rounded-2xl p-3.5 transition-transform active:scale-95"
                style={{
                  backgroundColor: withAlpha(reg.city.accent, 0.24),
                  borderLeft: `3px solid ${reg.city.accent}`,
                }}
              >
                <div className="min-w-0">
                  <div className="truncate text-sm font-semibold text-cream">{reg.name}</div>
                  <div className="font-mono text-[10px] text-cream/50">
                    {reg.city.province} · {reg.cities.length} {reg.cities.length === 1 ? "city" : "cities"}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </>
      )}
    </>
  );
}
