import { computed, Injectable, signal } from '@angular/core';
import { isWeekend, samplePlan, today, type Assignment } from './planner-data';

@Injectable({ providedIn: 'root' })
export class PlannerStore {
  readonly currentDay = today();
  readonly anchor = signal(this.currentDay);
  private readonly sample = samplePlan(this.currentDay);
  readonly projects = this.sample.projects;
  readonly assignments = signal(this.sample.assignments);
  readonly view = signal<'project' | 'person'>('project');
  readonly projectFilter = signal('');
  readonly personFilter = signal('');
  readonly visibleAssignments = computed(() =>
    this.assignments().filter(
      (a) =>
        (!this.projectFilter() || a.projectId === this.projectFilter()) &&
        (!this.personFilter() || a.personId === this.personFilter()),
    ),
  );

  peakHours(assignment: Assignment, hours: number): number {
    const concurrent = this.assignments().filter(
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
}
