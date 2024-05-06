import { Component, Input, ViewEncapsulation } from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';
import FieldInterface from 'src/app/utilities/interfaces/field.interface';

@Component({
  selector: 'app-text-box',
  templateUrl: './text-box.component.html',
  styleUrls: ['./text-box.component.scss'],
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      multi: true,
      useExisting: TextBoxComponent,
    },
  ],
  encapsulation: ViewEncapsulation.None, // should not be used, figure out some other way to apply css
})
export class TextBoxComponent implements ControlValueAccessor {
  @Input() item!: FieldInterface;

  ngOnInit(): void {
    console.log('input object', this.item);
  }
  valueChanged(value: any): void {
    this.onChange(value);
  }
  writeValue(input: any) {
    console.log('WRITE VALUE', input);

    this.item.fValue = input;
  }

  onChange = (input: any) => {
    console.log('WRITE VALUE', input);
  };

  registerOnChange(onChange: any) {
    this.onChange = onChange;
  }
  registerOnTouched(onTouched: any) {}
}
