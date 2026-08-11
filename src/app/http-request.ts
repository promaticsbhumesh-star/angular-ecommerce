import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { ProductResponse } from '../models/productinterface';

@Injectable({
  providedIn: 'root'
})
export class HttpRequest {
  private readonly http = inject(HttpClient);

  getProducts() {
    return this.http.get<ProductResponse>('https://dummyjson.com/products');
  }
  searchProducts(query: string) {
  return this.http.get <ProductResponse>(
    `https://dummyjson.com/products/search?q=${query}`
  );
}
}
