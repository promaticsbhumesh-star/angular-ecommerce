import { Component, inject } from '@angular/core';
import { SelectedProduct } from '../selected-product';
import { Cart } from '../cart';
import { Product } from '../../models/productinterface';
import { ProductResponse } from '../../models/productinterface';

@Component({
  selector: 'app-product',
  imports: [],
  templateUrl: './product.html',
  styleUrl: './product.css',
})
export class selProduct {
    private readonly selectedProduct = inject(SelectedProduct);
    readonly product = this.selectedProduct.product;
cart = inject(Cart)
      addToCart(product: Product | null) {
    if (!product) return;
    this.cart.addToCart(product);
  }
}
