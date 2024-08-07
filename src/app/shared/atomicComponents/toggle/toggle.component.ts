import { Component, Input } from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';
import FieldInterface from 'src/app/utilities/interfaces/field.interface';

@Component({
  selector: 'app-toggle',
  templateUrl: './toggle.component.html',
  styleUrls: ['./toggle.component.scss'],
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      multi: true,
      useExisting: ToggleComponent,
    },
  ],
})
export class ToggleComponent implements ControlValueAccessor {
  @Input() element!: FieldInterface;
  @Input() magicModeEnabled!: boolean;
  writeValue(input: any) {
    this.element.fValue = input;
  }

  onChange = (input: any) => {};

  registerOnChange(onChange: any) {
    this.onChange = onChange;
  }
  registerOnTouched(onTouched: any) {}
}
