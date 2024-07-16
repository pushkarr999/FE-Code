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
  @Input() element!: FieldInterface;
  @Input() rowValue!: any;

  ngOnInit(): void {
    console.log('check box init element', structuredClone(this.element));

    this.element = structuredClone(this.element);
    if (this.rowValue !== undefined) {
      if (this.element.valueOptions !== undefined)
        this.element.valueOptions[0].key =
          this.element.valueOptions[0].key + this.rowValue['_id'];
    }
  }
  toggleCheckbox(key: string): void {
    if (this.element.canEdit) {
      // this.element.fValue = !this.element.fValue;
      const index = this.element.fValue?.indexOf(key);

      if (index == -1) {
        this.element.fValue.push(key);
      } else {
        this.element.fValue.splice(index, 1);
      }

      this.onChange(this.element.fValue);
    }
  }

  writeValue(input: any) {
    this.element.fValue = input;
  }

  onChange = (input: any) => {};

  registerOnChange(onChange: any) {
    this.onChange = onChange;
  }
  registerOnTouched(onTouched: any) {}
}
