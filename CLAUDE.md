# DramisInfo Web — site vitrine

Site public de **DramisInfo**, l'entreprise de **Frédéric Morais-Simard** (incorporée en juillet 2026).
Astro 5 · Tailwind 3 · TypeScript strict · hébergé sur **Netlify**, déploiement automatique sur push vers `main`.

---

## À qui ce site s'adresse

**Une vitrine d'expérience et un carnet de découvertes, pas une offre de services.**

Depuis décembre 2026, DramisInfo ne vend rien. Le site présente le parcours de Frédéric et
partage ce qu'il apprend en faisant construire du logiciel par des équipes d'agents d'IA : les
méthodes, les échecs et les chiffres.

Lecteur visé : **des pairs et des dirigeants** — gestionnaires TI, architectes, dirigeants
curieux de ce que l'IA change à la livraison logicielle. Le ton reste accessible, mais on peut
nommer les outils (agents, Jira, chaîne d'intégration) sans tout vulgariser.

### Ce que le site n'est plus

- Jusqu'en août 2026 : un CV pour agences de placement. Abandonné.
- D'août à décembre 2026 : une offre de systèmes sur mesure pour les PME (irritants, démarche à
  prix fixe, rencontre gratuite de 45 minutes, formulaire). **Abandonnée aussi.** Ne réintroduis
  ni appel à l'action commercial, ni prix, ni formulaire, ni promesse de livraison. Le contact
  se limite à LinkedIn et au courriel protégé.

### Règles de contenu

- **Accessible, sans jargon gratuit.** Un terme technique est permis s'il sert le propos ; les
  sigles de conférence (IDP, GitOps, DevSecOps, AIOps, ARB, chemins dorés) restent à éviter.
- **Partager, pas vendre.** Les écrits racontent ce qui a été essayé, ce qui a marché, ce qui a
  cassé, avec des chiffres vérifiables. Aucune formule de vente.
- **Aucune propriété intellectuelle des projets.** On partage la méthode et les leçons, jamais le
  produit : pas de noms de clients ou de projets, pas de domaine d'affaires, pas d'architecture
  détaillée, pas de titres de billets. Une capture d'écran se floute avant publication.
- **Ne nommer aucun employeur, ni actuel ni passé.** Frédéric est encore salarié à temps plein et
  les codes de conduite interdisent couramment d'utiliser l'affiliation à un employeur pour
  promouvoir une activité externe. Le parcours décrit donc le **type** d'organisation
  (« firme nationale de services aux régimes de retraite ») plutôt que sa raison sociale, et le
  site renvoie à LinkedIn pour le détail nominatif — discrétion, pas dissimulation.
- **Aucun détail de projet interne.** Volumes migrés, noms de programmes, acquisitions : rien de
  tout cela n'appartient à Frédéric, et c'est assez précis pour identifier l'employeur même sans
  le nommer. Ça vaut aussi pour les descriptions de prix et de distinctions.
- **Ne pas révéler ses coûts d'intrant.** Un chiffre comme « 40 $ de calcul » devient l'ancrage de
  prix du lecteur et sabote la soumission qui suivra. On compare au prix de l'alternative que le
  client connaît, jamais à son propre coût de revient.
- **Exactitude factuelle obligatoire.** Chiffres, certifications, dates et parcours viennent de son
  CV. Toute modification doit être validée avec lui avant d'être publiée.

---

## Identité visuelle — « le registre »

> **Le guide de marque DramisInfo (v1.1, août 2026) fait autorité sur toute décision visuelle.**
> En cas de contradiction avec cette section, le guide gagne. Ne pas inventer de valeur qui ne
> s'y trouve pas : par défaut, simplifier plutôt qu'ajouter.

L'univers du sujet est le carnet de commandes, le bon de travail, la feuille de route : ce que le
produit remplace. La page en emprunte la grammaire.

- **Grille réglée.** Des filets horizontaux séparent les rangées. **Aucune carte flottante, aucune
  ombre portée, aucun dégradé, aucun coin arrondi** — l'échelle `boxShadow` de Tailwind est vidée
  et tous les rayons valent `0` dans les jetons, exprès : `shadow-*` et `rounded-*` n'ont plus
  d'effet.
- **Numérotation en mono.** Chaque section porte un numéro (`01`…`06`) et une étiquette en
  majuscules espacées (interlettrage `0.16em`), dans la colonne de gauche.
- **Chiffres en tabulaire.** Classe `.tnum` partout où des nombres s'alignent.
- **Un seul accent**, le sarcelle `#0f8f86`. Il sert au numéro de section, à un mot du titre, aux
  puces et aux états actifs. Nulle part ailleurs — jamais un fond de grande surface. Répartition
  visée : papier 60 %, encre 30 %, sarcelle 10 %.
