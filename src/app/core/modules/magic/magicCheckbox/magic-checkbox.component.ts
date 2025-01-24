import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { VISIBILITY_ENUM } from 'src/app/utilities/constants/constants';
import FieldInterface from 'src/app/utilities/interfaces/field.interface';

@Component({
  selector: 'app-magic-checkbox',
  templateUrl: './magic-checkbox.component.html',
  styleUrls: ['./magic-checkbox.component.scss'],
})
export class MagicCheckboxComponent implements OnInit {
  @Input() element!: FieldInterface;
  @Input() selectedElement!: FieldInterface;
  @Input() isInsideModal: boolean = false;
  @Output() emitClick: EventEmitter<boolean> = new EventEmitter<boolean>();
  VISIBILITY_ENUM = VISIBILITY_ENUM;
  toggleCheckbox(event: any, key: string | undefined): void {
    // console.log('ELEMENT in checkbox : ', this.selectedElement, this.element);
    this.emitClick.emit(this.element.fValue);
    if (this.selectedElement)
      (this.selectedElement as any)[this.element.key as string] =
        this.element.fValue;
    this.onChange(this.element.fValue);
  }

  toggleArrayCheckbox(event: any, key: string) {
    // console.log('toggleArrayCheckbox ', event, key);
    if (this.element.fValue == undefined) {
      this.element.fValue = [];
    }
    const index = this.element.fValue.findIndex((value: string) => {
      return value == key;
    });
    if (index == -1) {
      this.element.fValue.push(key);
    } else {
      this.element.fValue.splice(index, 1);
    }
    this.emitClick.emit(this.element.fValue);
    this.onChange(this.element.fValue);
    // console.log('toggle toggle', this.element);
  }
  ngOnInit(): void {
    // console.log('Element in checkbox ', this.element);
    this.element.valueOptions?.forEach((openOption) => {
      if (this.element.fValue.includes(openOption.key)) {
        openOption.fValue = true;
      } else {
        openOption.fValue = false;
      }
    });
    // console.log('$$ checkbox ', structuredClone(this.element.valueOptions));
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
