import { Component } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { CommonModule } from '@angular/common';
import { Observable, of } from 'rxjs';
import { switchMap } from 'rxjs/operators';
import {
  IonApp, IonRouterOutlet, IonSplitPane, IonMenu, IonHeader, IonToolbar,
  IonTitle, IonContent, IonList, IonListHeader, IonMenuToggle,
  IonItem, IonIcon, IonLabel, IonFooter, IonButton
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import {
  cubeOutline, cashOutline, documentTextOutline, logOutOutline,
  downloadOutline, statsChartOutline, leafOutline, receiptOutline,
  barChartOutline, personOutline, arrowDownCircleOutline, peopleOutline // <-- Agregado peopleOutline
} from 'ionicons/icons';
import { AuthService } from './services/auth'; // Revisa que la ruta a tu auth.service.ts sea correcta

@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  styleUrls: ['app.component.scss'],
  standalone: true,
  imports: [
    CommonModule, RouterLink, RouterLinkActive, IonApp, IonRouterOutlet, 
    IonSplitPane, IonMenu, IonHeader, IonToolbar, IonTitle, IonContent, 
    IonList, IonListHeader, IonMenuToggle, IonItem, IonIcon, IonLabel, 
    IonFooter, IonButton
  ]
})
export class AppComponent {
  isLoggedIn$: Observable<boolean>;
  userProfile$!: Observable<any>; // <-- Variable para leer el rol del usuario

  // Tu menú normal (lo ven cajeros y admins)
  menuItems = [
    { label: 'Inventory',      icon: 'cube-outline',              route: '/products'  },
    { label: 'Point of Sale',  icon: 'receipt-outline',           route: '/pos'       },
    { label: 'Stock Entry',    icon: 'arrow-down-circle-outline', route: '/restock'   },
    { label: 'Dashboard',      icon: 'bar-chart-outline',         route: '/dashboard' },
    { label: 'Reports',        icon: 'document-text-outline',     route: '/reports'   },
  ];

  constructor(private authService: AuthService, private router: Router) {
    addIcons({
      cubeOutline, cashOutline, documentTextOutline, logOutOutline,
      downloadOutline, statsChartOutline, leafOutline, receiptOutline,
      barChartOutline, personOutline, arrowDownCircleOutline, peopleOutline // <-- Registrado aquí
    });
    
    // 1. Saber si hay alguien logueado para mostrar el menú
    this.isLoggedIn$ = this.authService.isLoggedIn();

    // 2. Leer el perfil de Firestore para saber su Rol
    this.userProfile$ = this.authService.user$.pipe(
      switchMap(user => {
        if (user) {
          return this.authService.getUserProfile(user.uid);
        } else {
          return of(null);
        }
      })
    );
  }

  async logout() {
    await this.authService.logout();
    this.router.navigate(['/login'], { replaceUrl: true });
  }
}