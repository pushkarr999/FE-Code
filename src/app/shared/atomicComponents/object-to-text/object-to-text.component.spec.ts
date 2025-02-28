import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ObjectToTextComponent } from './object-to-text.component';

describe('ObjectToTextComponent', () => {
  let component: ObjectToTextComponent;
  let fixture: ComponentFixture<ObjectToTextComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ObjectToTextComponent],
    });
    fixture = TestBed.createComponent(ObjectToTextComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
