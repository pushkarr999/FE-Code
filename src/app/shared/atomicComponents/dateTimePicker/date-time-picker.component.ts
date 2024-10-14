import { Component, Input, ViewChild } from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';
import { VISIBILITY_ENUM } from 'src/app/utilities/constants/constants';
import FieldInterface from 'src/app/utilities/interfaces/field.interface';
import { TimepickerComponent } from '../timepicker/timepicker.component';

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
  @ViewChild(TimepickerComponent) timePickerData!: TimepickerComponent;
  VISIBILITY_ENUM = VISIBILITY_ENUM;

  showDatepicker: boolean = true;

  public dateTimeInput!: Date;
  public dateTimePicker!: Date;
  formattedDateTime: string = '';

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

  selectedTime: any;

  // This method will be called when the time is selected in the time picker
  // onTimePicked(time: any) {
  //   this.selectedTime = time;
  //   console.log('Time selected from the time picker: ', this.selectedTime);
  // }

  ngOnInit() {
    if (!this.element.fValue || this.element.fValue == null) {
      this.element.fValue = new Date();
      console.log('Updated elementdtb', structuredClone(this.element));
    }
    this.dateTimeInput = structuredClone(this.element.fValue);
    console.log('Updated elementdt:', structuredClone(this.element));
    this.formattedDateTime = this.formatDateTime(this.dateTimeInput);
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
      if (this.timePickerData) {
        this.selectedTime = this.timePickerData.getSelectedTime();
        let a: any = this.updateTime(this.dateTimePicker, this.selectedTime);
        this.dateTimePicker = a;
        console.log(
          'Selected time from time picker:',
          this.selectedTime,
          this.dateTimePicker,
          a,
        );
        // You can now use the selected time as needed
      } else {
        console.log('Timepicker component not found');
      }
      this.dateTimeInput = structuredClone(this.dateTimePicker);
      this.showDatepicker = false;
      this.element.fValue = structuredClone(this.dateTimeInput);
      this.formattedDateTime = this.formatDateTime(this.dateTimeInput);
      console.log(
        'updating fvalue',
        this.element.fValue,
        this.dateTimeInput,
        this.dateTimePicker,
      );
      this.valueChanged(this.formattedDateTime);
    } else {
      event.stopPropagation();
    }
  }
  writeValue(input: any) {
    if (input) this.element.fValue = input;
  }

  onChange = (input: any) => {
    console.log('WRITE VALUE', input);
  };

  inputChanges(event: any) {
    console.log('inputchanges');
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
      return 'Invalid Date';
    }

    // Format the date without comma and with uppercase AM/PM
    const options: Intl.DateTimeFormatOptions = {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: true,
    };

    let formattedDate = new Intl.DateTimeFormat('en-GB', options).format(
      validDate,
    );

    // Replace comma with hyphen (leave AM/PM as uppercase)
    formattedDate = formattedDate.replace('am', 'AM').replace('pm', 'PM');

    return formattedDate;
  }

  onDateTimeInputChange(value: string): void {
    console.log('onDateTimeInputChange');
    this.valueChanged(value);
    // Ensure the input has both date and time parts
    const [datePart, timePart, period] = value.split(' ');
    if (!datePart || !timePart || !period) {
      console.error('Invalid input format');
      return;
    }

    const [day, month, year] = datePart.split('/');
    const [hours, minutes, seconds] = timePart.split(':');

    // Default seconds to 00 if not provided
    // let seconds = '00';

    // Validate date and time parts
    if (!day || !month || !year || !hours || !minutes || !seconds) {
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

  //to update only time without affecting date
  updateTime(
    dateObj: Date | null,
    timeInput: {
      hours: string;
      minutes: string;
      seconds: string;
      meridian: string;
    },
  ): Date | null {
    if (!dateObj) {
      console.log('Invalid date object');
      return null;
    }

    const { hours, minutes, seconds, meridian } = timeInput;

    // Convert the hours to a 24-hour format based on the meridian (AM/PM)
    let hours24 = parseInt(hours, 10);
    if (meridian === 'PM' && hours24 !== 12) {
      hours24 += 12;
    } else if (meridian === 'AM' && hours24 === 12) {
      hours24 = 0; // Midnight case
    }

    // Get the current date parts (local time)
    const year = dateObj.getFullYear();
    const month = dateObj.getMonth(); // 0-indexed (0 = January)
    const day = dateObj.getDate();

    // Create a new date object with the updated time (in local time zone)
    const updatedDate = new Date(
      year,
      month,
      day,
      hours24,
      parseInt(minutes, 10),
      parseInt(seconds, 10),
    );

    return updatedDate;
  }
}
