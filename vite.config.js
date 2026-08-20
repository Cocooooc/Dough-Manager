import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Standard multi-file build/dev config for the actual project.
export default defineConfig({
  plugins: [react()],
  base: './',
});
