import { Component, computed, inject, signal, viewChild, ElementRef } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ButtonModule } from 'primeng/button';
import { PlanningStore } from '../../planning/planning-store';
import { peakHours } from '../../planning/workload';
import { people } from '../../planning/planning-fixtures';
import { dateLabel } from '../../planning/date-label';
import type { Assignment } from '../../planning/planning-models';
@Component({
  selector: 'app-allocation-editor',
  imports: [FormsModule, ButtonModule],
  templateUrl: './allocation-editor.html',
  styleUrl: './allocation-editor.scss',
})
export class AllocationEditor {
  private readonly plan = inject(PlanningStore);
  private readonly dialogElement = viewChild.required<ElementRef<HTMLDialogElement>>('dialog');
  protected readonly dateLabel = dateLabel;
  protected readonly editing = signal<Assignment | null>(null);
  protected readonly hours = signal<number | null>(null);
  protected readonly peak = computed(() => {
    const assignment = this.editing();
    return assignment ? peakHours(this.plan.assignments(), assignment, this.hours() ?? 0) : 0;
  });
  protected readonly editorTitle = computed(() => {
    const assignment = this.editing();
    return assignment
      ? people.find((p) => p.id === assignment.personId)?.name +
          ' / ' +
          this.plan.projects.find((p) => p.id === assignment.projectId)?.name
      : '';
  });
  open(assignment: Assignment): void {
    this.editing.set(assignment);
    this.hours.set(assignment.hoursPerDay);
    this.dialogElement().nativeElement.showModal();
  }

  protected save(dialog: HTMLDialogElement): void {
    const assignment = this.editing();
    const hours = this.hours();
    if (!assignment || !hours || hours <= 0 || hours > 8) return;
    this.plan.updateAllocation(assignment.id, hours);
    dialog.close();
  }
}
