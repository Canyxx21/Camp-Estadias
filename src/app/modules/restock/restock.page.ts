import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule, FormGroup, FormBuilder, Validators } from '@angular/forms';
import { 
  IonContent, IonHeader, IonTitle, IonToolbar, IonCard, IonCardHeader, 
  IonCardTitle, IonCardContent, IonItem, IonLabel, IonButton, IonSelect, 
  IonSelectOption, IonInput, IonButtons, IonMenuButton, IonIcon, ToastController
} from '@ionic/angular/standalone';
import { Observable } from 'rxjs';
import { addIcons } from 'ionicons';
import { ProductService } from '../../services/product';
import { Product } from '../../models/product';
import { arrowDownCircleOutline, cubeOutline, layersOutline, addCircleOutline } from 'ionicons/icons';

@Component({
  selector: 'app-restock',
  templateUrl: './restock.page.html',
  styleUrls: ['./restock.page.scss'],
  standalone: true,
  imports: [IonIcon, 
    CommonModule, FormsModule, ReactiveFormsModule, IonContent, IonHeader, 
    IonTitle, IonToolbar, IonCard, IonCardHeader, IonCardTitle, IonCardContent, 
    IonButton, IonSelect, IonSelectOption, IonInput, IonButtons, IonMenuButton
  ]
})
export class RestockPage implements OnInit {
  products$!: Observable<Product[]>;
  restockForm!: FormGroup;

  constructor(
    private productService: ProductService,
    private fb: FormBuilder,
    private toastCtrl: ToastController
  ) { 
    addIcons({ arrowDownCircleOutline, cubeOutline, layersOutline, addCircleOutline });
  }

  ngOnInit() {
    this.products$ = this.productService.getProducts();
    
    this.restockForm = this.fb.group({
      product: [null, Validators.required],
      quantity: [null, [Validators.required, Validators.min(1)]]
    });
  }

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

  async onRestock() {
    if (this.restockForm.valid) {
      const selectedProduct: Product = this.restockForm.value.product;
      const quantityToAdd: number = this.restockForm.value.quantity;

      const newStock = selectedProduct.stock + quantityToAdd;

      try {
        await this.productService.updateProduct(selectedProduct.id!, { 
          stock: newStock,
          updatedAt: new Date()
        });
        
        this.showNotification(
          `Success! Added ${quantityToAdd} units to ${selectedProduct.name}. New stock: ${newStock}`,
          'success',
          'checkmark-circle'
        );
        this.restockForm.reset();
        
      } catch (error) {
        console.error('Error updating inventory:', error);
        this.showNotification(
          'An error occurred while updating inventory.',
          'danger',
          'warning'
        );
      }
    }
  }
}