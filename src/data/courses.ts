import { getTeamMember } from "./team";

export type ScheduleRow = {
  start: string;
  /** Facoltativo: dove la durata non è nota si stampa solo l'inizio. */
  end?: string;
  /** Un corso per giorno, da lunedì a domenica. `null` = nessun corso. */
  courses: (string | null)[];
};

export const scheduleDays = [
  "Lun",
  "Mar",
  "Mer",
  "Gio",
  "Ven",
  "Sab",
  "Dom",
] as const;

/**
 * Stagione 2026/2027: autunno, inverno, primavera. Dal poster "Orario
 * corsi" del centro (ottobre 2026).
 */
export const schedule: ScheduleRow[] = [
  {
    start: "08:40",
    end: "09:30",
    courses: [
      "Full Body Workout",
      null,
      "Full Body Workout",
      null,
      null,
      null,
      null,
    ],
  },
  {
    start: "08:45",
    end: "09:30",
    courses: [null, null, null, null, "Core in Movimento", null, null],
  },
  {
    start: "13:15",
    end: "14:00",
    courses: [
      null,
      "Fit for Golf & Core",
      null,
      "Fit for Golf & Mobility",
      null,
      null,
      null,
    ],
  },
  {
    start: "16:20",
    end: "17:10",
    courses: [null, "Pilates Matwork", null, "Pilates Matwork", null, null, null],
  },
  {
    start: "17:30",
    end: "18:20",
    courses: [null, "Pilates Matwork", null, "Pilates Matwork", null, null, null],
  },
  {
    start: "18:15",
    end: "19:05",
    courses: [
      "Brucia Grassi",
      "Step and Sculpt",
      "Tonificazione Total Body",
      "Step and Sculpt",
      "Gambe Addome Glutei",
      null,
      null,
    ],
  },
  {
    start: "19:00",
    end: "20:00",
    courses: [null, "Hatha Yoga", null, "Hatha Yoga", null, null, null],
  },
  {
    start: "19:15",
    end: "20:05",
    courses: [
      "Tone up & Cardio",
      null,
      "Tone up & Cardio",
      null,
      null,
      null,
      null,
    ],
  },
  {
    start: "20:10",
    end: "21:00",
    courses: [null, "Pilates Matwork", null, "Pilates Matwork", null, null, null],
  },
];

/* ============================================================
   CHI TIENE I CORSI
   Slug del team, non nomi: il nome si legge da team.ts, così una
   persona rinominata o tolta si corregge in un posto. Vale per nome
   del corso: oggi nessun corso cambia istruttore da un giorno
   all'altro. Fonte: Ilaria Maso, 22/10/2026.
   ============================================================ */

export const istruttoriPerCorso: Record<string, string[]> = {
  "Full Body Workout": ["ilaria-maso"],
  "Core in Movimento": ["ilaria-maso"],
  "Fit for Golf & Core": ["ilaria-maso"],
  "Fit for Golf & Mobility": ["ilaria-maso"],
  "Pilates Matwork": ["chiara-destro"],
  "Hatha Yoga": ["chiara-destro"],
  "Brucia Grassi": ["sascha-antoniutti"],
  "Tonificazione Total Body": ["sascha-antoniutti"],
  "Gambe Addome Glutei": ["ilaria-maso", "gloria-marchetto"],
  "Step and Sculpt": ["anna-simone", "gloria-marchetto"],
  "Tone up & Cardio": ["sascha-antoniutti", "anselmo-pagani"],
};

/** "Ilaria Maso e Gloria Marchetto", o `undefined` se il corso non ha istruttori noti. */
export function istruttoriDi(corso: string): string | undefined {
  const nomi = (istruttoriPerCorso[corso] ?? [])
    .map((slug) => getTeamMember(slug)?.name)
    .filter((n): n is string => Boolean(n));
  if (nomi.length === 0) return undefined;
  return nomi.length === 1
    ? nomi[0]
    : `${nomi.slice(0, -1).join(", ")} e ${nomi[nomi.length - 1]}`;
}

/* ============================================================
   LO STUDIO REFORMER
   Le lezioni sul Reformer, dal gestionale delle prenotazioni
   (settimana 26/10–1/11/2026). Il gestionale non mostra la durata,
   quindi qui c'è solo l'inizio. Il Matwork non sta qui: è già in
   `schedule`, e `schedulePilates` lo riprende da lì.
   ============================================================ */

