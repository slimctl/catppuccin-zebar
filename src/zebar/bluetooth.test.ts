import { describe, expect, it, vi } from 'vitest';
import * as zebar from 'zebar';
import { listDevices } from './bluetooth';

vi.mock('zebar', () => ({ shellExec: vi.fn() }));

const reply = (code: number, stdout: string) => ({ code, signal: null, stdout, stderr: '' });

describe('listDevices', () => {
  it('reads the devices', async () => {
    vi.mocked(zebar.shellExec).mockResolvedValue(reply(0, 'Mouse|80\n'));

    expect(await listDevices()).toEqual([{ name: 'Mouse', battery: 80 }]);
  });

  it('fails when the script does', async () => {
    vi.mocked(zebar.shellExec).mockResolvedValue(reply(1, ''));

    await expect(listDevices()).rejects.toThrow('Cannot list Bluetooth devices');
  });
});
