import { Component, Input } from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';
import { CommonService } from 'src/app/core/commonServices/common.service';
import { VISIBILITY_ENUM } from 'src/app/utilities/constants/constants';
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
  VISIBILITY_ENUM = VISIBILITY_ENUM;

  constructor(private commonService: CommonService) {}

  valueChanged(value: boolean) {
    this.onChange(value);
  }
  writeValue(input: any) {
    this.element.fValue = input;
  }
  onChange = (input: any) => {
    setTimeout(() => {
      this.commonService.callCta(this.element);
    }, 500);
  };

  registerOnChange(onChange: any) {
    this.onChange = onChange;
  }
  registerOnTouched(onTouched: any) {}
}
