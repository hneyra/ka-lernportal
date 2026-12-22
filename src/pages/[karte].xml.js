/** sitemap.xml: jede Seite in allen Sprachen, mit hreflang. Nur wenn die Adresse der Website bekannt ist (SITE_ORIGIN). */
import { HAUPTSPRACHE, ORIGIN, SPRACHEN } from '../../site.config.mjs';
import { adresse, seiten } from '../lib/seiten.mjs';

export const getStaticPaths = () => (ORIGIN ? [{ params: { karte: 'sitemap' } }] : []);
export function GET() {
  const url = (s, l) => ORIGIN + adresse(s, l), verweis = (h, u) => `<xhtml:link rel="alternate" hreflang="${h}" href="${u}"/>`;
  const teile = seiten.flatMap((s) => { const andere = SPRACHEN.map((x) => verweis(x, url(s, x))).join('') + verweis('x-default', url(s, HAUPTSPRACHE)); return SPRACHEN.map((l) => `<url><loc>${url(s, l)}</loc>${andere}</url>`); });
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${teile.join('\n')}\n</urlset>\n`, { headers: { 'Content-Type': 'application/xml' } });
}
