import { withAlpha } from "./data";

export function buildSampleItemListJsonLd(city, seo, sampleVenues, placeLabel) {
  if (!sampleVenues?.length) return null;
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: `Mapped ${seo.noun} in ${city.name}, ${placeLabel}`,
    itemListElement: sampleVenues.map((v, i) => {
      const mapsUrl =
        Number.isFinite(v.lat) && Number.isFinite(v.lng)
          ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(v.name)}&center=${v.lat},${v.lng}`
          : null;
      return {
        "@type": "ListItem",
        position: i + 1,
        item: {
          "@type": "FoodEstablishment",
          name: v.name,
          ...(v.address ? { address: v.address } : {}),
          ...(v.cuisine ? { servesCuisine: v.cuisine } : {}),
          ...(v.openingHours ? { openingHours: v.openingHours } : {}),
          ...(v.website ? { url: v.website } : {}),
          ...(mapsUrl ? { hasMap: mapsUrl } : {}),
        },
      };
    }),
  };
}

export default function SampleVenuesGrid({ city, seo, stats, sampleVenues }) {
  if (!sampleVenues?.length) return null;

  const countLabel = stats?.capped ? "100+" : stats?.count;

  return (
    <section className="mt-8">
      <div className="mb-3 flex items-baseline justify-between gap-2">
        <h2 className="text-xs font-semibold uppercase tracking-wide text-cream/50">
          Sample {seo.noun} in {city.name}
        </h2>
        {stats?.count > sampleVenues.length && (
          <span className="text-xs text-cream/40">
            Showing {sampleVenues.length} of {countLabel} mapped
          </span>
        )}
      </div>
      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
        {sampleVenues.map((v) => {
          const mapsUrl =
            Number.isFinite(v.lat) && Number.isFinite(v.lng)
              ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(v.name)}&center=${v.lat},${v.lng}`
              : null;

          return (
            <article key={v.id || v.name} className="flex flex-col justify-between rounded-2xl bg-wine2 p-4">
              <div>
                <div className="flex items-start justify-between gap-2">
                  <h3 className="font-display text-base font-semibold leading-snug text-cream">
                    {v.name}
                  </h3>
                  <span className="flex-shrink-0 font-mono text-[11px] text-cream/45">
                    {v.distanceKm} km
                  </span>
                </div>

                {(v.neighborhood || v.address) && (
                  <p className="mt-1 line-clamp-1 text-xs text-cream/55">
                    {v.neighborhood ? `${v.neighborhood}` : ""}
                    {v.neighborhood && v.address ? " · " : ""}
                    {v.address || ""}
                  </p>
                )}

                {v.openingHours && (
                  <p className="mt-1.5 line-clamp-1 font-mono text-[11px] text-cream/50" title={v.openingHours}>
                    Hours: {v.openingHours}
                  </p>
                )}

                {(v.cuisine || v.outdoorSeating || v.wheelchair) && (
                  <div className="mt-2.5 flex flex-wrap gap-1.5 text-[11px] font-medium">
                    {v.cuisine && (
                      <span
                        className="rounded-full px-2.5 py-0.5"
                        style={{ backgroundColor: withAlpha(city.accent, 0.2), color: city.accentText }}
                      >
                        {v.cuisine}
                      </span>
                    )}
                    {v.outdoorSeating && (
                      <span className="rounded-full bg-cream/10 px-2.5 py-0.5 text-cream/70">
                        Outdoor seating
                      </span>
                    )}
                    {v.wheelchair && (
                      <span className="rounded-full bg-cream/10 px-2.5 py-0.5 text-cream/70">
                        Accessible
                      </span>
                    )}
                  </div>
                )}
              </div>

              {(mapsUrl || v.website) && (
                <div className="mt-3 flex flex-wrap items-center gap-3 border-t border-cream/10 pt-2.5 text-xs font-medium">
                  {mapsUrl && (
                    <a
                      href={mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-cream/75 transition-colors hover:text-gold"
                    >
                      Directions →
                    </a>
                  )}
                  {v.website && (
                    <a
                      href={v.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="transition-colors hover:underline"
                      style={{ color: city.accentText }}
                    >
                      Website ↗
                    </a>
                  )}
                </div>
              )}
            </article>
          );
        })}
      </div>
    </section>
  );
}
