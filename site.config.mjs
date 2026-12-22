/** Zentrale Einstellungen. Umgebungsvariablen siehe README. */
export const SPRACHEN = ['de', 'es', 'en'];
export const HAUPTSPRACHE = 'de';

export const NAME = { de: 'Lernportal', es: 'Portal de estudio', en: 'Study Portal' };

/** Unterverzeichnis auf GitHub Pages, z. B. /ka-lernportal. Leer oder / = Hauptverzeichnis. */
export const BASE = '/' + (process.env.SITE_BASE ?? '').replace(/^\/+|\/+$/g, '');
/** Adresse ohne Unterverzeichnis, z. B. https://name.github.io (für hreflang und canonical; darf fehlen). */
export const ORIGIN = (process.env.SITE_ORIGIN ?? '').replace(/\/+$/, '');

/** Lösungshefte (PDF) einbinden. Standard: AUS. Nur für die private Nutzung einschalten (npm run build:pdf). */
export const MIT_PDF = process.env.MIT_PDF === '1';
/** Ordner der synchronisierten PDF; steht in .gitignore. */
export const PDF_ORDNER = 'hefte-pdf';

/** Impressum: nur aus der Umgebung, nie aus einer Datei im Repository. */
const lies = (n) => (process.env[n] ?? '').trim();
const impressum = { name: lies('IMPRESSUM_NAME'), adresse: lies('IMPRESSUM_ADDRESS'), email: lies('IMPRESSUM_EMAIL') };
export const IMPRESSUM_FEHLT = Object.entries({ IMPRESSUM_NAME: impressum.name, IMPRESSUM_ADDRESS: impressum.adresse, IMPRESSUM_EMAIL: impressum.email })
  .filter(([, v]) => !v).map(([k]) => k);
export const IMPRESSUM = IMPRESSUM_FEHLT.length ? null : impressum;
