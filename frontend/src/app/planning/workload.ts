import type { Assignment, DateRange } from './planning-models';
import { intersection, isWeekend } from './calendar-dates';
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

export function peakHours(
  assignments: readonly Assignment[],
  assignment: Assignment,
  hours: number,
): number {
  const concurrent = assignments.filter(
    (a) => a.personId === assignment.personId && a.id !== assignment.id,
  );
  let peak = 0;
  for (let day = assignment.start; day <= assignment.end; day++) {
    if (isWeekend(day)) continue;
    const total = concurrent.reduce(
      (sum, a) => sum + (day >= a.start && day <= a.end ? a.hoursPerDay : 0),
      hours,
    );
    peak = Math.max(peak, total);
  }
  return peak;
}
