import { beforeEach, describe, expect, it, vi } from 'vitest';
import * as zebar from 'zebar';
import { allowed } from './allowed.test-helper';
import { distroUsage, listDistros, openTerminal } from './wsl';

vi.mock('zebar', () => ({ shellExec: vi.fn() }));

const exec = vi.mocked(zebar.shellExec);
const reply = (code: number, stdout: string) => ({ code, signal: null, stdout, stderr: '' });

beforeEach(() => exec.mockReset());

describe('listDistros', () => {
  it('marks the running ones', async () => {
    exec.mockResolvedValueOnce(reply(0, 'Ubuntu\nDebian\n'));
    exec.mockResolvedValueOnce(reply(0, 'Debian\n'));

    expect(await listDistros()).toEqual([
      { name: 'Ubuntu', running: false },
      { name: 'Debian', running: true },
    ]);
  });

  it('ignores the message wsl.exe prints when nothing runs', async () => {
    exec.mockResolvedValueOnce(reply(0, 'Ubuntu\n'));
    exec.mockResolvedValueOnce(reply(-1, 'There are no running distributions.\n'));

    expect(await listDistros()).toEqual([{ name: 'Ubuntu', running: false }]);
  });
});

describe('permissions', () => {
  it('cover every command that is run', async () => {
    exec.mockResolvedValue(reply(0, ''));
    await listDistros();
    await distroUsage('Ubuntu-26.04');
    await openTerminal('Ubuntu-26.04');

    for (const [program, args] of exec.mock.calls) {
      expect(allowed(program, [args].flat().join(' '))).toBe(true);
    }
    expect(exec).toHaveBeenCalledTimes(5);
  });

  it('allow nothing else', () => {
    expect(allowed('wsl.exe', '-d Ubuntu -e rm -rf /')).toBe(false);
    expect(allowed('wsl.exe', '-d Ubuntu -e cat /proc/meminfo /etc/shadow')).toBe(false);
    expect(allowed('wsl.exe', '--shutdown')).toBe(false);
    expect(allowed('powershell.exe', '--list --quiet')).toBe(false);
    expect(allowed('wt.exe', 'cmd.exe /c calc')).toBe(false);
    expect(allowed('wt.exe', 'wsl.exe -d Ubuntu --cd ~ ; cmd.exe')).toBe(false);
  });
});