- **Aucune photographie.** Les images de banque d'un centre de données ont été supprimées : elles
  parlaient à un acheteur d'infonuagique, pas à un propriétaire d'atelier.

### La règle de contraste du sarcelle

`accent` (`#0f8f86`) ne donne que **3.8:1** sur le papier : il est réservé au texte de **19 px et
plus** (ou au 700 gras) et aux aplats. Pour tout texte coloré plus petit — étiquettes, numéros,
liens de corps de texte — utiliser **`accent-deep`** (`#0b6a63`, 5.9:1).

Sur fond encre, c'est l'inverse : `accent-deep` y est illisible. Tout texte ou filet sarcelle posé
sur l'encre doit utiliser **`accent-inv`** (`#23bdb1`). Ça vaut pour `WhyNow`, le pied de page et
tout `SectionHead` en `tone="paper"`.

### Le bouton primaire

Encre au repos, sarcelle au survol, sarcelle foncé à l'appui — c'est la spécification du guide.
Ne pas le repeindre en sarcelle plein : le blanc sur `#0f8f86` ne donne que 3.4:1.
**Un seul bouton primaire par écran.**

### Typographie

| Rôle | Fonte | Usage |
|---|---|---|
| Display | **Archivo** 500/600/700/800 | Titres, chiffres, boutons |
| Corps | **Archivo** 400/500 | Texte courant |
| Mono | **IBM Plex Mono** 400/500/600 | Étiquettes, numéros, coordonnées, notes |

Chargées depuis Google Fonts dans `BaseLayout.astro`. Substituts hors navigateur (Word, courriel) :
Helvetica Neue puis Arial ; Consolas puis Courier New pour le mono.

### Le mark

`src/components/Logo.astro` rend le verrouillage A du guide : une grille 2 × 2 suivie du
mot-symbole, **DRAMIS gras, INFO léger** — jamais l'inverse, jamais espacé autrement. Le carré
encre occupe **toujours** le coin supérieur gauche et cette orientation ne tourne jamais : c'est
ce qui rend le mark reconnaissable une fois réduit. Sous 16 px, employer le mark seul.

Le dessin est dupliqué dans `public/logo.svg`, `public/logo-mono.svg` (gravure, vinyle, broderie)
et `public/favicon.svg`. Toute modification doit être reportée dans les trois, puis
`npm run favicons`. La tuile sociale se régénère avec `npm run og` — elle porte la signature de
marque, pas la promesse d'accueil, qui change plus souvent que la marque.

### Jetons de design

`design-tokens.mjs` à la racine est la **source unique de vérité** pour les couleurs, les fontes et
les rayons. C'est un préréglage Tailwind autonome, importé par `tailwind.config.mjs`.

Il est volontairement sans dépendance au site : le jour où un portail client existe — probablement
sur `portail.dramisinfo.com`, dans un dépôt distinct — il importe ce fichier et hérite de la même
identité, sans duplication. **Modifie les couleurs ici, jamais dans les composants.**

---

## Structure

```
src/
├── i18n/ui.ts              ← TOUT le contenu rédactionnel, fr + en
├── layouts/
│   ├── BaseLayout.astro    ← <head>, SEO, JSON-LD, révélation au défilement
│   ├── Page.astro          ← assemblage de la page d'accueil
├── components/
│   ├── SectionHead.astro   ← numéro + étiquette + titre + chapeau
│   ├── Header · Hero · Explore · Latest · WhyNow · Profile · Contact · Footer
│   └── Logo · LanguageSwitcher
└── pages/
    ├── index.astro         → /          (fr)
    ├── blogue/             → /blogue/   (fr)
    └── en/                 → /en/, /en/blog/
```

**Le contenu ne vit jamais dans les composants.** Toute chaîne de caractères visible se trouve dans
`src/i18n/ui.ts`, sous `fr` puis `en`. Les deux objets doivent garder exactement la même forme —
ajouter une clé d'un côté sans l'autre casse la compilation TypeScript.

Ordre des sections : Hero → 01 Explorations → 02 Derniers écrits → 03 Ce qui a changé
(fond sombre) → 04 Parcours → 05 Contact (LinkedIn et courriel).

---

## Multilingue

`astro.config.mjs` déclare `fr` (défaut, sans préfixe) et `en` (`/en/`). `netlify.toml` redirige les
visiteurs anglophones de `/` vers `/en/` en lisant `Accept-Language` au niveau du CDN — sans
JavaScript.

