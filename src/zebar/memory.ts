import { parseTopApps } from '../utils/memory';
import { runScript } from './powershell';
import script from './scripts/memory.ps1?raw';

/** The apps that use the most memory, which Zebar does not report. */
export async function topApps() {
  const result = await runScript(script);
  if (result.code !== 0) throw new Error(`Cannot list apps: ${result.stderr}`);
  return parseTopApps(result.stdout);
}
