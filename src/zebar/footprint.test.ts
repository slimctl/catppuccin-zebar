import { describe, expect, it, vi } from 'vitest';
import * as zebar from 'zebar';
import { allowed } from './allowed.test-helper';
import { memoryFootprint } from './footprint';

vi.mock('zebar', () => ({ shellExec: vi.fn() }));

const reply = (code: number, stdout: string) => ({ code, signal: null, stdout, stderr: '' });

describe('memoryFootprint', () => {
  it('runs a command that zpack.json allows, and nothing added to it', async () => {
    vi.mocked(zebar.shellExec).mockResolvedValue(reply(0, '502267904\r\n'));

    expect(await memoryFootprint()).toBe(502267904);

    const [program, args] = vi.mocked(zebar.shellExec).mock.calls[0] ?? [];
    const line = [args].flat().join(' ');
    expect(allowed(program ?? '', line)).toBe(true);
    expect(allowed('powershell.exe', `${line}; Remove-Item C:\\`)).toBe(false);
  });

  it('gives nothing when the command fails', async () => {
    vi.mocked(zebar.shellExec).mockResolvedValue(reply(1, ''));

    expect(await memoryFootprint()).toBeNull();
  });
});
