import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SidebarSharedComponent } from './sidebar-shared-component';

describe('SidebarSharedComponent', () => {
  let component: SidebarSharedComponent;
  let fixture: ComponentFixture<SidebarSharedComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SidebarSharedComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SidebarSharedComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
