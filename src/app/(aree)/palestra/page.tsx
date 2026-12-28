import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import { titolo } from "@/lib/titoli";
import { servicesByArea } from "@/data/services";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { CourseTimetable } from "@/components/ui/CourseTimetable";
import { areaMeta } from "@/data/areas";
import { contatti } from "@/data/contatti";
import { getTeamMember } from "@/data/team";
import { faqPalestra } from "@/data/faq";
import { DomandeFrequenti } from "@/components/ui/DomandeFrequenti";
import { SchemaArea, SchemaDomande } from "@/components/seo/DatiStrutturati";
import { AggiornatoIl } from "@/components/ui/AggiornatoIl";

const meta = areaMeta.palestra;

export const metadata: Metadata = {
  title: titolo("Palestra e corsi a Padova (Selvazzano)"),
  description:
    "Corsi di gruppo, Pilates Matwork, yoga, personal training e ingresso libero. Palestra a Selvazzano Dentro, tra Padova e Abano Terme.",
  alternates: {
    canonical: "https://www.montecchiaperformancecenter.it/palestra",
  },
  openGraph: {
    title: "Palestra e corsi a Padova | Montecchia Performance Center",
    description:
      "Corsi di gruppo, personal training, yoga e ingresso libero al Golf Club della Montecchia.",
    url: "https://www.montecchiaperformancecenter.it/palestra",
    siteName: "Montecchia Performance Center",
    locale: "it_IT",
    type: "website",
    images: ["/images/palestra-1.jpg"],
  },
};

/** I quattro modi di allenarsi nell'area: è la prima cosa da capire. */
const modalita = [
  {
    n: "01",
    title: "Corso di gruppo",
    text: "Un calendario settimanale fisso, con istruttore. Ti presenti all'orario del corso: non devi costruirti la scheda, ci pensa chi conduce.",
    link: { href: "#corsi", label: "Vedi i corsi" },
  },
  {
    n: "02",
    title: "Personal training",
    text: "Uno a uno con il trainer, all'orario che decidi tu. Il formato per chi riparte da zero, per chi ha un obiettivo preciso o un vincolo fisico.",
    link: { href: "/servizi/personal-training", label: "Come funziona" },
  },
  {
    n: "03",
    title: "Mini group",
    text: "Da 3 a 5 persone, con lo stesso trainer. Costa meno dell'individuale e mantiene la correzione su ogni esercizio.",
    link: { href: "/servizi/mini-group-training", label: "Come funziona" },
  },
  {
    // Carlo, 28/12/2026.
    n: "04",
    title: "Ingresso libero",
    text: "Vieni negli orari di apertura della palestra e usi macchinari e attrezzi per conto tuo, senza seguire un corso. Per chi sa già come allenarsi e vuole i suoi tempi.",
    link: { href: "/contatti", label: "Orari e contatti" },
  },
];

/**
 * I corsi di gruppo, con istruttore e scheda di approfondimento.
 * `slug` punta alla scheda in /servizi; è la stessa attività, non una diversa.
 * `istruttore` è lo slug in team.ts: nome, ruolo e foto si leggono da lì.
 * `null` dove l'istruttore non è ancora fissato: la scheda dice la
 * stagione invece di un "da definire".
 */
const corsi = [
  {
    name: "Functional Training",
    slug: "functional",
    desc: "Allenamento a corpo libero e con attrezzi per migliorare forza, mobilità e coordinazione. Sessioni di gruppo ad alta intensità adatte a tutti i livelli.",
    istruttore: "anna-simone",
    image: "/images/palestra-2.jpg",
  },
  {
    // Lo stesso corso compare anche nella pagina Pilates.
    // TODO FOTO: manca una foto del Matwork, questa è yoga sul prato.
    name: "Pilates Matwork",
    slug: "pilates",
    desc: "Pilates a corpo libero, sul tappetino. Esercizi precisi per la forza profonda, la postura e la mobilità, senza impatto sulle articolazioni. Adatto a tutti i livelli.",
    istruttore: "chiara-destro",
    image: "/images/yoga-prato.jpg",
    alt: "Lezione sul prato del Golf Club della Montecchia",
  },
  {
    name: "Yoga",
    slug: "yoga",
    desc: "Pratica che unisce respiro, postura e consapevolezza. Lavora su flessibilità, equilibrio e gestione dello stress. Adatta a tutti i livelli, anche all'aperto nei mesi caldi.",
    istruttore: "chiara-destro",
    image: "/images/yoga-sala.jpg",
    alt: "Yoga in sala: posizione seduta, con campane tibetane e lampade di sale",
    verticale: true,
  },
  {
    name: "Group Training",
    slug: "allenamento-di-gruppo",
    desc: "Allenamento di gruppo ad alta intensità con programmi strutturati. Motivazione, risultati e spirito di squadra.",
    istruttore: "sascha-antoniutti",
    image: "/images/palestra-3.jpg",
  },
  {
    name: "AcquaGym",
    slug: "piscina",
    desc: "Allenamento in acqua a basso impatto articolare: tonificazione, mobilità e cardio. Attivo solo nei mesi estivi (giugno, luglio, agosto).",
    istruttore: null,
    image: "/images/acquagym.jpg",
  },
];

