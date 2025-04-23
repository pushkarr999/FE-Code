import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ReOrderableDropdownComponent } from './re-orderable-dropdown.component';

describe('ReOrderableDropdownComponent', () => {
  let component: ReOrderableDropdownComponent;
  let fixture: ComponentFixture<ReOrderableDropdownComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ReOrderableDropdownComponent],
    });
    fixture = TestBed.createComponent(ReOrderableDropdownComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
