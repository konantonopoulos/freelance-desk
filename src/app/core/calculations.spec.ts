import { describe, expect, it } from 'vitest';
import { entryEarningsCents, hoursToMinutes, projectTotals, totalEarningsCents, totalMinutes } from './calculations';

const exampleEntry = { durationMinutes: 90, hourlyRateEur: 32 };

describe('freelance work calculations', () => {
  it('converts decimal hours into whole minutes', () => {
    expect(hoursToMinutes(1.5)).toBe(90);
    expect(hoursToMinutes(0.25)).toBe(15);
  });

  it('rejects invalid time durations', () => {
    expect(() => hoursToMinutes(-2)).toThrow(RangeError);
    expect(() => hoursToMinutes(30)).toThrow(RangeError);
  });

  it('calculates gross earnings in cents', () => {
    expect(entryEarningsCents(exampleEntry)).toBe(4800);
  });

  it('rounds half a cent up for decimal hourly rates', () => {
    expect(entryEarningsCents({ durationMinutes: 90, hourlyRateEur: 16.15 })).toBe(2423);
    expect(entryEarningsCents({ durationMinutes: 15, hourlyRateEur: 15.86 })).toBe(397);
  });

  it('keeps fractional cents in a saved rate until the entry is calculated', () => {
    expect(entryEarningsCents({ durationMinutes: 120, hourlyRateEur: 10.125 })).toBe(2025);
    expect(entryEarningsCents({ durationMinutes: 60, hourlyRateEur: 10.075 })).toBe(1008);
  });

  it('adds rounded entries consistently across the overview and project totals', () => {
    const entries = ['a', 'b'].map(id => ({
      id, projectId: 'p', date: '2026-01-05', note: '', createdAt: '', durationMinutes: 90, hourlyRateEur: 16.15,
    }));

    expect(totalEarningsCents(entries)).toBe(4846);
    expect(projectTotals(entries).get('p')).toEqual({ minutes: 180, earningsCents: 4846 });
  });

  it('sums multiple entries without changing their original rates', () => {
    const entries = [
      { ...exampleEntry, id: 'a', projectId: 'p', date: '2026-01-05', note: '', createdAt: '', hourlyRateEur: 32 },
      { ...exampleEntry, id: 'b', projectId: 'p', date: '2026-01-06', note: '', createdAt: '', hourlyRateEur: 40 },
    ];
    expect(totalEarningsCents(entries)).toBe(10800);
    expect(totalMinutes(entries)).toBe(180);
  });

  it('groups hours and gross earnings by project using each entry\'s rate', () => {
    const entries = [
      { ...exampleEntry, id: 'a', projectId: 'one', date: '2026-01-05', note: '', createdAt: '' },
      { ...exampleEntry, id: 'b', projectId: 'one', date: '2026-01-06', note: '', createdAt: '', hourlyRateEur: 40 },
      { ...exampleEntry, id: 'c', projectId: 'two', date: '2026-01-07', note: '', createdAt: '', durationMinutes: 30 },
    ];

    const totals = projectTotals(entries);
    expect(totals.get('one')).toEqual({ minutes: 180, earningsCents: 10800 });
    expect(totals.get('two')).toEqual({ minutes: 30, earningsCents: 1600 });
    expect(totals.has('unused')).toBe(false);
  });
});
