import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Product } from '../models/product.interface';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './products.html',
  styleUrl: './products.css'
})
export class ProductsComponent {
  showModal = false;
  selectedProduct: Product | null = null;

  products: Product[] = [
    { id: 1, name: 'Laptop Pro', category: 'Electronics', price: 1299.99, stock: 15, status: 'Available', description: 'High-performance laptop', brand: 'TechBrand', rating: 4.8, imageUrl: '' },
    { id: 2, name: 'Wireless Mouse', category: 'Accessories', price: 29.99, stock: 0, status: 'Out of Stock', description: 'Ergonomic wireless mouse', brand: 'ClickMaster', rating: 4.5, imageUrl: '' },
    { id: 3, name: 'USB-C Hub', category: 'Accessories', price: 49.99, stock: 3, status: 'Limited', description: '7-in-1 USB-C hub', brand: 'ConnectAll', rating: 4.2, imageUrl: '' },
    { id: 4, name: 'Mechanical Keyboard', category: 'Accessories', price: 89.99, stock: 20, status: 'Available', description: 'Tactile mechanical keyboard', brand: 'TypeFast', rating: 4.7, imageUrl: '' },
    { id: 5, name: 'Monitor 27"', category: 'Electronics', price: 399.99, stock: 8, status: 'Available', description: '4K IPS display monitor', brand: 'ViewMax', rating: 4.6, imageUrl: '' },
    { id: 6, name: 'Webcam HD', category: 'Electronics', price: 69.99, stock: 0, status: 'Out of Stock', description: '1080p HD webcam', brand: 'ClearVision', rating: 4.3, imageUrl: '' },
    { id: 7, name: 'Desk Lamp', category: 'Office', price: 39.99, stock: 25, status: 'Available', description: 'LED adjustable desk lamp', brand: 'BrightWork', rating: 4.1, imageUrl: '' },
    { id: 8, name: 'Headphones', category: 'Electronics', price: 149.99, stock: 2, status: 'Limited', description: 'Noise-cancelling headphones', brand: 'SoundPro', rating: 4.9, imageUrl: '' },
    { id: 9, name: 'Phone Stand', category: 'Accessories', price: 19.99, stock: 50, status: 'Available', description: 'Adjustable aluminum stand', brand: 'HoldIt', rating: 4.0, imageUrl: '' },
    { id: 10, name: 'SSD 1TB', category: 'Storage', price: 109.99, stock: 1, status: 'Limited', description: 'External portable SSD', brand: 'FastDrive', rating: 4.8, imageUrl: '' },
  ];

  viewProductDetails(product: Product): void {
    this.selectedProduct = product;
    this.showModal = true;
  }

  closeModal(): void {
    this.showModal = false;
  }
}