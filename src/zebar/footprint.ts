import { runScript } from './powershell';
import script from './scripts/footprint.ps1?raw';

/** The private memory of the whole bar in bytes, over all monitors. */
export async function memoryFootprint(): Promise<number | null> {
  const result = await runScript(script);
  const bytes = Number(result.stdout.trim());
  return result.code === 0 && bytes > 0 ? bytes : null;
}
