import type { Assignment, Role } from './planning-models';
import { visibleRange } from './calendar-dates';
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
