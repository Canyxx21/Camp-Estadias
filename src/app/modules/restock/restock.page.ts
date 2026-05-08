import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule, FormGroup, FormBuilder, Validators } from '@angular/forms';
import { 
  IonContent, IonHeader, IonTitle, IonToolbar, IonCard, IonCardHeader, 
  IonCardTitle, IonCardContent, IonItem, IonLabel, IonButton, IonSelect, 
  IonSelectOption, IonInput, IonButtons, IonMenuButton
} from '@ionic/angular/standalone';
import { Observable } from 'rxjs';

import { ProductService } from '../../services/product';
import { Product } from '../../models/product';

@Component({
  selector: 'app-restock',
  templateUrl: './restock.page.html',
  styleUrls: ['./restock.page.scss'],
  standalone: true,
  imports: [
    CommonModule, FormsModule, ReactiveFormsModule, IonContent, IonHeader, 
    IonTitle, IonToolbar, IonCard, IonCardHeader, IonCardTitle, IonCardContent, 
    IonItem, IonLabel, IonButton, IonSelect, IonSelectOption, IonInput, IonButtons, IonMenuButton
  ]
})
export class RestockPage implements OnInit {
  products$!: Observable<Product[]>;
  restockForm!: FormGroup;

  constructor(
    private productService: ProductService,
    private fb: FormBuilder
  ) { }

  ngOnInit() {
    this.products$ = this.productService.getProducts();
    
    // Formulario con el producto entero y la cantidad a ingresar
    this.restockForm = this.fb.group({
      product: [null, Validators.required],
      quantity: [null, [Validators.required, Validators.min(1)]]
    });
  }

  async onRestock() {
    if (this.restockForm.valid) {
      const selectedProduct: Product = this.restockForm.value.product;
      const quantityToAdd: number = this.restockForm.value.quantity;

      // La matemática inversa a la caja: aquí sumamos
      const newStock = selectedProduct.stock + quantityToAdd;

      try {
        await this.productService.updateProduct(selectedProduct.id!, { 
          stock: newStock,
          updatedAt: new Date()
        });
        
        alert(`¡Éxito! Se sumaron ${quantityToAdd} unidades a ${selectedProduct.name}. Nuevo stock: ${newStock}`);
        this.restockForm.reset();
        
      } catch (error) {
        console.error('Error al registrar entrada:', error);
        alert('Hubo un error al actualizar el inventario.');
      }
    }
  }
}