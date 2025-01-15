import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TableGroupByComponent } from './table-group-by.component';

describe('TableGroupByComponent', () => {
  let component: TableGroupByComponent;
  let fixture: ComponentFixture<TableGroupByComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [TableGroupByComponent],
    });
    fixture = TestBed.createComponent(TableGroupByComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
