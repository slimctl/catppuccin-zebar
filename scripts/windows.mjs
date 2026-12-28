// Helpers for reaching the Windows host from WSL.
import { execFileSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import { join } from 'node:path';

// Windows executables warn when started from a Linux filesystem path.
const WINDOWS_CWD = '/mnt/c';

function run(command, args) {
  return execFileSync(command, args, {
    cwd: WINDOWS_CWD,
    encoding: 'utf8',
    stdio: ['ignore', 'pipe', 'pipe'],
  }).trim();
}

export function zebarConfigDir() {
  if (process.env.ZEBAR_CONFIG_DIR) return process.env.ZEBAR_CONFIG_DIR;

  const profile = run('cmd.exe', ['/c', 'echo %USERPROFILE%']);
  return join(run('wslpath', [profile]), '.glzr', 'zebar');
}

export function startWidget(packId) {
  const exe = process.env.ZEBAR_EXE ?? '/mnt/c/Program Files/glzr.io/Zebar/zebar.exe';
  if (!existsSync(exe)) {
    throw new Error(`Zebar not found at ${exe}. Set ZEBAR_EXE to its path.`);
  }

  // Start-Process detaches Zebar, so it outlives this script.
  const quote = (value) => `'${value.replaceAll("'", "''")}'`;
  const args = [
    'start-widget-preset',
    '--pack',
    packId,
    '--widget-name',
    'bar',
    '--preset',
    'default',
  ];
  run('powershell.exe', [
    '-NoProfile',
    '-Command',
    `Start-Process -FilePath ${quote(run('wslpath', ['-w', exe]))} -ArgumentList ${args.map(quote).join(',')}`,
  ]);
}
