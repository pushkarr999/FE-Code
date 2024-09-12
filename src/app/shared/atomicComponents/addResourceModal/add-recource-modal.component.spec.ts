import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddRecourceModalComponent } from './add-recource-modal.component';

describe('AddRecourceModalComponent', () => {
  let component: AddRecourceModalComponent;
  let fixture: ComponentFixture<AddRecourceModalComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [AddRecourceModalComponent],
    });
    fixture = TestBed.createComponent(AddRecourceModalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
