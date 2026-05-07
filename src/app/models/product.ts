export interface Product {
  id?: string;
  name: string;
  category: string;
  price: number;
  stock: number;
  minStock: number;
  barcode?: string;
  status: boolean;
  updatedAt?: any; // Usaremos Timestamp de Firestore más adelante
}