import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ChangeOrgModalComponent } from './change-org-modal.component';

describe('ChangeOrgModalComponent', () => {
  let component: ChangeOrgModalComponent;
  let fixture: ComponentFixture<ChangeOrgModalComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ChangeOrgModalComponent],
    });
    fixture = TestBed.createComponent(ChangeOrgModalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
