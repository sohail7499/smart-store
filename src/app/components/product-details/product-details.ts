import { Component, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Product } from '../../services/product-interface';
import { ProductsService } from '../../services/products';
import { CartService } from '../../services/cart';

@Component({
  imports: [RouterLink],
  selector: 'app-product-details',
  styleUrl: './product-details.css',
  templateUrl: './product-details.html',
})
export class ProductDetails {
  productData = signal<Product | undefined>(undefined);
  fromHome = signal(false);
  fromCart = signal(false);

  constructor(
    private route: ActivatedRoute,
    private productService: ProductsService,
    private cartService: CartService,
  ) {}

  ngOnInit() {
    this.fromHome.set(this.route.snapshot.queryParamMap.get('from') === 'home');

    this.fromCart.set(this.route.snapshot.queryParamMap.get('from') === 'cart');

    let productId = this.route.snapshot.paramMap.get('id');
    if (productId) {
      let id = Number(productId);

      this.productService.getProductById(id).subscribe((response) => {
        console.log('API Response:', response);
        this.productData.set(response.product);
      });
    }
    console.log(productId);
  }

  addToCart(productId: number) {
    this.cartService.addToCart(productId).subscribe({
      next: (response) => console.log(response),
      error: (error) => console.log('Api Error', error),
    });
  }
}
