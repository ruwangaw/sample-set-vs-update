import { Component, computed, inject } from '@angular/core';
import { MatIconButton } from '@angular/material/button';
import { MatIcon, MatIconModule } from '@angular/material/icon';
import { MatToolbarModule } from '@angular/material/toolbar';
import { CartStore } from '../../store/cart.store';

@Component({
  selector: 'app-header',
  imports: [MatToolbarModule, MatIconButton, MatIconModule],
  templateUrl: './header.component.html',
  styleUrl: './header.component.css',
})
export class HeaderComponent {
  private cartStore: CartStore = inject(CartStore);

  totalItems = computed(() => this.cartStore.cart().length);
}
