import Head from "next/head";
import Link from "next/link";
import {
  OCCASIONS,
  OCCASION_SEO,
  SITE_URL,
  getAllStateSlugs,
  getStateBySlug,
  withAlpha,
} from "../../../data";
import CategoryIcon from "../../../CategoryIcon";

export async function getStaticPaths() {
  return {
    paths: getAllStateSlugs().map((state) => ({ params: { state } })),
    fallback: false,
  };
}

export async function getStaticProps({ params }) {
  const state = getStateBySlug(params.state);
  if (!state) return { notFound: true };
  return { props: { state } };
}

export default function StateHubPage({ state }) {
  const { name, abbr, slug, city, cities = [city] } = state;
  const isMultiCity = cities.length > 1;
  const canonicalUrl = `${SITE_URL}/state/${slug}`;

  const cityNamesList = cities.map((c) => c.name);
  const formattedCities =
    cityNamesList.length === 1
      ? cityNamesList[0]
      : cityNamesList.length === 2
      ? `${cityNamesList[0]} & ${cityNamesList[1]}`
      : `${cityNamesList.slice(0, -1).join(", ")} & ${cityNamesList[cityNamesList.length - 1]}`;

  let title = isMultiCity
    ? `Where to Eat in ${name} — ${cities.length} Cities | SpinPlate`
    : `Where to Eat in ${city.name}, ${name} — 13 Guides | SpinPlate`;
  if (title.length > 62) {
    title = isMultiCity
      ? `Where to Eat in ${name} (${cities.length} Cities) | SpinPlate`
      : `Where to Eat in ${city.name}, ${abbr} | SpinPlate`;
  }

  let description = isMultiCity
    ? `Explore ${cities.length * OCCASIONS.length} food & drink guides across ${formattedCities}, ${abbr}. Filter open now, check real spots & spin one pick.`
    : `Explore 13 real restaurant & bar categories in ${city.name}, ${abbr} — lunch, late night, bakeries, brunch & more. Filter open now & spin one spot.`;
  if (description.length > 160) {
    description = `${description.slice(0, 157).trimEnd()}…`;
  }

  const itemListEntries = cities.flatMap((c) =>
    OCCASIONS.map((o) => ({
      url: `${SITE_URL}/${c.slug}/${o.slug}`,
      name: `${OCCASION_SEO[o.slug]?.title || o.name} in ${c.name}, ${abbr}`,
    }))
  );

  const itemListJsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: `${name} food & drink guides on SpinPlate`,
    itemListElement: itemListEntries.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      url: item.url,
      name: item.name,
    })),
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "SpinPlate", item: `${SITE_URL}/` },
      { "@type": "ListItem", position: 2, name: "United States", item: `${SITE_URL}/us` },
      { "@type": "ListItem", position: 3, name, item: canonicalUrl },
    ],
  };

  return (
    <>
      <Head>
        <title>{title}</title>
        <meta name="description" content={description} />
        <link rel="canonical" href={canonicalUrl} />
        <meta property="og:url" content={canonicalUrl} />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={description} />
        <meta name="twitter:title" content={title} />
        <meta name="twitter:description" content={description} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
        />
      </Head>

      <div className="mb-5 flex items-center gap-3 text-sm font-medium text-cream/60">
        <Link href="/" className="hover:text-gold">
          SpinPlate
        </Link>
        <span className="text-cream/30">/</span>
        <Link href="/us" className="hover:text-gold">
          United States
        </Link>
      </div>

      <div
        className="mb-3 inline-flex items-center gap-2 rounded-full px-3 py-1 font-mono text-xs uppercase tracking-wide"
        style={{ backgroundColor: withAlpha(city.accent, 0.18), color: city.accentText }}
      >
        <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: city.accent }} />
        {abbr}
        {isMultiCity
          ? ` · ${cities.length} cities`
          : city.flagship
          ? " · Full local guide"
          : ""}
      </div>
      <h1 className="font-display text-4xl font-semibold leading-tight text-cream sm:text-5xl">
        {name}
      </h1>
      <p className="mt-4 max-w-lg text-cream/70">
        {isMultiCity
          ? `SpinPlate covers ${cities.length} cities in ${name}: ${formattedCities}. Pick a city below and spin from real, live-mapped spots.`
          : `SpinPlate's ${name} coverage centers on ${city.name}. ${city.blurb}`}
      </p>

      {isMultiCity && (
        <nav aria-label={`Cities in ${name}`} className="mt-6 flex flex-wrap gap-2">
          {cities.map((c) => (
            <a
              key={c.slug}
              href={`#${c.slug}`}
              className="inline-flex items-center gap-2 rounded-full bg-wine2 px-4 py-2 text-sm font-medium text-cream transition-transform hover:text-gold active:scale-95"
              style={{ border: `1px solid ${withAlpha(c.accent, 0.4)}` }}
            >
              <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: c.accent }} />
              {c.name}
            </a>
          ))}
        </nav>
      )}

      <div className="mt-8 space-y-12">
        {cities.map((c) => (
          <section key={c.slug} id={c.slug} className="scroll-mt-6">
            {isMultiCity && (
              <div className="mb-4 border-b border-gold/15 pb-3">
                <div className="flex flex-wrap items-center gap-2.5">
                  <h2 className="font-display text-2xl font-semibold text-cream sm:text-3xl">
                    {c.name}
                  </h2>
                  {c.flagship && (
                    <span
                      className="rounded-full px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wide"
                      style={{ backgroundColor: withAlpha(c.accent, 0.22), color: c.accentText }}
                    >
                      Flagship guide
                    </span>
                  )}
                </div>
                <p className="mt-1.5 max-w-lg text-sm text-cream/65">{c.blurb}</p>
              </div>
            )}

            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
              {OCCASIONS.map((occasion) => (
                <Link
                  key={`${c.slug}-${occasion.slug}`}
                  href={`/${c.slug}/${occasion.slug}`}
                  className="rounded-2xl bg-wine2 p-4 transition-transform active:scale-95"
                  style={{ border: `1px solid ${withAlpha(c.accent, 0.3)}` }}
                >
                  <div style={{ color: c.accentText }}>
                    <CategoryIcon occasion={occasion.slug} className="h-6 w-6" />
                  </div>
                  <div className="mt-2.5 font-display text-base font-semibold text-cream">
                    {occasion.name}
                  </div>
                </Link>
              ))}
            </div>
          </section>
        ))}
      </div>
    </>
  );
}
