import posts from "../../data/posts.json";

const BASE_URL = "https://mi-proyecto-seo-sigma.vercel.app";

export default async function handler(req, res) {
  const staticUrls = ["/", "/blog", "/contacto"];
  const postUrls = posts.map((p) => ({ url: `/blog/${p.slug}`, lastmod: p.date }));

  const urls = [
    ...staticUrls.map((url) => ({ url })),
    ...postUrls,
  ];

  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    ({ url, lastmod }) =>
      `<url><loc>${BASE_URL}${url}</loc>${lastmod ? `<lastmod>${lastmod}</lastmod>` : ""}</url>`
  )
  .join("")}
</urlset>`;

  res.setHeader("Content-Type", "application/xml");
  res.write(sitemap);
  res.end();
}