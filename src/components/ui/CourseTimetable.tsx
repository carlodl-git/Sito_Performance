"use client";

import { useEffect, useState } from "react";
import {
  schedule,
  scheduleDays,
  famiglie,
  famigliaDi,
  famigliePresenti,
  istruttoriDi,
  calendarioPerGiorno,
  fasce,
  fasciaDi,
  type Famiglia,
  type Fascia,
  type ScheduleRow,
} from "@/data/courses";

/* ============================================================
   CALENDARIO DEI CORSI
   Due viste della stessa tabella, non due contenuti diversi: la griglia
   settimanale da `md` in su, l'elenco per giorno sotto. Prima c'era solo
   la griglia, larga 720px fissi dentro uno scorrimento orizzontale: su un
   telefono si leggeva un giorno e mezzo per volta, e per confrontare il
   lunedì col venerdì bisognava trascinare avanti e indietro. Un orario
   che non si riesce a leggere in piedi sull'autobus non serve a niente.

   Il colore raggruppa per famiglia (`data-famiglia` sulla cella, token in
   globals.css). Non porta informazione da solo: il nome del corso è
   sempre scritto, e la legenda dice cosa vuol dire ogni colore.

   È un componente client per due cose sole: il filtro per famiglia
   (la legenda è anche il filtro) e il giorno di oggi. Il giorno si
   calcola dopo il montaggio: in build non esiste un "oggi", e
   calcolarlo al render darebbe un errore di idratazione.
   ============================================================ */

/**
 * Elenco all'italiana: virgole, e una sola "e" prima dell'ultimo.
 * `join(" e ")` dava "Lun e Mer e Ven e Sab e Dom".
 */
function elenco(voci: string[]): string {
  if (voci.length <= 1) return voci.join("");
  return `${voci.slice(0, -1).join(", ")} e ${voci[voci.length - 1]}`;
}

/** Indice del giorno di oggi in `scheduleDays` (lunedì = 0), solo lato client. */
function useOggi(): number | null {
  const [oggi, setOggi] = useState<number | null>(null);
  useEffect(() => {
    setOggi((new Date().getDay() + 6) % 7);
  }, []);
  return oggi;
}

/**
 * Legenda e filtro insieme: un clic su una famiglia la isola, un
 * secondo clic torna a tutto. Senza la legenda il colore sarebbe
 * decorazione e basta.
 */
