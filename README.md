# dramisinfo-web

Site personnel et blogue de **Frédéric Morais-Simard** sous la marque DramisInfo.

Astro 5 · Tailwind 3 · Netlify. Français (défaut) et anglais.

```bash
npm install
npm run dev      # http://localhost:4321
npm run build
```

Les textes de l’interface sont dans `src/i18n/ui.ts`. Pour publier un billet,
dupliquer [le gabarit](src/content/blog/gabarit.md) dans `src/content/blog/`.
Les images se trouvent dans `public/images/`.

La palette et les polices sont définies dans `design-tokens.mjs`.
La police Archivo est servie par le site. Netlify construit `dist/` avec Node 22.
