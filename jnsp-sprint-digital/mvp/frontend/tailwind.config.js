// Les couleurs, la typographie et les rayons viennent des design tokens de la charte (phase 2).
import { readFileSync } from 'node:fs';

const t = JSON.parse(readFileSync(new URL('./src/theme/tokens.json', import.meta.url), 'utf8'));

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: { vert: t.couleurs.vert, orange: t.couleurs.orange },
      fontFamily: { sans: [t.typographie.famille, ...t.typographie.secours] },
      borderRadius: { carte: t.rayons.carte },
      minHeight: { tactile: t.tactile.cibleMin },
    },
  },
  plugins: [],
};
