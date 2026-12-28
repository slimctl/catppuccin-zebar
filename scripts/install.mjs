// Copies the built widget pack into the Windows Zebar config directory.
import { cpSync, mkdirSync, rmSync } from 'node:fs';
import { join } from 'node:path';
import { zebarConfigDir } from './windows.mjs';

const dir = join(zebarConfigDir(), 'catppuccin-zebar');
mkdirSync(dir, { recursive: true });
rmSync(join(dir, 'dist'), { recursive: true, force: true });
cpSync('dist', join(dir, 'dist'), { recursive: true });
cpSync('zpack.json', join(dir, 'zpack.json'));
console.log(`Installed to ${dir}`);
