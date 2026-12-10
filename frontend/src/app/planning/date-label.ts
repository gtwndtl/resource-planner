import { asDate } from './calendar-dates';
import type { DateRange } from './planning-models';
const shortDate = new Intl.DateTimeFormat('en', {
  month: 'short',
  day: 'numeric',
  timeZone: 'UTC',
});
export function dateLabel(range: DateRange): string {
  const start = asDate(range.start);
  const end = asDate(range.end);
  const startYear =
    start.getUTCFullYear() === end.getUTCFullYear() ? '' : `, ${start.getUTCFullYear()}`;
  return `${shortDate.format(start)}${startYear} – ${shortDate.format(end)}, ${end.getUTCFullYear()}`;
}
