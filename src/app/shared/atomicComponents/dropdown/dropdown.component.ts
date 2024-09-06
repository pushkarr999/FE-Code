import { Component, Input, OnInit } from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';
import { MatSelectChange } from '@angular/material/select';
import { VALUE_TYPE_ENUM } from 'src/app/utilities/constants/constants';
import FieldInterface from 'src/app/utilities/interfaces/field.interface';

@Component({
  selector: 'app-dropdown',
  templateUrl: './dropdown.component.html',
  styleUrls: ['./dropdown.component.scss'],
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      multi: true,
      useExisting: DropdownComponent,
    },
  ],
})
export class DropdownComponent implements OnInit, ControlValueAccessor {
  @Input() element: any = {};
  @Input() magicModeEnabled!: boolean;
  @Input() isLoading: boolean = false;
  placeHolder!: string;
  ngOnInit(): void {
    console.log('DROPDOWN INIT ', this.element, this.element.fValue);
    this.placeHolder = VALUE_TYPE_ENUM[this.element.fValue];
    console.log('placeholder of dropdown: ', this.placeHolder);
  }
  callDropDownCta(event: MatSelectChange, dropdown: FieldInterface) {
    this.onChange(this.element.fValue);
  }
  writeValue(input: any) {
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
