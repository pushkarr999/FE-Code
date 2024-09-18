import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MagicCheckboxComponent } from './magic-checkbox.component';

describe('MagicCheckboxComponent', () => {
  let component: MagicCheckboxComponent;
  let fixture: ComponentFixture<MagicCheckboxComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [MagicCheckboxComponent],
    });
    fixture = TestBed.createComponent(MagicCheckboxComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
