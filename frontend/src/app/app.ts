import { Component, inject } from '@angular/core';
import { Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { LucideCalendarDays, LucideFolder, LucideUsers } from '@lucide/angular';
import { MonthPicker } from './shared/month-picker/month-picker';
import { CalendarState } from './calendar/calendar-state';

@Component({
  imports: [
    RouterLink,
    RouterLinkActive,
    RouterOutlet,
    MonthPicker,
    LucideCalendarDays,
    LucideFolder,
    LucideUsers,
  ],
  selector: 'app-root',
  styleUrl: './app.scss',
  templateUrl: './app.html',
})
export class App {
  protected readonly plan = inject(CalendarState);
  private readonly router = inject(Router);
  protected jump(day: number): void {
    this.plan.anchor.set(day);
    void this.router.navigateByUrl('/');
  }
}
