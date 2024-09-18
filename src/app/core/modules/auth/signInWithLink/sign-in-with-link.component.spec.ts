import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SignInWithLinkComponent } from './sign-in-with-link.component';

describe('SignInWithLinkComponent', () => {
  let component: SignInWithLinkComponent;
  let fixture: ComponentFixture<SignInWithLinkComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [SignInWithLinkComponent],
    });
    fixture = TestBed.createComponent(SignInWithLinkComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
