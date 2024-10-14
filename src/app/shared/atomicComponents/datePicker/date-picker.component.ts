import {
  AfterViewInit,
  Component,
  ElementRef,
  EventEmitter,
  Input,
  Output,
  ViewChild,
} from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';
import { MatMenuTrigger } from '@angular/material/menu';
import { VISIBILITY_ENUM } from 'src/app/utilities/constants/constants';
import FieldInterface from 'src/app/utilities/interfaces/field.interface';

@Component({
  selector: 'app-date-picker',
  templateUrl: './date-picker.component.html',
  styleUrls: ['./date-picker.component.scss'],
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      multi: true,
      useExisting: DatePickerComponent,
    },
  ],
})
export class DatePickerComponent implements ControlValueAccessor {
  @Input() element!: FieldInterface;
  @Input() magicModeEnabled!: boolean;
  @Output() emitOutput: EventEmitter<any> = new EventEmitter();

  showDatepicker: boolean = true;

  public dateTimeInput!: Date;
  public dateTimePicker!: Date;
  VISIBILITY_ENUM = VISIBILITY_ENUM;

  @ViewChild('dateDialog') menu: any;

  ngOnInit() {
    this.dateTimeInput = structuredClone(
      this.element.fValue || this.element.value
    );
    this.dateTimeInput = new Date((this.dateTimeInput as any) * 1000) as Date;
    console.log(
      'on date input ',
      this.magicModeEnabled,
      this.element,
      this.dateTimeInput
    );
  }

  openMatMenu() {
    this.dateTimePicker = structuredClone(this.dateTimeInput);
    this.showDatepicker = true;
    // this.dateTimePicker.open();
  }

  closeMenu() {
    console.log(
      'hii',
      this.dateTimePicker,
      Math.floor((this.dateTimePicker as any) / 1000)
    );
    this.dateTimeInput = this.dateTimePicker;
    this.showDatepicker = false;
    this.emitOutput.emit({
      value: Math.floor((this.dateTimePicker as any) / 1000),
    });
    this.onChange((this.dateTimePicker as any) / 1000);
  }

  stopPropagation(event: any) {
    if (event.target !== null && event.target.className == 'setButton') {
      this.dateTimeInput = structuredClone(this.dateTimePicker);
      this.showDatepicker = false;
      this.element.fValue = structuredClone(this.dateTimeInput);
    } else {
      event.stopPropagation();
    }
  }

  valueChanged(value: any): void {
    this.onChange(value);
    this.element.fValue = value;
  }
  writeValue(input: any) {
    this.element.fValue = input;
  }

  onChange = (input: any) => {};

  registerOnChange(onChange: any) {
    this.onChange = onChange;
  }
  registerOnTouched(onTouched: any) {}

  // get formattedDateTime(): string {
  //   return this.dateTimeInput
  //     ? new Intl.DateTimeFormat('en-GB', {
  //         year: 'numeric',
  //         month: '2-digit',
  //         day: '2-digit',
  //       }).format(this.dateTimeInput)
  //     : '';
  // }

  // // Setter to update the Date object when the user edits the field
  // set formattedDateTime(value: string) {
  //   const [datePart, timePart, period] = value.split(' ');
  //   const [day, month, year] = datePart.split('/');

  //   this.dateTimeInput = new Date(+year, +month - 1, +day);
  // }
}
