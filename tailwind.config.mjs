import preset, { tokens } from './design-tokens.mjs';
import plugin from 'tailwindcss/plugin.js';

/** @type {import('tailwindcss').Config} */
export default {
  presets: [preset],
  content: ['./src/**/*.{astro,html,js,ts,md,mdx}'],
  plugins: [
    plugin(({ addBase }) => {
      const vars = Object.entries(tokens.color).map(([key, value]) => [`--${key}`, value]);
      addBase({ ':root': Object.fromEntries(vars) });
    }),
  ],
};
