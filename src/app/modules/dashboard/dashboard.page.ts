import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { 
  IonContent, IonHeader, IonTitle, IonToolbar, IonGrid, IonRow, IonCol, 
  IonCard, IonCardHeader, IonCardTitle, IonCardContent, IonIcon, 
  IonList, IonItem, IonLabel, IonBadge, IonButtons, IonMenuButton
} from '@ionic/angular/standalone';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { ProductService } from '../../services/product';
import { Product } from '../../models/product';
import { addIcons } from 'ionicons';
import { 
  warningOutline, cubeOutline, pricetagOutline, 
  leafOutline, checkmarkCircleOutline 
} from 'ionicons/icons';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.page.html',
  styleUrls: ['./dashboard.page.scss'],
  standalone: true,
  imports: [
    CommonModule, IonContent, IonHeader, IonTitle, IonToolbar, IonGrid, 
    IonRow, IonCol, IonCard, IonCardHeader, IonCardTitle, IonCardContent, 
    IonIcon, IonList, IonItem, IonLabel, IonBadge, IonButtons, IonMenuButton
  ]
})
export class DashboardPage implements OnInit {
  products$!: Observable<Product[]>;
  lowStockProducts$!: Observable<Product[]>;
  totalItems$!: Observable<number>;

  constructor(private productService: ProductService) {
    addIcons({ warningOutline, cubeOutline, pricetagOutline, leafOutline, checkmarkCircleOutline });
  }

  ngOnInit() {
    this.products$ = this.productService.getProducts();

    this.lowStockProducts$ = this.products$.pipe(
      map(products => products.filter(p => p.stock <= p.minStock))
    );

    this.totalItems$ = this.products$.pipe(
      map(products => products.length)
    );
  }
}