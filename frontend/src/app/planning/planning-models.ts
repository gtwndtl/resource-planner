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
