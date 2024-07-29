import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DeleteFilterModalComponent } from './delete-filter-modal.component';

describe('DeleteFilterModalComponent', () => {
  let component: DeleteFilterModalComponent;
  let fixture: ComponentFixture<DeleteFilterModalComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [DeleteFilterModalComponent],
    });
    fixture = TestBed.createComponent(DeleteFilterModalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
