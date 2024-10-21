import { Component, Input } from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';
import { CommonService } from 'src/app/core/commonServices/common.service';
import { VISIBILITY_ENUM } from 'src/app/utilities/constants/constants';
import { isNotPresent } from 'src/app/utilities/helpers';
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

  ngOnInit(): void {
    // if (!this.element.label?.endsWith(' ')) {
    //   this.element.label += ' ';
    //   console.log('yesse', this.element.label);
    // }
    console.log('$toggle element ', this.element);
    let toggleValue = this.commonService.getCanvasState(
      this.element.key as string,
    );
    if (!isNotPresent(toggleValue)) {
      this.element.fValue = toggleValue;
    }
  }
  valueChanged(value: boolean) {
    this.element.fValue = value;
    this.onChange(value);
    this.commonService.setCanvasState(this.element.key as string, value);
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
