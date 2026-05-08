import { Injectable, inject } from '@angular/core';
import { Auth, signInWithEmailAndPassword, createUserWithEmailAndPassword, signOut, authState } from '@angular/fire/auth';
import { Firestore, doc, setDoc, collection, collectionData, updateDoc } from '@angular/fire/firestore';
import { Observable, map } from 'rxjs';
import { docData } from '@angular/fire/firestore';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private auth = inject(Auth);
  private firestore = inject(Firestore);

  // Observable del usuario autenticado (null si no está logueado)
  user$ = authState(this.auth);

  constructor() { }

  // -----------------------------------------------------------------
  // FUNCIONES DE AUTENTICACIÓN
  // -----------------------------------------------------------------

  login(email: string, password: string) {
    return signInWithEmailAndPassword(this.auth, email, password);
  }

  async register(email: string, password: string, displayName: string) {
    // 1. Crear usuario en Firebase Auth (automáticamente inicia sesión)
    const userCredential = await createUserWithEmailAndPassword(this.auth, email, password);
    const user = userCredential.user;

    // 2. Guardar datos adicionales en Firestore
    const userDocRef = doc(this.firestore, `users/${user.uid}`);
    await setDoc(userDocRef, {
      uid: user.uid,
      email: user.email,
      name: displayName,
      role: 'pending',      // Pendiente de aprobación por defecto
      createdAt: new Date()
    });

    // 3. 🔥 Cerrar sesión inmediatamente para que NO acceda automáticamente
    // Esto previene que un usuario 'pending' burle la seguridad y entre al dashboard
    await this.logout();

    return user;
  }

  logout() {
    return signOut(this.auth);
  }

  // Observable que indica si hay sesión activa (retorna true o false)
  isLoggedIn(): Observable<boolean> {
    return this.user$.pipe(map(user => !!user));
  }

  // -----------------------------------------------------------------
  // FUNCIONES PARA EL ADMIN PANEL (Gestión de roles)
  // -----------------------------------------------------------------

  // Obtener la lista de todos los usuarios registrados
  getAllUsers() {
    const usersRef = collection(this.firestore, 'users');
    return collectionData(usersRef, { idField: 'uid' }); 
  }
getUserProfile(uid: string) {
    const userDocRef = doc(this.firestore, `users/${uid}`);
    return docData(userDocRef);
  }
  // Cambiar el rol de un usuario (de 'pending' a 'admin' o 'cashier')
  updateUserRole(uid: string, newRole: string) {
    const userDocRef = doc(this.firestore, `users/${uid}`);
    return updateDoc(userDocRef, { role: newRole });
  }
}