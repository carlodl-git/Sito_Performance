import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CourseTimetable } from "@/components/ui/CourseTimetable";
import { schedulePilates, orariDi, istruttoriDi } from "@/data/courses";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { areaMeta } from "@/data/areas";
import { contatti } from "@/data/contatti";
import { listinoReformer, reformerDaPerLezione, euro } from "@/data/prezzi";
import { faqPilates } from "@/data/faq";
import { DomandeFrequenti } from "@/components/ui/DomandeFrequenti";
import { SchemaArea, SchemaDomande } from "@/components/seo/DatiStrutturati";
import { AggiornatoIl } from "@/components/ui/AggiornatoIl";

// L'ordine della pagina segue chi arriva da Instagram e non è mai
// venuto: come si comincia, quanto costa, quando, e solo dopo il metodo.
// Chi è già convinto trova l'orario al terzo blocco.
// TODO FOTO: mancano lo Springboard e il Matwork (che usa una lezione
// di yoga sul prato). Le foto del Reformer sono dello studio.

const meta = areaMeta.pilates;

export const metadata: Metadata = {
  title: {
    absolute: "Pilates Studio Reformer a Selvazzano Dentro (Padova)",
  },
  description:
    "Pilates Reformer a Selvazzano Dentro (Padova): lezioni individuali, in mini gruppo da 3 o in gruppi fino a 6. Anche Pilates Matwork e yoga.",
  alternates: {
    canonical: "https://www.montecchiaperformancecenter.it/pilates",
  },
  openGraph: {
    title: "Pilates Studio Reformer alla Montecchia",
    description:
      "Pilates sul Reformer: individuale, Reformer Focus in 3 e Reformer & Wall fino a 6. Anche Matwork e yoga. Selvazzano Dentro, Padova.",
    url: "https://www.montecchiaperformancecenter.it/pilates",
    siteName: "Pilates Studio Reformer alla Montecchia",
    locale: "it_IT",
    type: "website",
    images: ["/images/reformer-hero.jpg"],
  },
};

const metodo = [
  {
    n: "01",
    title: "Resistenza, non peso",
    text: "Il carrello del Reformer scorre contro un sistema di molle regolabili. La resistenza accompagna il movimento in andata e in ritorno: si allena la forza e il controllo nello stesso gesto, senza impatto sulle articolazioni.",
  },
  {
    n: "02",
    title: "Precisione prima di tutto",
    text: "Pochi esercizi, eseguiti bene. Ogni ripetizione viene corretta: allineamento, respiro, ritmo. È un lavoro di qualità, non di quantità, e si vede nel modo in cui il corpo si muove fuori dallo studio.",
  },
  {
    n: "03",
    title: "Il tuo carico",
    text: "Le molle si regolano una per una. Lo stesso attrezzo accoglie chi riparte dopo anni di fermo e chi si allena già cinque volte a settimana: cambia il carico, non il metodo.",
  },
];

/** Come si comincia: la prima cosa che chiede chi non è mai venuto. */
const passi = [
  {
    n: "01",
    title: "Scrivici",
    text: "Su WhatsApp ci dici se hai già fatto Pilates e se hai qualche fastidio o limitazione. Ti proponiamo gli orari liberi.",
  },
  {
    n: "02",
    title: "La prima lezione",
    text: "L'istruttrice guarda come ti muovi e regola il Reformer sul tuo corpo. Non serve esperienza, e non serve essere soci del golf.",
  },
  {
    n: "03",
    title: "Scegli come continuare",
    text: `Reformer Focus o Reformer & Wall, a lezione singola o a pacchetto. Con i pacchetti la lezione scende fino a ${euro(reformerDaPerLezione)}.`,
  },
];

