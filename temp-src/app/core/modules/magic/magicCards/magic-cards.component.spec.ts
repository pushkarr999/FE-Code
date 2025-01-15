import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MagicCardsComponent } from './magic-cards.component';

describe('MagicCardsComponent', () => {
  let component: MagicCardsComponent;
  let fixture: ComponentFixture<MagicCardsComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [MagicCardsComponent],
    });
    fixture = TestBed.createComponent(MagicCardsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
