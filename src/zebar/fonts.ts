import * as zebar from 'zebar';
import { parseFonts } from '../utils/fonts';

// Must match the pattern in zpack.json exactly.
const COMMAND =
  'Add-Type -AssemblyName PresentationCore; [Windows.Media.Fonts]::SystemFontFamilies.Source';

/** The font families installed in Windows. */
export async function listFonts(): Promise<string[]> {
  const result = await zebar.shellExec('powershell.exe', ['-NoProfile', '-Command', COMMAND]);
  if (result.code !== 0) throw new Error(`Cannot list fonts: ${result.stderr}`);
  return parseFonts(result.stdout);
}
