import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CanvasViewComponentComponent } from './canvas-view-component.component';

describe('CanvasViewComponentComponent', () => {
  let component: CanvasViewComponentComponent;
  let fixture: ComponentFixture<CanvasViewComponentComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [CanvasViewComponentComponent],
    });
    fixture = TestBed.createComponent(CanvasViewComponentComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
