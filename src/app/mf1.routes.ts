import { loadRemoteModule } from '@angular-architects/module-federation';
import { Routes } from '@angular/router';

export const mf1Routes: Routes = [
  {
    path: '',
    loadChildren: async () => {
      // TODO: remove fetch as soon as injection context becomes available https://github.com/angular/angular/issues/51532

      const remoteModule: RemoteModule = await loadRemoteModule({
        type: 'module',
        remoteEntry: `http://localhost:3000/remoteEntry.js`,
        exposedModule: './ExternalRoutes',
      });

      return remoteModule.externalRoutes;
    },
  },
];

interface RemoteModule {
  externalRoutes: Routes;
}
