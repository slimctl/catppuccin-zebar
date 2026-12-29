import { describe, expect, it, vi } from 'vitest';
import * as zebar from 'zebar';
import { memoryFootprint } from './footprint';

vi.mock('zebar', () => ({ shellExec: vi.fn() }));

const reply = (code: number, stdout: string) => ({ code, signal: null, stdout, stderr: '' });

describe('memoryFootprint', () => {
  it('reads the number of bytes', async () => {
    vi.mocked(zebar.shellExec).mockResolvedValue(reply(0, '502267904\r\n'));

    expect(await memoryFootprint()).toBe(502267904);
  });

  it('gives nothing when the command fails', async () => {
    vi.mocked(zebar.shellExec).mockResolvedValue(reply(1, ''));

    expect(await memoryFootprint()).toBeNull();
  });
});
