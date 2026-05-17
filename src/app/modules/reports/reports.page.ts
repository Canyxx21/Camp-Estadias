import { Component, OnInit, inject } from '@angular/core'; // <-- Agregamos inject
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { 
  IonContent, IonHeader, IonToolbar, IonTitle, IonButtons, IonButton, 
  IonIcon, IonGrid, IonRow, IonCol, IonSelect, IonSelectOption, 
  IonSearchbar, IonBadge, IonCard, IonCardContent, IonCardHeader, IonMenuButton 
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { barcodeOutline, printOutline, documentTextOutline, leafOutline, cubeOutline } from 'ionicons/icons';
import { ProductService } from '../../services/product';
import { Product } from '../../models/product';

// 👇 NUEVAS IMPORTACIONES DE FIREBASE 👇
import { Firestore, collection, collectionData } from '@angular/fire/firestore';

@Component({
  selector: 'app-reports',
  templateUrl: './reports.page.html',
  styleUrls: ['./reports.page.scss'],
  standalone: true,
  imports: [
    IonCardHeader, IonCardContent, IonCard, CommonModule, FormsModule,
    IonContent, IonHeader, IonToolbar, IonTitle, IonButtons, IonButton,
    IonIcon, IonGrid, IonRow, IonCol, IonSelect, IonSelectOption,
    IonSearchbar, IonBadge, IonMenuButton
  ]
})
export class ReportsPage implements OnInit {
  
  // 👇 INYECTAMOS FIREBASE AQUÍ 👇
  private firestore = inject(Firestore);

  // Datos del reporte
  reportId = 'REP-' + Math.floor(Math.random() * 1000000);
  today = new Date();
  auditorName = 'System Admin';

  // Productos y métricas
  allProducts: Product[] = [];
  filteredProducts: Product[] = [];
  totalProducts = 0;
  inventoryValue = 0;
  estimatedProfit = 0;
  weeklySales = 0; // Lo iniciamos en 0 porque Firebase lo va a actualizar
  lowStockCount = 0;
  outOfStockCount = 0;

  // Filtros y orden
  searchTerm = '';
  selectedCategory = 'all';
  selectedStatus = 'all';
  sortBy = 'name';

  constructor(
    private productService: ProductService
  ) {
    addIcons({documentTextOutline,printOutline,leafOutline,barcodeOutline,cubeOutline});
  }

  ngOnInit() {
    this.loadProducts();
    this.getRealSalesData(); // 👇 AHORA SÍ LLAMAMOS A LA FUNCIÓN AL ENTRAR
  }

  loadProducts() {
    this.productService.getProducts().subscribe(products => {
      this.allProducts = products;
      this.calculateMetrics();
      this.applyFilters();
    });
  }

  calculateMetrics() {
    this.totalProducts = this.allProducts.length;
    this.inventoryValue = this.allProducts.reduce((sum, p) => sum + (p.price * p.stock), 0);
    this.lowStockCount = this.allProducts.filter(p => p.stock <= (p.minStock || 5) && p.stock > 0).length;
    this.outOfStockCount = this.allProducts.filter(p => p.stock === 0).length;
  }

  applyFilters() {
    let filtered = [...this.allProducts];

    if (this.searchTerm.trim()) {
      const term = this.searchTerm.toLowerCase();
      filtered = filtered.filter(p => 
        p.name.toLowerCase().includes(term) || 
        (p.barcode && p.barcode.includes(term))
      );
    }

    if (this.selectedCategory !== 'all') {
      filtered = filtered.filter(p => p.category === this.selectedCategory);
    }

    if (this.selectedStatus !== 'all') {
      filtered = filtered.filter(p => {
        const status = this.getStockStatus(p).id;
        return status === this.selectedStatus;
      });
    }

    switch (this.sortBy) {
      case 'name':
        filtered.sort((a, b) => a.name.localeCompare(b.name));
        break;
      case 'qty-desc':
        filtered.sort((a, b) => b.stock - a.stock);
        break;
      case 'qty-asc':
        filtered.sort((a, b) => a.stock - b.stock);
        break;
      case 'value-desc':
        filtered.sort((a, b) => (b.price * b.stock) - (a.price * a.stock));
        break;
    }

    this.filteredProducts = filtered;
  }

  getStockStatus(product: Product): { id: string; label: string; color: string } {
    const min = product.minStock || 5;
    if (product.stock === 0) return { id: 'out-of-stock', label: 'Out of Stock', color: 'danger' };
    if (product.stock <= min) return { id: 'low-stock', label: 'Low Stock', color: 'warning' };
    return { id: 'in-stock', label: 'In Stock', color: 'success' };
  }

  // --- OBTENER VENTAS REALES DE FIREBASE ---
  getRealSalesData() {
    // Apuntamos a tu nueva colección 'sales'
    const salesRef = collection(this.firestore, 'sales'); 
    
    collectionData(salesRef).subscribe((salesArray: any[]) => {
      // Contamos cuántos tickets de venta (documentos) hay
      this.weeklySales = salesArray.length; 

      // Sumamos el campo 'total' de todos los tickets
      const totalRevenue = salesArray.reduce((acc, currentTicket) => {
        return acc + (currentTicket.total || 0); 
      }, 0);

      // Actualizamos la métrica de ganancias en el Dashboard
      this.estimatedProfit = totalRevenue; 
    });
  }

  printReport() {
  const printArea = document.getElementById('print-area');
  if (!printArea) return;

  const originalBody = document.body.innerHTML;
  document.body.innerHTML = printArea.innerHTML;
  window.print();
  document.body.innerHTML = originalBody;
  window.location.reload(); // restaura Angular después del print
}
}