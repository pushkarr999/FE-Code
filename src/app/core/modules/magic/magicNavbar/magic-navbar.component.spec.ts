import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MagicNavbarComponent } from './magic-navbar.component';

describe('MagicNavbarComponent', () => {
  let component: MagicNavbarComponent;
  let fixture: ComponentFixture<MagicNavbarComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [MagicNavbarComponent],
    });
    fixture = TestBed.createComponent(MagicNavbarComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
