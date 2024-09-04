import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GraphicalComponentComponent } from './canvas.component';

describe('GraphicalComponentComponent', () => {
  let component: GraphicalComponentComponent;
  let fixture: ComponentFixture<GraphicalComponentComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [GraphicalComponentComponent],
    });
    fixture = TestBed.createComponent(GraphicalComponentComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
