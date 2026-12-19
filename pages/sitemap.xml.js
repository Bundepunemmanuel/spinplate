import {
  getAllCityOccasionPaths,
  getAllStateSlugs,
  getAllUkCityOccasionPaths,
  getAllUkRegionSlugs,
  getAllCaCityOccasionPaths,
  getAllCaRegionSlugs,
  SITE_URL,
} from "../data";

function generateSitemap({
  usCityOccasionPaths,
  usStateSlugs,
  ukCityOccasionPaths,
  ukRegionSlugs,
  caCityOccasionPaths,
  caRegionSlugs,
  lastmod,
}) {
  const urls = [
    { path: "", priority: "1.0" },
    { path: "us", priority: "0.95" },
    { path: "uk", priority: "0.95" },
    { path: "ca", priority: "0.95" },
    ...usStateSlugs.map((s) => ({ path: `state/${s}`, priority: "0.8" })),
    ...ukRegionSlugs.map((r) => ({ path: `uk/${r}`, priority: "0.8" })),
    ...caRegionSlugs.map((r) => ({ path: `ca/${r}`, priority: "0.8" })),
    ...usCityOccasionPaths.map((p) => ({ path: `${p.city}/${p.occasion}`, priority: "0.9" })),
    ...ukCityOccasionPaths.map((p) => ({ path: `uk/${p.city}/${p.occasion}`, priority: "0.9" })),
    ...caCityOccasionPaths.map((p) => ({ path: `ca/${p.city}/${p.occasion}`, priority: "0.9" })),
  ]
    .map(
      ({ path, priority }) => `  <url>
    <loc>${SITE_URL}/${path}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>${priority}</priority>
  </url>`
    )
    .join("\n");

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>`;
}

export async function getServerSideProps({ res }) {
  const lastmod = new Date().toISOString().split("T")[0];
  const sitemap = generateSitemap({
    usCityOccasionPaths: getAllCityOccasionPaths(),
    usStateSlugs: getAllStateSlugs(),
    ukCityOccasionPaths: getAllUkCityOccasionPaths(),
    ukRegionSlugs: getAllUkRegionSlugs(),
    caCityOccasionPaths: getAllCaCityOccasionPaths(),
    caRegionSlugs: getAllCaRegionSlugs(),
    lastmod,
  });
  res.setHeader("Content-Type", "text/xml; charset=utf-8");
  res.setHeader("Cache-Control", "public, s-maxage=86400, stale-while-revalidate=43200");
  res.write(sitemap);
  res.end();
  return { props: {} };
}

export default function Sitemap() {
  return null;
}
