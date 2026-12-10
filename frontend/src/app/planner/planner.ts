import { Component, computed, inject, signal } from '@angular/core';

import { PlannerStore } from './planner-store';
import { NgTemplateOutlet } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
  LucideChevronDown,
  LucideChevronLeft,
  LucideChevronRight,
  LucideList,
  LucideCalendarDays,
} from '@lucide/angular';
import { ButtonModule } from 'primeng/button';
import { SelectModule } from 'primeng/select';
import {
  asDate,
  intersection,
  isWeekend,
  people,
  shiftPeriod,
  summarize,
  visibleRange,
  type Assignment,
  type DateRange,
  type Role,
  type Zoom,
} from './planner-data';

interface Bar extends DateRange {
  assignment?: Assignment;
  id: string;
  label: string;
  details: string;
  tone: string;
}

interface Row {
  id: string;
  label: string;
  detail: string;
  period?: string;
  depth: number;
  bars: Bar[];
}

const shortDate = new Intl.DateTimeFormat('en', {
  month: 'short',
  day: 'numeric',
  timeZone: 'UTC',
});
const monthName = new Intl.DateTimeFormat('en', {
  month: 'short',
  year: 'numeric',
  timeZone: 'UTC',
});
const weekday = new Intl.DateTimeFormat('en', { weekday: 'short', timeZone: 'UTC' });
const roles: Role[] = ['PG', 'PA', 'BA'];

function dateLabel(range: DateRange): string {
  const start = asDate(range.start);
  const end = asDate(range.end);
  const startYear =
    start.getUTCFullYear() === end.getUTCFullYear() ? '' : `, ${start.getUTCFullYear()}`;
  return `${shortDate.format(start)}${startYear} – ${shortDate.format(end)}, ${end.getUTCFullYear()}`;
}

function plannedWork({ people, hours }: ReturnType<typeof summarize>): string {
  return `${people} ${people === 1 ? 'person' : 'people'} · ${hours} h`;
}

@Component({
  selector: 'app-planner',
  imports: [
    NgTemplateOutlet,
    ButtonModule,
    SelectModule,
    FormsModule,
    LucideChevronDown,
    LucideChevronLeft,
    LucideChevronRight,
    LucideList,
    LucideCalendarDays,
  ],
  templateUrl: './planner.html',
  styleUrl: './planner.scss',
})
export class Planner {
  protected readonly plan = inject(PlannerStore);
  protected readonly currentDay = this.plan.currentDay;
  protected readonly people = people;
  protected readonly editing = signal<Assignment | null>(null);
  protected readonly hours = signal<number | null>(null);
  protected readonly peak = computed(() => {
    const assignment = this.editing();
    return assignment ? this.plan.peakHours(assignment, this.hours() ?? 0) : 0;
  });
  protected readonly editorTitle = computed(() => {
    const assignment = this.editing();
    return assignment
      ? people.find((p) => p.id === assignment.personId)?.name +
          ' / ' +
          this.plan.projects.find((p) => p.id === assignment.projectId)?.name
      : '';
  });
  protected readonly dateLabel = dateLabel;
  protected readonly anchor = this.plan.anchor;
  protected readonly zoom = signal<Zoom>('quarter');
  protected readonly view = this.plan.view;
  protected readonly mobileTimeline = signal(false);
  protected readonly expanded = signal<ReadonlySet<string>>(new Set(['portal']));
  protected readonly zoomOptions: { value: Zoom; label: string }[] = [
    { value: 'week', label: '1 week' },
    { value: 'month', label: '1 month' },
    { value: 'quarter', label: '3 months' },
    { value: 'half', label: '6 months' },
  ];
  protected readonly range = computed(() => visibleRange(this.anchor(), this.zoom()));
  protected readonly rangeLabel = computed(() => dateLabel(this.range()));
  protected readonly totals = computed(() =>
    summarize(this.plan.visibleAssignments(), this.range()),
  );
  protected readonly dayCount = computed(() => this.range().end - this.range().start + 1);
  protected readonly detailed = computed(() => this.zoom() === 'week' || this.zoom() === 'month');
  protected readonly days = computed(() =>
    Array.from({ length: this.dayCount() }, (_, index) => {
      const value = this.range().start + index;
      const date = asDate(value);
      return {
        value,
        number: date.getUTCDate(),
        weekday: weekday.format(date),
        weekend: isWeekend(value),
        first: date.getUTCDate() === 1,
      };
    }),
  );
  protected readonly headings = computed(() => {
    const headings: { day: number; span: number; label: string }[] = [];
    for (const bucket of this.days()) {
      if (bucket.first || !headings.length) {
        headings.push({
          day: bucket.value,
          span: 0,
          label: monthName.format(asDate(bucket.value)),
        });
      }
      headings[headings.length - 1].span++;
    }
    return headings;
  });

