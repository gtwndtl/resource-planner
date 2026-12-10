import { summarize } from './workload';
import { day, shiftPeriod, visibleRange } from './calendar-dates';

import type { Assignment } from './planning-models';

const assignment: Assignment = {
  id: 'one',
  personId: 'mina',
  projectId: 'portal',
  role: 'BA',
  hoursPerDay: 6,
  start: day(2026, 6, 31),
  end: day(2026, 7, 3),
};

describe('planner dates and totals', () => {
  it('counts Friday to Monday as two working days', () => {
    expect(summarize([assignment], assignment)).toEqual({ people: 1, hours: 12 });
  });

  it('clips August totals and counts one person across multiple assignments', () => {
    const august = visibleRange(day(2026, 7, 10), 'month');
    const second = { ...assignment, id: 'two', role: 'PA' as const, hoursPerDay: 2 };
    expect(summarize([assignment, second], august)).toEqual({ people: 1, hours: 8 });
  });

  it('navigates over year boundaries and anchors weeks on Monday', () => {
    const quarter = visibleRange(day(2026, 11, 15), 'quarter');
    expect(quarter.end).toBe(day(2027, 1, 28));
    expect(shiftPeriod(quarter, 'quarter', -1)).toBe(day(2026, 8, 1));
    expect(shiftPeriod(quarter, 'quarter', 1)).toBe(day(2027, 2, 1));
    expect(visibleRange(day(2026, 7, 2), 'week').start).toBe(day(2026, 6, 27));
  });
});
