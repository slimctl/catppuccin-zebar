import { parseFonts } from '../utils/fonts';
import { runScript } from './powershell';
import script from './scripts/fonts.ps1?raw';

/** The font families installed in Windows. */
export async function listFonts(): Promise<string[]> {
  const result = await runScript(script);
  if (result.code !== 0) throw new Error(`Cannot list fonts: ${result.stderr}`);
  return parseFonts(result.stdout);
}
