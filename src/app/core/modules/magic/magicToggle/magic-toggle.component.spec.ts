import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MagicToggleComponent } from './magic-toggle.component';

describe('MagicToggleComponent', () => {
  let component: MagicToggleComponent;
  let fixture: ComponentFixture<MagicToggleComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [MagicToggleComponent],
    });
    fixture = TestBed.createComponent(MagicToggleComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
