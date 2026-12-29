import * as zebar from 'zebar';

// Also drops the carriage returns that a checkout on Windows may add.
const codeOf = (source: string) =>
  source
    .split(/\r?\n/)
    .filter((line) => line.trim() && !line.trim().startsWith('#'))
    .join('\n');

/**
 * Runs one of the files in scripts/, imported with `?raw`. zpack.json must allow its code word for
 * word, without the comment and blank lines. Double quotes do not survive being passed to
 * PowerShell, so a script may not contain them.
 */
export const runScript = (source: string) =>
  zebar.shellExec('powershell.exe', ['-NoProfile', '-Command', codeOf(source)]);