const R = "Reformer Focus";
const C = "Reformer & Wall";

const scheduleReformer: ScheduleRow[] = [
  { start: "08:00", courses: [null, null, C, null, null, null, null] },
  { start: "09:00", courses: [C, C, R, C, null, null, null] },
  { start: "10:00", courses: [R, R, C, R, C, R, null] },
  { start: "11:00", courses: [C, C, null, C, R, R, null] },
  { start: "12:00", courses: [R, R, R, R, C, R, null] },
  { start: "13:10", courses: [R, null, R, null, R, null, null] },
  { start: "14:00", courses: [C, null, R, null, null, null, null] },
  { start: "15:00", courses: [null, null, R, null, null, null, null] },
  { start: "17:00", courses: [C, null, null, null, null, null, null] },
  { start: "18:00", courses: [R, null, null, null, null, null, null] },
  { start: "18:15", courses: [null, null, R, null, null, null, null] },
  { start: "19:15", courses: [null, null, C, null, null, null, null] },
];

/** I corsi sul tappetino mostrati anche nella pagina Pilates. */
const corsiPilatesSala = ["Pilates Matwork", "Hatha Yoga"];

/**
 * Il calendario della pagina Pilates: Reformer più Matwork e yoga,
 * fusi per orario. Due calendari sorgente e una vista sola, così
 * Matwork e yoga restano scritti in un posto.
 */
export const schedulePilates: ScheduleRow[] = schedule
  .map((r) => ({
    ...r,
    courses: r.courses.map((c) => (c && corsiPilatesSala.includes(c) ? c : null)),
  }))
  .filter((r) => r.courses.some(Boolean))
  .concat(scheduleReformer)
  .sort((a, b) => a.start.localeCompare(b.start));

/* ============================================================
   LE FAMIGLIE DI CORSI
   Il calendario ha sedici caselle piene su quarantanove: senza un
   raggruppamento è un elenco di nomi che non dice niente a chi non li
   conosce già. La famiglia risponde alla domanda vera di chi guarda un
   orario — "questo che tipo di lavoro è?" — prima ancora del nome.

   Qui c'è solo la classificazione. Il colore di ogni famiglia sta in
   globals.css sotto `[data-famiglia="..."]`, come per le aree: il
   componente non conosce nessun colore, applica un attributo.
   ============================================================ */

export type Famiglia =
  | "forza"
  | "cardio"
  | "corpo-mente"
  | "golf"
  | "matwork"
  | "reformer"
  | "circuito-reformer";

export const famiglie: Record<Famiglia, { label: string; descrizione: string }> = {
  forza: {
    label: "Tonificazione e forza",
    descrizione: "Lavoro muscolare, a corpo libero e con piccoli attrezzi.",
  },
  cardio: {
    label: "Cardio",
    descrizione: "Ritmo continuo, per fiato e dispendio.",
  },
  "corpo-mente": {
    label: "Yoga e core",
    descrizione: "Controllo, respiro, mobilità e postura.",
  },
  golf: {
    label: "Golf",
    descrizione: "Preparazione specifica per il gesto del golf.",
  },
  matwork: {
    label: "Pilates Matwork",
    descrizione: "Pilates a corpo libero, sul tappetino.",
  },
  reformer: {
    label: "Reformer Focus · max 3",
    descrizione: "Lezione sul Reformer, al massimo 3 persone.",
  },
  "circuito-reformer": {
    label: "Reformer & Wall · max 6",
    descrizione:
      "Reformer, Springboard e altri attrezzi in circuito, al massimo 6 persone.",
  },
};

/**
 * A quale famiglia appartiene ogni corso del calendario. Ogni nome che
 * compare in `schedule` deve stare qui: `famigliaDi()` lo verifica in
 * sviluppo, così un corso aggiunto senza famiglia si nota subito invece
 * di uscire grigio nel calendario.
 */
