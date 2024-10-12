import { Component, Input, ViewChild } from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';
import { VISIBILITY_ENUM } from 'src/app/utilities/constants/constants';
import FieldInterface from 'src/app/utilities/interfaces/field.interface';

@Component({
  selector: 'app-date-time-picker',
  templateUrl: './date-time-picker.component.html',
  styleUrls: ['./date-time-picker.component.scss'],
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      multi: true,
      useExisting: DateTimePickerComponent,
    },
  ],
})
export class DateTimePickerComponent implements ControlValueAccessor {
  @Input() element!: FieldInterface;
  @Input() magicModeEnabled: boolean = false;
  VISIBILITY_ENUM = VISIBILITY_ENUM;

  showDatepicker: boolean = true;

  public dateTimeInput!: Date;
  public dateTimePicker!: Date;

  @ViewChild('dateDialog') menu: any;

  timePicker: FieldInterface = {
    valRepresentation: 18,
    visible: {
      isVisible: true,
    },
    layout: {
      x: 15,
      y: 10,
      rows: 15,
      cols: 15,
    },
    fValue: 'ABC',
    label: 'placeholder123',
    key: 'DATE123',
  };

  ngOnInit() {
    this.dateTimeInput = structuredClone(this.element.fValue);
  }

  openMatMenu() {
    this.dateTimePicker = structuredClone(this.dateTimeInput);
    this.showDatepicker = true;
    // this.dateTimePicker.open();
  }

  closeMenu() {
    this.showDatepicker = false;
  }

  stopPropagation(event: any) {
    if (event.target !== null && event.target.className == 'setButton') {
      this.dateTimeInput = structuredClone(this.dateTimePicker);
      this.showDatepicker = false;
      this.element.fValue = structuredClone(this.dateTimeInput);
      console.log('updating fvalue', this.element.fValue);
    } else {
      event.stopPropagation();
    }
  }
  writeValue(input: any) {
    this.element.fValue = input;
  }

  onChange = (input: any) => {
    console.log('WRITE VALUE', input);
  };

  inputChanges(event: any) {
    this.valueChanged(event?.target?.value);
  }

  valueChanged(value: any): void {
    this.onChange(value);
    this.element.fValue = value;
  }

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
  //         hour: '2-digit',
  //         minute: '2-digit',
  //         hour12: true,
  //       }).format(this.dateTimeInput)
  //     : '';
  // }

  // // Setter to update the Date object when the user edits the field
  // set formattedDateTime(value: string) {
  //   const [datePart, timePart, period] = value.split(' ');
  //   const [day, month, year] = datePart.split('/');
  //   const [hours, minutes, seconds] = timePart.split(':');

  //   const hours24 = period === 'PM' && +hours < 12 ? +hours + 12 : +hours;

  //   this.dateTimeInput = new Date(+year, +month - 1, +day, hours24, +minutes);
  // }

  formatDateTime(date: any): string {
    console.log('formatDateTime', date);

    // Ensure the date is valid
    const validDate = new Date(date);
    if (isNaN(validDate.getTime())) {
      console.error('Invalid date');
      return '';
    }

    // Convert to local timezone if necessary
    const localDate = new Date(
      validDate.getTime() + validDate.getTimezoneOffset() * 60000
    );

    // Format the date
    const options: Intl.DateTimeFormatOptions = {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: true,
    };

    return new Intl.DateTimeFormat('en-GB', options).format(localDate);
  }

  onDateTimeInputChange(value: string): void {
    const [datePart, timePart, period] = value.split(' ');
    if (!datePart || !timePart || !period) {
      return;
    }

    const [day, month, year] = datePart.split('/');
    const [hours, minutes, seconds] = timePart.split(':');
    let hours24 = parseInt(hours, 10);

    if (period.toUpperCase() === 'PM' && hours24 < 12) {
      hours24 += 12; // Convert to 24-hour time for PM
    } else if (period.toUpperCase() === 'AM' && hours24 === 12) {
      hours24 = 0; // Handle 12 AM as midnight
    }

    // Set the new date object only if all parts are valid
    if (
      year &&
      month &&
      day &&
      hours24 !== undefined &&
      minutes !== undefined &&
      seconds !== undefined
    ) {
      this.dateTimeInput = new Date(
        +year,
        +month - 1,
        +day,
        hours24,
        +minutes,
        +seconds
      );
    }
  }
}
