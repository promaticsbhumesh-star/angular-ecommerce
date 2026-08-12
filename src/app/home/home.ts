import { Component, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { HttpRequest } from '../http-request';
import { Product, ProductResponse } from '../../models/productinterface';
import { Cart } from '../cart';
import { Router } from '@angular/router';
import { SelectedProduct } from '../selected-product';

@Component({
  selector: 'app-home',
  imports: [],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  private readonly http = inject(HttpRequest);
   private readonly cart = inject(Cart);
   router = inject(Router)
   selectedproduct = inject(SelectedProduct)

readonly products = toSignal(this.http.getProducts(), {
  initialValue: {
    products: [],
    total: 0,
    skip: 0,
    limit: 0,
  } as ProductResponse,
});
  addToCart(product: Product) {
    console.log(product)
    this.cart.addToCart(product);
  }
  navigateToProduct(product : Product){
    this.router.navigate(['/product'])
    this.selectedproduct.set(product)
  }
}
