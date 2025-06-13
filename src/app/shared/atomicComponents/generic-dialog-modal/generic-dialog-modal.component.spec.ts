import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GenericDialogModalComponent } from './generic-dialog-modal.component';

describe('GenericDialogModalComponent', () => {
  let component: GenericDialogModalComponent;
  let fixture: ComponentFixture<GenericDialogModalComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [GenericDialogModalComponent],
    });
    fixture = TestBed.createComponent(GenericDialogModalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
