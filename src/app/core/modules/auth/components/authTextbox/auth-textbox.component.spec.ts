import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AuthTextboxComponent } from './auth-textbox.component';

describe('AuthTextboxComponent', () => {
  let component: AuthTextboxComponent;
  let fixture: ComponentFixture<AuthTextboxComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [AuthTextboxComponent],
    });
    fixture = TestBed.createComponent(AuthTextboxComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
