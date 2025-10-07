import tailwindcss from 'tailwindcss';
import autoprefixer from 'autoprefixer';

export default {
  plugins: [
    // Point to the CommonJS Tailwind config to avoid TS/ESM loader issues
    tailwindcss({ config: './tailwind.config.cjs' }),
    autoprefixer(),
  ],
};