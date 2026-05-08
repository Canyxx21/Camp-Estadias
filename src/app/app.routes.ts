import { Routes } from '@angular/router';
// 1. Importa tu guardia
import { authGuard } from './guards/auth-guard'; 

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'dashboard',
    pathMatch: 'full',
  },
  {
    path: 'login',
    loadComponent: () => import('./modules/auth/login/login.page').then( m => m.LoginPage)
  },
  {
    path: 'products',
    loadComponent: () => import('./modules/products/products.page').then( m => m.ProductsPage),
    // 2. Protegemos la ruta agregando el guardia aquí:
    canActivate: [authGuard] 
  },
  {
    path: 'pos',
    loadComponent: () => import('./modules/pos/pos.page').then( m => m.PosPage),
    canActivate: [authGuard]
  },
  {
    path: 'restock',
    loadComponent: () => import('./modules/restock/restock.page').then( m => m.RestockPage),
    canActivate: [authGuard] 
  },
  {
    path: 'dashboard',
    loadComponent: () => import('./modules/dashboard/dashboard.page').then( m => m.DashboardPage),
    canActivate: [authGuard]
  }
];