import { Component, input, output, signal } from '@angular/core';

@Component({
  selector: 'app-sidebar-shared-component',
  imports: [],
  templateUrl: './sidebar-shared-component.html',
  styleUrl: './sidebar-shared-component.scss',
})
export class SidebarSharedComponent {

  isSidebarOpen = input.required<boolean>();
  isMobile = input.required<boolean>();

  closeSidebarEvent = output<void>();
  
  onCloseClick() {
    this.closeSidebarEvent.emit();
  }

  menuItems = [
    
  ];
}
