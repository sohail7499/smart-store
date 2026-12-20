import { Component, computed, signal } from '@angular/core';
import { Product } from '../../services/product-interface';
import { ProductsService } from '../../services/products';
import { RouterLink } from '@angular/router';
import { CurrencyPipe } from '@angular/common';
import { SearchComponent } from '../search-component/search-component';
import { CartService } from '../../services/cart';

@Component({
  imports: [CurrencyPipe, RouterLink, SearchComponent],
  selector: 'app-home',
  styleUrl: './home.css',
  templateUrl: './home.html',
})
export class Home {
  inputSearch = signal('');
  productData = signal<Product[]>([]);
  constructor(
    private productService: ProductsService,
    private cartSerivece: CartService,
  ) {}

  ngOnInit() {
    this.productService.getProducts().subscribe((respone) => {
      this.productData.set(respone.products);
    });
  }

  filteredProduct = computed(() => {
    const search = this.inputSearch().trim().toLowerCase();

    return this.productData().filter((product) => {
      return (
        product.title.toLowerCase().includes(search) ||
        product.category.toLowerCase().includes(search)
      );
    });
  });

  addToCart(productId: number) {
    this.cartSerivece
      .addToCart(productId)
      .subscribe({
        next: (response) => console.log(response),
        error: (error) => console.error('API Error:', error),
      });
  }
}
