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
// Agregamos íconos para las notificaciones (checkmarkCircle y warning)
import { cartOutline, addCircleOutline, removeCircleOutline, trashOutline, checkmarkCircle, warning } from 'ionicons/icons';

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
    // Registramos los íconos nuevos
    addIcons({ cartOutline, addCircleOutline, removeCircleOutline, trashOutline, checkmarkCircle, warning });
  }

  ngOnInit() {
    this.products$ = this.productService.getProducts();
  }

  // 🛠️ FUNCIÓN AUXILIAR: Para no repetir el código del Toast 20 veces
  async mostrarNotificacion(mensaje: string, color: string, icono: string) {
    const toast = await this.toastCtrl.create({
      message: mensaje,
      duration: 2500,
      position: 'bottom',
      color: color,
      icon: icono
    });
    await toast.present();
  }

  // Función táctil para agregar al carrito (Ahora con Toasts)
  addToCart(product: Product) {
    const existingItem = this.cart.find(item => item.product.id === product.id);
    
    if (existingItem) {
      if (existingItem.quantity < product.stock) {
        existingItem.quantity++;
      } else {
        // Adiós alert(), hola Toast de advertencia
        this.mostrarNotificacion('No hay suficiente stock.', 'warning', 'warning');
      }
    } else {
      if (product.stock > 0) {
        this.cart.push({ product, quantity: 1 });
      } else {
        this.mostrarNotificacion('Este producto está agotado.', 'danger', 'warning');
      }
    }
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

  // Función para procesar el cobro (Ahora con Toasts)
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

      // Guardamos el total antes de limpiar para mostrarlo en el mensaje
      const totalPagado = this.totalAmount;
      this.clearCart();

      // Éxito nativo
      this.mostrarNotificacion(`¡Venta cobrada! Total: $${totalPagado.toFixed(2)}`, 'success', 'checkmark-circle');

    } catch (error) {
      console.error('Error al procesar la venta:', error);
      this.mostrarNotificacion('Error de conexión al cobrar.', 'danger', 'warning');
    }
  }
}