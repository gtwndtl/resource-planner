import { Component, computed, input, output } from '@angular/core';
import { asDate, day } from '../../planning/calendar-dates';

@Component({
  selector: 'app-month-picker',
  template: ` <div class="month">
      <strong>{{ label() }}</strong>
      <button aria-label="Previous month" (click)="move(-1)">‹</button>
      <button aria-label="Next month" (click)="move(1)">›</button>
    </div>
    <div class="dates">
      @for (name of weekdays; track $index) {
        <small>{{ name }}</small>
      }
      @for (cell of cells(); track cell.day) {
        <button
          [class.outside]="!cell.inside"
          [class.current]="cell.day === today()"
          [attr.aria-label]="cell.label"
          [attr.aria-pressed]="cell.day === anchor()"
          (click)="choose.emit(cell.day)"
        >
          {{ cell.number }}
        </button>
      }
    </div>`,
  styles: `
    :host {
      display: block;
    }
    .month,
    .dates {
      display: grid;
      align-items: center;
    }
    .month {
      grid-template-columns: 1fr 28px 28px;
      margin-bottom: 12px;
    }
    .dates {
      grid-template-columns: repeat(7, 1fr);
      text-align: center;
      gap: 3px 0;
    }
    button {
      color: var(--ink);
      background: none;
      border: none;
      border-radius: 50%;
      height: 28px;
      cursor: pointer;
    }
    button:hover {
      background: var(--selection);
    }
    .outside,
    small {
      color: var(--muted);
    }
    .dates button {
      font: inherit;
      font-size: 0.78rem;
      font-variant-numeric: tabular-nums;
    }
    .dates [aria-pressed='true'] {
      background: var(--accent);
      color: white;
    }
    .current {
      text-decoration: underline;
      text-underline-offset: 3px;
    }
    small {
      font-size: 11px;
    }
  `,
})
export class MonthPicker {
  readonly anchor = input.required<number>();
  readonly today = input.required<number>();
  readonly choose = output<number>();
  protected readonly weekdays = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];
  private readonly month = computed(() => asDate(this.anchor()));
  protected readonly label = computed(() =>
    this.month().toLocaleDateString('en', { month: 'short', year: 'numeric', timeZone: 'UTC' }),
  );
  protected readonly cells = computed(() => {
    const date = this.month();
    const first = day(date.getUTCFullYear(), date.getUTCMonth(), 1);
    const start = first - ((asDate(first).getUTCDay() + 6) % 7);
    return Array.from({ length: 42 }, (_, i) => {
      const value = asDate(start + i);
      return {
        day: start + i,
        number: value.getUTCDate(),
        inside: value.getUTCMonth() === date.getUTCMonth(),
        label: value.toISOString().slice(0, 10),
      };
    });
  });
  protected move(offset: number): void {
    const d = this.month();
    this.choose.emit(day(d.getUTCFullYear(), d.getUTCMonth() + offset, 1));
  }
}
