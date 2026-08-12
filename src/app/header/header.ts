import { Component, computed, inject, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { Cart } from '../cart';
import { Location } from '@angular/common';

@Component({
  selector: 'app-header',
  imports: [RouterLink],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header {
  private readonly router = inject(Router);

  
  readonly searchQuery = signal('');
private readonly cart = inject(Cart);

length = computed(() => this.cart.items().length);
location = inject(Location)

  goBack(): void {
    this.location.back();
  }

  goToSearchPage() {
    this.router.navigate(['/search']);
  }
naviagteToCart(){
  this.router.navigate(['/cart'])
}
  onSearchInput(event: Event) {
    const value = (event.target as HTMLInputElement).value;
    this.searchQuery.set(value);

    this.router.navigate(['/search'], {
      queryParams: { q: value },
    });
  }
}