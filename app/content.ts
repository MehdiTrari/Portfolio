import {
  BackpackIcon, StackIcon, ColorWheelIcon, DashboardIcon, DiscordLogoIcon, GearIcon,
  GlobeIcon, LockClosedIcon, PersonIcon, ReaderIcon, RocketIcon, LayersIcon, MagicWandIcon,
} from "@radix-ui/react-icons";
import { profile } from "./profile";

export type Locale = "fr" | "en";

// Keep both dictionaries in sync: TypeScript checks their shared structure.
const fr = {
  nav: { profile: "Profil", skills: "Compétences", projects: "Projets", contact: "Contact" },
  a11y: {
    top: "Retour en haut", navigation: "Navigation principale",
    lightTheme: "Activer le thème clair", darkTheme: "Activer le thème nuit",
    copyEmail: "Copier l’adresse mail", emailCopied: "Adresse mail copiée",
    copyError: "Copie indisponible : sélectionne l’adresse mail pour la copier.",
    copyPhone: "Copier le numéro de téléphone", phoneCopied: "Numéro de téléphone copié",
    copyPhoneError: "Copie indisponible : sélectionne le numéro de téléphone pour le copier.",
    visual: "Synthèse visuelle du profil", portrait: "Portrait de Mehdi Trari",
    topics: "Notions de cybersécurité abordées", projectNavigation: "Navigation des projets",
    previous: "Projet précédent", next: "Projet suivant", carousel: "carrousel",
    chooseProject: "Choisir un projet", of: "sur", repo: "Voir le dépôt GitHub de",
    video: "Voir la vidéo YouTube de", site: "Voir le site de", call: "Appeler Mehdi Trari",
    enlargeImage: "Agrandir la capture de", preview: "Agrandir", closeImage: "Fermer la capture",
    openImage: "Ouvrir l’image", projectScreenshot: "Capture du projet",
    imageNavigation: "Captures de", previousImage: "Capture précédente", nextImage: "Capture suivante", image: "Capture",
  },
  hero: {
    role: "Développeur full-stack",
    title: "Orienté back-end PHP/Symfony, avec une sensibilité AppSec.",
    intro: "Diplômé du Master Cyber de l’Université Catholique de Lille, je recherche un emploi en développement PHP/Symfony ou full-stack après la fin de mon alternance à la CNAM. Je suis également ouvert aux missions freelance.",
    projects: "Voir mes projets", contact: "Me contacter", status: "Emploi & missions freelance",
    summary: "Développeur full-stack orienté back-end PHP/Symfony et sécurité applicative.",
    age: `${profile.age} ans`, location: profile.location,
    mainStack: "socle principal", experience: "3 ans", experienceDetail: "stage + alternances",
    degree: "Master Cyber obtenu",
  },
  about: {
    title: "Un profil full-stack avec un socle back-end net.",
    paragraphs: [
      `À ${profile.age} ans, je suis diplômé du ${profile.education} de l’Université Catholique de Lille (${profile.educationPeriod}). Je recherche un poste de développeur PHP/Symfony, back-end ou full-stack et je suis également ouvert aux missions freelance.`,
      "De septembre 2024 à septembre 2026, j’ai travaillé à la CNAM (Assurance Maladie), à Valenciennes, comme assistant projet et développeur Symfony/PHP en alternance : applications intranet de gestion, conception back-end, contribution front-end et maintenance corrective et évolutive.",
      "Chez sweeek (2023–2024), en alternance full-stack Symfony et Angular, j’ai utilisé régulièrement Docker, travaillé avec GitLab CI/CD et automatisé les releases. J’ai également été amené à intervenir sur Kubernetes. Mon stage chez Falk Esport (2023), avec Laravel, a complété cette expérience en développement web.",
    ],
  },
  skillsTitle: "Ce que je peux apporter à une équipe technique.",
  skillGroups: [
    { title: "Back-end", icon: StackIcon, items: ["PHP", "Symfony", "Laravel", "Doctrine ORM", "Node.js (projets)", "Java / Spring (projet personnel)", "C# / .NET (projet académique)"] },
    { title: "Front-end", icon: ColorWheelIcon, items: ["Angular", "Vue.js", "React / Next.js (portfolio)", "TypeScript", "JavaScript", "Twig", "Tailwind CSS", "Blazor (projet académique)"] },
    { title: "Tests & qualité", icon: GearIcon, items: ["Panther", "Playwright", "xUnit", "PHPUnit", "tests E2E", "maintenance évolutive"] },
    { title: "Systèmes & DevOps", icon: RocketIcon, items: ["Linux / Ubuntu", "Bash", "Git", "GitLab CI/CD", "GitHub Actions", "Docker / Compose", "automatisation des releases", "Kubernetes (première expérience)", "AWS (notions)"] },
    { title: "Cybersécurité", icon: LockClosedIcon, items: ["Master Cyber obtenu", "CSNA Stormshield", "AppSec", "CTF", "OWASP", "contrôle d’accès", "sécurité API"] },
    { title: "Projet & langues", icon: ReaderIcon, items: ["Jira", "méthodes agiles", "applications métier", "travail d’équipe", "français natif", "anglais B2"] },
    { title: "Données & API", icon: LayersIcon, items: ["SQL", "PostgreSQL", "MySQL", "SQL Server (projet académique)", "API REST", "Mercure", "Keycloak / OIDC (projet académique)"] },
    { title: "Python & outils IA", icon: MagicWandIcon, items: ["Python (études et projets)", "Pygame", "CamemBERT (DevSpot)", "GitHub Copilot", "Codex", "Claude Code"] },
  ],
  cyber: {
    kicker: "Cybersécurité & AppSec", title: "Une culture cyber au service du développement.",
    paragraphs: [
      "Mon Master Cyber, obtenu à l’Université Catholique de Lille, m’a permis de développer une culture cybersécurité à travers des CTF, des labs pratiques et des mises en situation en environnement contrôlé, notamment sur l’Airbus CyberRange avec Exegol et un VPN sous Linux. Mon parcours comprend également la certification CSNA Stormshield.",
      "Ces expériences m’aident à comprendre la logique d’un attaquant et à intégrer cette vision dans mes développements : validation des entrées, contrôle d’accès, gestion des rôles, protection des données sensibles, sécurisation des API et bonnes pratiques OWASP.",
    ],
    topics: ["CTF", "Airbus CyberRange", "Exegol", "VPN Linux", "injections", "XSS", "contrôle d’accès", "reconnaissance", "énumération de services", "élévation de privilèges", "pivot réseau", "segmentation réseau", "sécurité des API", "OWASP"],
  },
  projectsKicker: "Sélection", projectsTitle: "Projets phares",
  projects: [
    {
      title: "Roaming Lille", type: "Plateforme client", icon: GlobeIcon,
      images: [
        { src: "/images/projects/roaming-lille.webp", preview: "/images/projects/roaming-lille.webp", width: 1600, height: 786, background: "#f8f4ec", alt: "Accueil de Roaming Lille : logements meublés et recherche de séjours dans la métropole lilloise." },
        { src: "/images/projects/roaming-lille-logements.webp", preview: "/images/projects/roaming-lille-logements.webp", width: 1600, height: 787, background: "#f8f4ec", alt: "Roaming Lille : carrousel des logements avec la maison de Douai." },
        { src: "/images/projects/roaming-lille-avis.webp", preview: "/images/projects/roaming-lille-avis.webp", width: 1600, height: 786, background: "#f8f4ec", alt: "Roaming Lille : avis des voyageurs et liens vers les logements concernés." },
      ],
      text: "Site professionnel mis en production pour une activité de location saisonnière à Lille, avec catalogue, recherche avancée, multilingue et formulaire de contact.",
      stack: ["PHP 8", "Symfony 8", "PostgreSQL", "Twig", "Bootstrap", "Docker", "GitHub Actions"],
      links: [{ href: "https://roaminglille.com/", type: "site" }],
    },
    {
      title: "DevSpot", type: "Matching recruteurs / devs", icon: PersonIcon,
      images: [
        { src: "/images/projects/devspot.webp", preview: "/images/projects/devspot.webp", width: 1185, height: 937, background: "#f7faff", alt: "DevSpot : offre de développeur Symfony et résultats du matching de candidats." },
        { src: "/images/projects/devspot-dashboard.webp", preview: "/images/projects/devspot-dashboard.webp", width: 1600, height: 787, background: "#f7faff", alt: "DevSpot : tableau de bord recruteur, statistiques et suivi des interactions avec les candidats." },
      ],
      text: "Application Symfony de mise en relation entre recruteurs et développeurs, avec profils, offres, messagerie temps réel Mercure et matching IA en langage naturel français via CamemBERT.",
      stack: ["Symfony 7", "PHP 8.3", "PostgreSQL", "Mercure", "Tailwind CSS", "Python ML", "CamemBERT", "CI/CD"],
      links: [{ href: "https://devspot.software/", type: "site" }, { href: "https://github.com/MehdiTrari/DevSpot", type: "repo" }],
    },
    {
      title: "Pizzeria O’Trari", type: "Site vitrine", icon: BackpackIcon,
      images: [
        { src: "/images/projects/otrari-pizza.webp", preview: "/images/projects/otrari-pizza.webp", width: 1600, height: 792, background: "#f4f1e8", alt: "Accueil de la pizzeria O’Trari avec un portrait de chef et le slogan Pizza pour tous." },
      ],
      text: "Site vitrine Symfony pour présenter une pizzeria et son catalogue, avec une structure MVC propre et une base évolutive.",
      stack: ["PHP 8", "Symfony 6", "Doctrine", "Twig", "Stimulus", "Docker Compose", "GitHub Actions"],
      links: [{ href: "https://otraripizza.me/", type: "site" }, { href: "https://github.com/MehdiTrari/PizzeriaSite", type: "repo" }],
    },
    {
      title: "Nexus Dashboard", type: "League of Legends", icon: DashboardIcon,
      images: [
        { src: "/images/projects/nexus-dashboard.webp", preview: "/images/projects/nexus-dashboard.webp", width: 1600, height: 756, background: "#06111e", alt: "Nexus Dashboard : accueil League of Legends, profil invocateur, encyclopédie et astuces communautaires." },
      ],
      text: "Application web distribuée en .NET Aspire pour consulter un wiki de champions, analyser un compte joueur via l’API Riot Games et gérer des astuces communautaires.",
      stack: [".NET 9", "Aspire", "Blazor", "SQL Server", "Riot Games API", "Keycloak", "Docker"],
      links: [{ href: "https://github.com/MehdiTrari/LoLProject", type: "repo" }, { href: "https://www.youtube.com/watch?v=0ujCTgUZrZI", type: "video" }],
    },
    {
      title: "CSO SoloQ Leaderboard Bot", type: "Bot Discord", icon: DiscordLogoIcon,
      images: [
        { src: "/images/projects/cso-bot.webp", preview: "/images/projects/cso-bot-preview.webp", width: 1216, height: 938, background: "#1b1b1f", alt: "Bot Discord CSO : boutons de gestion du compte Riot et classement SoloQ des joueurs." },
      ],
      text: "Bot Discord qui suit automatiquement le classement Solo/Duo des membres d’un serveur, avec leaderboard, commandes slash et panel interactif.",
      stack: ["Node.js", "JavaScript", "Discord.js", "Riot Games API"],
      links: [{ href: "https://github.com/MehdiTrari/BotDiscordCSO", type: "repo" }],
    },
  ],
  valuesKicker: "Valeur", valuesTitle: "Une progression cohérente entre développement, projet et sécurité.",
  values: [
    { title: "Applications métier", text: "Expérience sur des intranets, outils de gestion, fonctionnalités back-end et maintenance de code existant." },
    { title: "Back-end solide", text: "Orientation PHP/Symfony claire, avec une capacité à intervenir aussi sur le front, les tests et la livraison." },
    { title: "Culture cyber", text: "Master Cyber obtenu et certification CSNA Stormshield, avec une pratique des CTF, des labs et de la sécurité applicative." },
  ],
  contactTitle: "Un poste ou un projet freelance à me proposer ?",
  contactDescription: "Je recherche un emploi en développement PHP/Symfony ou full-stack. Vous avez un projet web ? Échangeons sur la création ou l’évolution de votre site, de votre application métier ou de vos API.",
};

