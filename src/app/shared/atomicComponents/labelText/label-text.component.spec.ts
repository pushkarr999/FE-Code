import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LabelTextComponent } from './label-text.component';
import FieldInterface from 'src/app/utilities/interfaces/field.interface';
import { CustomStyleDirectives } from '../../directives/custom-style.directive';

describe('LabelTextComponent', () => {
  let component: LabelTextComponent;
  let fixture: ComponentFixture<LabelTextComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [LabelTextComponent, CustomStyleDirectives]
    });
    fixture = TestBed.createComponent(LabelTextComponent);
    component = fixture.componentInstance;
    component.item = { value: { fValue: '' } } as FieldInterface; // `as FieldInterface` can be removed
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
