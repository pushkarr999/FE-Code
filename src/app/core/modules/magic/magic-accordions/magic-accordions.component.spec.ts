import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MagicAccordionsComponent } from './magic-accordions.component';

describe('MagicAccordionsComponent', () => {
  let component: MagicAccordionsComponent;
  let fixture: ComponentFixture<MagicAccordionsComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [MagicAccordionsComponent],
    });
    fixture = TestBed.createComponent(MagicAccordionsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
