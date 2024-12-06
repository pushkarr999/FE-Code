import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FocusedSearchComponent } from './focused-search.component';

describe('FocusedSearchComponent', () => {
  let component: FocusedSearchComponent;
  let fixture: ComponentFixture<FocusedSearchComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [FocusedSearchComponent],
    });
    fixture = TestBed.createComponent(FocusedSearchComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
