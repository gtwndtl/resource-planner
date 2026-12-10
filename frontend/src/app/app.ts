import { Component, inject } from '@angular/core';
import { Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { LucideCalendarDays, LucideFolder, LucideUsers } from '@lucide/angular';
import { MonthPicker } from './planner/month-picker';
import { PlannerStore } from './planner/planner-store';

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
  protected readonly plan = inject(PlannerStore);
  private readonly router = inject(Router);
  protected jump(day: number): void {
    this.plan.anchor.set(day);
    void this.router.navigateByUrl('/');
  }
}
