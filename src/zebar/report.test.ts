import { describe, expect, it, vi } from 'vitest';
import * as zebar from 'zebar';
import { allowed } from './allowed.test-helper';
import { reportBug } from './report';

vi.mock('zebar', () => ({ shellExec: vi.fn() }));

describe('reportBug', () => {
  it('runs a command that zpack.json allows, and opens nothing else', () => {
    reportBug();
    const [program, args] = vi.mocked(zebar.shellExec).mock.calls[0] ?? [];

    expect(allowed(program ?? '', [args].flat().join(' '))).toBe(true);
    const other = 'url.dll,FileProtocolHandler https://example.com';
    expect(allowed('rundll32.exe', other)).toBe(false);
    expect(allowed('rundll32.exe', `${[args].flat().join(' ')} C:\\`)).toBe(false);
    expect(allowed('rundll32.exe', 'shell32.dll,Control_RunDLL')).toBe(false);
  });
});
