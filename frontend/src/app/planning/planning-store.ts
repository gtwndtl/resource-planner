import { Injectable, signal } from '@angular/core';
import { today } from './calendar-dates';
import { samplePlan } from './planning-fixtures';
@Injectable({ providedIn: 'root' })
export class PlanningStore {
  readonly currentDay = today();
  private readonly sample = samplePlan(this.currentDay);
  readonly projects = this.sample.projects;
  private readonly assignmentState = signal(this.sample.assignments);
  readonly assignments = this.assignmentState.asReadonly();
  updateAllocation(id: string, hoursPerDay: number): void {
    if (
      !Number.isFinite(hoursPerDay) ||
      hoursPerDay < 0.25 ||
      hoursPerDay > 8 ||
      !Number.isInteger(hoursPerDay * 4)
    )
      return;
    this.assignmentState.update((items) =>
      items.map((a) => (a.id === id ? { ...a, hoursPerDay } : a)),
    );
  }
}
