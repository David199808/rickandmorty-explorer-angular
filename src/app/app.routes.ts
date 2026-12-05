import { Routes } from '@angular/router';
import { Lista } from './paginas/lista/lista';

export const routes: Routes = [
  { path: '', component: Lista },
  {
    path: 'personaje/:id',
    loadComponent: () => import('./paginas/detalle/detalle').then((m) => m.Detalle),
  },
  {
    path: '**',
    loadComponent: () =>
      import('./paginas/no-encontrada/no-encontrada').then((m) => m.NoEncontrada),
  },
];
