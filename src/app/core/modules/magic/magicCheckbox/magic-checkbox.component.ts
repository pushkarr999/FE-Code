import { Component, Input } from '@angular/core';
import FieldInterface from 'src/app/utilities/interfaces/field.interface';

@Component({
  selector: 'app-magic-checkbox',
  templateUrl: './magic-checkbox.component.html',
  styleUrls: ['./magic-checkbox.component.scss'],
})
export class MagicCheckboxComponent {
  @Input() element!: FieldInterface;

  toggleCheckbox(event: any, key: string | undefined): void {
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
