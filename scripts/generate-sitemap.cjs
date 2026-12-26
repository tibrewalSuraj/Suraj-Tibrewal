const fs = require('node:fs');
const path = require('node:path');

const lastmod = new Date().toISOString().slice(0, 10);
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>https://tibrewalsuraj.github.io/Suraj-Tibrewal/</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>1.0</priority>
  </url>
</urlset>
`;

const outputDir = path.join(__dirname, '..', 'dist', 'st-app', 'browser');
const outputFile = path.join(outputDir, 'sitemap.xml');

if (!fs.existsSync(outputDir)) {
  console.error('Build output not found. Run ng build first.');
  process.exit(1);
}

fs.writeFileSync(outputFile, sitemap);
console.log(`Wrote ${outputFile} with lastmod ${lastmod}`);
