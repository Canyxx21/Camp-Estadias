import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule, FormGroup, FormBuilder, Validators } from '@angular/forms';
import { 
  IonContent, IonHeader, IonIcon, IonTitle, IonToolbar, IonItem, IonButtons, IonButton,IonMenuButton,
  IonList, IonLabel, IonCard, IonCardHeader, IonCardTitle, IonCardContent, 
  IonInput, IonSelect, IonSelectOption 
} from '@ionic/angular/standalone';
import { Observable } from 'rxjs';
import { ProductService } from '../../services/product';
import { Product } from '../../models/product';
import { addIcons } from 'ionicons';
import { createOutline, trashOutline } from 'ionicons/icons';

@Component({
  selector: 'app-products',
  templateUrl: './products.page.html',
  styleUrls: ['./products.page.scss'],
  standalone: true,
  imports: [
    IonIcon, IonContent, IonHeader, IonTitle, IonToolbar, IonItem, IonButtons, IonButton,IonMenuButton,
    IonList, IonLabel, IonCard, IonCardHeader, IonCardTitle, IonCardContent,
    IonInput, IonSelect, IonSelectOption, CommonModule, FormsModule, ReactiveFormsModule, IonButtons, IonMenuButton
  ]
})
export class ProductsPage implements OnInit {
  products$!: Observable<Product[]>;
  productForm!: FormGroup;
  isEditing = false;
  currentProductId: string | null = null;

  constructor(
    private productService: ProductService,
    private formBuilder: FormBuilder
  ) {
    addIcons({ createOutline, trashOutline });
  }

  ngOnInit() {
    this.products$ = this.productService.getProducts();
    this.productForm = this.formBuilder.group({
      name: ['', Validators.required],
      category: ['', Validators.required],
      price: ['', Validators.required],
      stock: ['', Validators.required],
      barcode: ['']
    });
  }

  editProduct(product: Product) {
    this.isEditing = true;
    this.currentProductId = product.id!;
    this.productForm.patchValue({
      name: product.name,
      category: product.category,
      price: product.price,
      stock: product.stock,
      barcode: product.barcode
    });
  }

  async deleteProduct(id: string) {
    if (confirm('¿Estás seguro de eliminar este producto?')) {
      await this.productService.deleteProduct(id);
    }
  }

  async onSubmit() {
    if (this.productForm.valid) {
      const productData = {
        ...this.productForm.value,
        minStock: 10,
        status: true,
        updatedAt: new Date()
      };

      try {
        if (this.isEditing && this.currentProductId) {
          await this.productService.updateProduct(this.currentProductId, productData);
          this.isEditing = false;
          this.currentProductId = null;
        } else {
          await this.productService.addProduct(productData);
        }
        this.productForm.reset();
      } catch (error) {
        console.error('Error al guardar el producto:', error);
      }
    } else {
      console.error('Formulario inválido');
    }
  }

  // 🆕 Métoto para cancelar edición
  cancelEdit() {
    this.isEditing = false;
    this.currentProductId = null;
    this.productForm.reset();
  }

  addDummyProduct() {
    const newProduct: Product = {
      name: 'Gorra del Campamento',
      category: 'Ropa',
      price: 15.00,
      stock: 50,
      minStock: 10,
      barcode: '123456789012',
      status: true,
      updatedAt: new Date()
    };

    this.productService.addProduct(newProduct)
      .then(() => console.log('¡Producto guardado con éxito!'))
      .catch(error => console.error('Error al guardar:', error));
  }
}