import { Component, signal } from '@angular/core';
import { HeaderComponent } from './layout/header.component/header.component';
import { CartComponent } from './component/cart.component/cart.component';

@Component({
  selector: 'app-root',
  imports: [HeaderComponent, CartComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('sample-set-vs-update');
}
