import { Component, Input, OnInit } from '@angular/core';
import FieldInterface from 'src/app/utilities/interfaces/field.interface';

@Component({
  selector: 'app-magic-checkbox',
  templateUrl: './magic-checkbox.component.html',
  styleUrls: ['./magic-checkbox.component.scss'],
})
export class MagicCheckboxComponent implements OnInit {
  @Input() element!: FieldInterface;
  @Input() selectedElement!: FieldInterface;

  toggleCheckbox(event: any, key: string | undefined): void {
    console.log('ELEMENT : ', this.selectedElement, this.element);
    (this.selectedElement as any)[this.element.key as string] =
      this.element.fValue;
    this.onChange(this.element.fValue);
    if (this.element.canEdit) {
      // this.element.fValue = !this.element.fValue;
      const index = this.element.fValue.indexOf(key);

      if (index == -1) {
        this.element.fValue.push(key);
      } else {
        this.element.fValue.splice(index, 1);
      }

      this.onChange(this.element.fValue);
    }
  }

  ngOnInit(): void {
    console.log('Element in checkbox ', this.element);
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
