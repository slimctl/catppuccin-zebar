import * as zebar from 'zebar';

// Zebar and everything it started (its browser processes), leaving out this PowerShell itself.
// Must match the pattern in zpack.json exactly.
const COMMAND = [
  '$all = Get-CimInstance Win32_Process;',
  "$ids = @($all | Where-Object Name -eq 'zebar.exe' | ForEach-Object ProcessId);",
  'do { $new = @($all | Where-Object { $ids -contains $_.ParentProcessId -and $ids -notcontains $_.ProcessId -and $_.ProcessId -ne $PID } | ForEach-Object ProcessId); $ids += $new } while ($new);',
  '($all | Where-Object { $ids -contains $_.ProcessId } | Measure-Object PrivatePageCount -Sum).Sum',
].join(' ');

/** The private memory of the whole bar in bytes, over all monitors. */
export async function memoryFootprint(): Promise<number | null> {
  const result = await zebar.shellExec('powershell.exe', ['-NoProfile', '-Command', COMMAND]);
  const bytes = Number(result.stdout.trim());
  return result.code === 0 && bytes > 0 ? bytes : null;
}
