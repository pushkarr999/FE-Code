import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ValOptionsComponent } from './valOptions.component';

describe('PopupComponent', () => {
  let component: ValOptionsComponent;
  let fixture: ComponentFixture<ValOptionsComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ValOptionsComponent],
    });
    fixture = TestBed.createComponent(ValOptionsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
