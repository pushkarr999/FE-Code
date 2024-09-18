import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ToggleChipComponent } from './toggle-chip.component';

describe('ToggleChipComponent', () => {
  let component: ToggleChipComponent;
  let fixture: ComponentFixture<ToggleChipComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ToggleChipComponent],
    });
    fixture = TestBed.createComponent(ToggleChipComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
