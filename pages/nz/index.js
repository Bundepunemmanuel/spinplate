import Head from "next/head";
import Link from "next/link";
import { useState, useMemo } from "react";
import {
  NZ_CITIES,
  NZ_REGION_NAMES,
  OCCASIONS,
  SITE_URL,
  getAllNzRegions,
  getOccasionSeo,
  withAlpha,
} from "../../data";

const NZ_TITLE = "New Zealand — SpinPlate Restaurant Spinner (12 Cities)";
const NZ_DESCRIPTION =
  "Explore 12 New Zealand cities across 10 regions. Find real cafes, brunch, bars & restaurants from Auckland to Queenstown & spin one spot.";

const NZ_FAQS = [
  {
    q: "Which New Zealand cities does SpinPlate cover?",
    a: "SpinPlate covers 12 cities across 10 regions — Auckland, Wellington, Christchurch, Queenstown, Dunedin, Hamilton, Tauranga, Rotorua, Napier, New Plymouth, Nelson, and Palmerston North.",
  },
  {
    q: "How does SpinPlate find real cafes and restaurants in New Zealand?",
    a: "Every spin queries live OpenStreetMap listings via Geoapify within your selected distance from central streets. There are no fake ratings or paid placements.",
  },
  {
    q: "Does the open-now filter use New Zealand local time?",
    a: "Yes. Every New Zealand city guide uses Pacific/Auckland time so open-now and late-night filters reflect local opening hours accurately.",
  },
];

