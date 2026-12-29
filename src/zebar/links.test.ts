import { describe, expect, it, vi } from 'vitest';
import * as zebar from 'zebar';
import { allowed } from './allowed.test-helper';
import { openBluetoothSettings, openFeedback, openNetworkSettings, openRepository } from './links';

vi.mock('zebar', () => ({ shellExec: vi.fn() }));

const HANDLER = 'url.dll,FileProtocolHandler';

describe('links', () => {
  it('runs commands that zpack.json allows', () => {
    openRepository();
    openFeedback();
    openBluetoothSettings();
    openNetworkSettings(true);
    openNetworkSettings(false);

    const calls = vi.mocked(zebar.shellExec).mock.calls;
    expect(calls).toHaveLength(5);
    for (const [program, args] of calls) {
      expect(allowed(program, [args].flat().join(' '))).toBe(true);
    }
  });

  it('opens nothing else', () => {
    const repository = `${HANDLER} https://github.com/slimctl/catppuccin-zebar`;

    expect(allowed('rundll32.exe', `${HANDLER} https://example.com`)).toBe(false);
    expect(allowed('rundll32.exe', `${repository}-fork`)).toBe(false);
    expect(allowed('rundll32.exe', `${repository} C:\\`)).toBe(false);
    expect(allowed('rundll32.exe', `${HANDLER} ms-settings:windowsupdate`)).toBe(false);
    expect(allowed('rundll32.exe', 'shell32.dll,Control_RunDLL')).toBe(false);
  });
});