/** Le tre modalità dello studio (Ilaria Maso, 22/10/2026). */
const lezioni = [
  {
    name: "Individuale",
    who: "Una persona, un'istruttrice",
    image: "/images/reformer-cinghie.jpg",
    alt: "Esercizio con le cinghie sul Reformer",
    text: "La lezione è costruita sul tuo corpo: obiettivi, storia, eventuali limitazioni. Per chi vuole tutta l'attenzione dell'istruttrice.",
  },
  {
    name: "Reformer Focus",
    who: "Mini gruppo da 3 persone",
    image: "/images/reformer-mini-gruppo.jpg",
    alt: "Più allieve sul Reformer, seguite dall'istruttrice",
    text: "Lezione sul Reformer in tre al massimo: l'istruttrice corregge ognuno su ogni esercizio, e il gruppo dà ritmo alla lezione.",
  },
  {
    name: "Reformer & Wall",
    who: "Reformer a 360 gradi, gruppi da massimo 6",
    image: "/images/reformer-individuale.jpg",
    alt: "L'istruttrice guida la gamba di un'allieva sul Reformer",
    text: "Reformer, Springboard e altri attrezzi in circuito: si cambia stazione e si lavora sul corpo da più lati.",
  },
];

/** Le lezioni senza Reformer. Giorni e istruttrice arrivano da courses.ts. */
const tappetino = [
  {
    name: "Pilates Matwork",
    corso: "Pilates Matwork",
    slug: "pilates",
    image: "/images/yoga-prato.jpg",
    alt: "Lezione sul prato del Golf Club della Montecchia",
    text: "Il Pilates a corpo libero, in gruppo. Gli stessi principi del Reformer, controllo, respiro e precisione, usando il peso del proprio corpo.",
  },
  {
    name: "Yoga",
    corso: "Hatha Yoga",
    slug: "yoga",
    image: "/images/yoga-sala.jpg",
    alt: "Yoga in sala: posizione seduta, con campane tibetane e lampade di sale",
    text: "Hatha Yoga in gruppo: respiro, postura e consapevolezza. Lavora su flessibilità, equilibrio e gestione dello stress. Adatto a tutti i livelli.",
  },
];

const aChi = [
  "Chi passa molte ore seduto e accusa tensioni a schiena, collo e spalle",
  "Chi torna al movimento dopo una pausa lunga, una gravidanza o un infortunio",
  "Chi si allena già e cerca mobilità, controllo e un centro più solido",
  "Chi gioca a golf e lavora su rotazione del busto e stabilità",
];

