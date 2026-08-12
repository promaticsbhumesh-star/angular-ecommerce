import { Component, computed, inject, signal } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { HttpRequest } from '../http-request';
import { Product } from '../../models/productinterface';
import { Cart } from '../cart';
import { SelectedProduct } from '../selected-product';

@Component({
  selector: 'app-search',
  imports: [],
  templateUrl: './search.html',
  styleUrl: './search.css',
})
export class Search {
  private readonly httpRequest = inject(HttpRequest);
  private readonly route = inject(ActivatedRoute);

  private readonly cart = inject(Cart);
  selectedproduct = inject(SelectedProduct)
  router = inject(Router)

length = computed(() => this.cart.items().length);
  readonly products = signal<Product[]>([]);
  addToCart(product: Product) {
    console.log(product)
    this.cart.addToCart(product);
  }

  constructor() {
    this.route.queryParamMap.subscribe((params) => {
      this.searchProducts(params.get('q') ?? '');
    });
  }

  searchProducts(query: string) {
    const trimmedQuery = query.trim();

    if (!trimmedQuery) {
      this.products.set([]);
      return;
    }

    this.httpRequest.searchProducts(trimmedQuery).subscribe({
      next: (response) => this.products.set(response.products ?? []),
      error: () => this.products.set([]),
    });
  }
  navigateToProduct(product : Product){
    this.router.navigate(['/product'])
    this.selectedproduct.set(product)
  }
}

