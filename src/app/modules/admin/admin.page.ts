import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { 
  IonContent, IonHeader, IonTitle, IonToolbar, IonCard, IonCardHeader, 
  IonCardTitle, IonCardContent, IonBadge, IonButton, IonButtons, IonMenuButton, IonIcon } from '@ionic/angular/standalone';
import { Observable } from 'rxjs';
import { shieldCheckmarkOutline, peopleOutline, receiptOutline } from 'ionicons/icons';
import { AuthService } from '../../services/auth';
import { addIcons } from 'ionicons';

@Component({
  selector: 'app-admin',
  templateUrl: './admin.page.html',
  styleUrls: ['./admin.page.scss'],
  standalone: true,
  imports: [IonIcon, 
    CommonModule, IonContent, IonHeader, IonTitle, IonToolbar, IonCard, 
    IonCardHeader, IonCardTitle, IonCardContent, IonBadge, IonButton, IonButtons, IonMenuButton
  ]
})
export class AdminPage implements OnInit {
  users$!: Observable<any[]>;

  constructor(private authService: AuthService) { 
    

addIcons({ shieldCheckmarkOutline, peopleOutline, receiptOutline });
  }

  ngOnInit() {
    // Cargamos todos los usuarios al iniciar la pantalla
    this.users$ = this.authService.getAllUsers();
  }

  async approveUser(uid: string, role: string) {
    try {
      await this.authService.updateUserRole(uid, role);
      alert('User role updated successfully!');
    } catch (error) {
      console.error('Error updating role:', error);
      alert('There was an error updating the user.');
    }
  }
}