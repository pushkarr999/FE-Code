import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SaveFilterModalComponent } from './save-filter-modal.component';

describe('SaveFilterModalComponent', () => {
  let component: SaveFilterModalComponent;
  let fixture: ComponentFixture<SaveFilterModalComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [SaveFilterModalComponent],
    });
    fixture = TestBed.createComponent(SaveFilterModalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
