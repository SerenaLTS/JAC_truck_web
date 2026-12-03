import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/postcss';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('.', import.meta.url));
const base = process.env.PAGES_BASE_PATH || '/JAC_truck_web/';
export default defineConfig({
  base,
  plugins: [
    {
      name: 'pages-local-urls',
      enforce: 'pre',
      transform(code, id) {
        if (!id.startsWith(root) || !/\/(app|components)\/.*\.tsx$/.test(id)) return;
        // Prefix local URL literals only; external URLs and anchors stay intact.
        return code.replace(/(['"`])\/(?!\/)(?=(?:documents\/|images\/|fonts\/|models|assurance|about|contact|privacy|legal|sitemap|visual|['"`]))/g,
          (_match, quote) => `${quote}${base}`);
      },
    },
    react(),
  ],
  resolve: { alias: {
    'next/navigation': `${root}static/navigation.ts`,
    '@': root,
  } },
  css: { postcss: { plugins: [tailwindcss()] } },
  build: { outDir: 'dist-pages', emptyOutDir: true },
});
