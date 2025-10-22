import { Routes } from '@angular/router';
import { CategoriesComponent } from '../../views/categories/categories-component/categories-component';

export const CATEGORIES_ROUTES: Routes = [
  {
    path: '',
    component: CategoriesComponent,
    title: 'Categorías'
  },
];