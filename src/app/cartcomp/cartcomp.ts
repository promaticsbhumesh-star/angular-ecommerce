import { Component, inject } from '@angular/core';
import { Cart } from '../cart';

@Component({
  selector: 'app-cartcomp',
  imports: [],
  templateUrl: './cartcomp.html',
  styleUrl: './cartcomp.css',
})
export class Cartcomp {
  cart = inject(Cart)
  
}
