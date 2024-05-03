import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ButtonComponent } from './button.component';
import { CustomStyleDirectives } from '../../directives/custom-style.directive';
import { MatIconModule } from '@angular/material/icon';
import FieldInterface from 'src/app/utilities/interfaces/field.interface';

describe('ButtonComponent', () => {
  let component: ButtonComponent;
  let fixture: ComponentFixture<ButtonComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ButtonComponent, CustomStyleDirectives],
      imports: [MatIconModule]
    });
    fixture = TestBed.createComponent(ButtonComponent);
    component = fixture.componentInstance;
    component.element = { } as FieldInterface;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
