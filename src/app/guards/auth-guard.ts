import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth';
import { switchMap, map, take, of } from 'rxjs';

export const authGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthService);
  const router = inject(Router);

  return authService.user$.pipe(
    take(1),
    switchMap(user => {
      if (!user) {
        // Si ni siquiera está logueado, al login
        router.navigate(['/login']);
        return of(false);
      }
      
      // Si está logueado, vamos a ver su rol en Firestore
      return authService.getUserProfile(user.uid).pipe(
        map((profile: any) => {
          if (profile && profile.role !== 'pending') {
            // Si tiene rol de admin o cashier, lo dejamos pasar
            return true;
          } else {
            // Si es 'pending' o no tiene perfil, lo mandamos fuera
            alert('Your account is pending approval. Please contact the administrator.');
            authService.logout(); // Lo sacamos de la sesión
            router.navigate(['/login']);
            return false;
          }
        })
      );
    })
  );
};