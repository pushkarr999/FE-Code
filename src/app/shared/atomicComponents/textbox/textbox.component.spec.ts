import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TextboxComponent } from './textbox.component';
import { MatFormFieldModule } from '@angular/material/form-field';
import { FormsModule } from '@angular/forms';
import { MatInputModule } from '@angular/material/input';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';

describe('TextboxComponent', () => {
  let component: TextboxComponent;
  let fixture: ComponentFixture<TextboxComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [TextboxComponent],
      imports: [MatFormFieldModule, FormsModule, MatInputModule, BrowserAnimationsModule]
    });
    fixture = TestBed.createComponent(TextboxComponent);
    component = fixture.componentInstance;
    component.element = {}
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

// import { ComponentFixture, TestBed } from '@angular/core/testing';

// import { TextBoxComponent } from './text-box.component';
// import { MatFormFieldModule } from '@angular/material/form-field';
// import FieldInterface from 'src/app/utilities/interfaces/field.interface';
// import { CustomStyleDirectives } from '../../directives/custom-style.directive';
// import { FormsModule } from '@angular/forms';
// import { MatInputModule } from '@angular/material/input';
// import { BrowserAnimationsModule } from '@angular/platform-browser/animations';

// describe('TextBoxComponent', () => {
//   let component: TextBoxComponent;
//   let fixture: ComponentFixture<TextBoxComponent>;

//   beforeEach(() => {
//     TestBed.configureTestingModule({
//       declarations: [TextBoxComponent, CustomStyleDirectives],
//       imports: [MatFormFieldModule, FormsModule, MatInputModule, BrowserAnimationsModule]
//     });
//     fixture = TestBed.createComponent(TextBoxComponent);
//     component = fixture.componentInstance;
//     component.item = { value: { fValue: '' } } as FieldInterface;
//     fixture.detectChanges();
//   });

//   it('should create', () => {
//     expect(component).toBeTruthy();
//   });
// });
