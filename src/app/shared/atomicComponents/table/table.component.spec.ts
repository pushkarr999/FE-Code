import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TableComponent } from './table.component';
import { GridsterModule } from 'angular-gridster2';
import { NgModel } from '@angular/forms';
import { Component, NgModule } from '@angular/core';

// @NgModule({
//   imports: [GridsterModule]
// })
// export class someClass{}

// @Component({
//   selector: "app-button",
//   template: "",
// })
// class MockButtonComponent {}

describe('TableComponent', () => {
  let component: TableComponent;
  let fixture: ComponentFixture<TableComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [TableComponent],
      imports: [GridsterModule]
    });
    fixture = TestBed.createComponent(TableComponent);
    component = fixture.componentInstance;
    component.element = {};
    component.columns = {};
    component.gridsterTableOptions = {};
    component.columnData = { }
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
