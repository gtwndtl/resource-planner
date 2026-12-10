import { Routes } from '@angular/router';
export const routes: Routes = [
  { path: 'projects', loadComponent: () => import('./planner/directory').then((m) => m.Directory) },
  { path: 'people', loadComponent: () => import('./planner/directory').then((m) => m.Directory) },
  { path: '', loadComponent: () => import('./planner/planner').then((module) => module.Planner) },
];