function Legenda({
  presenti,
  attiva,
  onScegli,
}: {
  presenti: Famiglia[];
  attiva: Famiglia | null;
  onScegli: (f: Famiglia | null) => void;
}) {
  if (presenti.length < 2) return null;

  const base =
    "flex items-center gap-2.5 border px-3.5 py-2 text-sm transition-colors";

  return (
    <div className="mb-8">
      <p className="eyebrow mb-3">Filtra per tipo di corso</p>
      <ul className="flex flex-wrap gap-2">
        <li>
          <button
            type="button"
            aria-pressed={attiva === null}
            onClick={() => onScegli(null)}
            className={`${base} ${
              attiva === null
                ? "border-primary bg-primary text-paper"
                : "border-line text-ink-soft hover:border-primary"
            }`}
          >
            Tutti
          </button>
        </li>
        {presenti.map((f) => (
          <li key={f} data-famiglia={f}>
            <button
              type="button"
              aria-pressed={attiva === f}
              onClick={() => onScegli(attiva === f ? null : f)}
              className={`${base} ${
                attiva === f
                  ? "border-famiglia bg-famiglia-tint text-primary"
                  : "border-line text-ink-soft hover:border-famiglia"
              }`}
            >
              <span
                className="h-2.5 w-2.5 shrink-0 rounded-full bg-famiglia"
                aria-hidden
              />
              {famiglie[f].label}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** La casella del corso, uguale nelle due viste. */
function Corso({
  nome,
  famiglia,
  orario,
  spento = false,
  className = "",
}: {
  nome: string;
  famiglia?: Famiglia;
  /** L'ora della lezione, quando la riga della griglia ne raccoglie più d'una. */
  orario?: string;
  /** Fuori dal filtro: resta al suo posto, ma si fa da parte. */
  spento?: boolean;
  className?: string;
}) {
  return (
    <div
      data-famiglia={famiglia}
      className={`border-l-2 px-3 py-2.5 text-[0.8125rem] leading-snug transition-opacity ${
        famiglia
          ? "border-famiglia bg-famiglia-tint text-primary"
          : "border-line bg-paper-alt text-primary"
      } ${spento ? "opacity-25" : ""} ${className}`}
    >
      {orario && (
        <span className="mb-0.5 block text-[0.75rem] font-medium tabular-nums text-ink-soft">
          {orario}
        </span>
      )}
      {nome}
      {/* Chi lo tiene: dal nome del corso, i nomi stanno in team.ts. */}
      {istruttoriDi(nome) && (
        <span className="mt-1 block text-[0.75rem] leading-snug text-ink-soft">
          {istruttoriDi(nome)}
        </span>
      )}
    </div>
  );
}

type Cella = { corso: string; start: string; end?: string } | null;

/** Una riga della griglia: uno o più orari vicini, mai due corsi nello stesso giorno. */
type RigaGriglia = { starts: string[]; end?: string; celle: Cella[] };

function minuti(ora: string): number {
  const [h, m] = ora.split(":").map(Number);
  return h * 60 + m;
}

/** Entro quanti minuti due orari si leggono come la stessa riga. */
const STESSA_RIGA = 15;

/**
 * Unisce le righe con orari vicini che non si pestano i piedi. Il
 * poster ha "19:00" per lo yoga del martedì e giovedì e "19:15" per il
 * Tone up del lunedì e mercoledì: due righe quasi vuote una sotto
 * l'altra, che sembravano due turni della stessa sera. Unite, la sera
 * si legge come una sola fascia e ogni casella dice la sua ora.
 *
 * Non unisce mai due lezioni nello stesso giorno: lì l'orario diverso
 * è informazione vera (17:30 e 18:15 sono due lezioni in fila).
 */
function unisciRighe(righe: ScheduleRow[]): RigaGriglia[] {
  const ordinate = [...righe].sort((a, b) => a.start.localeCompare(b.start));
  const out: RigaGriglia[] = [];
  for (const r of ordinate) {
    const ultima = out[out.length - 1];
    const unibile =
      ultima &&
      minuti(r.start) - minuti(ultima.starts[0]) <= STESSA_RIGA &&
      fasciaDi(r.start) === fasciaDi(ultima.starts[0]) &&
      r.courses.every((c, i) => !c || !ultima.celle[i]);
    if (unibile) {
      if (!ultima.starts.includes(r.start)) ultima.starts.push(r.start);
      if (ultima.end !== r.end) ultima.end = undefined;
      r.courses.forEach((c, i) => {
        if (c) ultima.celle[i] = { corso: c, start: r.start, end: r.end };
      });
    } else {
      out.push({
        starts: [r.start],
        end: r.end,
        celle: r.courses.map((c) =>
          c ? { corso: c, start: r.start, end: r.end } : null,
        ),
      });
    }
  }
  return out;
}

/** Le righe raggruppate per fascia, nell'ordine della giornata. */
function perFascia(
  righe: RigaGriglia[],
): { fascia: Fascia; righe: RigaGriglia[] }[] {
  return (Object.keys(fasce) as Fascia[])
    .map((fascia) => ({
      fascia,
      righe: righe.filter((r) => fasciaDi(r.starts[0]) === fascia),
    }))
    .filter((g) => g.righe.length > 0);
}

export function CourseTimetable({
  /** Restringe il calendario a certi corsi, per le pagine che ne mostrano una parte. */
  soloCorsi,
  /** Il calendario da mostrare: di default quello della sala corsi. */
  calendario = schedule,
}: {
  soloCorsi?: readonly string[];
  calendario?: ScheduleRow[];
}) {
  const [filtro, setFiltro] = useState<Famiglia | null>(null);
  const oggi = useOggi();

  const righe = soloCorsi
    ? calendario
        .map((r) => ({
          ...r,
          courses: r.courses.map((c) =>
            c && soloCorsi.includes(c) ? c : null,
          ),
        }))
        .filter((r) => r.courses.some(Boolean))
    : calendario;

  const perGiorno = calendarioPerGiorno(soloCorsi, calendario);
  if (!perGiorno.some((g) => g.lezioni.length > 0)) return null;

  const corsiMostrati = righe
    .flatMap((r) => r.courses)
    .filter((c): c is string => c !== null);
  const presenti = famigliePresenti(corsiMostrati);

  const nelFiltro = (corso: string) =>
    filtro === null || famigliaDi(corso) === filtro;

  /* I giorni senza corsi escono dalla griglia: sabato e domenica vuoti
     prendevano due colonne su sette e stringevano le altre, con i nomi
     lunghi spezzati su tre righe. Si dicono in una nota, come su mobile. */
  const giorniPieni = scheduleDays
    .map((giorno, i) => ({ giorno, i }))
    .filter(({ i }) => righe.some((r) => r.courses[i]));
  const giorniVuoti = scheduleDays.filter(
    (_, i) => !giorniPieni.some((g) => g.i === i),
  );

  /* Su telefono il filtro toglie invece di spegnere: in un elenco lungo
     le righe sbiadite sono solo altra strada da scorrere. */
  const elencoMobile = perGiorno
    .map((g, i) => ({
      ...g,
      i,
      lezioni: g.lezioni.filter((l) => nelFiltro(l.corso)),
    }))
    .filter((g) => g.lezioni.length > 0);

  const notaVuoti = giorniVuoti.length > 0 && (
    <p className="mt-8 border-t border-line pt-4 text-sm text-muted">
      {elenco([...giorniVuoti])}: nessun corso a calendario.
    </p>
  );

  return (
    <div>
      <Legenda presenti={presenti} attiva={filtro} onScegli={setFiltro} />

      {/* ---------- Elenco per giorno: telefoni ---------- */}
      <div className="md:hidden">
        <ul className="space-y-8">
          {elencoMobile.map(({ giorno, i, lezioni }) => (
            <li key={giorno}>
              <h3 className="eyebrow flex items-center gap-2 border-b border-line pb-2 text-primary">
                {giorno}
                {i === oggi && (
                  <span className="bg-area px-1.5 py-0.5 text-[0.6875rem] text-white">
                    Oggi
                  </span>
                )}
              </h3>
              <ul className="mt-4 space-y-2.5">
                {lezioni.map((l) => (
                  <li
                    key={`${l.start}-${l.corso}`}
                    className="flex items-stretch gap-3"
                  >
                    <span className="w-[4.5rem] shrink-0 pt-2.5 text-sm tabular-nums text-muted">
                      {l.start}
                      {l.end && (
                        <span className="block text-xs">→ {l.end}</span>
                      )}
                    </span>
                    <Corso
                      nome={l.corso}
                      famiglia={famigliaDi(l.corso)}
                      className="flex-1"
                    />
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
        {notaVuoti}
      </div>

      {/* ---------- Griglia settimanale: da tablet in su ---------- */}
      <div className="hidden md:block">
        {/* `table-fixed` e non automatico: con la larghezza a contenuto i
            giorni vuoti si stringono e quelli pieni si allargano, e la
            settimana esce storta. Un calendario si legge se le colonne
            valgono tutte uguale. */}
        <table className="w-full table-fixed border-collapse text-left">
          <caption className="sr-only">
            Orario settimanale dei corsi: le ore in riga, i giorni in colonna.
          </caption>
          <colgroup>
            <col className="w-[5.5rem]" />
            {giorniPieni.map(({ giorno, i }) => (
              <col key={giorno} className={i === oggi ? "bg-area/5" : ""} />
            ))}
          </colgroup>
          <thead>
            <tr className="border-b border-line">
              <th scope="col" className="eyebrow py-4 pr-4 font-medium">
                Ora
              </th>
              {giorniPieni.map(({ giorno, i }) => (
                <th
                  key={giorno}
                  scope="col"
                  className={`eyebrow px-1.5 py-4 font-medium ${
                    i === oggi ? "text-area" : ""
                  }`}
                >
                  {giorno}
                  {i === oggi && (
                    <span className="ml-2 bg-area px-1.5 py-0.5 text-[0.6875rem] text-white">
                      Oggi
                    </span>
                  )}
                </th>
              ))}
            </tr>
          </thead>
          {perFascia(unisciRighe(righe)).map(
            ({ fascia, righe: righeFascia }) => (
              <tbody key={fascia}>
                <tr>
                  <th
                    scope="rowgroup"
                    colSpan={giorniPieni.length + 1}
                    className="eyebrow pb-2 pt-7 text-left font-medium text-area"
                  >
                    {fasce[fascia]}
                  </th>
                </tr>
                {righeFascia.map((row) => {
                  /* Più orari nella stessa riga: l'intestazione dà la
                   fascia, l'ora esatta la dice ogni casella. */
                  const misti = row.starts.length > 1;
                  return (
                    <tr
                      key={row.starts.join("-")}
                      className="border-b border-line"
                    >
                      <th
                        scope="row"
                        className="whitespace-nowrap py-3 pr-4 align-middle text-left font-normal"
                      >
                        {row.starts.map((ora) => (
                          <span
                            key={ora}
                            className="block text-sm font-medium tabular-nums text-primary"
                          >
                            {ora}
                          </span>
                        ))}
                        {row.end && (
                          <span className="block text-xs tabular-nums text-muted">
                            → {row.end}
                          </span>
                        )}
                      </th>
                      {giorniPieni.map(({ giorno, i }) => {
                        const cella = row.celle[i];
                        return (
                          <td key={giorno} className="px-1.5 py-2 align-middle">
                            {cella ? (
                              <Corso
                                nome={cella.corso}
                                famiglia={famigliaDi(cella.corso)}
                                orario={
                                  misti
                                    ? cella.end
                                      ? `${cella.start}–${cella.end}`
                                      : cella.start
                                    : undefined
                                }
                                spento={!nelFiltro(cella.corso)}
                              />
                            ) : (
                              /* Niente pallino al posto della cella vuota: il vuoto
                             si legge già come vuoto, e il pallino veniva letto
                             a voce dagli screen reader riga per riga. */
                              <span className="sr-only">nessun corso</span>
                            )}
                          </td>
                        );
                      })}
                    </tr>
                  );
                })}
              </tbody>
            ),
          )}
        </table>
        {notaVuoti}
      </div>
    </div>
  );
}
