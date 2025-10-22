import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HeaderSharedComponent } from "./shared/header-shared-component/header-shared-component";
import { SidebarSharedComponent } from "./shared/sidebar-shared-component/sidebar-shared-component";
import { FooterSharedComponent } from "./shared/footer-shared-component/footer-shared-component";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, HeaderSharedComponent, SidebarSharedComponent, FooterSharedComponent],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('mak-pc-front');
}
