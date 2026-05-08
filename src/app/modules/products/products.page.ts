import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule, FormGroup, FormBuilder, Validators } from '@angular/forms';
import { 
  IonContent, IonHeader, IonIcon, IonTitle, IonToolbar, IonItem, 
  IonButtons, IonButton, IonMenuButton, IonList, IonLabel, IonCard, 
  IonCardHeader, IonCardTitle, IonCardContent, IonInput, IonSelect, 
  IonSelectOption, IonChip 
} from '@ionic/angular/standalone';
import { Observable } from 'rxjs';
import { ProductService } from '../../services/product';
import { Product } from '../../models/product';
import { addIcons } from 'ionicons';
import { 
  createOutline, trashOutline, leafOutline, cubeOutline, pricetagOutline, 
  gridOutline, cashOutline, layersOutline, barcodeOutline, saveOutline, 
  closeOutline, listOutline, cafeOutline, shirtOutline, sparklesOutline, giftOutline
} from 'ionicons/icons';

@Component({
  selector: 'app-products',
  templateUrl: './products.page.html',
  styleUrls: ['./products.page.scss'],
  standalone: true,
  imports: [
    IonChip, IonIcon, IonContent, IonHeader, IonTitle, IonToolbar, 
    IonItem, IonButtons, IonButton, IonMenuButton, IonList, IonLabel, 
    IonCard, IonCardHeader, IonCardTitle, IonCardContent, IonInput, 
    IonSelect, IonSelectOption, CommonModule, FormsModule, ReactiveFormsModule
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
    addIcons({ 
      leafOutline, cubeOutline, pricetagOutline, gridOutline, cashOutline, 
      layersOutline, barcodeOutline, saveOutline, closeOutline, listOutline, 
      createOutline, trashOutline, cafeOutline, shirtOutline, sparklesOutline, giftOutline
    });
  }

  ngOnInit() {
    this.products$ = this.productService.getProducts();
    this.productForm = this.formBuilder.group({
      name:     ['', Validators.required],
      category: ['', Validators.required],
      price:    ['', Validators.required],
      stock:    ['', Validators.required],
      barcode:  ['']
    });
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

  getCategoryClass(category: string): string {
    const classes: Record<string, string> = {
      'Snacks':    'cat-snacks',
      'Ropa':      'cat-clothing',
      'Higiene':   'cat-hygiene',
      'Souvenirs': 'cat-souvenir',
    };
    return classes[category] ?? 'cat-default';
  }

  editProduct(product: Product) {
    this.isEditing = true;
    this.currentProductId = product.id!;
    this.productForm.patchValue({
      name:     product.name,
      category: product.category,
      price:    product.price,
      stock:    product.stock,
      barcode:  product.barcode
    });
  }

  async deleteProduct(id: string) {
    if (confirm('Are you sure you want to delete this product?')) {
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
        console.error('Error saving product:', error);
      }
    }
  }

  cancelEdit() {
    this.isEditing = false;
    this.currentProductId = null;
    this.productForm.reset();
  }
}