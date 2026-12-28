import solid from '@solidjs/vite-plugin';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'vitest/config';
import { DEV_ORIGIN, DEV_PORT } from './scripts/dev-server.mjs';

export default defineConfig({
  plugins: [solid(), tailwindcss()],
  // Zebar serves the built widget from a subdirectory of the pack.
  base: './',
  build: { target: 'esnext' },
  test: { environment: 'node' },
  server: {
    host: '127.0.0.1',
    port: DEV_PORT,
    strictPort: true,
    // The dev page is served by Zebar, so asset URLs must point back at Vite.
    origin: DEV_ORIGIN,
  },
});
