import Head from "next/head";
import Link from "next/link";
import { useState, useMemo } from "react";
import {
  AU_CITIES,
  AU_REGION_NAMES,
  OCCASIONS,
  SITE_URL,
  getAllAuRegions,
  getOccasionSeo,
  withAlpha,
} from "../../data";

const AU_TITLE = "Australia — SpinPlate Restaurant Spinner (24 Cities)";
const AU_DESCRIPTION =
  "Pick from 24 Australian cities across 8 states & territories. Find real cafes, pubs, brunch & restaurants, filter open now, and spin one spot.";

const AU_FAQS = [
  {
    q: "Which Australian cities does SpinPlate cover?",
    a: "SpinPlate covers 24 cities across all 8 Australian states and territories — including Sydney, Melbourne, Brisbane, Perth, Adelaide, Canberra, Hobart, Darwin, and regional coastal favourites.",
  },
  {
    q: "Does SpinPlate use real Australian restaurants, cafes, and pubs?",
    a: "Yes. Every spin pulls live OpenStreetMap venues via Geoapify within your chosen radius of central city streets, with zero invented star ratings or sponsored placements.",
  },
  {
    q: "Can I filter by what's open now in Australian local time?",
    a: "Yes. Each city guide uses its local Australian timezone (AEST, ACDT, AWST, etc.) so open-now and late-night filters match local opening hours.",
  },
];

