import { Routes } from '@angular/router';
import { Home } from './components/home/home';
import { Products } from './components/products/products';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'products', component: Products },
  {
    path: 'products/:id',
    loadComponent: () =>
      import('./components/product-details/product-details').then((c) => c.ProductDetails),
  },
  { path: 'cart', loadComponent: () => import('./components/cart/cart').then((c) => c.Cart) },
];
