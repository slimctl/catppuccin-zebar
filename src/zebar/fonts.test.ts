import { describe, expect, it, vi } from 'vitest';
import * as zebar from 'zebar';
import pack from '../../zpack.json';
import { listFonts } from './fonts';

vi.mock('zebar', () => ({ shellExec: vi.fn() }));

/** Whether zpack.json lets the widget run this, checked the way Zebar does. */
const allowed = (program: string, args: string) =>
  pack.widgets[0]?.privileges.shellCommands.some(
    (rule) => rule.program === program && new RegExp(rule.argsRegex).test(args),
  );

describe('listFonts', () => {
  it('runs a command that zpack.json allows, and nothing added to it', async () => {
    vi.mocked(zebar.shellExec).mockResolvedValue({
      code: 0,
      signal: null,
      stdout: 'Arial\n',
      stderr: '',
    });

    expect(await listFonts()).toEqual(['Arial']);

    const [program, args] = vi.mocked(zebar.shellExec).mock.calls[0] ?? [];
    const line = [args].flat().join(' ');
    expect(allowed(program ?? '', line)).toBe(true);
    expect(allowed('powershell.exe', `${line}; Remove-Item C:\\`)).toBe(false);
    expect(allowed('powershell.exe', '-NoProfile -Command Get-Process')).toBe(false);
  });
});
