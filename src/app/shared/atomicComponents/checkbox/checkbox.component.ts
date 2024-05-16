import { Component, Input, OnInit } from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';
import FieldInterface from 'src/app/utilities/interfaces/field.interface';

@Component({
  selector: 'app-checkbox',
  templateUrl: './checkbox.component.html',
  styleUrls: ['./checkbox.component.scss'],
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      multi: true,
      useExisting: CheckboxComponent,
    },
  ],
})
export class CheckboxComponent implements ControlValueAccessor, OnInit {
  @Input() element: FieldInterface = {
    key: 'checkbox' + Math.random(),
    label: 'Check Me!',
    fValue: true,
    canEdit: true,
  };

  ngOnInit(): void {
    console.log('ELEMENT', this.element);
  }
  toggleCheckbox(key: string): void {
    if (this.element.canEdit) {
      // this.element.fValue = !this.element.fValue;
      console.log('TOGGLECHECKBOX  ', this.element.fValue);
      const index = this.element.fValue?.indexOf(key);
      console.log('index  ', index, key);

      if (index == -1) {
        this.element.fValue.push(key);
      } else {
        this.element.fValue.splice(index, 1);
      }
      console.log('TOGGLECHECKBOX  ', this.element.fValue);

      this.onChange(this.element.fValue);
    }
  }

  writeValue(input: any) {
    console.log('WRITE VALUE', input);

    this.element.fValue = input;
  }

  onChange = (input: any) => {
    console.log('WRITE VALUE', input);
  };

  registerOnChange(onChange: any) {
    this.onChange = onChange;
  }
  registerOnTouched(onTouched: any) {}
}
