export type MonthlyCount = { date: string; count: number };

// --- Month grouping: numeric key = year*12+month, no string parsing round-trip ---
function toMonthKey(date: Date): number {
  return date.getFullYear() * 12 + date.getMonth();
}

function monthKeyToLabel(key: number): string {
  const year = Math.floor(key / 12);
  const month = (key % 12) + 1;
  return `${year}-${String(month).padStart(2, '0')}`;
}

export function groupByMonth(dates: Date[]): MonthlyCount[] {
  if (dates.length === 0) return [];

  const counts = new Map<number, number>();
  let min = Infinity;
  let max = -Infinity;

  for (const date of dates) {
    const key = toMonthKey(date);
    counts.set(key, (counts.get(key) ?? 0) + 1);
    if (key < min) min = key;
    if (key > max) max = key;
  }

  const result: MonthlyCount[] = [];
  for (let key = min; key <= max; key++) {
    result.push({ date: monthKeyToLabel(key), count: counts.get(key) ?? 0 });
  }
  return result;
}

// --- Week grouping: standard ISO-8601 weeks, computed once per date, no regex ---
function isoWeekKey(date: Date): { year: number; week: number } {
  const d = new Date(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()));
  const dayNum = (d.getUTCDay() + 6) % 7; // Mon=0 .. Sun=6
  d.setUTCDate(d.getUTCDate() - dayNum + 3); // Thursday of this ISO week
  const isoYear = d.getUTCFullYear();
  const yearStart = Date.UTC(isoYear, 0, 1);
  const week = Math.ceil(((d.getTime() - yearStart) / 86400000 + 1) / 7);
  return { year: isoYear, week };
}

function weekLabel({ year, week }: { year: number; week: number }): string {
  return `${year}-W${String(week).padStart(2, '0')}`;
}

export function groupByWeek(dates: Date[]): MonthlyCount[] {
  if (dates.length === 0) return [];

  const counts = new Map<string, number>();
  let minTime = Infinity;
  let maxTime = -Infinity;

  for (const date of dates) {
    const key = weekLabel(isoWeekKey(date));
    counts.set(key, (counts.get(key) ?? 0) + 1);
    const t = date.getTime();
    if (t < minTime) minTime = t;
    if (t > maxTime) maxTime = t;
  }

  const result: MonthlyCount[] = [];
  const cursor = new Date(minTime);
  let lastKey = '';

  while (cursor.getTime() <= maxTime) {
    const key = weekLabel(isoWeekKey(cursor));
    if (key !== lastKey) {
      result.push({ date: key, count: counts.get(key) ?? 0 });
      lastKey = key;
    }
    cursor.setDate(cursor.getDate() + 7);
  }
  // ensure the last bucket (from maxTime itself) is included
  const finalKey = weekLabel(isoWeekKey(new Date(maxTime)));
  if (result[result.length - 1]?.date !== finalKey) {
    result.push({ date: finalKey, count: counts.get(finalKey) ?? 0 });
  }

  return result;
}
