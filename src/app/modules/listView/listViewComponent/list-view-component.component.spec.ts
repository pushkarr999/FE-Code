import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListViewComponent } from './list-view-component.component';
import { Component } from '@angular/core';

@Component({
  selector: "app-breadcrumb",
  template: "",
})
class MockBreadcrumbComponent {}

describe('ListViewComponentComponent', () => {
  let component: ListViewComponent;
  let fixture: ComponentFixture<ListViewComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ListViewComponent, MockBreadcrumbComponent]
    });
    fixture = TestBed.createComponent(ListViewComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
