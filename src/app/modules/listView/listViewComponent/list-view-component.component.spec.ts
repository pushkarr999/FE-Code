import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListViewComponent } from './list-view-component.component';
import { Component, Input } from '@angular/core';


@Component({
  selector: "app-ui-builder",
  template: "",
})

class MockUiBuilderComponent{
  @Input() gridsterOptions: any;
  @Input() gridsterPolicy: any;
  @Input() tableData: any;
}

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
      declarations: [ListViewComponent, MockBreadcrumbComponent, MockUiBuilderComponent]
    });
    fixture = TestBed.createComponent(ListViewComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
