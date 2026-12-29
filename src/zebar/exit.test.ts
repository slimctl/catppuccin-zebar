import { describe, expect, it, vi } from 'vitest';
import * as zebar from 'zebar';
import { allowed } from './allowed.test-helper';
import { exitZebar } from './exit';

vi.mock('zebar', () => ({ shellExec: vi.fn() }));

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
