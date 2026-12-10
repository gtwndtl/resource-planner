import { Component, input, output } from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import { LucideChevronRight } from '@lucide/angular';
import { intersection } from '../../planning/calendar-dates';
import type { Assignment, DateRange, Zoom } from '../../planning/planning-models';
export interface Bar extends DateRange {
  assignment?: Assignment;
  id: string;
  label: string;
  details: string;
  tone: string;
}

export interface Row {
  id: string;
  label: string;
  detail: string;
  period?: string;
  depth: number;
  bars: Bar[];
}

@Component({
  selector: 'app-timeline',
  host: { '[class.show-mobile]': 'showMobile()' },
  imports: [NgTemplateOutlet, LucideChevronRight],
  templateUrl: './timeline.html',
  styleUrl: './timeline.scss',
})
export class Timeline {
  readonly rows = input.required<Row[]>();
  readonly days =
    input.required<
      { value: number; number: number; weekday: string; weekend: boolean; first: boolean }[]
    >();
  readonly headings = input.required<{ day: number; span: number; label: string }[]>();
  readonly dayCount = input.required<number>();
  readonly range = input.required<DateRange>();
  readonly detailed = input.required<boolean>();
  readonly zoom = input.required<Zoom>();
  readonly view = input.required<'project' | 'person'>();
  readonly expanded = input.required<ReadonlySet<string>>();
  readonly currentDay = input.required<number>();
  readonly showMobile = input.required<boolean>();
  readonly toggleProject = output<string>();
  readonly selectAssignment = output<Assignment>();
  protected columns(bar: DateRange): string | null {
    const range = this.range();
    const overlap = intersection(bar, range);
    return overlap ? `${overlap.start - range.start + 1} / ${overlap.end - range.start + 2}` : null;
  }
}
