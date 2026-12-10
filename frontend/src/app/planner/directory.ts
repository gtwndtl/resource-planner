import { Component, computed, inject, signal } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { people, asDate, summarize } from './planner-data';
import { PlannerStore } from './planner-store';

@Component({
  selector: 'app-directory',
  templateUrl: './directory.html',
  styleUrl: './directory.scss',
})
export class Directory {
  private readonly store = inject(PlannerStore);
  private readonly router = inject(Router);
  protected readonly isProjects = inject(ActivatedRoute).snapshot.routeConfig?.path === 'projects';
  protected readonly search = signal('');
  protected readonly entries = computed(() => {
    const work = this.store.assignments();
    if (this.isProjects) {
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
    }
    return people.map((person) => {
      const items = work.filter((a) => a.personId === person.id);
      const projectCount = new Set(items.map((a) => a.projectId)).size;
      const peak = items.reduce(
        (max, a) => Math.max(max, this.store.peakHours(a, a.hoursPerDay)),
        0,
      );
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
  private format(day: number): string {
    return asDate(day).toLocaleDateString('en-GB', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
      timeZone: 'UTC',
    });
  }
  protected open(id: string): void {
    this.store.projectFilter.set(this.isProjects ? id : '');
    this.store.personFilter.set(this.isProjects ? '' : id);
    this.store.view.set(this.isProjects ? 'project' : 'person');
    void this.router.navigateByUrl('/');
  }
}
