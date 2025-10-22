import { Routes } from '@angular/router';
import { ContactComponent } from '../../views/contact/contact-component/contact-component';

export const CONTACT_ROUTES: Routes = [
  {
    path: '',
    component: ContactComponent,
    title: 'Contacto'
  },
];