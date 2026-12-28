import { contatti } from "@/data/contatti";
import { aggiornataIl } from "@/data/aggiornamenti";
import type { Domanda } from "@/data/faq";
import type { Listino } from "@/data/prezzi";

/* ============================================================
   DATI STRUTTURATI (JSON-LD)
   Un'entità sola per il centro, con un `@id` stabile, e tutto il resto
   che la referenzia. È la differenza fra dire a Google "esiste un
   centro con quattro servizi" e dirgli "esistono cinque attività
   commerciali diverse allo stesso indirizzo", che è quello che sarebbe
   successo emettendo un LocalBusiness pieno su ognuna delle quattro
   pagine area.

   Gli orari vengono da data/contatti.ts, gli stessi che finiscono nel
   footer: se cambiano lì, cambiano qui.
   ============================================================ */

const BASE = "https://www.montecchiaperformancecenter.it";

/** L'ancora dell'entità. Usarla ovunque serva riferirsi al centro. */
export const ID_CENTRO = `${BASE}/#centro`;

const orariApertura = contatti.orari.palestra
  .filter((o): o is typeof o & { schema: NonNullable<typeof o.schema> } => o.schema !== null)
  .map((o) => ({
    "@type": "OpeningHoursSpecification",
    dayOfWeek: o.schema.giorni,
    opens: o.schema.apre,
    closes: o.schema.chiude,
  }));

const schemaCentro = {
  "@context": "https://schema.org",
  "@type": "HealthAndBeautyBusiness",
  "@id": ID_CENTRO,
  name: contatti.nome,
  url: `${BASE}/`,
  description:
    "Palestra con corsi di gruppo, Pilates Studio Reformer, Salute e Benessere e Golf Indoor al Golf Club della Montecchia.",
  address: {
    "@type": "PostalAddress",
    streetAddress: contatti.via,
    addressLocality: contatti.citta,
    addressRegion: contatti.provincia,
    postalCode: contatti.cap,
    addressCountry: "IT",
  },
  logo: `${BASE}/logo.png`,
  image: `${BASE}/images/performance-esterno-tramonto.jpg`,
  telephone: contatti.telefono,
  email: contatti.email,
  vatID: contatti.piva,
  parentOrganization: {
    "@type": "Organization",
    name: contatti.ragioneSociale,
    vatID: contatti.piva,
  },
  areaServed: [
    { "@type": "City", name: "Padova" },
    { "@type": "City", name: "Selvazzano Dentro" },
    { "@type": "City", name: "Abano Terme" },
  ],
  openingHoursSpecification: orariApertura,
  sameAs: [contatti.facebook, contatti.instagram],
};

/**
 * Il centro citato dalle altre pagine. Stesso `@id` del nodo completo,
 * più nome e indirizzo web perché chi legge solo questa pagina capisca
 * di chi si parla. È `Organization` e non l'attività locale: ripetuta
 * senza indirizzo e orari, Google la segnalerebbe come incompleta.
 */
export const riferimentoCentro = {
  "@type": "Organization",
  "@id": ID_CENTRO,
  name: contatti.nome,
  url: `${BASE}/`,
};

/** Un blocco JSON-LD. */
export function JsonLd({ dati }: { dati: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(dati) }}
    />
  );
}

/** L'entità del centro. Va emessa una volta sola per pagina. */
export function SchemaCentro() {
  return <JsonLd dati={schemaCentro} />;
}

/** Il sito, solo in home: dice a Google con che nome mostrarlo. */
export function SchemaSito() {
  return (
    <JsonLd
      dati={{
        "@context": "https://schema.org",
        "@type": "WebSite",
        "@id": `${BASE}/#sito`,
        name: contatti.nome,
        url: `${BASE}/`,
        inLanguage: "it",
        publisher: { "@id": ID_CENTRO },
      }}
    />
  );
}

/**
 * Un'area come servizio erogato dal centro. Non ripete indirizzo e
 * orari: li eredita dal nodo referenziato via `@id`.
 */
export function SchemaArea({
  nome,
  descrizione,
  url,
  listino,
}: {
  nome: string;
  descrizione: string;
  url: string;
  /** Solo prezzi già scritti nella pagina, mai altri. */
  listino?: Listino[];
}) {
  return (
    <JsonLd
      dati={{
        "@context": "https://schema.org",
        "@type": "Service",
        "@id": `${BASE}${url}#servizio`,
        name: nome,
        description: descrizione,
        url: `${BASE}${url}`,
        provider: riferimentoCentro,
        areaServed: { "@type": "City", name: "Padova" },
        ...(listino && {
          offers: listino.flatMap((l) =>
            l.pacchetti.map((p) => ({
              "@type": "Offer",
              name: `${l.nome}, ${p.lezioni === 1 ? "lezione singola" : `${p.lezioni} lezioni`}`,
              description: l.chi,
              price: p.prezzo,
              priceCurrency: "EUR",
              url: `${BASE}${url}#prezzi`,
            })),
          ),
        }),
      }}
    />
  );
}

/** Le domande frequenti: le stesse che si leggono nella pagina. */
export function SchemaDomande({
  domande,
  percorso,
}: {
  domande: Domanda[];
  percorso: string;
}) {
  return (
    <JsonLd
      dati={{
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "@id": `${BASE}${percorso}#domande`,
        url: `${BASE}${percorso}`,
        inLanguage: "it",
        dateModified: aggiornataIl(percorso),
        mainEntity: domande.map((q) => ({
          "@type": "Question",
          name: q.d,
          acceptedAnswer: { "@type": "Answer", text: q.r },
        })),
      }}
    />
  );
}

/** Il percorso della pagina: Home, elenco, pagina. */
export function SchemaPercorso({
  passi,
}: {
  passi: { nome: string; url: string }[];
}) {
  return (
    <JsonLd
      dati={{
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [{ nome: "Home", url: "/" }, ...passi].map((p, i) => ({
          "@type": "ListItem",
          position: i + 1,
          name: p.nome,
          item: `${BASE}${p.url}`,
        })),
      }}
    />
  );
}
