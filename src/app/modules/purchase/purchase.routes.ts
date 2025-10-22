import { Routes } from '@angular/router';
import { CategoriesComponent } from '../../views/categories/categories-component/categories-component';
import { PurchaseComponent } from '../../views/purchase/purchase-component/purchase-component';

export const PURCHASE_ROUTES: Routes = [
  {
    path: '',
    component: PurchaseComponent,
    title: 'Compras'
  },
];