import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ToggleChipComponent } from './toggle-chip.component';
import { CustomStyleDirectives } from '../../directives/custom-style.directive';

describe('ToggleChipComponent', () => {
  let component: ToggleChipComponent;
  let fixture: ComponentFixture<ToggleChipComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ToggleChipComponent, CustomStyleDirectives],
      imports: []
    });
    fixture = TestBed.createComponent(ToggleChipComponent);
    component = fixture.componentInstance;
    component.element = {}
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
