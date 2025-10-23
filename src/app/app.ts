import { Component, signal, ChangeDetectionStrategy, HostListener } from '@angular/core';
import { FooterSharedComponent } from "./shared/footer-shared-component/footer-shared-component";
import { HeaderSharedComponent } from "./shared/header-shared-component/header-shared-component";
import { SidebarSharedComponent } from "./shared/sidebar-shared-component/sidebar-shared-component";

@Component({
  selector: 'app-root',
  standalone: true,
  templateUrl: './app.html',
  styleUrls: ['./app.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [FooterSharedComponent, HeaderSharedComponent, SidebarSharedComponent],
})
export class App {
  // Estado para controlar si la barra lateral está abierta (usando Angular Signals)
  isSidebarOpen = signal(false);
  // Estado para detectar si es un dispositivo móvil (para comportamiento de la sidebar)
  isMobile = signal(false);
  
  // Propiedades de la simulación de datos para la tabla
  transactions = [
    { id: 1, type: 'Transferencia Bancaria', amount: '$500.00', status: 'Completado', date: '2024-10-22' },
    { id: 2, type: 'Pago de Servicio', amount: '$45.50', status: 'Pendiente', date: '2024-10-21' },
    { id: 3, type: 'Reembolso de Cliente', amount: '$120.00', status: 'Rechazado', date: '2024-10-21' },
    { id: 4, type: 'Compra de Materiales', amount: '$99.99', status: 'Completado', date: '2024-10-20' },
  ];

  constructor() {
    this.checkScreenSize(); 
  }

  // Listener para el evento de redimensionamiento de la ventana
  @HostListener('window:resize', ['$event'])
  onResize(event: Event) {
    this.checkScreenSize();
  }

  // Lógica de Responsiveness
  checkScreenSize(): void {
    const isCurrentlyMobile = window.innerWidth < 1024;
    this.isMobile.set(isCurrentlyMobile);

    // Si pasamos a desktop, forzamos la apertura
    if (!isCurrentlyMobile) {
      this.isSidebarOpen.set(true);
    } else {
      // Si volvemos a móvil, la cerramos
      this.isSidebarOpen.set(false);
    }
  }

  // Alterna el estado de la barra lateral (llamado desde el Header)
  toggleSidebar(): void {
    this.isSidebarOpen.update(open => !open);
  }
  
  // Cierra explícitamente la barra lateral (llamado desde el Sidebar/Overlay)
  closeSidebar(): void {
    this.isSidebarOpen.set(false);
  }

  // Función de utilidad para estilos de la tabla
  getStatusClass(status: string): string {
    switch (status) {
      case 'Completado':
        return 'bg-green-100 text-green-800';
      case 'Pendiente':
        return 'bg-yellow-100 text-yellow-800';
      case 'Rechazado':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  }
}
