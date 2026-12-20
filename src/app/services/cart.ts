  import { HttpClient } from '@angular/common/http';
  import { Injectable } from '@angular/core';
  import { AddToCartResponse, CartResponse } from './product-interface';

  @Injectable({
    providedIn: 'root',
  })
  export class CartService {
    apiUrl = 'http://localhost:3000/api/cart';
    constructor(private http: HttpClient) {}

    getCart() {
      return this.http.get<CartResponse>(this.apiUrl);
    }
    // - this.http.get() → Backend ko GET request bhejega.
    // - <CartResponse> → TypeScript ko batayega ki response ka expected structure kya hai.
    // - this.apiUrl → Request kis endpoint par bhejni hai.

    addToCart(productId: number) {
      return this.http.post<AddToCartResponse>(this.apiUrl, { productId });
    }

    removeFromCart(productId: number) {
      return this.http.delete(`${this.apiUrl}/${productId}`);
    }

    updateCartQuantity(productId: number, quantity: number) {
      return this.http.patch<{ message: string }>(`${this.apiUrl}/${productId}`, { quantity });
    }
  }
