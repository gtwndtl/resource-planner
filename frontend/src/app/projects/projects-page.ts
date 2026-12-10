import { Component, computed, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { asDate } from '../planning/calendar-dates';
import { summarize } from '../planning/workload';
import { CalendarState } from '../calendar/calendar-state';
import { PlanningStore } from '../planning/planning-store';

@Component({
  selector: 'app-directory',
  templateUrl: './projects-page.html',
  styleUrl: '../shared/directory.scss',
})
export class ProjectsPage {
  private readonly store = inject(PlanningStore);
  private readonly router = inject(Router);
  private readonly calendar = inject(CalendarState);
  protected readonly search = signal('');
  protected readonly entries = computed(() => {
    const work = this.store.assignments();

    return this.store.projects.map((project) => {
      const items = work.filter((a) => a.projectId === project.id);
      const total = summarize(items, project);
      return {
        id: project.id,
        name: project.name,
        detail: this.format(project.start) + ' – ' + this.format(project.end),
        marker: project.tone,
        context: total.people + ' people',
        metric: total.hours + ' h',
      };
    });
  });
  protected readonly results = computed(() => {
    const query = this.search().trim().toLowerCase();
    return this.entries().filter((item) =>
      (item.name + ' ' + item.detail).toLowerCase().includes(query),
    );
  });
  private format(day: number): string {
    return asDate(day).toLocaleDateString('en-GB', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
      timeZone: 'UTC',
    });
  }
  protected open(id: string): void {
    this.calendar.projectFilter.set(id);
    this.calendar.personFilter.set('');
    this.calendar.view.set('project');
    void this.router.navigateByUrl('/');
  }
}
