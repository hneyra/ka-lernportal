/** Fortschritt, nur in diesem Browser. { 'fach/stufe/thema/aufgabe': {ok:true, s:'gut'} } */
const P = 'lernportal:';
export const lies = (k) => { try { return JSON.parse(localStorage.getItem(P + k)); } catch { return null; } };
export const liesText = (k) => { try { return localStorage.getItem(P + k); } catch { return null; } };
export const schreibText = (k, v) => { try { localStorage.setItem(P + k, v); } catch { /* privater Modus: dann eben ohne */ } };
export const schreib = (k, v) => schreibText(k, JSON.stringify(v));
export const stand = () => { const s = lies('stand'); return s && typeof s === 'object' && !Array.isArray(s) ? s : {}; };
export function merke(id, neu) {
  const s = stand();
  s[id] = { ...s[id], ...neu };
  schreib('stand', s);
  document.dispatchEvent(new CustomEvent('stand'));
}
export const loesche = () => { try { for (const k of ['stand', 'zuletzt']) localStorage.removeItem(P + k); } catch { /* nichts gespeichert */ } document.dispatchEvent(new CustomEvent('stand')); };
/** Selbsteinschätzung geht vor: „nochmal“ zählt nicht als geschafft, auch wenn die Antwort stimmte. */
export const geschafft = (e) => !!e && (e.s ? e.s === 'gut' : !!e.ok);
export const TEXTE = JSON.parse(document.getElementById('texte')?.textContent ?? '{}');
export const fuelle = (s, w) => s.replace(/\{(\w+)\}/g, (_, k) => w[k]);
export const SPRACHE = document.documentElement.dataset.sprache;
