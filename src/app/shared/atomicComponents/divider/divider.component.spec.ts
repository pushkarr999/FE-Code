import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DividerComponent } from './divider.component';
import { MatDividerModule } from '@angular/material/divider';
import { CustomStyleDirectives } from '../../directives/custom-style.directive';

describe('DividerComponent', () => {
  let component: DividerComponent;
  let fixture: ComponentFixture<DividerComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [CustomStyleDirectives, DividerComponent],
      imports: [MatDividerModule]
    });
    fixture = TestBed.createComponent(DividerComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
