import { describe, expect, it, vi } from 'vitest';
import * as zebar from 'zebar';
import pack from '../../zpack.json';
import { exitZebar } from './exit';

vi.mock('zebar', () => ({ shellExec: vi.fn() }));

/** Whether zpack.json lets the widget run this, checked the way Zebar does. */
const allowed = (program: string, args: string) =>
  pack.widgets[0]?.privileges.shellCommands.some(
    (rule) => rule.program === program && new RegExp(rule.argsRegex).test(args),
  );

describe('exitZebar', () => {
  it('runs a command that zpack.json allows', () => {
    exitZebar();
    const [program, args] = vi.mocked(zebar.shellExec).mock.calls[0] ?? [];

    expect(allowed(program ?? '', [args].flat().join(' '))).toBe(true);
  });

  it('is not allowed to end any other program', () => {
    expect(allowed('taskkill.exe', '/IM explorer.exe /F')).toBe(false);
    expect(allowed('taskkill.exe', '/IM zebar.exe /F /IM explorer.exe')).toBe(false);
  });
});
