import { Routes } from '@angular/router';
import { ProductsComponent } from '../../views/products/products-component/products-component';

export const PRODUCTS_ROUTES: Routes = [
  {
    path: '',
    component: ProductsComponent,
    title: 'Categorías'
  },
];