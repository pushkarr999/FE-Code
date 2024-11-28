import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TimeDropdownComponent } from './time-dropdown.component';

describe('TimeDropdownComponent', () => {
  let component: TimeDropdownComponent;
  let fixture: ComponentFixture<TimeDropdownComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [TimeDropdownComponent],
    });
    fixture = TestBed.createComponent(TimeDropdownComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
