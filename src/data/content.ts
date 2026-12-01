export type Language = "fr" | "en" | "it";
export type Localized = Record<Language, string>;
export const l = (fr: string, en: string, it: string): Localized => ({
  fr,
  en,
  it,
});
export const zoneIds = [
  "home",
  "profile",
  "stack",
  "work",
  "journey",
  "contact",
] as const;
export type ZoneId = (typeof zoneIds)[number];
export const labels: Record<ZoneId, Localized> = {
  home: l("Accueil", "Home", "Inizio"),
  profile: l("Profil", "Profile", "Profilo"),
  stack: l("Stack", "Stack", "Stack"),
  work: l("Projets", "Projects", "Progetti"),
  journey: l("Parcours", "Journey", "Percorso"),
  contact: l("Contact", "Contact", "Contatti"),
};
export const copy = {
  portfolio: l(
    "Portfolio de Mohamed Arfaoui",
    "Mohamed Arfaoui Portfolio",
    "Portfolio di Mohamed Arfaoui",
  ),
  welcomeTitle: l(
    "Bienvenue dans mon portfolio",
    "Welcome to my portfolio",
    "Benvenuto nel mio portfolio",
  ),
  welcomeIntro: l(
    "Je suis en BUT Informatique à Annecy. Voici les applications sur lesquelles j’ai travaillé et mon parcours.",
    "I’m a computer science student in Annecy. Here are the applications I’ve worked on and a bit about me.",
    "Studio informatica ad Annecy. Qui trovi le applicazioni a cui ho lavorato e il mio percorso.",
  ),
  welcomeMenu: l(
    "Le menu en bas donne accès à toutes les rubriques.",
    "The menu at the bottom takes you to any section.",
    "Dal menu in basso puoi raggiungere ogni sezione.",
  ),
  welcomeDrag: l(
    "Tu peux aussi faire glisser la page pour te déplacer.",
    "You can also drag the page to move around.",
    "Puoi anche trascinare la pagina per spostarti.",
  ),
  viewWork: l("Voir mes projets", "See my projects", "Vedi i miei progetti"),
  skipWelcome: l("Passer", "Skip", "Salta"),
  guide: l("Guide de navigation", "Navigation guide", "Guida alla navigazione"),
  availability: l(
    "BUT Informatique, IUT d’Annecy · Stage dès mi-janvier 2027",
    "Computer science, IUT Annecy · Available from mid-January 2027",
    "Informatica, IUT di Annecy · Disponibile da metà gennaio 2027",
  ),
  discipline: l(
    "conception &\ndéveloppement logiciel",
    "software design\n& development",
    "progettazione &\nsviluppo software",
  ),
  study: l(
    "BUT Informatique, IUT Annecy",
    "Computer science, IUT Annecy",
    "Informatica, IUT Annecy",
  ),
  homeNote: l(
    "Des applications web aux outils métier.",
    "From web applications to business software.",
    "Dalle applicazioni web al software gestionale.",
  ),
  hint: l("Glisser pour explorer", "Drag to explore", "Trascina per esplorare"),
  touchHint: l(
    "Glisser pour explorer, Pincer pour zoomer",
    "Drag to explore, Pinch to zoom",
    "Trascina per esplorare, Usa due dita per lo zoom",
  ),
  navigation: l("Destinations", "Destinations", "Destinazioni"),
  recenter: l("Recentrer", "Recenter", "Ricentra"),
  day: l("Jour", "Day", "Giorno"),
  night: l("Nuit", "Night", "Notte"),
  theme: l("Changer de thème", "Change theme", "Cambia tema"),
  language: l("Langue", "Language", "Lingua"),
  profileTitle: l(
    "Le logiciel,\ncôté pratique.",
    "Software,\nin practice.",
    "Il software,\nin pratica.",
  ),
  bio: l(
    "Étudiant en troisième année de BUT Informatique à l’IUT d’Annecy, je développe des applications web, des logiciels et des outils métier.",
    "I’m a third-year computer science student at IUT Annecy. I develop web applications, software and business tools.",
    "Studio al terzo anno del BUT Informatique all’IUT di Annecy. Sviluppo applicazioni web, software e strumenti gestionali.",
  ),
  profileBody: l(
    "Je cherche un stage conventionné en développement web ou back-end, d’au moins trois mois à partir de mi-janvier 2027, à Annecy ou dans les environs.",
    "I’m looking for a web or back-end development internship of at least three months, starting in mid-January 2027 in or around Annecy.",
    "Cerco un tirocinio di almeno tre mesi nello sviluppo web o back-end, da metà gennaio 2027 ad Annecy o nei dintorni.",
  ),
  education: l("Formation", "Education", "Formazione"),
  course: l(
    "Parcours A: réalisation d’applications",
    "Pathway A: application development",
    "Percorso A: sviluppo di applicazioni",
  ),
  languages: l("Langues", "Languages", "Lingue"),
  spoken: l(
    "Français, anglais, italien, arabe",
    "French, English, Italian, Arabic",
    "Francese, inglese, italiano, arabo",
  ),
  location: l("Ancrage", "Based in", "Dove sono"),
  stackTitle: l(
    "Matière\nà construire.",
    "Tools for\nbuilding.",
    "Strumenti\nper costruire.",
  ),
  skills: l("Savoir-faire", "In practice", "Competenze"),
  workSubtitle: l(
    "Applications, systèmes & expérimentations",
    "Applications, systems & experiments",
    "Applicazioni, sistemi e sperimentazioni",
  ),
  workTitle: l("Projets", "Selected work", "Progetti"),
  firstSuffix: l("er", "st", "°"),
  open: l("Lire le projet", "View project", "Scopri il progetto"),
  professional: l(
    "Stage en développement back-end",
    "Back-end development internship",
    "Tirocinio nello sviluppo back-end",
  ),
  voice: l(
    "La voix\ncomme interface.",
    "Voice as\nan interface.",
    "La voce\ncome interfaccia.",
  ),
  ongoing: l("En développement", "In development", "In sviluppo"),
  regional: l("1er régional", "1st regionally", "1° regionale"),
  paris: l("26e à Paris", "26th in Paris", "26° a Parigi"),
  olympiad: l(
    "Olympiades de Sciences de l’Ingénieur",
    "French Engineering Olympiad",
    "Olimpiadi francesi di ingegneria",
  ),
  evolution: l(
    "Une application, deux étapes.",
    "One application, two stages.",
    "Un’applicazione, due fasi.",
  ),
  journeyTitle: l(
    "Études et\nexpériences.",
    "Education and\nexperience.",
    "Studi ed\nesperienze.",
  ),
  journeySubtitle: l(
    "Formation / concours / expérience",
    "Education / achievement / experience",
    "Formazione / concorsi / esperienza",
  ),
  contactTitle: l(
    "Restons\nen contact.",
    "Let’s stay\nin touch.",
    "Restiamo\nin contatto.",
  ),
  email: l("Écrire", "Email", "Scrivimi"),
  cv: l("CV", "CV", "CV"),
  studyMode: l(
    "Formation initiale, 2024-2027",
    "Full-time degree, 2024-2027",
    "Corso a tempo pieno, 2024-2027",
  ),
  projectNavigation: l(
    "Choisir un projet",
    "Choose a project",
    "Scegli un progetto",
  ),
  close: l("Fermer", "Close", "Chiudi"),
  context: l("Le contexte", "Context", "Il contesto"),
  implementation: l("La réalisation", "Implementation", "La realizzazione"),
  role: l("Ma contribution", "My contribution", "Il mio contributo"),
  decisions: l("Choix techniques", "Technical choices", "Scelte tecniche"),
  lessons: l("Retour d’expérience", "Reflection", "Riflessioni"),
  result: l("Le résultat", "Outcome", "Il risultato"),
  source: l("Liens", "Links", "Link"),
  frontend: l("Code frontend", "Frontend source", "Codice frontend"),
  backend: l("Code backend", "Backend source", "Codice backend"),
  showcase: l(
    "Dépôt de présentation",
    "Showcase repository",
    "Repository di presentazione",
  ),
  website: l("Voir l’application", "Visit application", "Apri l’applicazione"),
  article: l("Article du lycée", "School article", "Articolo del liceo"),
  video: l(
    "Démonstration du projet",
    "Project demonstration",
    "Dimostrazione del progetto",
  ),
  returnWork: l("Retour aux projets", "Back to work", "Torna ai progetti"),
  zoomIn: l("Agrandir", "Zoom in", "Ingrandisci"),
  zoomOut: l("Réduire", "Zoom out", "Riduci"),
  skip: l(
    "Aller à la destination active",
    "Skip to current destination",
    "Vai alla destinazione attiva",
  ),
};
export const contact = {
  email: "yassin.arfaouii@gmail.com",
  github: "https://github.com/Arfaoumo",
  linkedin: "https://www.linkedin.com/in/mohamed-y-arfaoui",
  cv: "/assets/CV_Mohamed_Arfaoui.pdf",
  cvName: "Mohamed_Yassin_Arfaoui_CV_Stage.pdf",
};
export interface Project {
  id: string;
  title: string;
  status: "ready";
  year?: string;
  context: Localized;
  summary: Localized;
  implementation: Localized;
  role?: Localized;
  result?: Localized;
  technicalDecisions?: Localized;
  lessons?: Localized;
  stack: string[];
  image?: string;
  alt?: Localized;
  video?: string;
  links: { label: Localized; url: string }[];
  composition: "designet" | "lumora" | "iot" | "cube" | "software";
}
export const projects: Project[] = [
  {
    id: "designet",
    title: "Designet ERP",
    status: "ready",
    year: "2026",
    composition: "designet",
    context: l(
      "Stage en développement back-end chez Designet Web Agency, d’avril à juin 2026.",
      "Back-end development internship at Designet Web Agency from April to June 2026.",
      "Tirocinio nello sviluppo back-end presso Designet Web Agency da aprile a giugno 2026.",
    ),
    summary: l(
      "Un outil métier pour relier ventes, achats, stocks, clients et fournisseurs.",
      "Business software connecting sales, purchasing, inventory, customers and suppliers.",
      "Un gestionale che collega vendite, acquisti, inventario, clienti e fornitori.",
    ),
    implementation: l(
      "L’interface React utilise une API Express. Les équipes peuvent suivre les ventes et les achats, consulter les paiements et retrouver l’état des stocks au même endroit.",
      "The React interface uses an Express API. Staff can track sales and purchases, look up payments and check stock levels in one place.",
      "L’interfaccia React usa un’API Express. Il personale può seguire vendite e acquisti, consultare i pagamenti e controllare le scorte da un unico posto.",
    ),
    role: l(
      "J’ai développé l’ensemble du back-end et conçu la base MongoDB. J’ai créé les API REST, mis en place l’authentification JWT et les droits par rôle, puis écrit des tests d’intégration avec Jest et Supertest.",
      "I built the back end and designed the MongoDB database. I wrote the REST APIs, implemented JWT authentication and role permissions, and added integration tests in Jest and Supertest.",
      "Ho sviluppato il back-end e progettato il database MongoDB. Ho realizzato le API REST, l’autenticazione JWT e i permessi per ruolo, e scritto test di integrazione con Jest e Supertest.",
    ),
    result: l(
      "La capture montre le tableau de bord de la version locale, avec des commandes, des livraisons et des factures fictives.",
      "The screenshot shows the local dashboard with fictional orders, deliveries and invoices.",
      "La schermata mostra il pannello della versione locale con ordini, consegne e fatture fittizi.",
    ),
    stack: ["Node.js", "Express", "MongoDB", "Jest", "Supertest", "React"],
    image: "erp",
    alt: l(
      "Tableau de bord Designet ERP avec des données fictives de ventes, de livraisons et de stock",
      "Designet ERP dashboard with synthetic sales, delivery, and stock data",
      "Pannello Designet ERP con dati fittizi su vendite, consegne e scorte",
    ),
    links: [
      {
        label: copy.backend,
        url: "https://github.com/Arfaoumo/ERP_Backend/tree/demo-locale",
      },
      {
        label: copy.frontend,
        url: "https://github.com/Arfaoumo/ERP_Frontend/tree/demo-locale",
      },
      {
        label: l(
          "Tests d’intégration",
          "Integration tests",
          "Test di integrazione",
        ),
        url: "https://github.com/Arfaoumo/ERP_Backend/blob/master/test/api.test.js",
      },
    ],
  },
  {
    id: "bioma",
    title: "Bioma",
    status: "ready",
    composition: "software",
    context: l(
      "Projet universitaire en équipe",
      "University team project",
      "Progetto universitario di gruppo",
    ),
    summary: l(
      "Explorer des espèces réelles et leurs zones d’observation sur un globe.",
      "Explore real species and their observation sites on a globe.",
      "Esplorare specie reali e i loro luoghi di osservazione su un globo.",
    ),
    implementation: l(
      "L’interface Blazor communique avec une API ASP.NET Core. Un service Python prépare les données de biodiversité utilisées dans la collection et sur le globe.",
      "The Blazor interface talks to an ASP.NET Core API. A Python service prepares the biodiversity data used in the collection and on the globe.",
      "L’interfaccia Blazor comunica con un’API ASP.NET Core. Un servizio Python prepara i dati sulla biodiversità usati nella collezione e sul globo.",
    ),
    role: l(
      "Je travaille sur le back-end en C#, la base PostgreSQL et les API utilisées par l’interface Blazor pour consulter et mettre à jour les données.",
      "I work on the C# back end, the PostgreSQL database and the APIs that the Blazor interface uses to read and update data.",
      "Lavoro sul back-end in C#, sul database PostgreSQL e sulle API che l’interfaccia Blazor usa per leggere e aggiornare i dati.",
    ),
    stack: ["C#", "ASP.NET Core", "Blazor", "Python", "PostgreSQL"],
    image: "bioma",
    alt: l(
      "Écran du refuge de Bioma avec les cartes et la collection d’espèces",
      "Bioma’s refuge screen with cards and its species collection",
      "Schermata del rifugio di Bioma con le carte e la collezione di specie",
    ),
    links: [
      {
        label: l(
          "Dépôt du projet",
          "Project repository",
          "Repository del progetto",
        ),
        url: "https://github.com/IanBoultchynski/Bioma",
      },
    ],
  },
  {
    id: "lumora",
    title: "Lumora",
    status: "ready",
    composition: "lumora",
    context: copy.ongoing,
    summary: l(
      "Un jeu d’aventure à plusieurs sur un seul appareil. À son tour, chaque joueur dicte ou saisit son action.",
      "A multiplayer adventure on one device. On each turn, a player speaks or types their action.",
      "Un’avventura per più giocatori su un solo dispositivo. A ogni turno, chi gioca detta o scrive la propria azione.",
    ),
    implementation: l(
      "Le joueur peut relire sa transcription avant de l’envoyer. Le serveur utilise Gemini pour raconter la suite, puis renvoie à l’interface l’état de la partie, dont la santé, l’inventaire et l’ordre des tours.",
      "Players can review the transcript before sending it. The server uses Gemini to continue the story, then returns the game state, including health, inventory and turn order.",
      "Chi gioca può rileggere la trascrizione prima di inviarla. Il server usa Gemini per continuare il racconto e restituisce lo stato della partita, con salute, inventario e ordine dei turni.",
    ),
    role: l(
      "Je développe le jeu en équipe. Je travaille sur l’interface React, le serveur Express, la sauvegarde des parties dans Supabase et l’intégration des commandes vocales.",
      "I build the game as part of a team. I work on the React interface, the Express server, game saves in Supabase and voice input.",
      "Sviluppo il gioco in gruppo. Lavoro sull’interfaccia React, sul server Express, sui salvataggi in Supabase e sui comandi vocali.",
    ),
    stack: ["React", "Node.js", "Express", "Supabase", "Capacitor", "Tauri"],
    links: [
      {
        label: copy.showcase,
        url: "https://github.com/Arfaoumo/Lumora-Showcase",
      },
    ],
  },
  {
    id: "cubebike",
    title: "CubeBike",
    status: "ready",
    composition: "cube",
    context: l(
      "Projet universitaire, application web",
      "University project, web application",
      "Progetto universitario, applicazione web",
    ),
    summary: l(
      "Une boutique de vélos et d’accessoires réalisée en équipe en BUT Informatique.",
      "A bicycle and accessories shop built as a computer science team project.",
      "Un negozio di biciclette e accessori realizzato in gruppo durante gli studi di informatica.",
    ),
    implementation: l(
      "La première version utilise Laravel et PostgreSQL. La version Vue.js permet de parcourir les gammes, de filtrer les articles et d’ouvrir les fiches produit. La capture montre le catalogue local et ses articles d’exemple.",
      "The first version uses Laravel and PostgreSQL. In the Vue.js version, visitors can browse ranges, filter items and open product pages. The screenshot shows the local catalogue with sample products.",
      "La prima versione usa Laravel e PostgreSQL. Con Vue.js si possono esplorare le gamme, filtrare gli articoli e aprire le schede prodotto. La schermata mostra il catalogo locale con prodotti di esempio.",
    ),
    stack: ["Vue.js", "Laravel", "PHP", "PostgreSQL", "JavaScript"],
    image: "cube",
    alt: l(
      "Catalogue CubeBike en Vue.js, avec les filtres et trois vélos de démonstration",
      "CubeBike Vue.js catalogue showing filters and three sample bikes",
      "Catalogo CubeBike in Vue.js con filtri e tre biciclette di esempio",
    ),
    links: [
      {
        label: l("Version Vue.js", "Vue.js version", "Versione Vue.js"),
        url: "https://github.com/VicDD1/cube-app/tree/corrections-cubebike",
      },
      {
        label: l("Version Laravel", "Laravel version", "Versione Laravel"),
        url: "https://github.com/Maelbs/s335-cube/tree/corrections-cubebike",
      },
    ],
  },
];
export const experiences = [
  {
    year: "2021–2024",
    title: l(
      "Bac STI2D, SIN",
      "Baccalaureate, STI2D / SIN",
      "Baccalauréat, STI2D / SIN",
    ),
    place: l(
      "Lycée Louis Lachenal, Argonay",
      "Lycée Louis Lachenal, Argonay",
      "Lycée Louis Lachenal, Argonay",
    ),
    text: l(
      "Systèmes d’information et numérique. Baccalauréat obtenu avec mention.",
      "Information and digital systems. Baccalaureate awarded with honours.",
      "Sistemi informativi e digitali. Baccalauréat conseguito con menzione.",
    ),
  },
  {
    year: "2023–2024",
    title: copy.olympiad,
    place: l(
      "1er régional, 26e à Paris",
      "1st regionally, 26th in Paris",
      "1° regionale, 26° a Parigi",
    ),
    text: l(
      "J’ai développé la partie serveur en PHP et structuré les données en JSON pour un prototype de suivi des séances de biathlon.",
      "I wrote the PHP back end and structured the JSON data for a prototype that tracks biathlon sessions.",
      "Ho sviluppato il back-end in PHP e strutturato i dati in JSON per un prototipo di monitoraggio delle sessioni di biathlon.",
    ),
    link: {
      label: l(
        "Dépôt App biathlon",
        "App biathlon repository",
        "Repository App biathlon",
      ),
      url: "https://github.com/Arfaoumo/App-biathlon",
    },
  },
  {
    year: "2024-2027",
    title: l("BUT Informatique", "BUT, Computer science", "BUT, Informatica"),
    place: l(
      "IUT Annecy, formation initiale",
      "IUT Annecy, full-time degree",
      "IUT Annecy, corso a tempo pieno",
    ),
    text: l(
      "Parcours A : réalisation d’applications. Troisième année en 2026 ; fin de formation prévue en 2027.",
      "Pathway A: application development. Third year in 2026; expected completion in 2027.",
      "Percorso A: sviluppo di applicazioni. Terzo anno nel 2026; conclusione prevista nel 2027.",
    ),
  },
  {
    year: "2026",
    title: copy.professional,
    place: l(
      "Designet Web Agency, avril–juin",
      "Designet Web Agency, April–June",
      "Designet Web Agency, aprile–giugno",
    ),
    text: l(
      "Développement du back-end d’un ERP, de la base MongoDB aux API REST et à leurs tests d’intégration.",
      "Built the back end of an ERP, from the MongoDB database to the REST APIs and integration tests.",
      "Sviluppo del back-end di un gestionale, dal database MongoDB alle API REST e ai test di integrazione.",
    ),
  },
];
export const technologies = [
  "C#",
  "ASP.NET Core",
  "React",
  "Vue.js",
  "JavaScript",
  "Node.js",
  "Express",
  "Python",
  "PHP",
  "PostgreSQL",
  "SQL",
  "MongoDB",
  "Git",
  "Blazor",
  "Capacitor",
  "Tauri",
];
export const skills = [
  {
    title: l("Interfaces web", "Web interfaces", "Interfacce web"),
    text: l(
      "Blazor, React et Vue.js",
      "Blazor, React and Vue.js",
      "Blazor, React e Vue.js",
    ),
  },
  {
    title: l("Serveur et accès", "Server and access", "Server e accessi"),
    text: l(
      "API REST, JWT, permissions par rôles",
      "REST APIs, JWT, role-based permissions",
      "API REST, JWT, permessi per ruoli",
    ),
  },
  {
    title: l("Bases et validation", "Databases and testing", "Database e test"),
    text: l(
      "PostgreSQL, MongoDB, tests avec Jest et Supertest",
      "PostgreSQL, MongoDB, tests with Jest and Supertest",
      "PostgreSQL, MongoDB, test con Jest e Supertest",
    ),
  },
];
