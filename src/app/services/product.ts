import { Injectable, inject } from '@angular/core';
import { Firestore, collection, collectionData, addDoc, doc, updateDoc, deleteDoc } from '@angular/fire/firestore'; 
import { Observable } from 'rxjs';
import { Product } from '../models/product';

@Injectable({
  providedIn: 'root'
})
export class ProductService {
  // Inyección de Firestore
  private firestore = inject(Firestore);

  constructor() { }

  // Método base para leer los productos en tiempo real
  getProducts(): Observable<Product[]> {
    const productsRef = collection(this.firestore, 'products');
    // collectionData mantiene la sincronización en tiempo real con Firestore
    return collectionData(productsRef, { idField: 'id' }) as Observable<Product[]>;
  }
  // Método para agregar un nuevo producto
  addProduct(product: Product) {
    const productsRef = collection(this.firestore, 'products');
    return addDoc(productsRef, product);
  }
  // MODIFICAR: Recibe el ID y los campos que cambiaron
  updateProduct(id: string, product: Partial<Product>) {
    const productDocRef = doc(this.firestore, `products/${id}`);
    return updateDoc(productDocRef, product);
  }

  // ELIMINAR: Recibe solo el ID
  deleteProduct(id: string) {
    const productDocRef = doc(this.firestore, `products/${id}`);
    return deleteDoc(productDocRef);
  }
}