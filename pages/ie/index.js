import Head from "next/head";
import Link from "next/link";
import { useState, useMemo } from "react";
import {
  IE_CITIES,
  IE_REGION_NAMES,
  OCCASIONS,
  SITE_URL,
  getAllIeRegions,
  getOccasionSeo,
  withAlpha,
} from "../../data";

const IE_TITLE = "Ireland — SpinPlate Restaurant Spinner (11 Cities)";
const IE_DESCRIPTION =
  "Explore 11 Irish cities across Leinster, Munster, Connacht & Ulster. Find real pubs, cafes, brunch & restaurants, filter open now & spin one spot.";

const IE_FAQS = [
  {
    q: "Which Irish cities and towns does SpinPlate cover?",
    a: "SpinPlate covers 11 cities and towns across all four Irish provinces — Dublin, Cork, Galway, Kilkenny, Limerick, Waterford, Wexford, Drogheda, Killarney, Sligo, and Letterkenny.",
  },
  {
    q: "How does SpinPlate pick pubs, cafes, and restaurants in Ireland?",
    a: "Every spin queries live OpenStreetMap data via Geoapify within your selected distance around central streets. There are no fake star ratings or sponsored rankings.",
  },
  {
    q: "Are Northern Ireland cities included here?",
    a: "Northern Ireland cities (such as Belfast and Derry) sit under the United Kingdom hub at spinplate/uk so every country stays cleanly organised.",
  },
];

export default function IeCountryPage() {
  const [query, setQuery] = useState("");

  const allRegions = useMemo(() => getAllIeRegions(), []);
  const cityCountByRegion = useMemo(() => {
    const counts = {};
    allRegions.forEach((r) => {
      counts[r.slug] = r.cities.length;
    });
    return counts;
  }, [allRegions]);

  const flagship = IE_CITIES.filter((c) => c.flagship);

  const q = query.trim().toLowerCase();
  const isSearching = q.length > 0;

  const searchResults = useMemo(() => {
    if (!isSearching) return [];
    return IE_CITIES.filter((c) => {
      const regionName = (IE_REGION_NAMES[c.region] || "").toLowerCase();
      return (
        c.name.toLowerCase().includes(q) ||
        (c.county || "").toLowerCase().includes(q) ||
        regionName.includes(q) ||
        c.region.toLowerCase().includes(q)
      );
    }).sort((a, b) => a.name.localeCompare(b.name));
  }, [q, isSearching]);

  const canonicalUrl = `${SITE_URL}/ie`;

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "SpinPlate", item: `${SITE_URL}/` },
      { "@type": "ListItem", position: 2, name: "Ireland", item: canonicalUrl },
    ],
  };

  const itemListJsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Irish provinces on SpinPlate",
    itemListElement: allRegions.map((reg, i) => ({
      "@type": "ListItem",
      position: i + 1,
      url: `${SITE_URL}/ie/${reg.slug}`,
      name: `${reg.name}, Ireland`,
    })),
  };

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: IE_FAQS.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return (
    <>
      <Head>
        <title>{IE_TITLE}</title>
        <meta name="description" content={IE_DESCRIPTION} />
        <link rel="canonical" href={canonicalUrl} />
        <meta property="og:url" content={canonicalUrl} />
        <meta property="og:title" content={IE_TITLE} />
        <meta property="og:description" content={IE_DESCRIPTION} />
        <meta name="twitter:title" content={IE_TITLE} />
        <meta name="twitter:description" content={IE_DESCRIPTION} />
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
          <span>🇮🇪</span>
          {allRegions.length} provinces · {IE_CITIES.length} cities
        </div>
        <h1 className="font-display text-4xl font-semibold leading-tight text-cream sm:text-5xl">
          Ireland
        </h1>
        <p className="mt-4 max-w-md text-cream/70">
          Historic Dublin snugs, Cork's English Market, Galway trad pubs, and medieval Kilkenny lanes. Pick a province or search a town below and spin one real spot.
        </p>
      </section>

      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder={`Search ${IE_CITIES.length} Irish cities, counties, or provinces…`}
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
                href={`/ie/${city.region}#${city.slug}`}
                className="rounded-2xl p-3.5 transition-transform active:scale-95"
                style={{
                  backgroundColor: withAlpha(city.accent, 0.24),
                  borderLeft: `3px solid ${city.accent}`,
                }}
              >
                <div className="min-w-0">
                  <div className="truncate text-sm font-semibold text-cream">{city.name}</div>
                  <div className="truncate font-mono text-[10px] text-cream/50">
                    Co. {city.county} · {IE_REGION_NAMES[city.region]}
                  </div>
                </div>
              </Link>
            ))}
          </div>
          {searchResults.length === 0 && (
            <div className="rounded-2xl bg-wine2 px-4 py-6 text-center text-sm text-cream/60">
              No Irish cities match "{query}" — try a different city, county, or province.
            </div>
          )}
        </>
      ) : (
        <>
          <div className="mb-3 text-xs font-semibold uppercase tracking-wide text-cream/50">
            Featured Irish cities
          </div>
          <div className="mb-8 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {flagship.map((city) => {
              const count = cityCountByRegion[city.region] || 1;
              return (
                <Link
                  key={city.slug}
                  href={`/ie/${city.region}#${city.slug}`}
                  className="group relative overflow-hidden rounded-card p-5 transition-transform active:scale-[0.98]"
                  style={{ backgroundColor: city.accent }}
                >
                  <div className="font-mono text-[10px] uppercase tracking-wide text-cream/80">
                    {IE_REGION_NAMES[city.region]} · {count > 1 ? `${count} cities` : "Full local guide"}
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
              Provinces
            </div>
            <div className="text-xs text-cream/40">{allRegions.length} provinces</div>
          </div>
          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
            {allRegions.map((reg) => (
              <Link
                key={reg.slug}
                href={`/ie/${reg.slug}`}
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
              Popular Irish picks
            </h2>
            <div className="flex flex-wrap gap-2">
              {[
                { city: IE_CITIES.find((c) => c.slug === "dublin"), occasion: OCCASIONS.find((o) => o.slug === "bars") },
                { city: IE_CITIES.find((c) => c.slug === "dublin"), occasion: OCCASIONS.find((o) => o.slug === "brunch") },
                { city: IE_CITIES.find((c) => c.slug === "cork"), occasion: OCCASIONS.find((o) => o.slug === "lunch") },
                { city: IE_CITIES.find((c) => c.slug === "galway"), occasion: OCCASIONS.find((o) => o.slug === "happy-hour") },
                { city: IE_CITIES.find((c) => c.slug === "kilkenny"), occasion: OCCASIONS.find((o) => o.slug === "coffee") },
                { city: IE_CITIES.find((c) => c.slug === "limerick"), occasion: OCCASIONS.find((o) => o.slug === "date-night") },
              ]
                .filter((x) => x.city && x.occasion)
                .map(({ city, occasion }) => (
                  <Link
                    key={`${city.slug}-${occasion.slug}`}
                    href={`/ie/${city.slug}/${occasion.slug}`}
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
              {IE_FAQS.map((faq, i) => (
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
