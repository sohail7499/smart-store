export interface Product {
  ProductId: number;
  DummyJsonId: number;
  title: string;
  price: number;
  description: string;
  category: string;
  stock: number;
  thumbnail: string;
}

export interface ProductResponse {
  products: Product[];
}

export interface ProductDetailsResponse {
  message: string;
  product: Product;
}

export interface CartItem {
  ProductId: number;
  title: string;
  price: number;
  thumbnail: string;
  quantity: number;
}

export interface CartResponse {
  cartItem: CartItem[];
}

export interface AddToCartResponse {
  message: string;
  productId: number;
}
