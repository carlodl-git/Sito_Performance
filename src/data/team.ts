import type { Area } from "./areas";

/** Le categorie corrispondono alle quattro aree, più il coordinamento. */
export const teamCategories = [
  "Centro",
  "Palestra & Corsi",
  "Studio Pilates",
  "Golf Indoor",
  "Salute & Benessere",
] as const;

export type TeamCategory = (typeof teamCategories)[number];

export type TeamMember = {
  slug: string;
  name: string;
  role: string;
  category: TeamCategory;
  /** Aree in cui compare. Se assente, si deduce dalla categoria. */
  areas?: Area[];
  /** Ritratto verticale in /public. Se assente, la scheda mostra le iniziali. */
  photo?: string;
  shortDescription: string;
  bio: string[];
  credentials?: string[];
};

/*
 * Biografie e foto riprese dal vecchio sito WordPress
 * (montecchiaperformancecenter.it/team, ottobre 2026), riscritte in
 * terza persona e accorciate. Lasciati fuori di proposito: telefoni ed
 * email personali, date di nascita, i curriculum per esteso.
 */
export const team: TeamMember[] = [
  // ============== PALESTRA & CORSI ==============
  {
    slug: "ilaria-maso",
    name: "Ilaria Maso",
    role: "Accoglienza e Personal Trainer",
    category: "Palestra & Corsi",
    photo: "/images/team/ilaria-maso.jpg",
    shortDescription:
      "Ex ballerina di danza classica, lavora sulla postura: respirazione diaframmatica, muscolatura profonda, colonna vertebrale. È anche il primo volto che trovi all'accoglienza.",
    bio: [
      "Ex ballerina di danza classica, Ilaria ha fatto dello sport e del fitness il suo lavoro. Per lei tutto parte da una postura sana: dai piedi alla testa, passando per la riattivazione della muscolatura profonda e la respirazione diaframmatica.",
      "Nelle sue lezioni l'obiettivo è ripristinare il giusto assetto della colonna vertebrale e lavorare su coordinazione e flessibilità, con un percorso graduale di esercizi che porta alla tonificazione. Al Performance Center segue anche l'accoglienza.",
    ],
    credentials: [
      "Istruttrice Postural Pilates",
      "Istruttrice di aerobica e tonificazione",
      "Istruttrice e presenter Fit Boxe",
      "Istruttrice certificata Thai Boxe",
      "Formazione Walking Program®",
      "Certificazione Pole Dance",
    ],
  },
  {
    slug: "anna-simone",
    name: "Anna Simone",
    role: "Personal Trainer",
    category: "Palestra & Corsi",
    photo: "/images/team/anna-simone.jpg",
    shortDescription:
      "Laureata in Scienze Motorie a Padova e in Tecniche Sportive a Urbino. Tonificazione, functional training, acquagym e personal training.",
    bio: [
      "Dopo la laurea in Scienze Motorie all'Università di Padova, Anna ha conseguito la laurea specialistica a indirizzo Tecnico Sportivo all'Università di Urbino.",
      "Ha lavorato come assistente bagnanti, insegnante di aerobica e fitness e istruttrice di sala pesi. A Sydney è stata personal trainer all'aria aperta e insegnante di educazione fisica nelle scuole elementari. Al Montecchia Performance Center è trainer di tonificazione e tiene Step and Sculpt.",
    ],
    credentials: [
      "Laurea in Scienze Motorie, Università di Padova",
      "Laurea specialistica Tecnico Sportiva, Università di Urbino",
      "Istruttrice Kardio-Kombat, 1° livello (FIF)",
      "Istruttrice fitness 1° livello: aerobica, step, tonificazione",
      "Istruttrice Acquagym, 1° livello",
      "Brevetto di assistente bagnanti",
      "Italiano, inglese e spagnolo",
    ],
  },
  {
    slug: "sascha-antoniutti",
    name: "Sascha Antoniutti",
    role: "Master Trainer & Personal Trainer",
    category: "Palestra & Corsi",
    photo: "/images/team/sascha-antoniutti.jpg",
    shortDescription:
      "Laurea magistrale in Scienze Motorie, personal trainer dal 1998. Master Trainer Walking Program®, istruttore Gyrokinesis® e Pancafit®.",
    bio: [
      "Laureato in Scienze Motorie a indirizzo preventivo alla Facoltà di Medicina e Chirurgia di Padova, Sascha insegna fitness e personal training dal 1998. Ha una formazione di base in osteopatia e massaggio sportivo, e ha ricoperto il ruolo di responsabile tecnico in diversi centri del Veneto.",
      "È formatore e consulente per centri fitness. Al Performance Center tiene Brucia Grassi, Tonificazione Total Body e Tone up & Cardio.",
    ],
    credentials: [
      "Laurea magistrale in Scienze Motorie, Università di Padova",
      "Master Trainer e formatore Walking Program®",
      "Istruttore certificato Metodo Gyrokinesis®",
      "Istruttore metodo Pancafit®",
      "Istruttore step, aerobica, tonificazione e spinning",
      "Istruttore e presenter Fit Boxe",
    ],
  },
  {
    slug: "anselmo-pagani",
    name: "Anselmo Pagani",
    role: "Personal Trainer e Preparatore Atletico",
    category: "Palestra & Corsi",
    photo: "/images/team/anselmo-pagani.jpg",
    shortDescription:
      "Laurea magistrale in Scienze Motorie preventive e adattate, dottorando in neuroscienze. Allenamento funzionale, corsi di gruppo e preparazione atletica.",
    bio: [
      "Laureato in Scienze e Tecniche dell'attività motoria preventiva e adattata, Anselmo lavora da molti anni nel fitness tra corsi di gruppo, personal training e preparazione atletica. Si è specializzato nell'allenamento funzionale: cura gli schemi motori e lavora su forza, mobilità e flessibilità con percorsi costruiti sulla persona.",
      "Sta svolgendo un dottorato in Translational Neuroscience and Neurotechnology, con una ricerca sul drenaggio cerebrale in assenza di gravità che lo porta a collaborare con agenzie spaziali. In palestra porta lo stesso metodo: attenzione al dettaglio e decisioni basate su dati e letteratura.",
    ],
    credentials: [
      "Laurea magistrale in Scienze e Tecniche dell'attività motoria preventiva e adattata",
      "Dottorando in Translational Neuroscience and Neurotechnology",
      "Allenamento funzionale, preparazione atletica, personal training",
    ],
  },
  {
    slug: "francesco-cafa",
    name: "Francesco Cafà",
    role: "Preparatore Atletico",
    category: "Palestra & Corsi",
    // Prepara soprattutto golfisti: compare anche nel Golf Indoor.
    areas: ["palestra", "golf"],
    photo: "/images/team/francesco-cafa.jpg",
    shortDescription:
      "Preparatore atletico, laurea triennale e magistrale a indirizzo preventivo a Padova. Preparazione su misura per golfisti di ogni livello.",
    bio: [
      "Preparatore atletico, Francesco ha conseguito la laurea triennale e magistrale a indirizzo preventivo all'Università di Padova.",
      "La sua passione per il golf si estende alla preparazione fisica per questo sport: segue programmi su misura per golfisti di tutti i livelli, dai principianti ai professionisti, per sviluppare la forza, la flessibilità e le capacità che servono a migliorare il gioco.",
    ],
    credentials: [
      "Laurea triennale e magistrale, indirizzo preventivo, Università di Padova",
      "Preparazione atletica per il golf",
    ],
  },
  {
    slug: "gloria-marchetto",
    name: "Gloria Marchetto",
    role: "Istruttrice corsi di gruppo",
    category: "Palestra & Corsi",
    // TODO BIO: ruolo, formazione e foto da chiedere al centro.
    shortDescription:
      "Istruttrice dei corsi di gruppo del Montecchia Performance Center: Step and Sculpt e Gambe Addome Glutei.",
    bio: [
      "Gloria tiene i corsi di gruppo del Montecchia Performance Center, insieme ad Anna Simone e Ilaria Maso: Step and Sculpt il martedì e il giovedì sera, Gambe Addome Glutei il venerdì sera.",
    ],
  },

  // ============== STUDIO PILATES ==============
  {
    slug: "chiara-destro",
    name: "Chiara Destro",
    role: "Istruttrice Pilates & Yoga",
    category: "Studio Pilates",
    // Tiene lo yoga in palestra e il Pilates in studio: compare in entrambe.
    areas: ["pilates", "palestra"],
    photo: "/images/team/chiara-destro.jpg",
    shortDescription:
      "Certificata Polestar-Pilates Matwork e insegnante di Hatha Yoga HAMSA. Viene dalla danza: unisce precisione del movimento e ascolto del corpo.",
    bio: [
      "Padovana, Chiara si avvicina alla danza a 13 anni e a 20 entra nella compagnia di danza verticale Proteo Urban Mover. Nel 2007 segue il workshop di Danza Sensibile di Claude Coldy, maestro francese che attraverso uno studio dettagliato del corpo propone un nuovo approccio al movimento.",
      "Nelle sue classi unisce la precisione del movimento e l'ascolto delle asana in un gesto fluido, come una danza: un metodo dinamico e creativo, in cui il movimento diventa un modo per far circolare l'energia e vivere con più leggerezza.",
    ],
    credentials: [
      "Polestar-Pilates Matwork",
      "Insegnante di Hatha Yoga HAMSA",
      "Danza Sensibile, workshop con Claude Coldy (2007)",
    ],
  },

  // ============== GOLF INDOOR ==============
  {
    slug: "maria-paola-casati",
    name: "Maria Paola Casati",
    role: "Golf Coach",
    category: "Golf Indoor",
    photo: "/images/team/maria-paola-casati.jpg",
    shortDescription:
      "Maestra di classe A PGA Italiana dal 2004, ex Ladies European Tour. TPI Level 3 Pro e Junior. Campionessa italiana e oro ai Giochi del Mediterraneo.",
    bio: [
      "In nazionale dal 1986 al 1998, Maria Paola ha vinto il titolo italiano assoluto nel 1994, gli Internazionali d'Italia nel 1996 e due medaglie d'oro ai Giochi del Mediterraneo del 1997. Nel 1999 passa al professionismo conquistando la carta per il Ladies European Tour.",
      "Laureata in Giurisprudenza, dal 2004 è maestra di classe A della PGA Italiana. Dal 2007 segue i programmi del Titleist Performance Institute e dal 2009 è responsabile per il Veneto dei programmi Under 12 della Federazione Italiana Golf. Ha portato a Montecchia seminari di Sean Foley, Craig Davies, Pia Nilsson e Lynn Marriott, e con la Montecchia Golf Academy ha vinto nel 2015 il Seminatore d'Oro del CONI per l'attività giovanile.",
    ],
    credentials: [
      "Maestra di classe A, PGA Italiana (dal 2004)",
      "TPI Level 3 Pro e Level 3 Junior",
      "Trackman Level 2",
      "SAM PuttLab Level 1",
      "Kwon's Golf Biomechanics Level 1",
      "U.S. Kids National Coach",
      "Bioswing Dynamics Level 1, S2M, Depth System Level 1",
    ],
  },
  {
    slug: "massimo-de-vidal",
    name: "Massimo De Vidal",
    role: "Golf Coach",
    category: "Golf Indoor",
    photo: "/images/team/massimo-de-vidal.jpg",
    shortDescription:
      "Maestro di classe A PGA Italiana, ex Alps Tour ed European Challenge Tour. Coach alla Montecchia Golf Academy dal 2006.",
    bio: [
      "Professionista dal 2001, anno in cui vince la Preselezione Nazionale, Massimo frequenta la Scuola Nazionale di Golf e diventa maestro di classe A della PGA Italiana.",
      "Dal 2002 al 2006 gioca sull'Alps Tour e sull'European Challenge Tour. Dal 2006 è coach alla Montecchia Golf Academy. Insegna in italiano e in inglese.",
    ],
    credentials: [
      "Maestro di classe A, PGA Italiana",
      "Trackman Level 1, TPI Level 1",
      "Kwon's Golf Biomechanics Level 1",
      "U.S. Kids Coach, Positive Coaching Alliance",
      "Golfsmith club maker",
    ],
  },
  {
    slug: "luca-pannone",
    name: "Luca Pannone",
    role: "Golf Coach",
    category: "Golf Indoor",
    photo: "/images/team/luca-pannone.jpg",
    shortDescription:
      "Maestro FIG e PGAI dal 2014, a Montecchia dal 2015. Biomeccanica del golf: Trackman Level 2, Dr. Kwon, Swing Catalyst, K-Vest.",
    bio: [
      "Membro FIG e PGAI, Luca si forma alla Scuola Nazionale Professionisti e diventa maestro nel 2014. Dal 2015 insegna al Golf della Montecchia, dopo le esperienze a Salsomaggiore Golf & Thermae e con U.S. Kids Golf Italy.",
      "Lavora sulla biomeccanica del golf con un approccio basato sui dati, aggiornato con seminari in Italia, Europa e Stati Uniti. Insegna in italiano e in inglese.",
    ],
    credentials: [
      "Trackman Certified Professional Level 2",
      "Dr. Kwon's Golf Biomechanics Level 1",
      "Swing Catalyst Level 1, K-Vest Level 1",
      "SAM PuttLab Level 1, FlightScope",
      "SNAG Golf, PCA, U.S. Kids Golf Coach",
    ],
  },
  {
    slug: "germana-zanardi",
    name: "Germana Zanardi",
    role: "Golf Coach",
    category: "Golf Indoor",
    photo: "/images/team/germana-zanardi.jpg",
    shortDescription:
      "Ex nazionale, campionessa italiana assoluta 1992. Professionista dal 1999, alla Montecchia Golf Academy dal 2017. TPI Level 1, Trackman Level 1-2.",
    bio: [
      "In nazionale dal 1988 al 1995, Germana ha vinto il Campionato Italiano assoluto nel 1992 e due titoli italiani a squadre, ed è stata prima tra le dilettanti all'Italian Open del 1992.",
      "Professionista dal 1999, ha insegnato alla Roma Golf Academy, al Golf Argentario e al Golf Varese, e si è formata anche alla Leadbetter Golf Academy. Dal 2017 è alla Montecchia Golf Academy. Ha un diploma in comunicazione d'impresa e un master IULM in relazioni pubbliche.",
    ],
    credentials: [
      "TPI Level 1",
      "Trackman Level 1-2",
      "Ex nazionale italiana (1988-1995)",
      "Executive Master in Relazioni Pubbliche, IULM",
    ],
  },
  {
    slug: "gionatan-baglioni",
    name: "Gionatan Baglioni",
    role: "Golf Coach",
    category: "Golf Indoor",
    photo: "/images/team/gionatan-baglioni.jpg",
    shortDescription:
      "PGA Professional dal 2002. Trackman, FlightScope, Dr. Kwon, BioSwing Dynamics, AimPoint. Insegna in italiano, inglese, francese e spagnolo.",
    bio: [
      "PGA Professional dal 2002, Gionatan lavora con una lunga serie di strumenti di analisi e metodi di insegnamento, dal lancio al putting.",
      "Segue anche i più giovani, con le certificazioni U.S. Kids e Positive Coaching Alliance. Insegna in italiano, inglese, francese e spagnolo.",
    ],
    credentials: [
      "PGA Professional dal 2002",
      "Trackman Level 1, FlightScope",
      "Dr. Kwon Level 1-2, BioSwing Dynamics 1-2, S2M 1-2",
      "AimPoint Express, MDP 1-2 CMAE",
      "U.S. Kids Coach, Positive Coaching Alliance",
    ],
  },

  // ============== SALUTE & BENESSERE ==============
  {
    slug: "emanuele-veronese",
    name: "Emanuele Veronese",
    role: "Biologo Nutrizionista e Farmacista",
    category: "Salute & Benessere",
    photo: "/images/team/emanuele-veronese.jpg",
    shortDescription:
      "Biologo nutrizionista iscritto all'Ordine e farmacista. Laurea magistrale in Scienze della Nutrizione Umana, Sport Nutrition Specialist SANIS. Triatleta.",
    bio: [
      "Farmacista dal 2001 e biologo nutrizionista dal 2020, dopo la laurea magistrale in Scienze della Nutrizione Umana all'Università San Raffaele. Dal 2013 è titolare di una parafarmacia dedicata alla nutrizione e all'integrazione, anche sportiva.",
      "Ha lavorato come consulente per aziende di integratori sportivi e ha insegnato nutrizione e sport all'Università Popolare di Camponogara. Dal 2019 è vicepresidente di AFEN, l'Associazione Farmacisti Esperti in Nutrizione. Pratica triathlon: ha concluso cinque Ironman 70.3.",
    ],
    credentials: [
      "Biologo, Ordine Nazionale dei Biologi (n. AA_086005)",
      "Laurea magistrale in Scienze della Nutrizione Umana, Università San Raffaele",
      "Laurea in Farmacia, Università di Padova",
      "Sport Nutrition Specialist (SANIS)",
      "Vicepresidente AFEN dal 2019",
    ],
  },
  {
    slug: "pietro-bernuzzi",
    name: "Pietro Bernuzzi",
    role: "Osteopata",
    category: "Salute & Benessere",
    photo: "/images/team/pietro-bernuzzi.jpg",
    shortDescription:
      "Osteopata e infermiere di sala operatoria all'Azienda Ospedaliera di Padova. Al Performance Center dal 2021.",
    bio: [
      "Infermiere di sala operatoria in Urologia all'Azienda Ospedaliera di Padova dal 2010, Pietro si è diplomato in Osteopatia nel 2017 all'European Institute for Osteopathic Medicine (EIOM) di Padova. Dal 2021 collabora con il Montecchia Performance Center.",
      "L'osteopatia lavora con il contatto manuale, sia nella valutazione sia nel trattamento, e considera il corpo un'unità in cui tutte le parti sono collegate. Si applica in ambito sportivo (infortuni e affaticamenti ricorrenti, mal di schiena, limitazioni articolari), ma anche ginecologico, pediatrico, geriatrico, viscerale e stomatognatico.",
    ],
    credentials: [
      "Diploma in Osteopatia, EIOM Padova (2017)",
      "Infermiere, Azienda Ospedaliera di Padova",
      "Al Performance Center dal 2021",
    ],
  },
];

export function getTeamMember(slug: string): TeamMember | undefined {
  return team.find((m) => m.slug === slug);
}

export function getAllTeamSlugs(): string[] {
  return team.map((m) => m.slug);
}

/** Categoria → area, quando il membro non dichiara le sue aree. */
const CATEGORY_TO_AREAS: Record<TeamCategory, Area[]> = {
  Centro: ["palestra", "pilates", "golf", "salute"],
  "Palestra & Corsi": ["palestra"],
  "Studio Pilates": ["pilates"],
  "Golf Indoor": ["golf"],
  "Salute & Benessere": ["salute"],
};

export function memberAreas(member: TeamMember): Area[] {
  return member.areas ?? CATEGORY_TO_AREAS[member.category];
}

/** I professionisti di un'area, esclusi quelli del coordinamento. */
export function teamByArea(area: Area): TeamMember[] {
  return team.filter(
    (m) => m.category !== "Centro" && memberAreas(m).includes(area),
  );
}
