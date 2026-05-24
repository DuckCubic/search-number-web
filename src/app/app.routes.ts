import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'game',
    loadComponent: () => import('../features/game/game').then((m) => m.Game),
  },
  {
    path: 'setting',
    loadComponent: () => import('../features/setting/setting').then((m) => m.Setting),
  },
  {
    path: 'help',
    loadComponent: () => import('../features/helps/helps').then((m) => m.Helps),
  },
];
