import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UiBuilderComponent } from './ui-builder.component';
import { GridsterModule } from 'angular-gridster2';

describe('UiBuilderComponent', () => {
  let component: UiBuilderComponent;
  let fixture: ComponentFixture<UiBuilderComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [UiBuilderComponent],
      imports: [GridsterModule]
    });
    fixture = TestBed.createComponent(UiBuilderComponent);
    component = fixture.componentInstance;
    component.gridsterPolicy = {};
    component.gridsterOptions = {};
    component.tableData = []
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should call setGridsterOptions', () => {
    expect(component.setGridsterOptions).toBeDefined();
  })
});
