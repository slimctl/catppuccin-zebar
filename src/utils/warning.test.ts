import { describe, expect, it } from 'vitest';
import { batteryLevel, iconClass, usageLevel, warningClass } from './warning';

describe('usageLevel', () => {
  it('warns above 90%', () => {
    expect(usageLevel(90)).toBeNull();
    expect(usageLevel(91)).toBe('warning');
  });
});

describe('batteryLevel', () => {
  it('warns below 20% and turns critical below 10%', () => {
    expect(batteryLevel(20, false)).toBeNull();
    expect(batteryLevel(19, false)).toBe('warning');
    expect(batteryLevel(9, false)).toBe('critical');
  });

  it('stays quiet on mains power', () => {
    expect(batteryLevel(5, true)).toBeNull();
  });
});

describe('iconClass', () => {
  it('uses the everyday color unless there is a warning', () => {
    expect(iconClass(null, 'everyday')).toBe('everyday');
    expect(iconClass('warning', 'everyday')).toBe('text-ctp-yellow');
    expect(iconClass('critical', 'everyday')).toBe('text-ctp-red');
  });
});

describe('warningClass', () => {
  it('leaves text alone unless there is a warning', () => {
    expect(warningClass(null)).toBe('');
    expect(warningClass('critical')).toBe('text-ctp-red');
  });
});
