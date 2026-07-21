import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'showcase',
    pathMatch: 'full',
  },
  {
    path: 'showcase',
    loadComponent: () => import('./showcase.component').then((m) => m.ShowcaseComponent),
  },
  {
    path: 'all-themes',
    loadComponent: () =>
      import('./all-themes-demo.component').then((m) => m.AllThemesDemoComponent),
  },
  {
    path: 'classic',
    loadComponent: () => import('./app').then((m) => m.AppComponent),
  },
  {
    path: 'themed',
    loadComponent: () => import('./themed-demo.component').then((m) => m.ThemedDemoComponent),
  },
];
