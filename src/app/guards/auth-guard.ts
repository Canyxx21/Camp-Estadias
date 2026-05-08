import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth'; // Ajusta tu ruta
import { map, take } from 'rxjs';

export const authGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthService);
  const router = inject(Router);

  // Escuchamos el estado de Firebase
  return authService.user$.pipe(
    take(1), // Tomamos solo el primer valor que emita y cerramos la suscripción
    map(user => {
      if (user) {
        // Si hay usuario logueado, lo dejamos pasar
        return true;
      } else {
        // Si no hay usuario, lo pateamos al login
        router.navigate(['/login']);
        return false;
      }
    })
  );
};