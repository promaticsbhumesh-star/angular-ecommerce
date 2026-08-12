import { Component, inject } from '@angular/core';
import { Cart } from '../cart';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-cartcomp',
  imports: [CommonModule],
  templateUrl: './cartcomp.html',
  styleUrl: './cartcomp.css',
})
export class Cartcomp {
  cart = inject(Cart)
  
}