const en: typeof fr = {
  nav: { profile: "About", skills: "Skills", projects: "Projects", contact: "Contact" },
  a11y: {
    top: "Back to top", navigation: "Main navigation", lightTheme: "Switch to light theme",
    darkTheme: "Switch to dark theme", copyEmail: "Copy email address", emailCopied: "Email address copied",
    copyError: "Copy unavailable: select the email address to copy it.",
    copyPhone: "Copy phone number", phoneCopied: "Phone number copied",
    copyPhoneError: "Copy unavailable: select the phone number to copy it.",
    visual: "Profile overview", portrait: "Portrait of Mehdi Trari", topics: "Cybersecurity topics covered",
    projectNavigation: "Project navigation", previous: "Previous project", next: "Next project",
    carousel: "carousel", chooseProject: "Choose a project", of: "of",
    repo: "View the GitHub repository for", video: "Watch the YouTube video for", site: "Visit the website for",
    call: "Call Mehdi Trari",
    enlargeImage: "Enlarge the screenshot of", preview: "Enlarge", closeImage: "Close screenshot",
    openImage: "Open image", projectScreenshot: "Project screenshot",
    imageNavigation: "Screenshots of", previousImage: "Previous screenshot", nextImage: "Next screenshot", image: "Screenshot",
  },
  hero: {
    role: "Full-stack developer", title: "Focused on PHP/Symfony back-end development, with an AppSec mindset.",
    intro: "With a Master’s degree in Cybersecurity from Université Catholique de Lille, I am looking for a PHP/Symfony or full-stack developer role after completing my apprenticeship at CNAM. I am also open to freelance projects.",
    projects: "Explore my projects", contact: "Get in touch", status: "Job opportunities & freelance",
    summary: "Full-stack developer focused on PHP/Symfony back-end development and application security.",
    age: `${profile.age} years old`, location: profile.location,
    mainStack: "core expertise", experience: "3 years", experienceDetail: "internship + apprenticeships",
    degree: "Master’s in Cybersecurity",
  },
  about: {
    title: "A full-stack profile with a strong back-end foundation.",
    paragraphs: [
      `I am ${profile.age} and hold a Master’s degree in Cybersecurity from ${profile.university} (${profile.educationPeriod}). I am looking for a PHP/Symfony, back-end or full-stack developer role and am also open to freelance projects.`,
      "From September 2024 to September 2026, I worked at CNAM (France’s national health insurance body) in Valenciennes as a project assistant and Symfony/PHP developer through an apprenticeship. My work covered business intranet applications, back-end development, front-end contributions and corrective and adaptive maintenance.",
      "During my full-stack apprenticeship at sweeek (2023–2024), using Symfony and Angular, I regularly worked with Docker and GitLab CI/CD and automated releases. I also gained hands-on experience with Kubernetes. My internship at Falk Esport (2023), using Laravel, added to this web development experience.",
    ],
  },
  skillsTitle: "What I can bring to a technical team.",
  skillGroups: [
    { ...fr.skillGroups[0], items: ["PHP", "Symfony", "Laravel", "Doctrine ORM", "Node.js (projects)", "Java / Spring (personal project)", "C# / .NET (academic project)"] },
    { ...fr.skillGroups[1], items: ["Angular", "Vue.js", "React / Next.js (portfolio)", "TypeScript", "JavaScript", "Twig", "Tailwind CSS", "Blazor (academic project)"] },
    { ...fr.skillGroups[2], title: "Testing & quality", items: ["Panther", "Playwright", "xUnit", "PHPUnit", "E2E testing", "adaptive maintenance"] },
    { ...fr.skillGroups[3], title: "Systems & DevOps", items: ["Linux / Ubuntu", "Bash", "Git", "GitLab CI/CD", "GitHub Actions", "Docker / Compose", "release automation", "Kubernetes (initial experience)", "AWS (fundamentals)"] },
    { ...fr.skillGroups[4], title: "Cybersecurity", items: ["Master’s in Cybersecurity", "CSNA Stormshield", "AppSec", "CTF", "OWASP", "access control", "API security"] },
    { ...fr.skillGroups[5], title: "Projects & languages", items: ["Jira", "agile methods", "business applications", "teamwork", "native French", "English B2"] },
    { ...fr.skillGroups[6], title: "Data & APIs", items: ["SQL", "PostgreSQL", "MySQL", "SQL Server (academic project)", "REST APIs", "Mercure", "Keycloak / OIDC (academic project)"] },
    { ...fr.skillGroups[7], title: "Python & AI tools", items: ["Python (studies and projects)", "Pygame", "CamemBERT (DevSpot)", "GitHub Copilot", "Codex", "Claude Code"] },
  ],
  cyber: {
    kicker: "Cybersecurity & AppSec", title: "A security mindset applied to development.",
    paragraphs: [
      "My Master’s in Cybersecurity at Université Catholique de Lille gave me practical security experience through CTFs, hands-on labs and controlled scenarios, including Airbus CyberRange with Exegol and a Linux VPN. My background also includes the CSNA Stormshield certification.",
      "These experiences help me understand an attacker’s approach and apply that perspective to development: input validation, access control, role management, sensitive data protection, API security and OWASP good practices.",
    ],
    topics: ["CTF", "Airbus CyberRange", "Exegol", "Linux VPN", "injection attacks", "XSS", "access control", "reconnaissance", "service enumeration", "privilege escalation", "network pivoting", "network segmentation", "API security", "OWASP"],
  },
  projectsKicker: "Selected work", projectsTitle: "Featured projects",
  projects: [
    { ...fr.projects[0], images: [{ ...fr.projects[0].images[0], alt: "Roaming Lille homepage: furnished properties and stay search in the Lille metropolitan area." }, { ...fr.projects[0].images[1], alt: "Roaming Lille: property carousel featuring the house in Douai." }, { ...fr.projects[0].images[2], alt: "Roaming Lille: guest reviews and links to the reviewed properties." }], type: "Client platform", text: "Production website for a short-term rental business in Lille, with a property catalogue, advanced search, multilingual content and a contact form." },
    { ...fr.projects[1], images: [{ ...fr.projects[1].images[0], alt: "DevSpot: Symfony developer job listing and candidate matching results." }, { ...fr.projects[1].images[1], alt: "DevSpot: recruiter dashboard, statistics and candidate interaction tracking." }], type: "Recruiter / developer matching", text: "Symfony application connecting recruiters and developers, with profiles, job listings, Mercure real-time messaging and AI matching in natural-language French using CamemBERT." },
    { ...fr.projects[2], images: [{ ...fr.projects[2].images[0], alt: "O’Trari pizzeria homepage with a chef portrait and the Pizza for everyone slogan." }], type: "Showcase website", text: "Symfony showcase website presenting a pizzeria and its menu, built on a clean MVC structure designed for future extensions." },
    { ...fr.projects[3], images: [{ ...fr.projects[3].images[0], alt: "Nexus Dashboard: League of Legends homepage, summoner profile, encyclopaedia and community tips." }], text: "Distributed web application built with .NET Aspire to browse a champion wiki, analyse a player account through the Riot Games API and manage community tips." },
    { ...fr.projects[4], images: [{ ...fr.projects[4].images[0], alt: "CSO Discord bot: Riot account controls and player SoloQ leaderboard." }], type: "Discord bot", text: "Discord bot that automatically tracks server members’ Solo/Duo rankings, with a leaderboard, slash commands and an interactive panel." },
  ],
  valuesKicker: "What I bring", valuesTitle: "Connecting development, project work and security.",
  values: [
    { title: "Business applications", text: "Experience with intranets, management tools, back-end features and maintenance of existing codebases." },
    { title: "Strong back-end skills", text: "A clear PHP/Symfony focus, with the ability to contribute to front-end development, testing and delivery." },
    { title: "Security awareness", text: "A completed Master’s in Cybersecurity and CSNA Stormshield certification, supported by CTFs, labs and application security practice." },
  ],
  contactTitle: "Have a job opportunity or a freelance project?",
  contactDescription: "I am looking for a PHP/Symfony or full-stack developer role. Have a web project in mind? Let’s discuss building or improving your website, business application or APIs.",
};

export const content = { fr, en };
