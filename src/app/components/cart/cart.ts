import { CurrencyPipe } from '@angular/common';
import { Component, computed, signal } from '@angular/core';
import { CartItem } from '../../services/product-interface';
import { CartService } from '../../services/cart';
import { RouterLink } from '@angular/router';

@Component({
  imports: [CurrencyPipe, RouterLink],
  selector: 'app-cart',
  styleUrl: './cart.css',
  templateUrl: './cart.html',
})
export class Cart {
  cartData = signal<CartItem[]>([]);
  subtotal = computed(() =>
    this.cartData().reduce((total, item) => total + item.price * item.quantity, 0),
  );

  constructor(private cartService: CartService) {}

  ngOnInit() {
    this.cartService.getCart().subscribe((response) => {
      this.cartData.set(response.cartItem);
    });
  }

  removeFromCart(productId: number) {
    this.cartService.removeFromCart(productId).subscribe({
      next: (respone) => {
        this.cartData.update((item) =>
          item.filter((filterdItem) => filterdItem.ProductId !== productId),
        );
      },

      error: (error) => {
        console.error(error);
      },
    });
  }

  changeQuantity(productId: number, quantity: number) {
    if (productId <= 0 || quantity <= 0) {
      return;
    }
    this.cartService.updateCartQuantity(productId, quantity).subscribe({
      next: () => {
        this.cartData.update((item) =>
          item.map((updateCart) => {
            if (updateCart.ProductId === productId) {
              return { ...updateCart, quantity: quantity };
            }
            return updateCart;
          }),
        );
      },
      error: (error) => {
        console.error(error);
      },
    });
  }
}
