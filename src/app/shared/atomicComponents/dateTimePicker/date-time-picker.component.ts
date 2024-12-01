import { Component, Input, ViewChild } from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';
import { VISIBILITY_ENUM } from 'src/app/utilities/constants/constants';
import FieldInterface from 'src/app/utilities/interfaces/field.interface';
import { TimepickerComponent } from '../timepicker/timepicker.component';
import { time } from 'echarts';
import { ToasterComponent } from '../toaster/toaster.component';
import {
  epochToUtc,
  formatStrDateandTime,
  showAPIStatus,
} from 'src/app/utilities/helpers';
import { MatSnackBar } from '@angular/material/snack-bar';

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
  constructor(private snackBar: MatSnackBar) {}

  @Input() element!: FieldInterface;
  @Input() magicModeEnabled: boolean = false;
  @ViewChild(TimepickerComponent) timePickerData!: TimepickerComponent;
  @Input() set fValue(value: number | string) {
    this.ngOnInit();
  }
  VISIBILITY_ENUM = VISIBILITY_ENUM;

  showDatepicker: boolean = true;
  validatedDate: boolean = true;

  timeElement: FieldInterface = {
    1240: {
      valRepresentation: 18,
    },
    canEdit: true,
    fValue: '',
  };
  public dateTimeInput!: Date | null;
  public dateTimePicker!: Date | null;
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
    name: 'placeholder123',
    key: 'DATE123',
  };

  selectedTime: any;

  ngOnInit() {
    console.log(
      'initiallll',
      this.element,
      structuredClone(this.element.fValue)
    );
    let dateIntermediate: any;
    if (!this.element.fValue || this.element.fValue == null) {
      this.formattedDateTime = '';
      console.log('Updated elementdtb', structuredClone(this.element));
    } else if (Math.abs(this.element.fValue) <= 86401) {
      //valrep switch from time to date
      dateIntermediate = new Date().setHours(0, 0, 0, 0);
    } else {
      console.log(
        'Form value global add record Updated elementdtbbb',
        structuredClone(this.element),
        'typeof fValue',
        typeof this.element.fValue
      );
      if (typeof this.element.fValue === 'string') {
        this.dateTimeInput = formatStrDateandTime(this.element.fValue);
      } else {
        dateIntermediate = this.epochToUtc(this.element.fValue);
        this.dateTimeInput = this.utcToLocal(structuredClone(dateIntermediate));
      }
      console.log(
        'Form value global add record datetimeinput ',
        this.dateTimeInput
      );
      this.formattedDateTime = this.formatDateTime(this.dateTimeInput);
      console.log(
        'Form value global add record formattedDateTime ',
        this.formattedDateTime
      );
      // setTimeout(() => {
      //   this.valueChanged(this.formattedDateTime);
      // }, 100);

      let date = this.formattedDateTime;
      //set time element fvalue
      const expectedLength = 23;
      const formatRegex =
        /^(\d{2})\/(\d{2})\/(\d{4}), (\d{2}):(\d{2}):(\d{2}) ([Aa][Mm]|[Pp][Mm])$/;
      if (date.length == expectedLength && formatRegex.test(date)) {
        // Split the date and time components
        let [datePart, timePart] = date.split(', ');
        let [day, month, year] = datePart.split('/').map(Number);
        let [time, period] = timePart.split(' ');
        let [hours, minutes, seconds] = time.split(':').map(Number);
        console.log('inputt oninit', this.timeElement.fValue);
        if (period.toUpperCase() == 'PM' && hours < 12) hours = +hours + 12;
        else if (period.toUpperCase() === 'AM' && hours == 12) hours = 0;
        this.timeElement.fValue = hours * 3600 + minutes * 60 + +seconds;
      }
    }
    console.log('Updated elementdt:', structuredClone(this.element));
  }

  openMatMenu() {
    this.dateTimePicker = structuredClone(this.dateTimeInput);
    this.showDatepicker = true;
    console.log('no dates formatted', this.formattedDateTime);
    if (this.formattedDateTime && this.formattedDateTime != undefined) {
      const [date, time] = this.formattedDateTime.split(', ');
      const [timePart, meridian] = time.split(' ');
      let [hours, minutes, seconds]: any = timePart.split(':');
      console.log(hours, minutes, seconds, 'no dates timechecking');

      if (meridian.toUpperCase() == 'PM' && hours < 12) hours = +hours + 12;
      else if (meridian.toUpperCase() === 'AM' && hours == 12) hours = 0;
      this.timeElement.fValue = hours * 3600 + minutes * 60 + +seconds;
      console.log(
        'inputt mat menu',
        this.timeElement.fValue,
        hours,
        minutes,
        seconds,
        meridian
      );
    } else if (
      this.formattedDateTime == 'Invalid Date' ||
      this.formattedDateTime == undefined
    ) {
    }
  }

  closeMenu() {
    this.showDatepicker = false;
  }

  stopPropagation(event: any) {
    if (event.target !== null && event.target.className == 'setButton') {
      let error = false;
      let errorMsg = '';
      //Check date time is correct
      //if not correct throw error
      // else close menu and update value

      if (
        this.timePickerData.hours == '' ||
        this.timePickerData.minutes == '' ||
        this.timePickerData.secs == '' ||
        this.timePickerData.meridian == '' ||
        this.dateTimePicker == null ||
        this.dateTimePicker == undefined
      ) {
        console.log('Invalidtime selected');
        event.stopPropagation();
        error = true;
        errorMsg = 'Invalid DateTime';

        this.snackBar.openFromComponent(ToasterComponent, {
          duration: 2000,
          horizontalPosition: 'start',
          verticalPosition: 'bottom',
          data: {
            isError: true,
            title: 'Error',
            message: 'Invalid or Empty Date/Time',
          },
        });
      } else {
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

        if (this.dateTimePicker)
          this.dateTimeInput = structuredClone(this.dateTimePicker);
        this.formattedDateTime = this.formatDateTime(this.dateTimeInput);
        // this.showDatepicker = false;

        //CHECK
        // this.element.fValue = this.localToUtc(
        //   structuredClone(this.dateTimeInput)
        // );
        console.log(
          'updating fvalue',
          this.element.fValue,
          this.dateTimeInput,
          this.dateTimePicker
        );
        this.valueChanged(this.formattedDateTime);
      }
    } else {
      event.stopPropagation();
    }
  }
  writeValue(input: any) {
    console.log('Form value global add record write value ', input);
    if (input) this.element.fValue = input;
    this.element.fValue = input;
    if (
      this.element.fValue &&
      (this.element.fValue != null || this.element.fValue != undefined)
    ) {
      if (typeof this.element.fValue === 'string') {
        this.dateTimeInput = formatStrDateandTime(this.element.fValue);
      } else {
        this.dateTimeInput = new Date(epochToUtc(this.element.fValue));
      }
      console.log(
        'Form value global add record write value datetimeinput ',
        this.dateTimeInput
      );
      this.formattedDateTime = structuredClone(
        this.formatDateTime(this.dateTimeInput)
      );
    } else {
      this.formattedDateTime = '';
    }
  }

  onChange = (input: any) => {
    console.log('WRITE VALUE', input);
  };

  inputChanges(event: any) {
    console.log('inputchanges', event, event?.target?.value);
    this.valueChanged(event?.target?.value);
    let date = event?.target?.value;

    const expectedLength = 23;
    const formatRegex =
      // /^(\d{2})\/(\d{2})\/(\d{4}), (0[1-9]|1[0-2]):(0[0-9]|[1-5][0-9]):(0[0-9]|[1-5][0-9]) ([Aa][Mm]|[Pp][Mm])$/;
      /^([0-2][1-9]|3[01])\/(0[1-9]|1[0-2])\/(\d{4}), (0[1-9]|1[0-2]):(0[0-9]|[1-5][0-9]):(0[0-9]|[1-5][0-9]) ([Aa][Mm]|[Pp][Mm])$/;

    console.log('emptydate', date, date.length == 0);
    if (date.length == 0) {
      this.validatedDate = true;
      this.dateTimeInput = null;
      this.dateTimePicker = null;
      this.timeElement.fValue = null;
      console.log('inside emptydate');
    } else if (
      date.length == expectedLength &&
      formatRegex.test(date) &&
      this.isValidDateTime(date)
    ) {
      this.validatedDate = true;
      // Split the date and time components
      this.formattedDateTime = date;
      let [datePart, timePart] = date.split(', ');
      let [day, month, year] = datePart.split('/').map(Number);
      let [time, period] = timePart.split(' ');
      let [hours, minutes, seconds] = time.split(':').map(Number);
      if (period.toUpperCase() === 'PM' && hours < 12) {
        hours = +hours + 12;
      } else if (period.toUpperCase() === 'AM' && hours === 12) {
        hours = 0;
      }
      let localDate = new Date(year, month - 1, day, hours, minutes, seconds);
      const timezoneOffset = localDate.getTimezoneOffset(); // in minutes
      console.log(
        'finaldate',
        localDate,
        datePart,
        timePart,
        this.element.fValue
      );
      localDate = new Date(localDate.getTime() + timezoneOffset);
      this.dateTimeInput = localDate;
      if (period.toUpperCase() == 'PM' && hours < 12) hours = +hours + 12;
      else if (period.toUpperCase() === 'AM' && hours == 12) hours = 0;

      this.timeElement.fValue = hours * 3600 + minutes * 60 + +seconds;
      console.log(
        'inputt changes',
        this.timeElement.fValue,
        hours,
        minutes,
        seconds,
        period
      );
    } else {
      this.validatedDate = false;
    }
  }

  valueChanged(value: any): void {
    this.onChange(value);
    this.element.fValue = value;
  }

  //for triggering change for upadting element in time compoenet
  onValueChanged() {
    this.element = { ...this.element };
    this.timeElement = { ...this.timeElement };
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

    console.log('updateobj', timeInput, dateObj);
    const { hours, minutes, seconds, meridian } = timeInput;

    // Convert the hours to a 24-hour format based on the meridian (AM/PM)
    let hours24 = parseInt(hours, 10);
    if (meridian.toUpperCase() == 'PM' && hours24 != 12) {
      hours24 += 12;
    } else if (meridian.toUpperCase() == 'AM' && hours24 == 12) {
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

  //db to ui(epoch to utc)
  epochToUtc(epoch: any) {
    let epochVal = parseInt(epoch, 10);
    const utcDate = new Date(epochVal * 1000).toUTCString();
    return utcDate;
  }

  //frontend to ui (utc to local)
  utcToLocal(utcDateString: string): Date {
    const utcDate = new Date(utcDateString);
    const localTime = new Date(utcDate.getTime());
    return localTime;
  }

  //ui to frontend (local to utc)
  localToUtc(localDateTimeString: any) {
    const localDate = new Date(localDateTimeString); // This automatically converts to UTC based on the time zone in the string
    const utcString = localDate.toUTCString(); // Converts date to UTC and formats it in the required format
    return utcString;
  }

  //ui to db(utc to epoch)
  utcToEpoch(dateString: string) {
    const date = new Date(dateString);
    return Math.floor(date.getTime() / 1000);
  }

  isValidDateTime(dateTimeStr: string): boolean {
    // Regular expression to check basic format
    const regex =
      /^([0-2][1-9]|3[01])\/(0[1-9]|1[0-2])\/(\d{4}), (0[1-9]|1[0-2]):([0-5][0-9]):([0-5][0-9]) ([Aa][Mm]|[Pp][Mm])$/;

    // If the regex doesn't match, return false
    const match = dateTimeStr.match(regex);
    if (!match) {
      return false; // If match is null, the format is invalid
    }

    // Extract components from the matched string
    const [, day, month, year, hour, minute, second, period] = match;

    // Function to calculate the number of days in a month (including leap year check)
    const daysInMonth = (m: number, y: number) =>
      m === 2
        ? y % 4 === 0 && (y % 100 !== 0 || y % 400 === 0)
          ? 29
          : 28
        : [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31][m - 1];

    // Validate the date and time components
    return (
      +month >= 1 &&
      +month <= 12 &&
      +day >= 1 &&
      +day <= daysInMonth(+month, +year) &&
      +hour >= 1 &&
      +hour <= 12 &&
      +minute < 60 &&
      +second < 60 &&
      (period.toUpperCase() === 'AM' || period.toUpperCase() === 'PM')
    );
  }

  // checkDateFormatAndLength(dateString: string) {
  //   // Define the expected length of the date string for the format "dd/mm/yyyy, hh:mm:ss AM/PM"
  //   const expectedLength = 22;

  //   // Regular expression for the date format "dd/mm/yyyy, hh:mm:ss AM/PM"
  //   const formatRegex =
  //     /^(\d{2})\/(\d{2})\/(\d{4}), (\d{2}):(\d{2}):(\d{2}) (AM|PM)$/;

  //   // Check the length
  //   if (dateString.length !== expectedLength) {
  //     return null; // Invalid length
  //   }

  //   // Check the format
  //   const match = dateString.match(formatRegex);
  //   if (!match) {
  //     return null; // Invalid format
  //   }

  //   // Extract the date components
  //   const [_, day, month, year, hours, minutes, seconds, period] = match;

  //   // Convert to 24-hour format based on AM/PM
  //   let hour24 = parseInt(hours, 10);
  //   if (period === 'PM' && hour24 !== 12) {
  //     hour24 += 12;
  //   } else if (period === 'AM' && hour24 === 12) {
  //     hour24 = 0;
  //   }

  //   // Create a UTC Date object
  //   const dateObject = new Date(
  //     Date.UTC(
  //       parseInt(year, 10),
  //       parseInt(month, 10) - 1, // JavaScript months are 0-based
  //       parseInt(day, 10),
  //       hour24,
  //       parseInt(minutes, 10),
  //       parseInt(seconds, 10)
  //     )
  //   );

  //   // Return the UTC Date object if valid, otherwise null
  //   return isNaN(dateObject.getTime()) ? null : dateObject;
  // }

  //not needed currently
  // onDateTimeInputChange(value: string): void {
  //   console.log('onDateTimeInputChange', value);
  //   // this.valueChanged(value);?
  //   // Ensure the input has both date and time parts
  //   const [datePart, timePartWithPeriod] = value.split(', '); // Split by comma and space
  //   if (!datePart || !timePartWithPeriod) {
  //     console.error('Invalid input format');
  //     return;
  //   }

  //   const [day, month, year] = datePart.split('/');
  //   const [timePart, period] = timePartWithPeriod.split(' '); // Split time and period
  //   const [hours, minutes, seconds] = timePart.split(':');

  //   // Default seconds to 00 if not provided
  //   // let seconds = '00';

  //   // Validate date and time parts
  //   if (!day || !month || !year || !hours || !minutes || !seconds) {
  //     console.error('Incomplete date or time values');
  //     return;
  //   }

  //   let hours24 = parseInt(hours, 10);

  //   // Handle AM/PM conversion
  //   if (period.toLowerCase() === 'pm' && hours24 < 12) {
  //     hours24 += 12;
  //   } else if (period.toLowerCase() === 'am' && hours24 === 12) {
  //     hours24 = 0; // Midnight case
  //   }

  //   // Ensure that all parts are valid numbers
  //   if (
  //     !isNaN(+year) &&
  //     !isNaN(+month) &&
  //     !isNaN(+day) &&
  //     !isNaN(+hours24) &&
  //     !isNaN(+minutes) &&
  //     !isNaN(+seconds)
  //   ) {
  //     // Construct the new date object, preserving seconds
  //     this.dateTimeInput = new Date(
  //       +year,
  //       +month - 1,
  //       +day,
  //       +hours24,
  //       +minutes,
  //       +seconds
  //     );
  //     // this.formattedDateTime = this.formatDateTime(this.dateTimeInput);
  //     this.element.fValue = this.localToUtc(this.dateTimeInput);
  //     this.valueChanged(this.element.fValue);
  //     console.log(this.element.fValue, 'successfully changed and saved');
  //   } else {
  //     console.error(
  //       'Invalid numeric values in date or time',
  //       year,
  //       +month,
  //       +day,
  //       hours24,
  //       +minutes,
  //       +seconds
  //     );
  //   }
  // }

  // onDateTimeInputChange(value: string): void {
  //   console.log('onDateTimeInputChange', value);

  //   // Regular expression to match the expected format: dd/mm/yyyy, hh:mm:ss AM/PM
  //   const dateTimeRegex = /^\d{2}\/\d{2}\/\d{4}, \d{2}:\d{2}:\d{2} (AM|PM)$/;

  //   // Validate the format first using regex
  //   if (!dateTimeRegex.test(value)) {
  //     console.error('Invalid format: should be DD/MM/YYYY, HH:MM:SS AM/PM');
  //     return;
  //   }

  //   // Ensure the input has both date and time parts
  //   const [datePart, timePartWithPeriod] = value.split(', '); // Split by comma and space
  //   if (!datePart || !timePartWithPeriod) {
  //     console.error('Invalid input format: missing date or time part');
  //     return;
  //   }

  //   const [day, month, year] = datePart.split('/'); // Keep these as strings for now
  //   const [timePart, period] = timePartWithPeriod.split(' '); // Split time and period (AM/PM)
  //   const [hours, minutes, seconds] = timePart.split(':'); // Keep these as strings for now

  //   // Ensure all parts are present
  //   if (!day || !month || !year || !hours || !minutes || !seconds || !period) {
  //     console.error('Incomplete date or time values');
  //     return;
  //   }

  //   // Convert day, month, year, hours, minutes, and seconds to numbers
  //   const dayNum = parseInt(day, 10);
  //   const monthNum = parseInt(month, 10);
  //   const yearNum = parseInt(year, 10);
  //   const hoursNum = parseInt(hours, 10);
  //   const minutesNum = parseInt(minutes, 10);
  //   const secondsNum = parseInt(seconds, 10);

  //   // Validate month range
  //   if (monthNum < 1 || monthNum > 12) {
  //     console.error('Invalid month: must be between 1 and 12');
  //     return;
  //   }

  //   // Validate day range (considering leap years)
  //   const isLeapYear = (year: number) =>
  //     (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
  //   const daysInMonth = [
  //     31,
  //     isLeapYear(yearNum) ? 29 : 28,
  //     31,
  //     30,
  //     31,
  //     30,
  //     31,
  //     31,
  //     30,
  //     31,
  //     30,
  //     31,
  //   ];

  //   if (dayNum < 1 || dayNum > daysInMonth[monthNum - 1]) {
  //     console.error(
  //       `Invalid day: must be between 1 and ${
  //         daysInMonth[monthNum - 1]
  //       } for month ${monthNum}`
  //     );
  //     return;
  //   }

  //   // Validate year range (optional, modify as per your requirement)
  //   if (yearNum < 1900 || yearNum > 2100) {
  //     console.error('Invalid year: must be between 1900 and 2100');
  //     return;
  //   }

  //   // Validate hours, minutes, and seconds range
  //   if (hoursNum < 1 || hoursNum > 12) {
  //     console.error('Invalid hours: must be between 1 and 12');
  //     return;
  //   }
  //   if (minutesNum < 0 || minutesNum >= 60) {
  //     console.error('Invalid minutes: must be between 0 and 59');
  //     return;
  //   }
  //   if (secondsNum < 0 || secondsNum >= 60) {
  //     console.error('Invalid seconds: must be between 0 and 59');
  //     return;
  //   }

  //   // Validate AM/PM
  //   if (period.toLowerCase() !== 'am' && period.toLowerCase() !== 'pm') {
  //     console.error('Invalid period: must be AM or PM');
  //     return;
  //   }

  //   // Convert to 24-hour format based on AM/PM
  //   let hours24 = hoursNum;
  //   if (period.toLowerCase() === 'pm' && hoursNum < 12) {
  //     hours24 += 12;
  //   } else if (period.toLowerCase() === 'am' && hoursNum === 12) {
  //     hours24 = 0; // Midnight case
  //   }

  //   // If all validations pass, create the Date object
  //   this.dateTimeInput = new Date(
  //     yearNum,
  //     monthNum - 1,
  //     dayNum,
  //     hours24,
  //     minutesNum,
  //     secondsNum
  //   );

  //   // Convert the date to UTC or use as needed
  //   this.element.fValue = this.localToUtc(this.dateTimeInput);
  //   // this.valueChanged(this.element.fValue);

  //   console.log(this.element.fValue, 'successfully changed and saved');
  // }

  // console.log('selectedTimee', new Date().getTimezoneOffset());
  //   const epochTime = Math.floor(Date.now() / 1000);

  //   console.log(
  //     'timeeeeeeeeeeeeeee',
  //     new Date(new Date().toUTCString()),
  //     new Date()
  //   );

  //   //db to ui(epoch to utc)
  //   console.log('timeeeeeeeeeeeeeee', this.epochToUtc(epochTime), epochTime);
  //   //frontend to ui (utc to local)
  //   console.log(
  //     'timeeeeeeeeeeeeeee',
  //     this.utcToLocal(this.epochToUtc(epochTime))
  //   );
  //   //ui to frontend (local to utc)
  //   console.log(
  //     'timeeeeeeeeeeeeeee',
  //     this.localToUtc(this.utcToLocal(this.epochToUtc(epochTime)))
  //   );
  //   //ui to db(utc to epoch)
  //   console.log(
  //     'timeeeeeeeeeeeeeee',
  //     this.utcToEpoch(
  //       this.localToUtc(this.utcToLocal(this.epochToUtc(epochTime)))
  //     )
  //   );
}
