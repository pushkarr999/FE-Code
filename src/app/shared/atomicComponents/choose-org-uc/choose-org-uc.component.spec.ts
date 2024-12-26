import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ChooseOrgUcComponent } from './choose-org-uc.component';

describe('ChooseOrgUcComponent', () => {
  let component: ChooseOrgUcComponent;
  let fixture: ComponentFixture<ChooseOrgUcComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ChooseOrgUcComponent],
    });
    fixture = TestBed.createComponent(ChooseOrgUcComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
