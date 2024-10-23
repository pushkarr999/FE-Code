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
  formattedDateTime: string = '';

  public dateTimeInput!: Date;
  public dateTimePicker!: Date;
  VISIBILITY_ENUM = VISIBILITY_ENUM;

  @ViewChild('dateDialog') menu: any;

  ngOnInit() {
    if (!this.element.fValue || this.element.fValue == null) {
      this.element.fValue = new Date();
      console.log('Updated elementdtb', structuredClone(this.element));
    }
    this.dateTimeInput = structuredClone(
      this.element.fValue || this.element.value,
    );
    // this.dateTimeInput = new Date((this.dateTimeInput as any) * 1000) as Date;
    this.formattedDateTime = this.formatDateTime(this.dateTimeInput);

    console.log(
      'on date input ',
      this.magicModeEnabled,
      this.element,
      this.dateTimeInput,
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
      Math.floor((this.dateTimePicker as any) / 1000),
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
      console.log(
        'clicked date',
        this.dateTimePicker,
        structuredClone(this.dateTimeInput),
      );

      //setting only the date without affecting original time
      // this.dateTimeInput = new Date(
      // this.dateTimePicker.getFullYear(),
      // this.dateTimePicker.getMonth(),
      // this.dateTimePicker.getDate()
      // );
      this.dateTimeInput.setFullYear(
        this.dateTimePicker.getFullYear(),
        this.dateTimePicker.getMonth(),
        this.dateTimePicker.getDate(),
      );

      this.dateTimePicker = this.dateTimeInput;

      console.log(
        'date changed',
        this.dateTimePicker,
        structuredClone(this.dateTimeInput),
      );

      // this.dateTimeInput = structuredClone(this.dateTimePicker);
      this.showDatepicker = false;
      this.element.fValue = structuredClone(this.dateTimeInput);
      this.formattedDateTime = this.formatDateTime(this.dateTimeInput);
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

  inputChanges(event: any) {
    this.valueChanged(event?.target?.value);
  }

  formatDateTime(date: any): string {
    console.log('formatDateTime', date);

    // Ensure the date is valid
    const validDate = new Date(date);
    if (isNaN(validDate.getTime())) {
      console.error('Invalid date');
      return 'Invalid Date';
    }

    // Format the date without comma and with uppercase AM/PM
    const options: Intl.DateTimeFormatOptions = {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      // hour: '2-digit',
      // minute: '2-digit',
      // second: '2-digit',
      hour12: true,
    };

    let formattedDate = new Intl.DateTimeFormat('en-GB', options).format(
      validDate,
    );

    // Replace comma with hyphen (leave AM/PM as uppercase)
    formattedDate = formattedDate
      .replace(',', ' -')
      .replace('am', 'AM')
      .replace('pm', 'PM');

    return formattedDate;
  }

  onDateTimeInputChange(value: string): void {
    console.log('onDateTimeInputChange', value);

    // Ensure the input has both date and time parts
    const [datePart, timePart, period] = value.split(' ');
    if (!datePart || !timePart || !period) {
      console.error('Invalid input format');
      return;
    }

    const [day, month, year] = datePart.split('/');
    const [hours, minutes] = timePart.split(':');

    // Default seconds to 00 if not provided
    let seconds = '00';

    // Validate date and time parts
    if (!day || !month || !year || !hours || !minutes) {
      console.error('Incomplete date or time values');
      return;
    }

    let hours24 = parseInt(hours, 10);

    // Handle AM/PM conversion
    if (period.toLowerCase() === 'pm' && hours24 < 12) {
      hours24 += 12;
    } else if (period.toLowerCase() === 'am' && hours24 === 12) {
      hours24 = 0; // Midnight case
    }

    // Ensure that all parts are valid numbers
    if (
      !isNaN(+year) &&
      !isNaN(+month) &&
      !isNaN(+day) &&
      !isNaN(hours24) &&
      !isNaN(+minutes) &&
      !isNaN(+seconds)
    ) {
      // Construct the new date object, preserving seconds
      this.dateTimeInput = new Date(
        +year,
        +month - 1,
        +day,
        hours24,
        +minutes,
        +seconds,
      );
      this.formattedDateTime = this.formatDateTime(this.dateTimeInput);
    } else {
      console.error('Invalid numeric values in date or time');
    }
  }
}
