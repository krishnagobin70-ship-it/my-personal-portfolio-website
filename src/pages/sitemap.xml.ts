import type { APIRoute } from 'astro';
import { siteConfig } from '@/config/site';
import { services } from '@/data/services';
import { blogPosts } from '@/data/blog';
const fixed = ['/', '/about/', '/services/', '/blog/', '/contact/', '/privacy-policy/', '/terms-and-conditions/'];
export const GET: APIRoute = () => {
  const urls = [...fixed, ...services.map((item) => `/services/${item.slug}/`), ...blogPosts.map((item) => `/blog/${item.slug}/`)];
  const body = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls.map((path) => `\n  <url><loc>${new URL(path, siteConfig.siteUrl).toString()}</loc></url>`).join('')}\n</urlset>`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
