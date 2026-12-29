import { describe, expect, it, vi } from 'vitest';
import * as zebar from 'zebar';
import pack from '../../zpack.json';
import { allowed } from './allowed.test-helper';
import { runScript } from './powershell';

vi.mock('zebar', () => ({ shellExec: vi.fn() }));

const scripts = import.meta.glob<string>('./scripts/*.ps1', {
  query: '?raw',
  import: 'default',
  eager: true,
});

/** The pattern that allows exactly this text. */
const exactly = (text: string) => `^${text.replace(/[.^$*+?()[\]{}|\\]/g, '\\$&')}$`;

describe.each(Object.entries(scripts))('%s', (_name, source) => {
  const run = () => {
    runScript(source);
    const [program, args] = vi.mocked(zebar.shellExec).mock.lastCall ?? [];
    return { program: program ?? '', line: [args].flat().join(' ') };
  };

  it('has no double quotes', () => {
    expect(run().line).not.toContain('"');
  });

  it('is allowed by zpack.json, with nothing added to it', () => {
    const { program, line } = run();
    const patterns = pack.widgets[0]?.privileges.shellCommands.map((rule) => rule.argsRegex);

    // After changing a script, copy the expected value into zpack.json.
    expect(patterns).toContain(exactly(line));
    expect(allowed(program, line)).toBe(true);
    expect(allowed(program, `${line}; Remove-Item C:\\`)).toBe(false);
  });
});