export default function StudioPilatesPage() {
  return (
    <>
      <SchemaArea
        nome="Pilates Studio Reformer"
        descrizione={meta.tagline}
        url="/pilates"
        listino={listinoReformer}
      />
      <SchemaDomande domande={faqPilates} percorso="/pilates" />

      <PageHero
        full
        title={meta.label}
        intro={`Uno studio dedicato al Pilates sul Reformer. Lezioni individuali, Reformer Focus in mini gruppo da 3 e Reformer & Wall fino a 6, sempre con un'istruttrice accanto. Da ${euro(reformerDaPerLezione)} a lezione. E sul tappetino, Pilates Matwork e yoga.`}
        image={meta.image}
      >
        <div className="flex flex-wrap gap-4">
          <WhatsAppButton message={meta.whatsapp} variant="light">
            Scrivici su WhatsApp
          </WhatsAppButton>
          <a href="#prezzi" className="btn-area-light">
            Vedi i prezzi
          </a>
        </div>
      </PageHero>

      {/* Come si comincia */}
      <section id="inizia" className="section-padding scroll-mt-24">
        <div className="container-narrow">
          <SectionHeading
            eyebrow="Prima volta"
            title="Come si comincia"
            intro="Non c'è un livello di ingresso: si parte da una lezione in cui guardiamo come ti muovi."
          />
          <div className="mt-14">
            {passi.map((p) => (
              <div key={p.n} className="row-rule">
                <div className="grid gap-4 md:grid-cols-[auto_14rem_1fr] md:gap-12">
                  <span className="area-num">{p.n}</span>
                  <h3 className="heading-sub">{p.title}</h3>
                  <p className="max-w-2xl text-ink-soft">{p.text}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-12">
            <WhatsAppButton message={meta.whatsapp} variant="area">
              Prenota la prima lezione
            </WhatsAppButton>
          </div>
        </div>
      </section>

      {/* Le lezioni e i prezzi: prima dell'orario, perché l'orario usa i
          nomi "Reformer Focus" e "Reformer & Wall" e qui si spiega cosa sono. */}
      <section id="prezzi" className="section-padding scroll-mt-24 bg-area-tint">
        <div className="container-narrow">
          <SectionHeading
            eyebrow="Lezioni e prezzi"
            title="Tre modi di fare Reformer"
            intro="Sempre su prenotazione, sempre con l'istruttrice accanto."
          />

          <div className="mt-14 grid gap-x-8 gap-y-12 lg:grid-cols-3">
            {lezioni.map((l) => {
              const listino = listinoReformer.find((x) => x.nome === l.name);
              return (
                <div key={l.name}>
                  <div className="relative aspect-[4/3] overflow-hidden bg-paper">
                    <Image
                      src={l.image}
                      alt={l.alt}
                      fill
                      className="object-cover"
                      sizes="(max-width: 1024px) 100vw, 33vw"
                    />
                  </div>
                  <h3 className="heading-sub mt-7">{l.name}</h3>
                  <p className="eyebrow mt-3">{l.who}</p>
                  <p className="mt-5 text-[0.95rem] leading-relaxed text-ink-soft">
                    {l.text}
                  </p>
                  {listino ? (
                    <dl className="mt-7 text-sm">
                      {listino.pacchetti.map((p) => (
                        <div
                          key={p.lezioni}
                          className="flex items-baseline justify-between gap-4 border-t border-line py-3"
                        >
                          <dt className="text-ink-soft">
                            {p.lezioni === 1 ? "Lezione singola" : `${p.lezioni} lezioni`}
                            {p.lezioni > 1 && (
                              <span className="block text-xs text-muted">
                                {euro(Math.round(p.prezzo / p.lezioni))} a lezione
                              </span>
                            )}
                          </dt>
                          <dd className="font-medium text-primary">{euro(p.prezzo)}</dd>
                        </div>
                      ))}
                    </dl>
                  ) : (
                    <p className="mt-7 border-t border-line pt-3 text-sm text-ink-soft">
                      Prezzo su richiesta, orario da concordare con l&apos;istruttrice.
                    </p>
                  )}
                </div>
              );
            })}
          </div>

          <p className="mt-12 text-sm text-muted">
            Stagione 2026/2027. Prezzi IVA inclusa.
          </p>
          <AggiornatoIl percorso="/pilates" cosa="Prezzi e orari aggiornati" className="mt-1" />
        </div>
      </section>

      {/* Matwork e yoga: il Reformer resta il centro della pagina, ma
          chi li cerca deve trovarli qui (Carlo, 28/12/2026). */}
      <section id="matwork-yoga" className="section-padding scroll-mt-24">
        <div className="container-narrow">
          <SectionHeading
            eyebrow="Sul tappetino"
            title="Anche Pilates Matwork e yoga"
            intro="Due corsi di gruppo senza Reformer, a calendario ogni settimana. Solo su prenotazione."
          />
          <div className="mt-14 grid gap-x-8 gap-y-12 md:grid-cols-2">
            {tappetino.map((t) => (
              <div key={t.name}>
                <div className="relative aspect-square overflow-hidden bg-paper-alt">
                  <Image
                    src={t.image}
                    alt={t.alt}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                </div>
                <h3 className="heading-sub mt-7">{t.name}</h3>
                <p className="mt-3 text-sm font-medium text-area">
                  {orariDi(t.corso)}
                </p>
                <p className="mt-5 text-[0.95rem] leading-relaxed text-ink-soft">
                  {t.text}
                </p>
                <p className="mt-4 text-sm text-muted">
                  Con {istruttoriDi(t.corso)}
                </p>
                <Link href={`/servizi/${t.slug}`} className="link-area mt-6">
                  Scheda completa
                  <span aria-hidden>→</span>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================
          IL PILATES A CALENDARIO
          Reformer Focus e Reformer & Wall dallo studio, Matwork e yoga dalla sala
          corsi: un calendario solo, perché chi cerca "Pilates" non sa
          (e non deve sapere) in quale sala si fa. I dati sono in
          data/courses.ts, `schedulePilates`.

          Subito dopo il manifesto: chi arriva qui vuole sapere prima di
          tutto quando può venire, il metodo lo legge dopo.
          ============================================================ */}
      <section id="orario" className="section-padding scroll-mt-24 bg-area-tint">
        <div className="container-narrow">
          <SectionHeading
            eyebrow="Calendario"
            title="Orario delle lezioni"
            intro="Stagione 2026/2027: Reformer Focus (mini gruppo da 3), Reformer & Wall con Reformer, Springboard e altri attrezzi (massimo 6), Pilates Matwork e yoga. Le lezioni individuali si concordano volta per volta, sull'agenda dell'istruttrice."
          />
          <div className="mt-12">
            <CourseTimetable calendario={schedulePilates} />
          </div>
          <p className="mt-8 text-sm text-muted">
            Solo su prenotazione. Per una lezione individuale, scrivici su
            WhatsApp e troviamo l&apos;orario.
          </p>
        </div>
      </section>

      <section className="relative h-[45vh] min-h-[320px] w-full overflow-hidden sm:h-[60vh]">
        <Image
          src="/images/reformer-allungamento.jpg"
          alt="Allungamento laterale sul Reformer"
          fill
          sizes="100vw"
          className="object-cover"
        />
      </section>

      {/* Il metodo, aperto dal manifesto */}
      <section id="metodo" className="section-padding scroll-mt-24">
        <div className="container-narrow">
          <div className="mb-20 grid items-center gap-10 md:grid-cols-[1.4fr_1fr] md:gap-16">
            <p className="manifesto">
              Non è ginnastica veloce. È un lavoro paziente sul modo in cui stai
              in piedi, respiri e ti muovi, che poi si sente in tutto il resto.
            </p>
            <div className="relative aspect-[4/5] overflow-hidden bg-paper-alt">
              <Image
                src="/images/reformer-verticale.jpg"
                alt="Lavoro con le cinghie sul Reformer, nello studio"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 40vw"
              />
            </div>
          </div>
          <SectionHeading eyebrow="Il metodo" title="Perché il Reformer" />

          <div className="mt-14">
            {metodo.map((m) => (
              <div key={m.n} className="row-rule">
                <div className="grid gap-5 md:grid-cols-[auto_16rem_1fr] md:gap-12">
                  <span className="area-num">{m.n}</span>
                  <h3 className="heading-sub">{m.title}</h3>
                  <p className="max-w-2xl text-ink-soft">{m.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* A chi si rivolge */}
      <section id="a-chi" className="section-padding scroll-mt-24 bg-area-tint">
        <div className="container-narrow grid gap-14 lg:grid-cols-2 lg:gap-24">
          <div>
            <p className="eyebrow">A chi si rivolge</p>
            <h2 className="heading-section mt-4">
              Serve a chi non si allena
              <br />
              e a chi si allena molto
            </h2>
            <p className="mt-7 max-w-md text-ink-soft">
              Non c&apos;è un livello di ingresso. C&apos;è una prima lezione in
              cui guardiamo come ti muovi, e da lì si costruisce il percorso.
            </p>
            <div className="mt-9">
              <WhatsAppButton message={meta.whatsapp} variant="area">
                Prenota la prima lezione
              </WhatsAppButton>
            </div>
          </div>

          <ul>
            {aChi.map((t) => (
              <li key={t} className="row-rule text-ink-soft">
                {t}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <DomandeFrequenti domande={faqPilates} />

      {/* Prenota */}
      <section
        id="prenota"
        className="section-padding scroll-mt-24 bg-area-deep text-white"
      >
        <div className="container-narrow text-center">
          <h2 className="mx-auto max-w-2xl font-display text-3xl font-normal tracking-tight sm:text-4xl">
            Vieni a provare il Reformer
          </h2>
          <p className="mx-auto mt-6 max-w-lg text-white/70">
            Fissiamo la prima lezione di valutazione e scegliamo insieme il
            formato giusto: individuale, Reformer Focus o Reformer &amp; Wall.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <WhatsAppButton message={meta.whatsapp} variant="light">
              Scrivici su WhatsApp
            </WhatsAppButton>
            <a href={`tel:${contatti.telefono}`} className="btn-area-light">
              {contatti.telefonoLeggibile}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