export default function NzCountryPage() {
  const [query, setQuery] = useState("");

  const allRegions = useMemo(() => getAllNzRegions(), []);
  const cityCountByRegion = useMemo(() => {
    const counts = {};
    allRegions.forEach((r) => {
      counts[r.slug] = r.cities.length;
    });
    return counts;
  }, [allRegions]);

  const flagship = NZ_CITIES.filter((c) => c.flagship);

  const q = query.trim().toLowerCase();
  const isSearching = q.length > 0;

  const searchResults = useMemo(() => {
    if (!isSearching) return [];
    return NZ_CITIES.filter((c) => {
      const regionName = (NZ_REGION_NAMES[c.region] || "").toLowerCase();
      return (
        c.name.toLowerCase().includes(q) ||
        regionName.includes(q) ||
        c.region.toLowerCase().includes(q)
      );
    }).sort((a, b) => a.name.localeCompare(b.name));
  }, [q, isSearching]);

  const canonicalUrl = `${SITE_URL}/nz`;

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "SpinPlate", item: `${SITE_URL}/` },
      { "@type": "ListItem", position: 2, name: "New Zealand", item: canonicalUrl },
    ],
  };

  const itemListJsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "New Zealand regions on SpinPlate",
    itemListElement: allRegions.map((reg, i) => ({
      "@type": "ListItem",
      position: i + 1,
      url: `${SITE_URL}/nz/${reg.slug}`,
      name: `${reg.name}, New Zealand`,
    })),
  };

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: NZ_FAQS.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return (
    <>
      <Head>
        <title>{NZ_TITLE}</title>
        <meta name="description" content={NZ_DESCRIPTION} />
        <link rel="canonical" href={canonicalUrl} />
        <meta property="og:url" content={canonicalUrl} />
        <meta property="og:title" content={NZ_TITLE} />
        <meta property="og:description" content={NZ_DESCRIPTION} />
        <meta name="twitter:title" content={NZ_TITLE} />
        <meta name="twitter:description" content={NZ_DESCRIPTION} />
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
          <span>🇳🇿</span>
          {allRegions.length} regions · {NZ_CITIES.length} cities
        </div>
        <h1 className="font-display text-4xl font-semibold leading-tight text-cream sm:text-5xl">
          New Zealand
        </h1>
        <p className="mt-4 max-w-md text-cream/70">
          From Auckland waterfront dining and Wellington coffee roasters to Christchurch market halls and Queenstown alpine bars. Pick a region or search a city below.
        </p>
      </section>

      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder={`Search ${NZ_CITIES.length} New Zealand cities or any region…`}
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
                href={`/nz/${city.region}#${city.slug}`}
                className="rounded-2xl p-3.5 transition-transform active:scale-95"
                style={{
                  backgroundColor: withAlpha(city.accent, 0.24),
                  borderLeft: `3px solid ${city.accent}`,
                }}
              >
                <div className="min-w-0">
                  <div className="truncate text-sm font-semibold text-cream">{city.name}</div>
                  <div className="truncate font-mono text-[10px] text-cream/50">
                    {NZ_REGION_NAMES[city.region]} · NZ
                  </div>
                </div>
              </Link>
            ))}
          </div>
          {searchResults.length === 0 && (
            <div className="rounded-2xl bg-wine2 px-4 py-6 text-center text-sm text-cream/60">
              No New Zealand cities match "{query}" — try a different city or region name.
            </div>
          )}
        </>
      ) : (
        <>
          <div className="mb-3 text-xs font-semibold uppercase tracking-wide text-cream/50">
            Featured New Zealand cities
          </div>
          <div className="mb-8 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {flagship.map((city) => {
              const count = cityCountByRegion[city.region] || 1;
              return (
                <Link
                  key={city.slug}
                  href={`/nz/${city.region}#${city.slug}`}
                  className="group relative overflow-hidden rounded-card p-5 transition-transform active:scale-[0.98]"
                  style={{ backgroundColor: city.accent }}
                >
                  <div className="font-mono text-[10px] uppercase tracking-wide text-cream/80">
                    {NZ_REGION_NAMES[city.region]} · {count > 1 ? `${count} cities` : "Full local guide"}
                  </div>
                  <div className="mt-1 font-display text-2xl font-semibold text-cream">
                    {city.name}
                  </div>
                  <div className="mt-2 text-sm text-cream/85">{city.blurb}</div>
                </Link>
              );
            })}
          </div>

          <div className="mb-3 flex items-center justify-between">
            <div className="text-xs font-semibold uppercase tracking-wide text-cream/50">
              Regions
            </div>
            <div className="text-xs text-cream/40">{allRegions.length} regions</div>
          </div>
          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
            {allRegions.map((reg) => (
              <Link
                key={reg.slug}
                href={`/nz/${reg.slug}`}
                className="rounded-2xl p-3.5 transition-transform active:scale-95"
                style={{
                  backgroundColor: withAlpha(reg.city.accent, 0.24),
                  borderLeft: `3px solid ${reg.city.accent}`,
                }}
              >
                <div className="min-w-0">
                  <div className="truncate text-sm font-semibold text-cream">{reg.name}</div>
                  <div className="font-mono text-[10px] text-cream/50">
                    {reg.cities.length} {reg.cities.length === 1 ? "city" : "cities"}
                  </div>
                </div>
              </Link>
            ))}
          </div>

          <section className="mt-10">
            <h2 className="mb-3 text-xs font-semibold uppercase tracking-wide text-cream/50">
              Popular New Zealand picks
            </h2>
            <div className="flex flex-wrap gap-2">
              {[
                { city: NZ_CITIES.find((c) => c.slug === "wellington"), occasion: OCCASIONS.find((o) => o.slug === "coffee") },
                { city: NZ_CITIES.find((c) => c.slug === "auckland"), occasion: OCCASIONS.find((o) => o.slug === "brunch") },
                { city: NZ_CITIES.find((c) => c.slug === "christchurch"), occasion: OCCASIONS.find((o) => o.slug === "lunch") },
                { city: NZ_CITIES.find((c) => c.slug === "queenstown"), occasion: OCCASIONS.find((o) => o.slug === "bars") },
                { city: NZ_CITIES.find((c) => c.slug === "dunedin"), occasion: OCCASIONS.find((o) => o.slug === "breweries") },
                { city: NZ_CITIES.find((c) => c.slug === "napier"), occasion: OCCASIONS.find((o) => o.slug === "date-night") },
              ]
                .filter((x) => x.city && x.occasion)
                .map(({ city, occasion }) => (
                  <Link
                    key={`${city.slug}-${occasion.slug}`}
                    href={`/nz/${city.slug}/${occasion.slug}`}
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
              {NZ_FAQS.map((faq, i) => (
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
