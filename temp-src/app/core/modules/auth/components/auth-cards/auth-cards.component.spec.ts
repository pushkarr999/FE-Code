import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AuthCardsComponent } from './auth-cards.component';

describe('AuthCardsComponent', () => {
  let component: AuthCardsComponent;
  let fixture: ComponentFixture<AuthCardsComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [AuthCardsComponent],
    });
    fixture = TestBed.createComponent(AuthCardsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
