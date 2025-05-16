import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NavListButtonComponent } from './nav-list-button.component';

describe('NavListButtonComponent', () => {
  let component: NavListButtonComponent;
  let fixture: ComponentFixture<NavListButtonComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [NavListButtonComponent],
    });
    fixture = TestBed.createComponent(NavListButtonComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
