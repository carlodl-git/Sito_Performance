/* ============================================================
   LISTINI PUBBLICATI
   Solo quello dello Studio Pilates Reformer, stagione 2026/2027
   (Listino_Prezzi_Reformer_2026-2027.pdf, decisione 0030 del
   09/08/2026). Prezzi al pubblico, IVA inclusa.

   Il listino della palestra 2026/27 è ancora in bozza (al
   29/10/2026): finché non è definitivo, la pagina dice quali formule
   esistono ma non pubblica le cifre.

   La lezione individuale non è nel listino: resta "su richiesta".
   ============================================================ */

export type Pacchetto = {
  lezioni: number;
  prezzo: number;
  /** Mesi entro cui usare le lezioni. Assente per la singola. */
  validitaMesi?: number;
};

export type Listino = {
  nome: string;
  chi: string;
  pacchetti: Pacchetto[];
};

/** `nome` deve coincidere col nome della lezione nella pagina Pilates. */
export const listinoReformer: Listino[] = [
  {
    nome: "Reformer Focus",
    chi: "Massimo 3 persone",
    pacchetti: [
      { lezioni: 1, prezzo: 35 },
      { lezioni: 5, prezzo: 150, validitaMesi: 2 },
      { lezioni: 10, prezzo: 280, validitaMesi: 4 },
      { lezioni: 20, prezzo: 520, validitaMesi: 7 },
    ],
  },
  {
    nome: "Reformer & Wall",
    chi: "Massimo 6 persone",
    pacchetti: [
      { lezioni: 1, prezzo: 30 },
      { lezioni: 5, prezzo: 135, validitaMesi: 2 },
      { lezioni: 10, prezzo: 260, validitaMesi: 4 },
      { lezioni: 20, prezzo: 500, validitaMesi: 7 },
    ],
  },
];

/** Il prezzo più basso a lezione, per i testi del tipo "da 25 € a lezione". */
export const reformerDaPerLezione = Math.min(
  ...listinoReformer.flatMap((l) =>
    l.pacchetti.map((p) => Math.round(p.prezzo / p.lezioni)),
  ),
);

/** 35 → "35 €". Formato italiano, senza decimali: il listino non ne ha. */
export function euro(n: number): string {
  return `${n.toLocaleString("it-IT")} €`;
}
