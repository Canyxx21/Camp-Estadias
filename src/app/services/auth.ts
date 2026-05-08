import { Injectable } from '@angular/core';
import { Auth, signInWithEmailAndPassword, signOut, user } from '@angular/fire/auth';
import { map, Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class AuthService {
  user$: Observable<any>; // observable del usuario logueado

  constructor(private afAuth: Auth) {
    this.user$ = user(this.afAuth);
  }

  login(email: string, password: string) {
    return signInWithEmailAndPassword(this.afAuth, email, password);
  }

  logout() {
    return signOut(this.afAuth);
  }

  // Método útil para saber si hay sesión activa
 isLoggedIn(): Observable<boolean> {
    return this.user$.pipe(map(user => !!user));
  }
}