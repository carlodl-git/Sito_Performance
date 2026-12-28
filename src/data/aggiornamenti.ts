/* ============================================================
   DATE DI AGGIORNAMENTO PER LA SITEMAP
   La data è quella dell'ultimo cambio VERO del contenuto visibile
   (testi, orari, prezzi, foto), non della pubblicazione: se Google
   vede date che cambiano a ogni deploy smette di fidarsi.
   Quando si cambia il contenuto di una pagina, si aggiorna qui.
   I ritocchi a titoli, stile o codice non contano.
   ============================================================ */

/** Il nuovo sito è andato online sul dominio il 25/12/2026. */
const ONLINE_DAL = "2026-12-25";

const AGGIORNATE: Record<string, string> = {
  "/": "2026-12-28",
  "/palestra": "2026-12-28",
  "/pilates": "2026-12-28",
  "/contatti": "2026-12-28",
  "/servizi/piscina": "2026-12-28",
};

export function aggiornataIl(percorso: string): string {
  return AGGIORNATE[percorso] ?? ONLINE_DAL;
}
