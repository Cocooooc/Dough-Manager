import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { viteSingleFile } from 'vite-plugin-singlefile';

// Produces a single self-contained HTML file (dist-preview/index.html) purely
// so this prototype can be shared/previewed as one artifact. The real project
// uses the normal multi-file build (vite.config.js) -- this file has no
// bearing on the modular src/ structure.
export default defineConfig({
  plugins: [react(), viteSingleFile()],
  base: './',
  build: {
    outDir: 'dist-preview',
    emptyOutDir: true,
  },
});
