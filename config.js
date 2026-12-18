/* ==========================================================================
   CONFIGURATION DU PORTFOLIO
   --------------------------------------------------------------------------
   C'est le SEUL fichier à modifier pour personnaliser le site.
   Remplacez les valeurs entre crochets [ ... ] par vos informations.
   Tant qu'une valeur reste entre crochets (ou vide), le site n'affiche
   aucun lien pour elle : aucun lien inventé n'est jamais généré.
   ========================================================================== */

window.PORTFOLIO_CONFIG = {
  /* ---------- Identité ---------- */
  pseudo: "[TON PSEUDO]",
  role: "Web Developer",
  tagline:
    "Je suis développeur web passionné par la création de sites modernes, performants et intuitifs.",

  /* ---------- Contact ----------
     discord : votre nom d'utilisateur Discord (ex. "monpseudo")
     github  : votre nom d'utilisateur GitHub, SANS l'URL (ex. "monpseudo")
     email   : votre adresse email (ex. "moi@exemple.com")                */
  contact: {
    discord: "[TON DISCORD]",
    github: "[TON GITHUB]",
    email: "[TON EMAIL]",
  },

  /* ---------- À propos ----------
     Ajustez ces paragraphes pour qu'ils reflètent exactement votre parcours. */
  about: {
    paragraphs: [
      "Je conçois des interfaces web avec une idée simple : un site doit être agréable à utiliser, rapide à charger et facile à faire évoluer. J'accorde autant d'importance à la qualité du code qu'au rendu visuel.",
      "Le développement web me plaît parce qu'il réunit logique et création : structurer une page, rendre une interface fluide sur tous les écrans, résoudre un problème concret pour une communauté.",
      "Rejoindre l'équipe de développement de ce serveur, c'est l'occasion de mettre ces compétences au service d'un projet utilisé par de nombreux membres, de travailler avec d'autres développeurs et de continuer à progresser à leurs côtés.",
    ],
    values: [
      {
        title: "Code lisible",
        text: "Un code clair, commenté quand c'est utile, que l'équipe peut relire et reprendre facilement.",
      },
      {
        title: "Travail en équipe",
        text: "Communication régulière, écoute des retours et respect des conventions du projet.",
      },
      {
        title: "Envie de progresser",
        text: "Curiosité pour les bonnes pratiques et les nouveaux outils, et plaisir d'apprendre des autres.",
      },
    ],
  },

  /* ---------- Compétences ----------
     level : laissez null tant que vous n'avez pas choisi votre niveau.
             Valeurs possibles : "debutant", "intermediaire", "avance".
     Ajoutez, retirez ou réordonnez librement les entrées.
     icon  : code | layers | braces | type | grid | server | devices | git  */
  skills: [
    { name: "HTML5", icon: "code", level: null, description: "Structure sémantique des pages, accessibilité et balises SEO." },
    { name: "CSS3", icon: "layers", level: null, description: "Mise en page Flexbox et Grid, animations et variables CSS." },
    { name: "JavaScript", icon: "braces", level: null, description: "Interactivité, manipulation du DOM et appels d'API." },
    { name: "TypeScript", icon: "type", level: null, description: "Typage statique pour un code plus fiable et maintenable." },
    { name: "React", icon: "grid", level: null, description: "Interfaces découpées en composants réutilisables." },
    { name: "Node.js", icon: "server", level: null, description: "JavaScript côté serveur : API, scripts et outils." },
    { name: "Responsive Design", icon: "devices", level: null, description: "Interfaces adaptées au mobile, à la tablette et au PC." },
    { name: "Git et GitHub", icon: "git", level: null, description: "Versionnage, branches, pull requests et collaboration." },
  ],

  /* ---------- Projets ----------
     demo      : true = projet de démonstration (un badge l'indique clairement)
     url       : page du projet (les démos sont incluses dans /demos)
     sourceUrl : lien vers le code source (laissez "" si vous n'en avez pas)
     Pour ajouter un vrai projet : demo: false, et son URL réelle.        */
  projects: [
    {
      title: "Site vitrine",
      description:
        "Site d'un studio de céramique fictif : présentation, services, galerie et horaires, avec navigation mobile.",
      tech: ["HTML5", "CSS3", "JavaScript"],
      preview: "assets/img/previews/vitrine.svg",
      url: "demos/site-vitrine.html",
      sourceUrl: "",
      demo: true,
    },
    {
      title: "Landing page",
      description:
        "Page de lancement d'une application fictive : tarifs mensuels/annuels, FAQ et formulaire validé côté client.",
      tech: ["HTML5", "CSS3", "JavaScript"],
      preview: "assets/img/previews/landing.svg",
      url: "demos/landing.html",
      sourceUrl: "",
      demo: true,
    },
    {
      title: "Dashboard",
      description:
        "Tableau de bord analytique avec données générées : indicateurs, graphiques dessinés en Canvas et tableau triable.",
      tech: ["HTML5", "CSS3", "JavaScript", "Canvas"],
      preview: "assets/img/previews/dashboard.svg",
      url: "demos/dashboard.html",
      sourceUrl: "",
      demo: true,
    },
    {
      title: "Site communautaire Discord",
      description:
        "Site d'un serveur Discord fictif : salons, événements filtrables, équipe de modération et règlement.",
      tech: ["HTML5", "CSS3", "JavaScript"],
      preview: "assets/img/previews/discord.svg",
      url: "demos/discord-community.html",
      sourceUrl: "",
      demo: true,
    },
  ],
};
