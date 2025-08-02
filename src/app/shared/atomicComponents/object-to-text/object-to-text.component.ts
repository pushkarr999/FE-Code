import { Component, Input, OnInit, forwardRef } from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';
import { VISIBILITY_ENUM } from 'src/app/utilities/constants/constants';
import FieldInterface from 'src/app/utilities/interfaces/field.interface';

@Component({
  selector: 'app-object-to-text',
  templateUrl: './object-to-text.component.html',
  styleUrls: ['./object-to-text.component.scss'],
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => ObjectToTextComponent),
      multi: true,
    },
  ],
})
export class ObjectToTextComponent implements ControlValueAccessor, OnInit {
  @Input() element!: FieldInterface;
  @Input() magicModeEnabled!: boolean;
  @Input() inMagicModal!: boolean;

  VISIBILITY_ENUM = VISIBILITY_ENUM;
  visibility: any;
  tooltipText: any;
  headerTooltipText: any;
  isObject:boolean=false

  private internalValue: any;
  private onChange = (value: any) => {};
  private onTouched = () => {};

  ngOnInit(): void {
    this.isObject=typeof this.element?.fValue?.value === 'object';
    
  }
  writeValue(value: any): void {
    this.internalValue = value;
  }

  registerOnChange(fn: any): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: any): void {
    this.onTouched = fn;
  }

  // You must call this when value changes from the template
  onInputChange(value: any): void {
    this.internalValue = value;
    this.onChange(value);
    this.onTouched();
  }
}
