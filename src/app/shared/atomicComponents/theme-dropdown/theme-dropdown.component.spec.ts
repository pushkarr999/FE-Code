import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ThemeDropdownComponent } from './theme-dropdown.component';

describe('ThemeDropdownComponent', () => {
  let component: ThemeDropdownComponent;
  let fixture: ComponentFixture<ThemeDropdownComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ThemeDropdownComponent],
    });
    fixture = TestBed.createComponent(ThemeDropdownComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