  protected readonly rows = computed((): Row[] => {
    const projects = this.plan.projects.filter(
      (p) => !this.plan.projectFilter() || this.plan.projectFilter() === p.id,
    );
    const assignments = this.plan.visibleAssignments();
    const range = this.range();
    if (this.view() === 'person') {
      return people
        .filter((p) => assignments.some((a) => a.personId === p.id))
        .map((person) => ({
          id: person.id,
          label: person.name,
          detail: person.role,
          depth: 0,
          bars: assignments
            .filter((item) => item.personId === person.id)
            .map((item) => {
              const project = projects.find((entry) => entry.id === item.projectId);
              if (!project) throw new Error(`Unknown project ${item.projectId}`);
              return this.assignmentBar(item, project.name, project.tone);
            }),
        }));
    }

    return projects
      .filter((p) => assignments.some((a) => a.projectId === p.id))
      .flatMap((project) => {
        const entries = assignments.filter((item) => item.projectId === project.id);
        const total = summarize(entries, range);
        const rows: Row[] = [
          {
            id: project.id,
            label: project.name,
            depth: 0,
            period: dateLabel(project),
            detail: plannedWork(total),
            bars: [{ ...project, label: project.name, details: dateLabel(project) }],
          },
        ];
        if (!this.expanded().has(project.id)) return rows;

        for (const role of roles) {
          const roleEntries = entries.filter((item) => item.role === role);
          const subtotal = summarize(roleEntries, range);
          const visible = roleEntries.filter((item) => intersection(item, range));
          if (!visible.length) continue;
          rows.push({
            id: `${project.id}-${role}`,
            label: role,
            depth: 1,
            detail: plannedWork(subtotal),
            bars: [],
          });
          for (const person of people) {
            const work = visible.filter((item) => item.personId === person.id);
            if (!work.length) continue;
            rows.push({
              id: `${project.id}-${role}-${person.id}`,
              label: person.name,
              depth: 2,
              detail: `${summarize(work, range).hours} h`,
              bars: work.map((item) => this.assignmentBar(item, person.name, project.tone)),
            });
          }
        }
        return rows;
      });
  });

  protected columns(bar: DateRange): string | null {
    const range = this.range();
    const overlap = intersection(bar, range);
    return overlap ? `${overlap.start - range.start + 1} / ${overlap.end - range.start + 2}` : null;
  }

  protected move(direction: -1 | 1): void {
    this.anchor.set(shiftPeriod(this.range(), this.zoom(), direction));
  }

  protected edit(assignment: Assignment, dialog: HTMLDialogElement): void {
    this.editing.set(assignment);
    this.hours.set(assignment.hoursPerDay);
    dialog.showModal();
  }

  protected save(dialog: HTMLDialogElement): void {
    const assignment = this.editing();
    const hours = this.hours();
    if (!assignment || !hours || hours <= 0 || hours > 8) return;
    this.plan.assignments.update((items) =>
      items.map((a) => (a.id === assignment.id ? { ...a, hoursPerDay: hours } : a)),
    );
    dialog.close();
  }

  protected toggle(projectId: string): void {
    this.expanded.update((current) => {
      const next = new Set(current);
      if (!next.delete(projectId)) next.add(projectId);
      return next;
    });
  }

  private assignmentBar(item: Assignment, label: string, tone: string): Bar {
    return {
      ...item,
      assignment: item,
      label:
        this.view() === 'person'
          ? label + ' · ' + item.hoursPerDay * 12.5 + '%'
          : item.hoursPerDay * 12.5 + '%',
      tone,
      details: `${dateLabel(item)} · ${item.role} · ${item.hoursPerDay} h/day`,
    };
  }
}
