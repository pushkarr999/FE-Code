import { Component, Input } from '@angular/core';
import { ControlValueAccessor } from '@angular/forms';
import FieldInterface from 'src/app/utilities/interfaces/field.interface';

@Component({
  selector: 'app-textarea',
  templateUrl: './textarea.component.html',
  styleUrls: ['./textarea.component.scss'],
})
export class TextareaComponent implements ControlValueAccessor {
  @Input() element!: FieldInterface;
  ngOnInit() {
    console.log('ELEMENT ', this.element);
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
