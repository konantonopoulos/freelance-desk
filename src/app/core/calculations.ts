import { WorkEntry } from './models';

export function hoursToMinutes(hours: number): number {
  if (!Number.isFinite(hours) || hours <= 0 || hours > 24) {
    throw new RangeError('Hours must be between 0 and 24.');
  }
  const minutes = Math.round(hours * 60);
  if (minutes < 1) throw new RangeError('Hours must be at least one minute.');
  return minutes;
}

// Round per entry so the displayed amounts add up to the total.
export function entryEarningsCents(entry: Pick<WorkEntry, 'durationMinutes' | 'hourlyRateEur'>): number {
  const { durationMinutes, hourlyRateEur } = entry;
  // Use integer cents so a half-cent can't drift below the rounding threshold.
  // Keep any extra decimal places in saved rates until the final rounding.
  const decimals = hourlyRateEur.toString().split('.')[1]?.length ?? 0;
  const unitsPerCent = 10 ** Math.max(0, decimals - 2);
  const hourlyRateUnits = Math.round(hourlyRateEur * (100 * unitsPerCent));
  return Math.round(durationMinutes * hourlyRateUnits / (60 * unitsPerCent));
}

export function totalEarningsCents(entries: ReadonlyArray<WorkEntry>): number {
  return entries.reduce((sum, entry) => sum + entryEarningsCents(entry), 0);
}

export function totalMinutes(entries: ReadonlyArray<WorkEntry>): number {
  return entries.reduce((sum, entry) => sum + entry.durationMinutes, 0);
}

export function projectTotals(entries: ReadonlyArray<WorkEntry>): Map<string, { minutes: number; earningsCents: number }> {
  const totals = new Map<string, { minutes: number; earningsCents: number }>();

  for (const entry of entries) {
    const current = totals.get(entry.projectId) ?? { minutes: 0, earningsCents: 0 };
    totals.set(entry.projectId, {
      minutes: current.minutes + entry.durationMinutes,
      earningsCents: current.earningsCents + entryEarningsCents(entry),
    });
  }

  return totals;
}