export const famigliaPerCorso: Record<string, Famiglia> = {
  "Full Body Workout": "forza",
  "Core in Movimento": "corpo-mente",
  "Tonificazione Total Body": "forza",
  "Gambe Addome Glutei": "forza",
  "Brucia Grassi": "cardio",
  "Step and Sculpt": "cardio",
  "Tone up & Cardio": "cardio",
  "Pilates Matwork": "matwork",
  [R]: "reformer",
  [C]: "circuito-reformer",
  "Hatha Yoga": "corpo-mente",
  "Fit for Golf & Core": "golf",
  "Fit for Golf & Mobility": "golf",
};

export function famigliaDi(corso: string): Famiglia | undefined {
  const f = famigliaPerCorso[corso];
  if (!f && process.env.NODE_ENV !== "production") {
    console.warn(`[courses] "${corso}" non ha una famiglia in famigliaPerCorso`);
  }
  return f;
}

/**
 * I corsi presenti nel calendario, una volta ciascuno, in ordine di prima
 * apparizione. Deduplicato con `indexOf` e non con un Set: il target di
 * TypeScript del progetto non permette di iterare un Set senza
 * `downlevelIteration`, e su dieci nomi la differenza non esiste.
 */
export const corsiInCalendario: string[] = schedule
  .reduce<(string | null)[]>((acc, r) => acc.concat(r.courses), [])
  .filter((c): c is string => c !== null)
  .filter((c, i, tutti) => tutti.indexOf(c) === i);

/** Giorni e ore d'inizio di un corso: "Mar e Gio, ore 16:20, 17:30 e 20:10". */
export function orariDi(corso: string): string {
  const elenco = (v: string[]) =>
    v.length < 2 ? v.join("") : `${v.slice(0, -1).join(", ")} e ${v[v.length - 1]}`;
  const giorniPerOre: Record<string, string[]> = {};
  scheduleDays.forEach((giorno, i) => {
    const ore = schedule.filter((r) => r.courses[i] === corso).map((r) => r.start);
    if (ore.length === 0) return;
    const chiave = elenco(ore);
    giorniPerOre[chiave] = [...(giorniPerOre[chiave] ?? []), giorno];
  });
  return Object.entries(giorniPerOre)
    .map(([ore, giorni]) => `${elenco(giorni)}, ore ${ore}`)
    .join("; ");
}

/** Le famiglie effettivamente presenti, per non stampare una legenda con voci vuote. */
export function famigliePresenti(
  corsi: readonly string[] = corsiInCalendario,
): Famiglia[] {
  const viste = corsi.map(famigliaDi);
  return (Object.keys(famiglie) as Famiglia[]).filter(
    (f) => viste.indexOf(f) !== -1,
  );
}

/* ============================================================
   LE FASCE DELLA GIORNATA
   Le righe del calendario sono sette orari, due dei quali si
   accavallano (17:30 e 18:15): in fila senza stacchi sembrano una
   sequenza continua. La fascia dà il primo livello di lettura — "la
   sera cosa c'è?" — e separa i buchi veri della giornata.
   ============================================================ */

export type Fascia = "mattina" | "pomeriggio" | "sera";

export const fasce: Record<Fascia, string> = {
  mattina: "Mattina",
  pomeriggio: "Pomeriggio",
  sera: "Sera",
};

export function fasciaDi(start: string): Fascia {
  if (start < "13:00") return "mattina";
  if (start < "17:00") return "pomeriggio";
  return "sera";
}

export type Lezione = { start: string; end: string | undefined; corso: string };

/**
 * Il calendario girato per giorno. La griglia settimanale funziona da
 * tablet in su; sotto, sette colonne su 375px vorrebbero dire o testo
 * illeggibile o scorrimento orizzontale, che su un orario è il modo
 * migliore per non farlo leggere a nessuno.
 */
export function calendarioPerGiorno(
  soloCorsi?: readonly string[],
  calendario: ScheduleRow[] = schedule,
): { giorno: string; lezioni: Lezione[] }[] {
  return scheduleDays.map((giorno, i) => ({
    giorno,
    lezioni: calendario
      .map((r) => ({ start: r.start, end: r.end, corso: r.courses[i] }))
      .filter((l): l is Lezione => {
        if (l.corso === null) return false;
        return !soloCorsi || soloCorsi.includes(l.corso);
      })
      .sort((a, b) => a.start.localeCompare(b.start)),
  }));
}
