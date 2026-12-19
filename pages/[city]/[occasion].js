import Head from "next/head";
import Link from "next/link";
import { useRouter } from "next/router";
import {
  CITIES,
  OCCASIONS,
  SITE_URL,
  STATE_NAMES,
  buildSeoMeta,
  getCityBySlug,
  getOccasionBySlug,
  getOccasionSeo,
  getAllCityOccasionPaths,
  getFaqs,
  getCityNote,
  getOccasionTip,
  withAlpha,
} from "../../data";
import { fetchAreaSnapshot, buildStatSentence } from "../../geoapify";
import SpinWidget from "../../SpinWidget";
import SampleVenuesGrid, { buildSampleItemListJsonLd } from "../../SampleVenuesGrid";

function hashSlug(str) {
  let h = 0;
  for (let i = 0; i < str.length; i++) h = (h * 31 + str.charCodeAt(i)) >>> 0;
  return h;
}

export async function getStaticPaths() {
  return {
    paths: getAllCityOccasionPaths().map((p) => ({
      params: { city: p.city, occasion: p.occasion },
    })),
    fallback: false,
  };
}

export async function getStaticProps({ params }) {
  const city = getCityBySlug(params.city);
  const occasion = getOccasionBySlug(params.occasion);
  if (!city || !occasion) return { notFound: true };

  // Fetch real live snapshot ONCE per page for both flagship and non-flagship
  // cities so every page gets real counts, top cuisines, and crawlable venue
  // names in the initial HTML. Fails soft if Geoapify is unavailable.
  const snapshot = await fetchAreaSnapshot({
    lat: city.lat,
    lng: city.lng,
    radiusMeters: occasion.radiusMeters,
    categories: occasion.categories,
    sampleLimit: 8,
    occasionSlug: occasion.slug,
  });

  const stats = snapshot?.stats || null;
  const sampleVenues = snapshot?.sampleVenues || [];
  const seoNoun = getOccasionSeo(city, occasion).noun;
  const statSentence = stats ? buildStatSentence(city, occasion, stats, seoNoun) : null;
  const localNote = getCityNote(city, occasion);
  const tip = getOccasionTip(occasion.slug, city.slug);

  let areaNote;
  if (localNote) {
    areaNote = [localNote, statSentence, tip].filter(Boolean).join(" ");
  } else {
    areaNote = [buildStatSentence(city, occasion, stats, seoNoun), tip].filter(Boolean).join(" ");
  }

  return {
    props: {
      city,
      occasion,
      areaNote,
      stats,
      sampleVenues,
    },
    // Self-heal quickly (5 min) if Geoapify returned nothing or timed out.
    revalidate: snapshot ? 86400 : 300,
  };
}

