import solid from '@solidjs/vite-plugin';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'vitest/config';
import { DEV_ORIGIN, DEV_PORT } from './scripts/dev-server.mjs';

export default defineConfig({
  // The tests use no JSX, and the Solid plugin would make them load Solid's server build.
  plugins: process.env.VITEST ? [] : [solid(), tailwindcss()],
  // Zebar serves the built widget from a subdirectory of the pack.
  base: './',
  build: { target: 'esnext' },
  // In Solid's default server build, effects never run.
  resolve: process.env.VITEST ? { conditions: ['browser', 'development'] } : {},
  ssr: process.env.VITEST ? { resolve: { conditions: ['browser', 'development'] } } : {},
  test: { environment: 'node', server: { deps: { inline: [/solid/] } } },
  server: {
    host: '127.0.0.1',
    port: DEV_PORT,
    strictPort: true,
    // The dev page is served by Zebar, so asset URLs must point back at Vite.
    origin: DEV_ORIGIN,
  },
});
