import { Injectable, signal, computed } from '@angular/core';
import { Product } from '../models/productinterface';
// import { Product } from './models/productinterface';

export interface CartItem {
  product: Product;
  quantity: number;
}

@Injectable({
  providedIn: 'root',
})
export class Cart {
  // the actual list of items in the cart
  readonly items = signal<CartItem[]>([]);

  // total number of items (adds up quantities) — used for the badge
  readonly totalCount = computed(() =>
    this.items().reduce((sum, item) => sum + item.quantity, 0)
  );

//   total price of everything in the cart
  readonly totalPrice = computed(() =>
    this.items().reduce((sum, item) => sum + item.product.price * item.quantity, 0)
  );

  addToCart(product: Product) {
    const currentItems = this.items();
    const existingItem = currentItems.find((item) => item.product.id === product.id);

    if (existingItem) {
      // already in cart, just bump the quantity
      this.items.set(
        currentItems.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      );
    } else {
      // new product, add it with quantity 1
      this.items.set([...currentItems, { product, quantity: 1 }]);
    }
  }

  removeFromCart(productId: number) {
    this.items.set(this.items().filter((item) => item.product.id !== productId));
  }

  increaseQuantity(productId: number) {
    this.items.set(
      this.items().map((item) =>
        item.product.id === productId
          ? { ...item, quantity: item.quantity + 1 }
          : item
      )
    );
  }

  decreaseQuantity(productId: number) {
    const item = this.items().find((i) => i.product.id === productId);

    if (item && item.quantity <= 1) {
      this.removeFromCart(productId);
      return;
    }

    this.items.set(
      this.items().map((i) =>
        i.product.id === productId ? { ...i, quantity: i.quantity - 1 } : i
      )
    );
  }

  clearCart() {
    this.items.set([]);
  }
}