export default function CityOccasionPage({ city, occasion, areaNote, stats, sampleVenues }) {
  const router = useRouter();
  const isChallenge = router.query.challenge === "1";
  const canonicalUrl = `${SITE_URL}/${city.slug}/${occasion.slug}`;
  const stateName = STATE_NAMES[city.state] || city.state;
  const { title, description, seo } = buildSeoMeta(city, occasion, stats);
  const faqs = getFaqs(city, occasion, stats);
  const radiusKm = occasion.radiusMeters / 1000;

  const otherOccasions = OCCASIONS.filter((o) => o.slug !== occasion.slug);
  const sameStateCities = CITIES.filter((c) => c.state === city.state && c.slug !== city.slug);
  const allOtherFlagship = CITIES.filter((c) => c.slug !== city.slug && c.state !== city.state && c.flagship);
  const startIdx = allOtherFlagship.length ? hashSlug(city.slug) % allOtherFlagship.length : 0;
  const otherCities = [...allOtherFlagship.slice(startIdx), ...allOtherFlagship.slice(0, startIdx)].slice(0, 6);

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "SpinPlate", item: `${SITE_URL}/` },
      { "@type": "ListItem", position: 2, name: "United States", item: `${SITE_URL}/us` },
      {
        "@type": "ListItem",
        position: 3,
        name: stateName,
        item: `${SITE_URL}/state/${city.state.toLowerCase()}`,
      },
      {
        "@type": "ListItem",
        position: 4,
        name: `${seo.title} in ${city.name}`,
        item: canonicalUrl,
      },
    ],
  };

  const itemListJsonLd = buildSampleItemListJsonLd(city, seo, sampleVenues, city.state);

  return (
    <>
      <Head>
        <title>{title}</title>
        <meta name="description" content={description} />
        <link rel="canonical" href={canonicalUrl} />
        {isChallenge && <meta name="robots" content="noindex, follow" />}
        <meta property="og:url" content={canonicalUrl} />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={description} />
        <meta name="twitter:title" content={title} />
        <meta name="twitter:description" content={description} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
        />
        {itemListJsonLd && (
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListJsonLd) }}
          />
        )}
      </Head>

      <div className="mb-5 flex flex-wrap items-center gap-3 text-sm font-medium text-cream/60">
        <Link href="/us" className="hover:text-gold">
          United States
        </Link>
        <span className="text-cream/30">/</span>
        <Link href={`/state/${city.state.toLowerCase()}`} className="hover:text-gold">
          {stateName}
        </Link>
      </div>

      <div
        className="mb-3 inline-flex items-center gap-2 rounded-full px-3 py-1 font-mono text-xs uppercase tracking-wide"
        style={{ backgroundColor: withAlpha(city.accent, 0.18), color: city.accentText }}
      >
        <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: city.accent }} />
        {city.name}, {city.state}{stats?.count ? ` · ${stats.capped ? "100+" : stats.count} mapped` : ""}
      </div>
      <h1 className="font-display text-4xl font-semibold leading-tight text-cream sm:text-5xl">
        {seo.title} in {city.name}
      </h1>
      <p className="mt-4 max-w-md text-cream/70">{description}</p>
      <p className="mt-2 text-sm" style={{ color: city.accentText }}>
        {occasion.tagline}
      </p>

      {isChallenge && (
        <div
          className="mt-6 rounded-2xl px-4 py-3 text-sm font-medium"
          style={{ backgroundColor: `${city.accent}2A`, color: city.accentText }}
        >
          🎯 A friend sent you here to spin — no promises you'll land on the
          same place, that's the fun part.
        </div>
      )}

      <div className="mt-8">
        <SpinWidget city={city} occasion={occasion} accent={city.accent} accentText={city.accentText} />
      </div>

      <section className="mt-8 rounded-2xl bg-wine2 p-5">
        <h2 className="mb-1.5 text-xs font-semibold uppercase tracking-wide text-cream/50">
          About {seo.noun} in {city.name}
        </h2>
        <p className="text-sm leading-relaxed text-cream/75">{areaNote}</p>
        <p className="mt-2 text-xs text-cream/40">
          Results are pulled from within {radiusKm}km of downtown {city.name}.
        </p>
      </section>

      <SampleVenuesGrid city={city} seo={seo} stats={stats} sampleVenues={sampleVenues} />

      <section className="mt-8">
        <h2 className="mb-3 text-xs font-semibold uppercase tracking-wide text-cream/50">
          Common questions
        </h2>
        <div className="space-y-2.5">
          {faqs.map((faq, i) => (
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

      <section className="mt-10">
        <h2 className="mb-3 text-xs font-semibold uppercase tracking-wide text-cream/50">
          Other categories in {city.name}
        </h2>
        <div className="flex flex-wrap gap-2.5">
          {otherOccasions.map((o) => (
            <Link
              key={o.slug}
              href={`/${city.slug}/${o.slug}`}
              className="rounded-full bg-wine2 px-4 py-2.5 text-sm font-medium text-cream hover:text-gold"
            >
              {o.name}
            </Link>
          ))}
        </div>
      </section>

      {sameStateCities.length > 0 && (
        <section className="mt-8">
          <h2 className="mb-3 text-xs font-semibold uppercase tracking-wide text-cream/50">
            {seo.title} elsewhere in {stateName}
          </h2>
          <div className="flex flex-wrap gap-2.5">
            {sameStateCities.map((c) => (
              <Link
                key={c.slug}
                href={`/${c.slug}/${occasion.slug}`}
                className="inline-flex items-center gap-2 rounded-full bg-wine2 px-4 py-2.5 text-sm font-medium text-cream hover:text-gold"
              >
                <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: c.accent }} />
                {c.name}, {c.state}
              </Link>
            ))}
          </div>
        </section>
      )}

      <section className="mt-8">
        <h2 className="mb-3 text-xs font-semibold uppercase tracking-wide text-cream/50">
          {seo.title} in other flagship cities
        </h2>
        <div className="flex flex-wrap gap-2.5">
          {otherCities.map((c) => (
            <Link
              key={c.slug}
              href={`/${c.slug}/${occasion.slug}`}
              className="inline-flex items-center gap-2 rounded-full bg-wine2 px-4 py-2.5 text-sm font-medium text-cream hover:text-gold"
            >
              <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: c.accent }} />
              {c.name}
            </Link>
          ))}
        </div>
        <Link
          href={`/state/${city.state.toLowerCase()}`}
          className="mt-4 inline-block text-sm font-medium underline"
          style={{ color: city.accentText }}
        >
          See every category in {stateName} →
        </Link>
      </section>
    </>
  );
}
