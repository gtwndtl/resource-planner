import { Routes } from '@angular/router';
export const routes: Routes = [
  {
    path: 'projects',
    loadComponent: () => import('./projects/projects-page').then((m) => m.ProjectsPage),
  },
  { path: 'people', loadComponent: () => import('./people/people-page').then((m) => m.PeoplePage) },
  {
    path: '',
    loadComponent: () => import('./calendar/calendar-page').then((module) => module.CalendarPage),
  },
];
