/* ============================================================
   DOMANDE DI CHI NON È MAI VENUTO
   Chi arriva da Instagram non conosce il centro e non sa che il golf
   è un'altra cosa: "al Golf Club della Montecchia" fa pensare a un
   posto per soci. Le risposte stanno qui perché la domanda sui soci
   vale per più aree e deve dire la stessa cosa ovunque.

   Solo fatti verificati. Mancano di proposito parcheggio, spogliatoi
   e cosa portare: da chiedere al centro prima di scriverli.
   ============================================================ */

export type Domanda = { d: string; r: string };

const soci: Domanda = {
  d: "Devo essere socio del Golf Club?",
  // Carlo, 29/10/2026: palestra e Pilates sono aperti ai non soci.
  r: "No. Palestra, corsi e Studio Pilates sono aperti a tutti: non serve essere iscritti al golf.",
};

export const faqPilates: Domanda[] = [
  soci,
  {
    d: "Non ho mai fatto Pilates. Posso iniziare?",
    r: "Sì, non c'è un livello di ingresso. Alla prima lezione l'istruttrice guarda come ti muovi e regola le molle del Reformer sul tuo corpo: si parte da lì.",
  },
  {
    d: "Che differenza c'è tra Reformer Focus e Reformer & Wall?",
    r: "Reformer Focus è il mini gruppo: siete al massimo in tre, tutti sul Reformer, e l'istruttrice corregge ognuno su ogni esercizio. In Reformer & Wall siete al massimo in sei e si gira tra Reformer, Springboard e altri attrezzi.",
  },
  {
    d: "Fate anche Pilates Matwork e yoga?",
    r: "Sì, sono corsi di gruppo a calendario, sul tappetino e senza Reformer. Trovi giorni e orari in questa pagina, insieme alle lezioni sul Reformer.",
  },
  {
    d: "Entro quando vanno usati i pacchetti?",
    r: "Il pacchetto da 5 lezioni entro 2 mesi, quello da 10 entro 4, quello da 20 entro 7.",
  },
  {
    d: "Come si prenota?",
    r: "Le lezioni sono solo su prenotazione: scrivici su WhatsApp e ti proponiamo gli orari liberi.",
  },
];

export const faqPalestra: Domanda[] = [
  soci,
  {
    d: "Non mi alleno da anni. Fa per me?",
    r: "Sì. I corsi sono per tutti i livelli e c'è sempre un istruttore che guarda come ti muovi. Se riparti da zero, si comincia dalla consulenza gratuita.",
  },
  {
    d: "Non so quale corso scegliere.",
    r: "È a questo che serve la consulenza gratuita: dieci minuti con un trainer, che ti consiglia il corso o il formato giusto.",
  },
  {
    d: "Quanto costa?",
    r: "Ci sono abbonamenti da 2 o 3 ingressi a settimana, l'abbonamento Open per tutti i corsi e il carnet da 10 ingressi. C'è anche l'ingresso libero, per usare gli attrezzi senza seguire un corso. Il listino della stagione te lo mandiamo su WhatsApp.",
  },
  {
    d: "Come si prenota un corso?",
    r: "I corsi sono solo su prenotazione: scrivici su WhatsApp.",
  },
];
