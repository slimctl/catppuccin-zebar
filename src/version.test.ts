import { describe, expect, it } from 'vitest';
import npmPackage from '../package.json';
import widgetPack from '../zpack.json';

describe('version', () => {
  // About shows the one in zpack.json, and a release is checked against package.json.
  it('is the same in zpack.json and package.json', () => {
    expect(widgetPack.version).toBe(npmPackage.version);
  });
});
