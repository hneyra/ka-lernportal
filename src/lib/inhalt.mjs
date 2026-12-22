/** Inhalt für Astro: findet alle Dateien unter content/ von selbst. */
import { ordnen } from './ordnen.mjs';
export const faecher = ordnen(import.meta.glob(['../../content/**/*.mjs', '!../../content/helfer.mjs'], { eager: true, import: 'default' }));
