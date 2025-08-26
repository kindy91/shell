import { Routes } from '@angular/router';
import { MicrofrontendContainer } from './microfrontend-container/microfrontend-container';

export const routes: Routes = [
  {
    path: 'internal',
    loadComponent: () => import('./internal/internal').then((m) => m.Internal),
  },
  {
    path: 'mf1-external',
    component: MicrofrontendContainer,
    loadChildren: () => import('./mf1.routes').then((m) => m.mf1Routes),
  },
];