const corsiSlugs = corsi.map((c) => c.slug);

const gallery = [
  { src: "/images/palestra-1.jpg", alt: "La sala corsi della palestra" },
  { src: "/images/palestra-2.jpg", alt: "Area pesi e macchinari" },
  { src: "/images/palestra-3.jpg", alt: "Zona allenamento funzionale" },
];

export default function PalestraPage() {
  // Le attività dell'area che non sono corsi di gruppo né una delle
  // quattro
  // modalità già raccontate: elencate in coda, senza ripetizioni.
  const giaRaccontati = [
    ...corsiSlugs,
    "personal-training",
    "mini-group-training",
  ];
  const altreAttivita = servicesByArea("palestra").filter(
    (s) => !giaRaccontati.includes(s.slug),
  );

  return (
    <>
      <SchemaArea
        nome="Palestra & Corsi"
        descrizione={meta.tagline}
        url="/palestra"
      />
      <SchemaDomande domande={faqPalestra} percorso="/palestra" />

      <PageHero
        full
        title={meta.label}
        intro="Tre sale per i corsi, con un calendario settimanale fisso, e macchinari e attrezzi da usare anche a ingresso libero. Gruppi contenuti: ai corsi c'è sempre un istruttore che guarda come ti muovi."
        image={meta.image}
      >
        {/* L'offerta d'ingresso della palestra: per questo è rossa. Il
            riquadro in fondo ripete la stessa offerta, a schermate di
            distanza. */}
        <WhatsAppButton message="Ciao! Vorrei prenotare una consulenza gratuita per la palestra">
          Prenota la consulenza gratuita
        </WhatsAppButton>
      </PageHero>

      {/* Come ti alleni: l'orientamento, prima del dettaglio */}
      <section id="allenamenti" className="section-padding scroll-mt-24">
        <div className="container-narrow">
          <SectionHeading
            eyebrow="Come ti alleni"
            title="Quattro modi di allenarti"
            intro="Puoi seguire il calendario dei corsi, lavorare uno a uno con un trainer, stare in mezzo con il mini group o entrare e allenarti da solo con gli attrezzi. Si può anche combinare."
          />

          <div className="mt-14">
            {modalita.map((m) => (
              <div key={m.n} className="row-rule">
                <div className="grid gap-4 md:grid-cols-[auto_14rem_1fr] md:gap-12">
                  <span className="area-num">{m.n}</span>
                  <h3 className="heading-sub">{m.title}</h3>
                  <div>
                    <p className="max-w-2xl text-ink-soft">{m.text}</p>
                    <Link href={m.link.href} className="link-area mt-4">
                      {m.link.label}
                      <span aria-hidden>→</span>
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Orario: subito dopo i quattro modi, perché il primo dice "segui il
          calendario dei corsi" e chi legge lo cerca lì. */}
      <section id="orario" className="section-padding scroll-mt-24 bg-area-tint">
        <div className="container-narrow">
          <SectionHeading
            eyebrow="Calendario"
            title="Orario dei corsi"
            intro="Stagione 2026/2027, autunno, inverno e primavera. In ogni corso c'è il nome di chi lo tiene."
          />
          <div className="mt-12">
            <CourseTimetable />
          </div>
          <div className="mt-8 flex flex-col gap-1">
            <p className="text-sm text-muted">
              Corsi <span className="text-ink">solo su prenotazione</span>:
              WhatsApp {contatti.telefonoLeggibile}.
            </p>
            <p className="text-sm text-muted">
              AcquaGym attiva solo nei mesi estivi (giugno, luglio, agosto).
            </p>
            <AggiornatoIl percorso="/palestra" cosa="Orari aggiornati" />
          </div>
        </div>
      </section>

      {/* Gli spazi */}
      <section className="section-padding">
        <div className="container-narrow">
          <div className="grid gap-10 lg:grid-cols-[1fr_1.2fr] lg:gap-16">
            <div>
              <p className="eyebrow">Gli spazi</p>
              <h3 className="heading-sub mt-4">Tre sale per i corsi</h3>
              <p className="mt-5 max-w-[46ch] text-ink-soft">
                I corsi si tengono in tre sale, dimensionate per gruppi
                contenuti. La più grande ha i macchinari e gli attrezzi per il
                lavoro a corpo libero, che puoi usare anche a ingresso libero.
              </p>
              {/* Carlo, 28/12/2026: la saletta è in più rispetto alle tre sale. */}
              <p className="mt-4 max-w-[46ch] text-ink-soft">
                In più c&apos;è una saletta per il personal training. Le
                sessioni con il trainer si possono fare anche in tutte le altre
                sale.
              </p>
              <p className="mt-4 max-w-[46ch] text-ink-soft">
                Per il Reformer c&apos;è lo{" "}
                <Link
                  href="/pilates"
                  className="text-area underline underline-offset-4"
                >
                  studio Pilates
                </Link>
                , con la sua pagina, i suoi orari e i suoi prezzi.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-3">
              {gallery.map((img, i) => (
                <div
                  key={img.src}
                  className={`relative overflow-hidden bg-paper-alt ${
                    i === 0 ? "col-span-2 aspect-[16/9]" : "aspect-[4/5]"
                  }`}
                >
                  <Image
                    src={img.src}
                    alt={img.alt}
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* I corsi di gruppo */}
      <section
        id="corsi"
        className="section-padding scroll-mt-24 bg-area-tint"
      >
        <div className="container-narrow">
          <SectionHeading
            eyebrow="I corsi"
            title="Corsi di gruppo"
            intro="Con istruttori qualificati e programmi aggiornati. Solo su prenotazione."
          />

          <div className="mt-14 space-y-16">
            {corsi.map((course, i) => (
              <article
                key={course.name}
                className="grid items-center gap-8 border-t border-line pt-10 lg:grid-cols-2 lg:gap-16"
              >
                <div
                  className={`relative overflow-hidden bg-paper ${
                    course.verticale ? "aspect-[4/5]" : "aspect-[16/10]"
                  } ${
                    i % 2 === 1 ? "lg:order-2" : ""
                  }`}
                >
                  <Image
                    src={course.image}
                    alt={course.alt ?? course.name}
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                  />
                </div>

                <div>
                  <h3 className="font-display text-2xl leading-tight text-primary sm:text-3xl">
                    {course.name}
                  </h3>
                  <p className="mt-5 max-w-[54ch] text-ink-soft">
                    {course.desc}
                  </p>

                  <Istruttore slug={course.istruttore} />

                  <Link href={`/servizi/${course.slug}`} className="link-area mt-8">
                    Scheda completa
                    <span aria-hidden>→</span>
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Altre attività dell'area. Fondo chiaro: ora viene subito dopo i
          corsi, che sono su tinta. */}
      {altreAttivita.length > 0 && (
        <section className="section-padding">
          <div className="container-narrow">
            <SectionHeading
              eyebrow="Oltre ai corsi"
              title="Le altre attività dell'area"
              intro="Percorsi fuori dal calendario dei corsi, su appuntamento."
            />
            <ul className="mt-12">
              {altreAttivita.map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`/servizi/${service.slug}`}
                    className="group flex flex-col gap-2 border-t border-line py-7 transition-colors hover:border-area sm:flex-row sm:items-baseline sm:gap-10"
                  >
                    <h3 className="heading-sub shrink-0 transition-colors group-hover:text-area sm:w-64">
                      {service.title}
                    </h3>
                    <p className="max-w-[60ch] text-sm text-ink-soft">
                      {service.shortDescription}
                    </p>
                    <span
                      className="ml-auto hidden shrink-0 text-area transition-transform group-hover:translate-x-1 sm:block"
                      aria-hidden
                    >
                      →
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
            <p className="mt-10 text-sm text-muted">
              Cerchi il Pilates sul Reformer?{" "}
              <Link
                href="/pilates"
                className="border-b border-line pb-0.5 text-primary transition-colors hover:border-primary"
              >
                È nel Pilates Studio Reformer
              </Link>
              , che è un&apos;area a sé.
            </p>
          </div>
        </section>
      )}

      <DomandeFrequenti domande={faqPalestra} className="bg-area-tint" />

      {/* Consulenza gratuita */}
      <section
        id="prenota"
        className="section-padding scroll-mt-24 bg-area-deep text-white"
      >
        <div className="container-narrow text-center">
          <h2 className="font-display text-3xl font-normal tracking-tight sm:text-4xl">
            La prima consulenza è gratuita
          </h2>
          <p className="mx-auto mt-5 max-w-lg text-white/70">
            Ci sediamo dieci minuti, guardiamo come ti muovi e scegliamo il
            corso o il formato giusto per te.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <WhatsAppButton message="Ciao! Vorrei prenotare una consulenza gratuita per la palestra">
              Scrivici su WhatsApp
            </WhatsAppButton>
            <Link href="/contatti" className="btn-area-light">
              Contatti
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

/** Chi tiene il corso, con la foto della pagina team. */
function Istruttore({ slug }: { slug: string | null }) {
  const m = slug ? getTeamMember(slug) : undefined;
  if (!m) {
    return (
      <p className="mt-8 text-sm text-muted">
        Solo d&apos;estate: giugno, luglio e agosto.
      </p>
    );
  }
  return (
    <Link href={`/team/${m.slug}`} className="group mt-8 flex items-center gap-4">
      <span className="relative h-12 w-12 shrink-0 overflow-hidden rounded-full bg-area/10">
        {m.photo && (
          <Image src={m.photo} alt="" fill className="object-cover" sizes="48px" />
        )}
      </span>
      <span>
        <span className="block text-sm font-medium text-primary group-hover:text-area">
          {m.name}
        </span>
        <span className="block text-sm text-muted">{m.role}</span>
      </span>
    </Link>
  );
}
