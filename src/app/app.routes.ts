import { Routes } from '@angular/router';
// 1. Importa tu guardia de seguridad
import { authGuard } from './guards/auth-guard'; // Asegúrate de que esta ruta sea correcta

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'dashboard',
    pathMatch: 'full',
  },
  
  // -----------------------------------------------------------------
  // RUTAS PÚBLICAS (No necesitan sesión)
  // -----------------------------------------------------------------
  {
    path: 'login',
    loadComponent: () => import('./modules/auth/login/login.page').then( m => m.LoginPage)
  },
  { 
    path: 'register', 
    loadComponent: () => import('./modules/register/register.page').then(m => m.RegisterPage) 
  },

  // -----------------------------------------------------------------
  // RUTAS PRIVADAS (Protegidas por el AuthGuard)
  // -----------------------------------------------------------------
  {
    path: 'dashboard',
    loadComponent: () => import('./modules/dashboard/dashboard.page').then( m => m.DashboardPage),
    canActivate: [authGuard]
  },
  {
    path: 'products',
    loadComponent: () => import('./modules/products/products.page').then( m => m.ProductsPage),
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
    path: 'reports',
    loadComponent: () => import('./modules/reports/reports.page').then( m => m.ReportsPage),
    canActivate: [authGuard] // <-- Faltaba protegerla
  },
  {
    path: 'admin',
    loadComponent: () => import('./modules/admin/admin.page').then( m => m.AdminPage),
    canActivate: [authGuard] // <-- Faltaba protegerla
  }
];