export default function AuCountryPage() {
  const [query, setQuery] = useState("");

  const allRegions = useMemo(() => getAllAuRegions(), []);
  const cityCountByRegion = useMemo(() => {
    const counts = {};
    allRegions.forEach((r) => {
      counts[r.slug] = r.cities.length;
    });
    return counts;
  }, [allRegions]);

  const flagship = AU_CITIES.filter((c) => c.flagship);
  const heroFlagship = flagship.slice(0, 3);
  const moreFlagship = flagship.slice(3);

  const q = query.trim().toLowerCase();
  const isSearching = q.length > 0;

  const searchResults = useMemo(() => {
    if (!isSearching) return [];
    return AU_CITIES.filter((c) => {
      const regionName = (AU_REGION_NAMES[c.region] || "").toLowerCase();
      return (
        c.name.toLowerCase().includes(q) ||
        c.state.toLowerCase().includes(q) ||
        regionName.includes(q) ||
        c.region.toLowerCase().includes(q)
      );
    }).sort((a, b) => a.name.localeCompare(b.name));
  }, [q, isSearching]);

  const canonicalUrl = `${SITE_URL}/au`;

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "SpinPlate", item: `${SITE_URL}/` },
      { "@type": "ListItem", position: 2, name: "Australia", item: canonicalUrl },
    ],
  };

  const itemListJsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Australian states and territories on SpinPlate",
    itemListElement: allRegions.map((reg, i) => ({
      "@type": "ListItem",
      position: i + 1,
      url: `${SITE_URL}/au/${reg.slug}`,
      name: `${reg.name}, Australia`,
    })),
  };

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: AU_FAQS.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return (
    <>
      <Head>
        <title>{AU_TITLE}</title>
        <meta name="description" content={AU_DESCRIPTION} />
        <link rel="canonical" href={canonicalUrl} />
        <meta property="og:url" content={canonicalUrl} />
        <meta property="og:title" content={AU_TITLE} />
        <meta property="og:description" content={AU_DESCRIPTION} />
        <meta name="twitter:title" content={AU_TITLE} />
        <meta name="twitter:description" content={AU_DESCRIPTION} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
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
          <span>🇦🇺</span>
          {allRegions.length} states &amp; territories · {AU_CITIES.length} cities
        </div>
        <h1 className="font-display text-4xl font-semibold leading-tight text-cream sm:text-5xl">
          Australia
        </h1>
        <p className="mt-4 max-w-md text-cream/70">
          From Melbourne laneway cafes and Sydney brunch spots to Brisbane beer gardens and Perth late-night eats. Pick a state or search a city below to spin one real spot.
        </p>
      </section>

      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder={`Search ${AU_CITIES.length} Australian cities or any state…`}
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
                href={`/au/${city.region}#${city.slug}`}
                className="rounded-2xl p-3.5 transition-transform active:scale-95"
                style={{
                  backgroundColor: withAlpha(city.accent, 0.24),
                  borderLeft: `3px solid ${city.accent}`,
                }}
              >
                <div className="min-w-0">
                  <div className="truncate text-sm font-semibold text-cream">{city.name}</div>
                  <div className="truncate font-mono text-[10px] text-cream/50">
                    {city.state} · {AU_REGION_NAMES[city.region]}
                  </div>
                </div>
              </Link>
            ))}
          </div>
          {searchResults.length === 0 && (
            <div className="rounded-2xl bg-wine2 px-4 py-6 text-center text-sm text-cream/60">
              No Australian cities match "{query}" — try a different city or state name.
            </div>
          )}
        </>
      ) : (
        <>
          <div className="mb-3 text-xs font-semibold uppercase tracking-wide text-cream/50">
            Featured Australian cities
          </div>
          <div className="mb-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
            {heroFlagship.map((city) => {
              const count = cityCountByRegion[city.region] || 1;
              return (
                <Link
                  key={city.slug}
                  href={`/au/${city.region}#${city.slug}`}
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

          {moreFlagship.length > 0 && (
            <>
              <div className="mb-3 flex items-center justify-between">
                <div className="text-xs font-semibold uppercase tracking-wide text-cream/50">
                  More flagship guides
                </div>
                <div className="text-xs text-cream/40">{moreFlagship.length} cities</div>
              </div>
              <div className="mb-8 grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                {moreFlagship.map((city) => (
                  <Link
                    key={city.slug}
                    href={`/au/${city.region}#${city.slug}`}
                    className="rounded-2xl p-3.5 transition-transform active:scale-95"
                    style={{
                      backgroundColor: withAlpha(city.accent, 0.34),
                      borderLeft: `3px solid ${city.accent}`,
                    }}
                  >
                    <div className="truncate font-mono text-[10px] uppercase tracking-wide text-cream/65">
                      {city.state} · Guide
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
              States &amp; territories
            </div>
            <div className="text-xs text-cream/40">{allRegions.length} regions</div>
          </div>
          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
            {allRegions.map((reg) => (
              <Link
                key={reg.slug}
                href={`/au/${reg.slug}`}
                className="rounded-2xl p-3.5 transition-transform active:scale-95"
                style={{
                  backgroundColor: withAlpha(reg.city.accent, 0.24),
                  borderLeft: `3px solid ${reg.city.accent}`,
                }}
              >
                <div className="min-w-0">
                  <div className="truncate text-sm font-semibold text-cream">{reg.name}</div>
                  <div className="font-mono text-[10px] text-cream/50">
                    {reg.city.state} · {reg.cities.length} {reg.cities.length === 1 ? "city" : "cities"}
                  </div>
                </div>
              </Link>
            ))}
          </div>

          <section className="mt-10">
            <h2 className="mb-3 text-xs font-semibold uppercase tracking-wide text-cream/50">
              Popular Australian picks
            </h2>
            <div className="flex flex-wrap gap-2">
              {[
                { city: AU_CITIES.find((c) => c.slug === "melbourne"), occasion: OCCASIONS.find((o) => o.slug === "coffee") },
                { city: AU_CITIES.find((c) => c.slug === "sydney"), occasion: OCCASIONS.find((o) => o.slug === "brunch") },
                { city: AU_CITIES.find((c) => c.slug === "brisbane"), occasion: OCCASIONS.find((o) => o.slug === "patio-outdoor") },
                { city: AU_CITIES.find((c) => c.slug === "perth"), occasion: OCCASIONS.find((o) => o.slug === "bars") },
                { city: AU_CITIES.find((c) => c.slug === "adelaide"), occasion: OCCASIONS.find((o) => o.slug === "date-night") },
                { city: AU_CITIES.find((c) => c.slug === "canberra"), occasion: OCCASIONS.find((o) => o.slug === "breweries") },
              ]
                .filter((x) => x.city && x.occasion)
                .map(({ city, occasion }) => (
                  <Link
                    key={`${city.slug}-${occasion.slug}`}
                    href={`/au/${city.slug}/${occasion.slug}`}
                    className="rounded-full bg-wine2 px-4 py-2 text-xs font-medium text-cream/85 hover:text-gold"
                  >
                    {getOccasionSeo(city, occasion).title} in {city.name}
                  </Link>
                ))}
            </div>
          </section>

          <section className="mt-10">
            <h2 className="mb-3 text-xs font-semibold uppercase tracking-wide text-cream/50">
              Common questions
            </h2>
            <div className="space-y-2.5">
              {AU_FAQS.map((faq, i) => (
                <details key={i} className="group rounded-2xl bg-wine2 px-4 py-3.5">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-3 text-sm font-medium text-cream">
                    {faq.q}
                    <span className="flex-shrink-0 text-cream/40 transition-transform group-open:rotate-45">+</span>
                  </summary>
                  <p className="mt-2.5 text-sm leading-relaxed text-cream/65">{faq.a}</p>
                </details>
              ))}
            </div>
          </section>
        </>
      )}
    </>
  );
}
