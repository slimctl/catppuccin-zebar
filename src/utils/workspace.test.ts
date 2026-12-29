import { describe, expect, it } from 'vitest';
import { appName, focusedWindow } from './workspace';

const window = (processName: string, hasFocus = false, title = '') => ({
  type: 'window',
  id: processName,
  hasFocus,
  processName,
  title,
});

describe('focusedWindow', () => {
  it('finds the focused window inside splits', () => {
    const workspace = {
      type: 'workspace',
      id: 'w',
      children: [
        window('msedge'),
        { type: 'split', id: 's', children: [window('Obsidian', true)] },
      ],
    };
    expect(focusedWindow(workspace)?.processName).toBe('Obsidian');
  });

  it('finds none when the focus is elsewhere, such as on another monitor', () => {
    expect(
      focusedWindow({ type: 'workspace', id: 'w', children: [window('msedge')] }),
    ).toBeUndefined();
  });
});

describe('appName', () => {
  it('gives readable names, with a capital for apps it does not know', () => {
    const names = ['msedge', 'ms-teams', 'WindowsTerminal', 'spotify'].map((name) =>
      appName(window(name)),
    );
    expect(names).toEqual(['Edge', 'Teams', 'Terminal', 'Spotify']);
  });

  it('takes the title of a Store app, whose process is shared', () => {
    expect(appName(window('ApplicationFrameHost', true, 'Calculator'))).toBe('Calculator');
  });
});
