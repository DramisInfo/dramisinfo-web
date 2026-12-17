export const languages = {
  fr: 'Français',
  en: 'English',
} as const;

export type Lang = keyof typeof languages;
export const defaultLang: Lang = 'fr';

/** Coordonnées — identiques dans toutes les langues. */
export const coords = {
  phone: '',
  phoneHref: '',
  emailUser: 'fsimard',
  emailDomain: 'dramisinfo.com',
  city: "L'Assomption, Québec",
  linkedin: 'https://www.linkedin.com/in/frederic-morais-simard-a334796/',
} as const;

/**
 * Mesure d'audience — Google Analytics 4, chargé seulement après consentement (Loi 25).
 * Vide : ni script ni bandeau. L'identifiant G-… est public (il paraît dans le HTML).
 */
export const analytics = {
  gaId: 'G-Z1H8ZT67FH',
} as const;

export const ui = {
  /* ------------------------------------------------------------------ FR */
  fr: {
    meta: {
      title: 'Frédéric Morais-Simard — DramisInfo',
      description:
        "Architecte de systèmes depuis vingt-cinq ans. Ce que j'apprends en faisant construire des plateformes par des équipes d'agents d'IA : les méthodes, les échecs et les chiffres.",
    },

    nav: { about: 'À propos', cta: 'Me joindre', menu: 'Menu', close: 'Fermer', top: 'Haut de page' },
    hero: {
      role: 'Architecte de systèmes',
      lead: 'Je bâtis des plateformes depuis 25 ans. Aujourd’hui, je dirige une équipe d’agents d’IA. Ici, je raconte ce qui fonctionne, ce qui casse et ce que j’en apprends.',
      read: 'Lire le blogue',
      alt: 'Reconstitution de mon bureau au sous-sol, avec six écrans et Agent-Graph sur le moniteur près de la webcam.',
    },
    profile: {
      title: 'Mon parcours',
      career:
        'J’ai commencé comme développeur en 2002. Aujourd’hui, je conçois des plateformes pour de grandes organisations.',
      lab: 'Depuis 2024, j’expérimente chez moi, dans une pièce sans fenêtre au sous-sol. J’ai même imprimé en 3D le support des trois mini-PC de mon cluster Proxmox.',
      alt: 'Reconstitution du support bleu imprimé en 3D et de ses trois mini-PC.',
      link: 'Mon parcours sur LinkedIn',
    },
    contact: {
      title: 'On en discute ?',
      lead: 'Vous aussi, vous travaillez avec des agents ? J’aimerais savoir ce que vous leur confiez et ce que vous gardez en main.',
      email: 'M’écrire',
    },

    blog: {
      nav: 'Blogue',
      featured: 'À la une',
      contents: 'Dans cet article',
      summary: 'Sommaire',
      related: 'À lire aussi',
      enlarge: 'Agrandir l’image',
      draft: 'Brouillon',
      title: 'Notes de terrain',
      lead: "Ce que j'apprends en faisant construire du logiciel par des agents d'IA : les méthodes, les échecs et les chiffres, sans prétendre que tout fonctionne du premier coup.",
      metaTitle: 'Notes de terrain — DramisInfo',
      metaDescription:
        "Articles sur le développement logiciel par des équipes d'agents d'IA, la gouvernance qui le rend fiable, et ce que vingt-cinq ans d'architecture d'entreprise apprennent.",
      empty: "Le premier article s'en vient.",
      backToList: 'Tous les articles',
      updated: 'Mis à jour le',
      readingTime: 'min de lecture',
      rss: 'Fil RSS',
      // Chemin de lecture : l'ordre de parution n'est pas l'ordre du récit.
      // Le laboratoire précède Agent Bus dans le temps réel du travail, alors
      // qu'il paraît après. Vide = aucun encadré affiché.
      startHereId: 'un-probleme-que-personne-navait-encore',
      startHere: 'Si vous arrivez ici pour la première fois, commencez par celui-ci :',
    },

    consent: {
      label: 'Témoins de mesure',
      text: "Ce site aimerait compter ses visites avec Google Analytics. Rien n'est déposé sur votre appareil sans votre accord.",
      accept: 'Accepter',
      refuse: 'Refuser',
      manage: 'Témoins',
    },
  },

  /* ------------------------------------------------------------------ EN */
  en: {
    meta: {
      title: 'Frédéric Morais-Simard — DramisInfo',
      description:
        'Systems architect for twenty-five years. What I learn having whole platforms built by teams of AI agents: the methods, the failures and the numbers.',
    },

    nav: { about: 'About', cta: 'Get in touch', menu: 'Menu', close: 'Close', top: 'Back to top' },
    hero: {
      role: 'Systems architect',
      lead: 'I’ve been building platforms for 25 years. Today I lead a team of AI agents. This is where I share what works, what breaks and what I learn along the way.',
      read: 'Read the blog',
      alt: 'Reconstruction of my basement office with six screens and Agent-Graph on the monitor next to the webcam.',
    },
    profile: {
      title: 'My background',
      career: 'I started out as a developer in 2002. Today I design platforms for large organizations.',
      lab: 'Since 2024, I’ve been running experiments in a windowless room in my basement. I even 3D-printed the rack for the three mini PCs in my Proxmox cluster.',
      alt: 'Reconstruction of my blue 3D-printed rack and its three mini PCs.',
      link: 'My profile on LinkedIn',
    },
    contact: {
      title: 'Let’s talk',
      lead: 'Working with agents too? I’d love to hear what you delegate to them and which decisions you keep for yourself.',
      email: 'Email me',
    },

    blog: {
      nav: 'Blog',
      featured: 'Featured',
      contents: 'In this article',
      summary: 'Contents',
      related: 'Read next',
      enlarge: 'Enlarge image',
      draft: 'Draft',
      title: 'Field notes',
      lead: 'What I learn having software built by AI agents: the methods, the failures and the numbers, without pretending everything works on the first try.',
      metaTitle: 'Field notes — DramisInfo',
      metaDescription:
        'Articles on software built by teams of AI agents, the governance that makes it reliable, and what twenty-five years of enterprise architecture teaches.',
      empty: 'My articles are currently available in French.',
      backToList: 'All articles',
      updated: 'Updated',
      readingTime: 'min read',
      rss: 'RSS feed',
      startHereId: '',
      startHere: 'New here? Start with this one:',
    },

    consent: {
      label: 'Analytics cookies',
      text: 'This site would like to count its visits with Google Analytics. Nothing is stored on your device without your consent.',
      accept: 'Accept',
      refuse: 'Decline',
      manage: 'Cookies',
    },
  },
} as const;
