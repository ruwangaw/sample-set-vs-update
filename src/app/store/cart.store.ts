import { Injectable, signal } from '@angular/core';
import { CartItem } from '../model/cart-item';

@Injectable({ providedIn: 'root' })
export class CartStore {
  cart = signal<CartItem[]>([]);

  addWithSet(item: CartItem) {
    const current = this.cart();
    this.cart.set([...current, item]);
  }

  addWithUpdate(item: CartItem) {
    this.cart.update((list) => [...list, item]);
  }

  addFiveUsingSet() {
    for (let i = 1; i <= 5; i++) {
      const item = { id: i, name: `Item ${i}`, qty: 1 };
      const current = this.cart();
      setTimeout(() => {
        this.cart.set([...current, item]);
      }, 100);
    }
  }

  addFiveUsingUpdate() {
    for (let i = 1; i <= 5; i++) {
      const item = { id: i, name: `Item ${i}`, qty: 1 };
      setTimeout(() => {
        this.cart.update((list) => [...list, item]);
      }, 100);
    }
  }
}
