import { Component, signal, computed } from '@angular/core';
import { ProductsService } from '../../services/products';
import { Product } from '../../services/product-interface';
import { CurrencyPipe } from '@angular/common';
import { SearchComponent } from '../search-component/search-component';
import { RouterLink } from '@angular/router';
import { CartService } from '../../services/cart';

@Component({
  imports: [CurrencyPipe, SearchComponent, RouterLink],
  selector: 'app-products',
  styleUrl: './products.css',
  templateUrl: './products.html',
})
export class Products {
  productData = signal<Product[]>([]);
  selectedCategory = signal('all');
  searchText = signal('');

  filteredProducts = computed(() => {
    const search = this.searchText().trim().toLowerCase();

    return this.productData().filter((product) => {
      const matchesCategory =
        this.selectedCategory() === 'all' || product.category === this.selectedCategory();
      const matchesSearch =
        product.title.toLowerCase().includes(search) ||
        product.category.toLowerCase().includes(search);

      return matchesCategory && matchesSearch;
    });
  });

  constructor(
    private productService: ProductsService,
    private cartService: CartService,
  ) {}

  ngOnInit() {
    this.productService.getProducts().subscribe((response) => {
      this.productData.set(response.products);
    });
  }

  category = computed(() => {
    const allCategory = this.productData().map((data) => {
      return data.category;
    });

    return [...new Set(allCategory)];
  });

  addToCart(productId: number) {
    this.cartService.addToCart(productId).subscribe({
      next: (response) => console.log(response),
      error: (error) => console.error('API Error:', error),
    });
  }
}
