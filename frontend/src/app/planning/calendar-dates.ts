import type { DateRange, Zoom } from './planning-models';
const dayMilliseconds = 86_400_000;

export function day(year: number, month: number, date: number): number {
  return Date.UTC(year, month, date) / dayMilliseconds;
}

export function asDate(value: number): Date {
  return new Date(value * dayMilliseconds);
}

export function today(): number {
  const now = new Date();
  return day(now.getFullYear(), now.getMonth(), now.getDate());
}

const periodMonths = { month: 1, quarter: 3, half: 6 };

export function visibleRange(anchor: number, zoom: Zoom): DateRange {
  const date = asDate(anchor);
  if (zoom === 'week') {
    const start = anchor - ((date.getUTCDay() + 6) % 7);
    return { start, end: start + 6 };
  }
  const year = date.getUTCFullYear();
  const month = date.getUTCMonth();
  return { start: day(year, month, 1), end: day(year, month + periodMonths[zoom], 1) - 1 };
}

export function shiftPeriod(range: DateRange, zoom: Zoom, direction: -1 | 1): number {
  if (direction === 1) return range.end + 1;
  if (zoom === 'week') return range.start - 7;
  const start = asDate(range.start);
  return day(start.getUTCFullYear(), start.getUTCMonth() - periodMonths[zoom], 1);
}

export function intersection(a: DateRange, b: DateRange): DateRange | undefined {
  const start = Math.max(a.start, b.start);
  const end = Math.min(a.end, b.end);
  return start <= end ? { start, end } : undefined;
}

export function isWeekend(value: number): boolean {
  const weekday = asDate(value).getUTCDay();
  return weekday === 0 || weekday === 6;
}
