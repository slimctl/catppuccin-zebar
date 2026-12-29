import { describe, expect, it, vi } from 'vitest';
import * as zebar from 'zebar';
import { listFonts } from './fonts';

vi.mock('zebar', () => ({ shellExec: vi.fn() }));

describe('listFonts', () => {
  it('reads the names', async () => {
    vi.mocked(zebar.shellExec).mockResolvedValue({
      code: 0,
      signal: null,
      stdout: 'Arial\n',
      stderr: '',
    });

    expect(await listFonts()).toEqual(['Arial']);
  });
});
