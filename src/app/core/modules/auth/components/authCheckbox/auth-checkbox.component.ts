import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import FieldInterface from 'src/app/utilities/interfaces/field.interface';

@Component({
  selector: 'app-auth-checkbox',
  templateUrl: './auth-checkbox.component.html',
  styleUrls: ['./auth-checkbox.component.scss'],
})
export class AuthCheckboxComponent implements OnInit {
  @Input() element!: FieldInterface;
  @Input() selectedElement!: FieldInterface;
  @Output() emitClick: EventEmitter<boolean> = new EventEmitter<boolean>();
  toggleCheckbox(event: any, key: string | undefined): void {
    console.log('ELEMENT : ', this.selectedElement, this.element);
    this.emitClick.emit(this.element.fValue);
    if (this.selectedElement)
      (this.selectedElement as any)[this.element.key as string] =
        this.element.fValue;
    this.onChange(this.element.fValue);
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
