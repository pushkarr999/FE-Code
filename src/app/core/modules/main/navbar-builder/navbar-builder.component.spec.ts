import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NavbarBuilderComponent } from './navbar-builder.component';

describe('NavbarBuilderComponent', () => {
  let component: NavbarBuilderComponent;
  let fixture: ComponentFixture<NavbarBuilderComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [NavbarBuilderComponent],
    });
    fixture = TestBed.createComponent(NavbarBuilderComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
