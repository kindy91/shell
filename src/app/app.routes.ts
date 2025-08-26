import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'internal',
    loadComponent: () => import('./internal/internal').then((m) => m.Internal),
  },
];
