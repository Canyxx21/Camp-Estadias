import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { 
  IonContent, IonHeader, IonTitle, IonToolbar, IonGrid, IonRow, IonCol, 
  IonCard, IonCardHeader, IonCardTitle, IonCardContent, IonButton, 
  IonIcon, IonList, IonItem, IonLabel, IonBadge, IonFooter, IonButtons, IonMenuButton, ToastController
} from '@ionic/angular/standalone';
import { Observable } from 'rxjs';

import { ProductService } from '../../services/product';
import { Product } from '../../models/product';
import { addIcons } from 'ionicons';
import { 
  cartOutline, addCircleOutline, removeCircleOutline, trashOutline, 
  checkmarkCircle, warning, storefrontOutline, receiptOutline,
  checkmarkCircleOutline, cafeOutline, shirtOutline, sparklesOutline, giftOutline, cubeOutline
} from 'ionicons/icons';

export interface CartItem {
  product: Product;
  quantity: number;
}

@Component({
  selector: 'app-pos',
  templateUrl: './pos.page.html',
  styleUrls: ['./pos.page.scss'],
  standalone: true,
  imports: [
    CommonModule, IonContent, IonHeader, IonTitle, IonToolbar, IonGrid, IonRow, IonCol, 
    IonCard, IonCardHeader, IonCardTitle, IonCardContent, IonButton, 
    IonIcon, IonList, IonItem, IonLabel, IonBadge, IonFooter, IonButtons, IonMenuButton
  ]
})
export class PosPage implements OnInit {
  products$!: Observable<Product[]>;
  cart: CartItem[] = [];

  constructor(
    private productService: ProductService,
    private toastCtrl: ToastController
  ) {
    addIcons({ 
      cartOutline, addCircleOutline, removeCircleOutline, trashOutline, 
      checkmarkCircle, warning, storefrontOutline, receiptOutline,
      checkmarkCircleOutline, cafeOutline, shirtOutline, sparklesOutline, giftOutline, cubeOutline
    });
  }

  ngOnInit() {
    this.products$ = this.productService.getProducts();
  }

  // Helper to show a toast notification
  async showNotification(message: string, color: string, icon: string) {
    const toast = await this.toastCtrl.create({
      message: message,
      duration: 2500,
      position: 'bottom',
      color: color,
      icon: icon
    });
    await toast.present();
  }

  addToCart(product: Product) {
    const existingItem = this.cart.find(item => item.product.id === product.id);
    
    if (existingItem) {
      if (existingItem.quantity < product.stock) {
        existingItem.quantity++;
      } else {
        this.showNotification('Insufficient stock.', 'warning', 'warning');
      }
    } else {
      if (product.stock > 0) {
        this.cart.push({ product, quantity: 1 });
      } else {
        this.showNotification('This product is out of stock.', 'danger', 'warning');
      }
    }
  }

  getCategoryKey(category: string): string {
    const keys: Record<string, string> = {
      'Snacks':    'snacks',
      'Ropa':      'clothing',
      'Higiene':   'higiene',
      'Souvenirs': 'souvenir',
    };
    return keys[category] ?? 'default';
  }

  getCategoryIcon(category: string): string {
    const icons: Record<string, string> = {
      'Snacks':    'cafe-outline',
      'Ropa':      'shirt-outline',
      'Higiene':   'sparkles-outline',
      'Souvenirs': 'gift-outline',
    };
    return icons[category] ?? 'cube-outline';
  }

  decreaseQuantity(item: CartItem) {
    item.quantity--;
    if (item.quantity === 0) {
      this.cart = this.cart.filter(cartItem => cartItem.product.id !== item.product.id);
    }
  }

  get totalAmount() {
    return this.cart.reduce((total, item) => total + (item.product.price * item.quantity), 0);
  }

  clearCart() {
    this.cart = [];
  }

  async checkout() {
    if (this.cart.length === 0) return;

    try {
      for (const item of this.cart) {
        const newStock = item.product.stock - item.quantity;
        await this.productService.updateProduct(item.product.id!, { 
          stock: newStock,
          updatedAt: new Date()
        });
      }

      const totalPaid = this.totalAmount;
      this.clearCart();

      this.showNotification(`Sale completed! Total: $${totalPaid.toFixed(2)}`, 'success', 'checkmark-circle');

    } catch (error) {
      console.error('Error processing sale:', error);
      this.showNotification('Connection error while processing sale.', 'danger', 'warning');
    }
  }
}