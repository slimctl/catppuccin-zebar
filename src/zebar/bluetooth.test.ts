import { describe, expect, it, vi } from 'vitest';
import * as zebar from 'zebar';
import pack from '../../zpack.json';
import { allowed } from './allowed.test-helper';
import { listDevices } from './bluetooth';

vi.mock('zebar', () => ({ shellExec: vi.fn() }));

/** The pattern that allows exactly this text. */
const exactly = (text: string) => `^${text.replace(/[.^$*+?()[\]{}|\\]/g, '\\$&')}$`;

describe('listDevices', () => {
  it('runs a script that zpack.json allows, and nothing added to it', async () => {
    vi.mocked(zebar.shellExec).mockResolvedValue({
      code: 0,
      signal: null,
      stdout: 'Mouse|80\n',
      stderr: '',
    });

    expect(await listDevices()).toEqual([{ name: 'Mouse', battery: 80 }]);

    const [program, args] = vi.mocked(zebar.shellExec).mock.calls[0] ?? [];
    const line = [args].flat().join(' ');
    // After changing bluetooth.ps1, copy the expected value into zpack.json.
    const patterns = pack.widgets[0]?.privileges.shellCommands.map((rule) => rule.argsRegex);
    expect(patterns).toContain(exactly(line));
    expect(allowed(program ?? '', line)).toBe(true);
    expect(allowed('powershell.exe', `${line}; Remove-Item C:\\`)).toBe(false);
  });

  // PowerShell receives the script as an argument, which would lose them.
  it('has no double quotes in the script', () => {
    listDevices();
    const [, args] = vi.mocked(zebar.shellExec).mock.lastCall ?? [];

    expect([args].flat().join(' ')).not.toContain('"');
  });
});
