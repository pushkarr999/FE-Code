import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DetailViewComponent } from './detail-view.component';
import { Component, Input } from '@angular/core';
import { CompactType, DisplayGrid, GridType, GridsterConfig } from 'angular-gridster2';

@Component({
  selector: "app-breadcrumb",
  template: "",
})
class MockBreadcrumbComponent {}

@Component({
  selector: "app-ui-builder",
  template: "",
})
class MockUiBuilderComponent {
  @Input() gridsterOptions: any;
  @Input() gridsterPolicy: any;
}

describe('DetailViewComponent', () => {
  let component: DetailViewComponent;
  let fixture: ComponentFixture<DetailViewComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [DetailViewComponent, MockBreadcrumbComponent, MockUiBuilderComponent]
    });
    fixture = TestBed.createComponent(DetailViewComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
