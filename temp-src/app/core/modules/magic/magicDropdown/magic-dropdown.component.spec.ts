import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MagicDropdownComponent } from './magic-dropdown.component';

describe('MagicDropdownComponent', () => {
  let component: MagicDropdownComponent;
  let fixture: ComponentFixture<MagicDropdownComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [MagicDropdownComponent],
    });
    fixture = TestBed.createComponent(MagicDropdownComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
