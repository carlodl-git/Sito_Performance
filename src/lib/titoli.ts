/* ============================================================
   TITOLI E DESCRIZIONI PER I MOTORI
   Il sito è migrato il 25/12/2026: i titoli che stanno nei limiti non
   si toccano. Su quelli lunghi si accorcia solo la coda con il nome
   del sito, mai le parole all'inizio, che sono quelle cercate.
   ============================================================ */

const MAX_TITOLO = 65;
const MAX_DESCRIZIONE = 155;

const CODE = [" | Montecchia Performance Center", " | Montecchia", ""];

/** Il titolo con la coda più lunga che sta nei 65 caratteri. */
export function titolo(base: string): { absolute: string } {
  const coda = CODE.find((c) => (base + c).length <= MAX_TITOLO) ?? "";
  return { absolute: base + coda };
}

/** Taglia a fine frase, o almeno a fine parola: mai a metà parola. */
export function descrizione(testo: string): string {
  if (testo.length <= MAX_DESCRIZIONE) return testo;
  const taglio = testo.slice(0, MAX_DESCRIZIONE + 1);
  const frase = taglio.lastIndexOf(". ");
  if (frase >= 80) return taglio.slice(0, frase + 1);
  const parola = taglio.slice(0, MAX_DESCRIZIONE - 1);
  return `${parola.slice(0, parola.lastIndexOf(" ")).replace(/[,;:(]+$/, "")}…`;
}
