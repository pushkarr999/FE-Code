import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MagicButtonComponent } from './magic-button.component';

describe('MagicButtonComponent', () => {
  let component: MagicButtonComponent;
  let fixture: ComponentFixture<MagicButtonComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [MagicButtonComponent],
    });
    fixture = TestBed.createComponent(MagicButtonComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
