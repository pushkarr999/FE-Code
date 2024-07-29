import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListViewComponent } from './list-view-component.component';

describe('ListViewComponentComponent', () => {
  let component: ListViewComponent;
  let fixture: ComponentFixture<ListViewComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ListViewComponent],
    });
    fixture = TestBed.createComponent(ListViewComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
