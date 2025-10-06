export default {
  plugins: {
    // Use the variant-local Tailwind config so custom utilities (bg-background, border-border) exist
    tailwindcss: { config: './tailwind.config.ts' },
    autoprefixer: {},
  },
}