Pour ajouter une langue : ajouter la clé dans `languages` et l'objet correspondant dans `ui`,
ajouter le code dans `astro.config.mjs`, créer `src/pages/<code>/index.astro` et les pages du
blogue, qui délèguent aux layouts partagés.

Le français est la langue de référence. L'anglais existe pour ne pas servir de page périmée ; il
mérite une relecture par un locuteur natif avant toute campagne.

---

## Contact

Pas de formulaire depuis décembre 2026 : la section Contact donne LinkedIn et le courriel, rien
d'autre. Ne pas réintroduire Netlify Forms ni de pages de remerciement.

## Mesure d'audience

Google Analytics 4, **chargé seulement après consentement** (Loi 25). L'identifiant `G-…` vit
dans `analytics.gaId` (`src/i18n/ui.ts`) ; vide, ni script ni bandeau ne sont rendus.

`Consent.astro` (inclus par `BaseLayout`) affiche un bandeau en bas d'écran à la première visite.
Accepter et Refuser ont le même poids visuel : refuser doit être aussi facile qu'accepter. Tant que
le visiteur n'a pas accepté, rien de Google ne se charge (aucun script, aucun témoin). Le choix est
gardé dans `localStorage` ; le lien « Témoins » du pied de page rouvre le bandeau, et un retrait
efface les témoins `_ga` au rechargement. Les signaux publicitaires restent refusés en tout temps.

## Coordonnées et moissonnage

Le site est public : tout ce qui y figure en clair sera moissonné.

- **Aucun numéro personnel, nulle part.** `coords.phone` est volontairement vide, ce qui masque le
  téléphone partout (contact et pied de page, affichage conditionnel). Ne remplir ce champ que le
  jour où une **ligne d'affaires distincte** existe — jamais le cellulaire personnel.
- **Rien de sensible dans le JSON-LD.** Les données structurées sont conçues pour être lues par des
  machines : y mettre un numéro, c'est le servir sur un plateau. La ville et la région restent, elles
  servent le référencement local.
- **Le courriel n'apparaît jamais en clair dans le HTML** : il est reconstruit côté client depuis les
  attributs `data-eu` / `data-ed`. Ça arrête les moissonneurs simples, pas un navigateur sans
  interface — c'est un ralentisseur, pas un mur.
- LinkedIn est le canal principal.

---

## Blogue

Un fichier Markdown dans `src/content/blog/` = un article. Le nom du fichier devient l'adresse.
Schéma et règles dans `src/content.config.ts` ; gabarit commenté dans `gabarit.md`.

Les articles **ne sont pas appariés** entre les langues : chacun déclare son `lang` et
n'apparaît que dans l'index de cette langue. Traduire est un choix, jamais une obligation.

Le lien « Écrits » du menu n'apparaît que s'il existe au moins un article publié — une
étagère vide fait plus de tort que pas d'étagère du tout.

### Piège : le HTML brut dans le Markdown

**Une ligne vide à l'intérieur d'un bloc HTML referme ce bloc.** Un SVG écrit sur plusieurs
lignes aérées se retrouve donc tronqué : la balise fermante est insérée à la première ligne
vide, et tout le reste s'affiche en texte brut sous une boîte vide.

Tout bloc `<figure>`, `<svg>` ou autre HTML brut doit être **contigu, sans aucune ligne
vide**, du premier au dernier caractère. Après coup, vérifier dans le HTML généré que
`</svg>` se trouve bien après ses enfants et non avant.

### Illustrations

Pas de photos de banque. Les visuels sont des **SVG dessinés à la main**, avec les couleurs
des jetons de design : ils portent de l'information plutôt que de meubler, et ils restent
dans l'identité du registre. Une illustration donne le ton, un schéma explique un
mécanisme — ce ne sont pas les mêmes outils.

Pour ajouter une vraie image : la déposer dans `public/images/blog/` et l'appeler en
Markdown. Le style `.prose img` lui donne la pleine largeur et un filet.

## Commandes

```bash
npm install
npm run dev       # http://localhost:4321
npm run build
npm run preview
npm run lint      # tsc --noEmit
npm run favicons  # régénère les PNG depuis public/favicon.svg
npm run og        # régénère l'image de partage social (1200×630)
```

---

## Avant de publier

- `npm run lint` et `npm run build` passent.
- Aucun défilement horizontal à 375 px de large.
- Les chiffres avancés sont exacts et vérifiables.
- Aucune formule de vente, aucun sigle de conférence, aucune propriété intellectuelle des projets.
- L'employeur actuel n'est pas nommé.
