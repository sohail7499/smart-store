import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { ProductDetailsResponse, ProductResponse } from './product-interface';

@Injectable({
  providedIn: 'root',
})
export class ProductsService {
  apiUrl = 'http://localhost:3000/api/products';
  constructor(private http: HttpClient) {}

  getProducts() {
    return this.http.get<ProductResponse>(`${this.apiUrl}`);
  }

  getProductById(id: number) {
    return this.http.get<ProductDetailsResponse>(`${this.apiUrl}/${id}`);
  }
}
