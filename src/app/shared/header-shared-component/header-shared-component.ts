import { ChangeDetectionStrategy, Component, output, signal } from '@angular/core';

@Component({
  selector: 'app-header-shared-component',
  imports: [],
  templateUrl: './header-shared-component.html',
  styleUrl: './header-shared-component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,

})
export class HeaderSharedComponent {
  toggleSidebar = output<void>(); 

}
