import { Component, computed, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { people } from '../planning/planning-fixtures';
import { peakHours } from '../planning/workload';
import { CalendarState } from '../calendar/calendar-state';
import { PlanningStore } from '../planning/planning-store';

@Component({
  selector: 'app-directory',
  templateUrl: './people-page.html',
  styleUrl: '../shared/directory.scss',
})
export class PeoplePage {
  private readonly store = inject(PlanningStore);
  private readonly router = inject(Router);
  private readonly calendar = inject(CalendarState);
  protected readonly search = signal('');
  protected readonly entries = computed(() => {
    const work = this.store.assignments();
    return people.map((person) => {
      const items = work.filter((a) => a.personId === person.id);
      const projectCount = new Set(items.map((a) => a.projectId)).size;
      const peak = items.reduce((max, a) => Math.max(max, peakHours(work, a, a.hoursPerDay)), 0);
      return {
        id: person.id,
        name: person.name,
        detail: person.role,
        marker: 'person',
        context: projectCount + (projectCount === 1 ? ' project' : ' projects'),
        metric: peak + ' h/day',
      };
    });
  });
  protected readonly results = computed(() => {
    const query = this.search().trim().toLowerCase();
    return this.entries().filter((item) =>
      (item.name + ' ' + item.detail).toLowerCase().includes(query),
    );
  });
  protected open(id: string): void {
    this.calendar.projectFilter.set('');
    this.calendar.personFilter.set(id);
    this.calendar.view.set('person');
    void this.router.navigateByUrl('/');
  }
}
