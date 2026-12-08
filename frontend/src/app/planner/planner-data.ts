export type Role = 'PG' | 'PA' | 'BA';
export type Zoom = 'week' | 'month' | 'quarter' | 'half';

export interface DateRange {
  // Calendar dates as whole UTC days, with an inclusive end.
  start: number;
  end: number;
}

export interface Assignment extends DateRange {
  id: string;
  projectId: string;
  personId: string;
  role: Role;
  hoursPerDay: number;
}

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

export function summarize(assignments: Assignment[], range: DateRange) {
  const people = new Set<string>();
  let hours = 0;
  for (const assignment of assignments) {
    const overlap = intersection(assignment, range);
    if (!overlap) continue;
    for (let date = overlap.start; date <= overlap.end; date++) {
      if (isWeekend(date)) continue;
      people.add(assignment.personId);
      hours += assignment.hoursPerDay;
    }
  }
  return { people: people.size, hours };
}

export const people: { id: string; name: string; role: Role }[] = [
  { id: 'mina', name: 'Mina S.', role: 'BA' },
  { id: 'narin', name: 'Narin P.', role: 'PA' },
  { id: 'june', name: 'June K.', role: 'PG' },
  { id: 'ton', name: 'Ton W.', role: 'PG' },
  { id: 'fah', name: 'Fah T.', role: 'BA' },
  { id: 'beam', name: 'Beam L.', role: 'PG' },
];

export function samplePlan(anchor: number) {
  const start = visibleRange(anchor, 'month').start;
  const projects = [
    { id: 'portal', name: 'Customer Portal', tone: 'indigo', start: start - 12, end: start + 74 },
    { id: 'billing', name: 'Billing Migration', tone: 'teal', start: start + 5, end: start + 112 },
    { id: 'ops', name: 'Operations Hub', tone: 'ochre', start: start + 25, end: start + 155 },
  ];
  function assign(
    projectId: string,
    personId: string,
    role: Role,
    from: number,
    to: number,
    hoursPerDay: number,
  ): Assignment {
    return {
      id: `${projectId}-${personId}-${from}`,
      projectId,
      personId,
      role,
      start: start + from,
      end: start + to,
      hoursPerDay,
    };
  }
  const assignments = [
    assign('portal', 'mina', 'BA', -12, 16, 4),
    assign('portal', 'narin', 'PA', -2, 32, 4),
    assign('portal', 'june', 'PG', 5, 60, 6),
    assign('portal', 'ton', 'PG', 18, 74, 4),
    assign('billing', 'fah', 'BA', 5, 38, 4),
    assign('billing', 'june', 'PA', 20, 47, 2),
    assign('billing', 'beam', 'PG', 32, 112, 6),
    assign('ops', 'mina', 'BA', 25, 58, 4),
    assign('ops', 'narin', 'PA', 36, 79, 4),
    assign('ops', 'ton', 'PG', 66, 125, 4),
    assign('ops', 'beam', 'PG', 115, 155, 6),
  ];
  return { projects, assignments };
}
