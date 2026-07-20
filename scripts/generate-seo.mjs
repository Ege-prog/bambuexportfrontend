// Generates public/robots.txt and public/sitemap.xml from VITE_SITE_URL.
// Runs before every build (and dev start) so these stay in sync with the
// configured domain without anyone hand-editing static files.
//
// No domain is hardcoded: until VITE_SITE_URL is set (see .env.example),
// robots.txt ships without a Sitemap directive and sitemap.xml is skipped
// entirely — the sitemap protocol requires absolute <loc> URLs, so a file
// generated without a real domain would just be invalid.
import 'dotenv/config';
import { writeFileSync, existsSync, unlinkSync } from 'node:fs';
import path from 'node:path';

const publicDir = path.resolve(process.cwd(), 'public');
const siteUrl = process.env.VITE_SITE_URL?.replace(/\/$/, '') || '';

const robotsLines = [
  'User-agent: *',
  'Allow: /',
  'Disallow: /admin',
  'Disallow: /api/',
];
if (siteUrl) {
  robotsLines.push('', `Sitemap: ${siteUrl}/sitemap.xml`);
}
writeFileSync(path.join(publicDir, 'robots.txt'), robotsLines.join('\n') + '\n');

const sitemapPath = path.join(publicDir, 'sitemap.xml');
if (siteUrl) {
  const routes = [
    { loc: '/', changefreq: 'weekly', priority: '1.0' },
    { loc: '/products.html', changefreq: 'weekly', priority: '0.9' },
    { loc: '/about.html', changefreq: 'monthly', priority: '0.7' },
    { loc: '/contact.html', changefreq: 'monthly', priority: '0.7' },
  ];
  const urls = routes
    .map(
      (r) =>
        `  <url>\n    <loc>${siteUrl}${r.loc}</loc>\n    <changefreq>${r.changefreq}</changefreq>\n    <priority>${r.priority}</priority>\n  </url>`
    )
    .join('\n');
  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
  writeFileSync(sitemapPath, sitemap);
  console.log(`[seo] Generated robots.txt and sitemap.xml for ${siteUrl}`);
} else {
  if (existsSync(sitemapPath)) unlinkSync(sitemapPath);
  console.log(
    '[seo] VITE_SITE_URL is not set — generated robots.txt without a Sitemap directive and skipped sitemap.xml. Set VITE_SITE_URL once a domain is bought (see .env.example) and rebuild.'
  );
}
