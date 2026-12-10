import { computed, inject, Injectable, signal } from '@angular/core';
import { PlanningStore } from '../planning/planning-store';
@Injectable({ providedIn: 'root' })
export class CalendarState {
  private readonly plan = inject(PlanningStore);
  readonly currentDay = this.plan.currentDay;
  readonly anchor = signal(this.currentDay);
  readonly projects = this.plan.projects;
  readonly assignments = this.plan.assignments;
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
}
