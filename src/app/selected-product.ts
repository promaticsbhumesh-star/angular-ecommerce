import { Injectable, signal } from '@angular/core';
import { Product } from '../models/productinterface';

@Injectable({ providedIn: 'root' })
export class SelectedProduct {
  readonly product = signal<Product | null>(null);

  set(product: Product) {
    this.product.set(product);
  }
}