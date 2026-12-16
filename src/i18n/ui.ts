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

    nav: {
      items: [
        { label: 'Explorations', href: '#explorations' },
        { label: 'Parcours', href: '#profil' },
      ],
      cta: 'Me joindre',
      menu: 'Menu',
    },

    hero: {
      label: "L'Assomption · Québec",
      titleA: 'Vingt-cinq ans à bâtir des plateformes.',
      titleAccent: 'Aujourd’hui, des agents les construisent.',
      titleB: 'Je raconte ce que j’apprends.',
      lead: "Je suis architecte de systèmes. Depuis 2024, j'expérimente dans mon laboratoire ; depuis l'automne 2026, je fais construire une plateforme complète par une équipe d'agents d'IA. Ce site partage ce que ça m'apprend : ce qui fonctionne, ce qui casse, et les chiffres derrière.",
      ctaPrimary: 'Lire les écrits',
      ctaSecondary: 'Mon parcours',
      note: '',
      statLabel: 'Repères',
      stats: [
        { value: '25', unit: 'ans', caption: "en architecture de systèmes d'entreprise" },
        { value: '1 129', unit: 'changements', caption: "écrits par des agents et acceptés un par un, en deux mois" },
        { value: '2024', unit: '', caption: 'le début de mon laboratoire, qui se reconstruit seul depuis' },
      ],
    },

    explore: {
      num: '01',
      label: 'Explorations',
      title: "Ce que j'explore en ce moment",
      lead: 'Des questions concrètes, mises à l’épreuve sur de vrais projets plutôt qu’en théorie.',
      items: [
        {
          title: "Faire travailler une équipe d'agents",
          body: "Dix rôles, un coordonnateur, et des tests écrits avant le code par un agent qui ne voit pas l'implémentation. Ce qui tient quand on passe à des milliers de changements.",
        },
        {
          title: 'Écrire le pourquoi avant le code',
          body: "Un dossier de décisions, de risques et de feuille de route, lu par chaque agent avant chaque tâche. La différence entre un backlog cohérent et un backlog juste.",
        },
        {
          title: 'Garder les portes',
          body: "Ce qu'une personne garde pour elle quand tout le reste est délégué : ce qui mérite d'exister, le plan de chaque chantier, et chaque changement accepté.",
        },
        {
          title: "Des garde-fous dans l'outil",
          body: "Des règles appliquées par l'outillage plutôt que par des consignes : ce qu'un agent ne peut pas faire, au lieu de ce qu'il ne doit pas faire.",
        },
        {
          title: 'Un laboratoire qui se reconstruit seul',
          body: "Des serveurs maison qui se reconstruisent à partir d'un fichier, depuis 2024. Tout ce que j'écris ici y est essayé d'abord.",
        },
        {
          title: 'Mesurer ce qui compte',
          body: "Changements par semaine, délai, taux d'échec : des indicateurs de livraison visibles en continu, et des mesures contre la réalité plutôt que contre les tests.",
        },
      ],
    },

    latest: {
      num: '02',
      label: 'Écrits',
      title: 'Derniers écrits',
      lead: "Des notes de terrain, avec les échecs autant que les réussites.",
      all: 'Tous les écrits',
      empty: "Le premier article s'en vient.",
    },

    why: {
      num: '03',
      label: 'Ce qui a changé',
      title: "Écrire le code n'est plus le travail",
      lead: "Les agents ont rendu l'écriture du logiciel presque gratuite. Le travail s'est déplacé : en amont, savoir ce qui mérite d'exister ; en aval, être capable de le faire vivre.",
      figures: [
        { source: 'Août 2026', value: '16', unit: 'jours', caption: "pour faire bâtir une plateforme complète par des agents — puis l'arrêter, et en tirer une leçon" },
        { source: 'Décembre 2026', value: '135', unit: '/ semaine', caption: 'changements acceptés sur la plateforme actuelle, en moyenne sur quatre semaines' },
        { source: 'Décembre 2026', value: '1,8', unit: '%', caption: "d'échecs aux vérifications automatiques une fois les changements réunis" },
      ],
      figuresNote: "Chiffres tirés de mes propres projets. Ils montrent ce qui est devenu possible, pas une promesse.",
      points: [
        {
          title: "Ce qui ne change pas, c'est la rigueur",
          body: "Vingt-cinq ans à bâtir des plateformes d'entreprise m'ont appris ce qui casse en production, six mois après la livraison. Aller vite ne sert à rien si personne ne peut entretenir ce qu'on a livré.",
        },
        {
          title: "Ce qui change, c'est qui écrit le code",
          body: "Je ne l'écris plus ligne par ligne : je dirige des agents spécialisés qui rédigent, testent et vérifient le travail les uns des autres. Mon travail, c'est le cadre, le plan et les portes.",
        },
        {
          title: 'Ce que je partage',
          body: "Les méthodes, les échecs et les chiffres. Les détails de mes projets appartiennent à leurs propriétaires ; les leçons, elles, sont pour tout le monde.",
        },
      ],
    },

    profile: {
      num: '04',
      label: 'Parcours',
      title: 'Frédéric Morais-Simard',
      role: 'Architecte de systèmes · DramisInfo',
      paragraphs: [
        "Vingt-cinq ans en architecture de systèmes dans de grandes organisations : plateformes infonuagiques, gouvernance, et accélération de la livraison logicielle. J'ai passé ma carrière à faire livrer plus vite des équipes de plusieurs centaines de personnes.",
        "Depuis 2024, j'explore ce que l'intelligence artificielle change à la façon de construire du logiciel : d'abord dans mon laboratoire, puis en faisant bâtir des plateformes complètes par des équipes d'agents. J'écris ici ce que j'en retiens.",
        "Je vis à L'Assomption, au Québec.",
      ],
      pathLabel: 'Parcours',
      path: [
        { role: 'Architecte de plateforme sénior', org: 'Grande organisation privée', period: 'depuis 2020' },
        { role: 'Directeur de projets T.I.', org: 'Firme nationale de services aux régimes de retraite', period: '2019 – 2020' },
        { role: 'Conseiller principal T.I.', org: 'Firme nationale de services aux régimes de retraite', period: '2012 – 2019' },
        { role: 'Conseiller en T.I.', org: 'Firme mondiale de conseil en avantages sociaux', period: '2010 – 2012' },
        { role: 'Architecte et développeur principal', org: "Firme mondiale d'administration de régimes de retraite", period: '2002 – 2010' },
      ],
      pathNote: 'Le détail nominatif des employeurs est sur LinkedIn.',
      proofLabel: 'Vérifications',
      proof: [
        { title: 'AWS Solution Architect Associate', sub: '2024' },
        { title: 'Azure Administrator Associate', sub: '2022' },
        { title: 'Baccalauréat en informatique de génie', sub: 'Université Laval' },
        { title: "Prix d'architecte de l'année", sub: '2023' },
      ],
    },

    contact: {
      num: '05',
      label: 'Contact',
      title: 'Échanger',
      lead: "Je ne vends pas de services. Mais si un de ces écrits vous parle, ou si vous explorez les mêmes questions, j'aime en discuter.",
      linkedin: 'LinkedIn',
      linkedinNote: 'Le plus simple pour me joindre',
      email: 'Courriel',
    },

    blog: {
      num: '02',
      label: 'Écrits',
      slug: 'blogue',
      nav: 'Écrits',
      title: 'Notes de terrain',
      lead: "Ce que j'apprends en faisant construire du logiciel par des agents d'IA : les méthodes, les échecs et les chiffres, sans prétendre que tout fonctionne du premier coup.",
      metaTitle: 'Notes de terrain — DramisInfo',
      metaDescription: "Articles sur le développement logiciel par des équipes d'agents d'IA, la gouvernance qui le rend fiable, et ce que vingt-cinq ans d'architecture d'entreprise apprennent.",
      empty: "Le premier article s'en vient.",
      readMore: 'Lire',
      backToList: 'Tous les articles',
      published: 'Publié le',
      updated: 'Mis à jour le',
      readingTime: 'min de lecture',
      rss: 'Fil RSS',
      // Chemin de lecture : l'ordre de parution n'est pas l'ordre du récit.
      // Le laboratoire précède Agent Bus dans le temps réel du travail, alors
      // qu'il paraît après. Vide = aucun encadré affiché.
      startHereId: 'un-probleme-que-personne-navait-encore',
      startHere: 'Si vous arrivez ici pour la première fois, commencez par celui-ci :',
      footerCta: 'Tous les écrits',
    },

    footer: {
      tagline: "Notes de terrain d'un architecte de systèmes",
      rights: 'Tous droits réservés.',
      made: "Conçu et développé à L'Assomption",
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

    nav: {
      items: [
        { label: 'Explorations', href: '#explorations' },
        { label: 'Background', href: '#profil' },
      ],
      cta: 'Get in touch',
      menu: 'Menu',
    },

    hero: {
      label: "L'Assomption · Québec",
      titleA: 'Twenty-five years building platforms.',
      titleAccent: 'Today, agents build them.',
      titleB: 'I write down what I learn.',
      lead: "I am a systems architect. Since 2024 I have been experimenting in my home lab; since the fall of 2026, a team of AI agents has been building a whole platform for me. This site shares what that teaches me: what works, what breaks, and the numbers behind it.",
      ctaPrimary: 'Read the notes',
      ctaSecondary: 'My background',
      note: '',
      statLabel: 'Markers',
      stats: [
        { value: '25', unit: 'years', caption: 'in enterprise systems architecture' },
        { value: '1,129', unit: 'changes', caption: 'written by agents and accepted one by one, in two months' },
        { value: '2024', unit: '', caption: 'when my home lab started rebuilding itself' },
      ],
    },

    explore: {
      num: '01',
      label: 'Explorations',
      title: 'What I am exploring',
      lead: 'Concrete questions, put to the test on real projects rather than in theory.',
      items: [
        {
          title: 'Running a team of agents',
          body: 'Ten roles, a coordinator, and tests written before the code by an agent that never sees the implementation. What holds up at thousands of changes.',
        },
        {
          title: 'Writing the why before the code',
          body: 'A record of decisions, risks and roadmap, read by every agent before every task. The difference between a coherent backlog and a right one.',
        },
        {
          title: 'Keeping the gates',
          body: 'What one person keeps when everything else is delegated: what deserves to exist, the plan for each piece of work, and every change accepted.',
        },
        {
          title: 'Guardrails in the tools',
          body: 'Rules enforced by the tooling rather than by instructions: what an agent cannot do, instead of what it should not do.',
        },
        {
          title: 'A lab that rebuilds itself',
          body: 'Home servers that rebuild themselves from a file, since 2024. Everything I write here is tried there first.',
        },
        {
          title: 'Measuring what matters',
          body: 'Changes per week, lead time, failure rate: delivery metrics in plain sight, and measurements against reality rather than against the tests.',
        },
      ],
    },

    latest: {
      num: '02',
      label: 'Writing',
      title: 'Latest notes',
      lead: 'Field notes, with the failures as well as the successes.',
      all: 'All notes',
      empty: 'The first article is coming.',
    },

    why: {
      num: '03',
      label: 'What changed',
      title: 'Writing the code is no longer the job',
      lead: 'Agents made writing software nearly free. The work moved: upstream, knowing what deserves to exist; downstream, being able to keep it running.',
      figures: [
        { source: 'August 2026', value: '16', unit: 'days', caption: 'to have agents build a whole platform — then stop it, and learn from it' },
        { source: 'December 2026', value: '135', unit: '/ week', caption: 'changes accepted on the current platform, averaged over four weeks' },
        { source: 'December 2026', value: '1.8', unit: '%', caption: 'of automated checks failing once the changes are merged together' },
      ],
      figuresNote: 'Numbers from my own projects. They show what became possible, not a promise.',
      points: [
        {
          title: 'What does not change is the rigour',
          body: 'Twenty-five years building enterprise platforms taught me what breaks in production, six months after delivery. Going fast is useless if nobody can maintain what was shipped.',
        },
        {
          title: 'What changes is who writes the code',
          body: 'I no longer write it line by line: I direct specialised agents that write, test and check each other’s work. My job is the frame, the plan and the gates.',
        },
        {
          title: 'What I share',
          body: 'The methods, the failures and the numbers. The details of my projects belong to their owners; the lessons are for everyone.',
        },
      ],
    },

    profile: {
      num: '04',
      label: 'Background',
      title: 'Frédéric Morais-Simard',
      role: 'Systems architect · DramisInfo',
      paragraphs: [
        'Twenty-five years in systems architecture inside large organizations: cloud platforms, governance, and accelerating software delivery. I spent my career helping teams of several hundred people ship faster.',
        'Since 2024 I have been exploring what artificial intelligence changes in how software gets built: first in my home lab, then by having whole platforms built by teams of agents. I write down here what I take from it.',
        "I live in L'Assomption, Québec.",
      ],
      pathLabel: 'Path',
      path: [
        { role: 'Senior platform architect', org: 'Large private organization', period: 'since 2020' },
        { role: 'IT project director', org: 'National pension services firm', period: '2019 – 2020' },
        { role: 'Senior IT consultant', org: 'National pension services firm', period: '2012 – 2019' },
        { role: 'IT consultant', org: 'Global benefits consulting firm', period: '2010 – 2012' },
        { role: 'Lead architect and developer', org: 'Global pension administration firm', period: '2002 – 2010' },
      ],
      pathNote: 'Named employers are listed on LinkedIn.',
      proofLabel: 'Credentials',
      proof: [
        { title: 'AWS Solution Architect Associate', sub: '2024' },
        { title: 'Azure Administrator Associate', sub: '2022' },
        { title: 'B.Sc. Computer Engineering', sub: 'Université Laval' },
        { title: 'Architect of the year', sub: '2023' },
      ],
    },

    contact: {
      num: '05',
      label: 'Contact',
      title: 'Let’s talk',
      lead: 'I do not sell services. But if one of these notes speaks to you, or if you are exploring the same questions, I enjoy comparing notes.',
      linkedin: 'LinkedIn',
      linkedinNote: 'The easiest way to reach me',
      email: 'Email',
    },

    blog: {
      num: '02',
      label: 'Writing',
      slug: 'blog',
      nav: 'Writing',
      title: 'Field notes',
      lead: 'What I learn having software built by AI agents: the methods, the failures and the numbers, without pretending everything works on the first try.',
      metaTitle: 'Field notes — DramisInfo',
      metaDescription: 'Articles on software built by teams of AI agents, the governance that makes it reliable, and what twenty-five years of enterprise architecture teaches.',
      empty: 'The first article is coming.',
      readMore: 'Read',
      backToList: 'All articles',
      published: 'Published',
      updated: 'Updated',
      readingTime: 'min read',
      rss: 'RSS feed',
      startHereId: '',
      startHere: 'New here? Start with this one:',
      footerCta: 'All notes',
    },

    footer: {
      tagline: 'Field notes from a systems architect',
      rights: 'All rights reserved.',
      made: "Designed and built in L'Assomption, Québec",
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
