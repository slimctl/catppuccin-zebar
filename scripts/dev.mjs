// Live development: Zebar on Windows loads a stub page that pulls the app from Vite in WSL.
//
// The page itself has to be served by Zebar, because Zebar only grants providers
// (CPU, GlazeWM, ...) to its own origin. Loading only the scripts from Vite keeps
// both the providers and hot module replacement working.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { setTimeout as sleep } from 'node:timers/promises';
import { createServer } from 'vite';
import { DEV_ORIGIN } from './dev-server.mjs';
import { startWidget, zebarConfigDir } from './windows.mjs';

const PACK_ID = 'catppuccin-zebar-dev';

function writeDevPack() {
  const pack = JSON.parse(readFileSync('zpack.json', 'utf8'));
  pack.name = PACK_ID;
  pack.widgets = pack.widgets.map((widget) => ({
    ...widget,
    htmlPath: './index.html',
    includeFiles: ['*.html'],
    // Zebar's service worker would otherwise cache Vite's responses.
    caching: { defaultDuration: 0, rules: [] },
  }));

  const html = readFileSync('index.html', 'utf8').replace(
    '<script type="module" src="/src/index.tsx"></script>',
    `<script type="module" src="${DEV_ORIGIN}/@vite/client"></script>
    <script type="module" src="${DEV_ORIGIN}/src/index.tsx"></script>`,
  );

  const dir = join(zebarConfigDir(), PACK_ID);
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, 'zpack.json'), JSON.stringify(pack, null, 2));
  writeFileSync(join(dir, 'index.html'), html);
  return dir;
}

const dir = writeDevPack();
const server = await createServer();
await server.listen();
console.log(`Vite is listening on ${DEV_ORIGIN}\nDev widget pack written to ${dir}`);

// A widget left open from an earlier run reconnects by itself; do not open a second one.
await sleep(3000);
if (server.ws.clients.size === 0) {
  startWidget(PACK_ID);
  await sleep(5000);
  if (server.ws.clients.size === 0) {
    console.warn(
      'The widget has not connected. On the first run, quit Zebar from its tray icon and run `npm run dev` again.',
    );
  }
}
