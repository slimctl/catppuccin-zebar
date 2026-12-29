// Runs wsl.exe on Windows. Each command must be allowed in zpack.json (privileges.shellCommands).
import * as zebar from 'zebar';
import { parseDiskUsed, parseList, parseMemory } from '../utils/wsl';

// Without this, wsl.exe writes UTF-16.
const wsl = (args: string[]) => zebar.shellExec('wsl.exe', args, { env: { WSL_UTF8: '1' } });

/** All distributions and whether they run. Neither command starts WSL. */
export async function listDistros() {
  const [all, running] = await Promise.all([
    wsl(['--list', '--quiet']),
    wsl(['--list', '--running', '--quiet']),
  ]);
  if (all.code !== 0) return [];

  // With nothing running, wsl.exe fails and prints a sentence instead of names.
  const active = running.code === 0 ? parseList(running.stdout) : [];
  return parseList(all.stdout).map((name) => ({ name, running: active.includes(name) }));
}

/** Memory and disk use. Only call this for a running distribution, because it would start one. */
export async function distroUsage(name: string) {
  const [meminfo, df] = await Promise.all([
    wsl(['-d', name, '-e', 'cat', '/proc/meminfo']),
    wsl(['-d', name, '-e', 'df', '-B1', '/']),
  ]);
  return { memory: parseMemory(meminfo.stdout), diskUsed: parseDiskUsed(df.stdout) };
}

/** Opens a Windows Terminal window in the distribution's home folder. This starts a stopped one. */
export const openTerminal = (name: string) =>
  zebar.shellExec('wt.exe', ['wsl.exe', '-d', name, '--cd', '~']);
