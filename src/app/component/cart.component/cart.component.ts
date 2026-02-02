import { Component, inject, signal } from '@angular/core';
import { CartStore } from '../../store/cart.store';
import { MatButton, MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-cart',
  imports: [MatButtonModule, MatButton],
  templateUrl: './cart.component.html',
  styleUrl: './cart.component.css',
})
export class CartComponent {
  cartStore: CartStore = inject(CartStore);
  addFiveSet() {
    this.cartStore.addFiveUsingSet();
  }

  addFiveUpdate() {
    this.cartStore.addFiveUsingUpdate();
  }

}
