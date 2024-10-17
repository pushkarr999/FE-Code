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

  ngOnInit() {
    console.log('initiallll', structuredClone(this.element.fValue));
    console.log('selectedTimee', new Date().getTimezoneOffset());
    const epochTime = Math.floor(Date.now() / 1000);

    console.log(
      'timeeeeeeeeeeeeeee',
      new Date(new Date().toUTCString()),
      new Date()
    );

    //db to ui(epoch to utc)
    console.log('timeeeeeeeeeeeeeee', this.epochToUtc(epochTime), epochTime);
    //frontend to ui (utc to local)
    console.log(
      'timeeeeeeeeeeeeeee',
      this.utcToLocal(this.epochToUtc(epochTime))
    );
    //ui to frontend (local to utc)
    console.log(
      'timeeeeeeeeeeeeeee',
      this.localToUtc(this.utcToLocal(this.epochToUtc(epochTime)))
    );
    //ui to db(utc to epoch)
    console.log(
      'timeeeeeeeeeeeeeee',
      this.utcToEpoch(
        this.localToUtc(this.utcToLocal(this.epochToUtc(epochTime)))
      )
    );

    if (!this.element.fValue || this.element.fValue == null) {
      // this.element.fValue = new Date().toISOString();
      this.element.fValue = new Date();

      this.valueChanged(this.element.fValue);
      console.log('Updated elementdtb', structuredClone(this.element));
    } else {
      // this.element.fValue = this.parseCustomDate(this.element.fValue);
      // this.onDateTimeInputChange(this.element.fValue);
      // this.element.fValue = this.dateTimeInput;

      console.log('Updated elementdtbbb', structuredClone(this.element));
    }
    this.dateTimeInput = this.utcToLocal(structuredClone(this.element.fValue));
    this.formattedDateTime = this.formatDateTime(this.dateTimeInput);
    console.log('Updated elementdt:', structuredClone(this.element));
  }

  //db to ui(epoch to utc)
  epochToUtc(epoch: any) {
    let epochVal = parseInt(epoch, 10);
    const utcDate = new Date(epochVal * 1000).toUTCString();
    return utcDate;
  }

  //frontend to ui (utc to local)
  utcToLocal(utcDateString: string): Date {
    // Parse the input UTC date string
    const utcDate = new Date(utcDateString);
    // Calculate the local time by adjusting the UTC time by the timezone offset (convert to milliseconds)
    const localTime = new Date(utcDate.getTime());
    // Return the Date object representing the local time
    return localTime;
  }

  //ui to frontend (local to utc)
  localToUtc(localDateTimeString: any) {
    // Parse the local date-time string directly into a Date object
    const localDate = new Date(localDateTimeString); // This automatically converts to UTC based on the time zone in the string

    // Format the UTC date in the desired "Thu, 17 Oct 2024 05:59:57 GMT" format
    const utcString = localDate.toUTCString(); // Converts date to UTC and formats it in the required format

    return utcString;
  }

  //ui to db(utc to epoch)
  utcToEpoch(dateString: string) {
    // Create a Date object
    const date = new Date(dateString);

    // Get the epoch time (in seconds)
    return Math.floor(date.getTime() / 1000);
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
          a
        );
        // You can now use the selected time as needed
      } else {
        console.log('Timepicker component not found');
      }
      this.dateTimeInput = structuredClone(this.dateTimePicker);
      this.showDatepicker = false;
      this.element.fValue = this.localToUtc(
        structuredClone(this.dateTimeInput)
      );
      this.formattedDateTime = this.formatDateTime(this.dateTimeInput);
      console.log(
        'updating fvalue',
        this.element.fValue,
        this.dateTimeInput,
        this.dateTimePicker
      );
      this.valueChanged(this.element.fValue);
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
    console.log('inputchanges', event, event?.target?.value);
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

  formatDateTime(date: any): string {
    console.log('formatDateTime', date);

    // Ensure the date is valid
    const validDate = new Date(date);
    if (isNaN(validDate.getTime())) {
      console.error('Invalid date');
      // return 'Invalid Date';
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
      validDate
    );

    // Replace comma with hyphen (leave AM/PM as uppercase)
    formattedDate = formattedDate.replace('am', 'AM').replace('pm', 'PM');

    return formattedDate;
  }

  onDateTimeInputChange(value: string): void {
    console.log('onDateTimeInputChange', value);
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
        +seconds
      );
      this.formattedDateTime = this.formatDateTime(this.dateTimeInput);
      this.element.fValue = this.localToUtc(this.dateTimeInput);
    } else {
      console.error(
        'Invalid numeric values in date or time',
        year,
        month,
        day,
        hours24,
        minutes,
        seconds
      );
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
    }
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
      parseInt(seconds, 10)
    );

    return updatedDate;
  }
}
