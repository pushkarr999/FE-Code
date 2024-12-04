import {
  Component,
  ElementRef,
  EventEmitter,
  Input,
  Output,
  SimpleChanges,
  ViewChild,
} from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';
import { VISIBILITY_ENUM } from 'src/app/utilities/constants/constants';
import {
  epochToUtc,
  formatStrDateandTime,
  localToUtc,
  utcToLocal,
} from 'src/app/utilities/helpers';

import FieldInterface from 'src/app/utilities/interfaces/field.interface';

@Component({
  selector: 'app-timepicker',
  templateUrl: './timepicker.component.html',
  styleUrls: ['./timepicker.component.scss'],
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      multi: true,
      useExisting: TimepickerComponent,
    },
  ],
})
export class TimepickerComponent implements ControlValueAccessor {
  @Input() element!: FieldInterface;
  @Input() magicModeEnabled!: boolean;
  @Input() set fValue(value: any) {
    console.log('fValue in time picker is changed ', value);
    // this.calcTime();
    this.ngOnInit();
  }

  @ViewChild('hoursInput') hoursInput!: ElementRef;
  @ViewChild('minutesInput') minutesInput!: ElementRef;
  @ViewChild('secondsInput') secondsInput!: ElementRef;
  @ViewChild('meridianInput') meridianInput!: ElementRef;

  timeOffset = new Date().getTimezoneOffset();

  getSelectedTime() {
    return {
      hours: this.hours,
      minutes: this.minutes,
      seconds: this.secs,
      meridian: this.meridian,
    };
  }

  VISIBILITY_ENUM = VISIBILITY_ENUM;

  hours: string = '';
  minutes: string = '';
  secs: string = '';
  meridian: string = '';

  timeInput!: number;

  blankfValue: boolean = false;

  ngOnInit() {
    if (
      (typeof this.element.fValue == 'string' && this.element.fValue == '') ||
      this.element.fValue == null
    ) {
      this.blankfValue = true;
    }
    console.log(
      'timeeeeeee',
      this.element,
      this.element.fValue,
      typeof this.element.fValue,
    );
    if (!this.element.fValue || this.element.fValue == null) {
      // this.element.fValue = '';
      this.hours = '';
      this.minutes = '';
      this.secs = '';
      this.meridian = '';
      // console.log('Updated elementdtb', structuredClone(this.element));
    } else if (
      this.element.fValue instanceof Date &&
      typeof this.element.fValue !== 'string'
    ) {
      this.element.fValue = utcToLocal(this.element.fValue.toString());
      this.element.fValue =
        this.element.fValue.getHours() * 3600 +
        this.element.fValue.getMinutes() * 60 +
        this.element.fValue.getSeconds();
      console.log(
        'timeeeeeee2',
        this.element.fValue,
        typeof this.element.fValue,
      );
      // this.element.fValue = 0;
    } else if (
      +this.element.fValue > 86401 &&
      this.element['1240'].valRepresentation == 17
    ) {
      //switch valrep condition
      this.element.fValue = epochToUtc(this.element.fValue);
      this.element.fValue = utcToLocal(this.element.fValue.toString());
      this.element.fValue =
        this.element.fValue.getHours() * 3600 +
        this.element.fValue.getMinutes() * 60 +
        this.element.fValue.getSeconds();
    } else if (typeof this.element.fValue === 'string') {
      this.element.fValue = formatStrDateandTime(this.element.fValue);
      this.element.fValue =
        this.element.fValue.getHours() * 3600 +
        this.element.fValue.getMinutes() * 60 +
        this.element.fValue.getSeconds();
    }
    console.log(
      'timee',
      structuredClone(this.element.fValue),
      typeof this.element.fValue,
    );
    //! CHECK
    if (this.element[1240].valRepresentation == 17)
      this.timeInput = this.element.fValue;

    console.log(
      'utimee',
      this.timeOffset,
      this.element.fValue,
      typeof this.element.fValue,
      this.timeInput,
    );

    this.calcTime();

    //CHECK
    if (this.element.fValue == null || this.timeInput == undefined) {
      this.hours = '';
      this.minutes = '';
      this.secs = '';
      this.meridian = '';
    }
    // this.element.fValue = this.updateTime(this.element.fValue, this.timeInput);
    console.log(
      'utimeeupdate',
      this.element.fValue,
      typeof this.element.fValue,
    );
  }

  ngOnChanges(changes: SimpleChanges) {
    console.log('Input element changed');

    if (changes['element']) {
      console.log(
        'Input element changed:',
        changes['element'].currentValue,
        this.element.fValue,
        typeof this.element.fValue,
        this.timeInput,
      );
      // Handle the change as needed
      if (
        this.element.fValue instanceof Date &&
        typeof this.element.fValue != 'string'
      ) {
        //CHECK
        this.element.fValue = utcToLocal(this.element.fValue.toString());
        this.element.fValue =
          this.element.fValue.getHours() * 3600 +
          this.element.fValue.getMinutes() * 60 +
          this.element.fValue.getSeconds();
        this.timeInput = this.element.fValue;
        this.calcTime();
        console.log('calculatedTime', this.timeInput, this.hours);
      } else {
        this.timeInput = this.element.fValue;
        this.calcTime();
      }
    }
  }

  utcToEpoch(dateString: string) {
    const date = new Date(dateString);
    return Math.floor(date.getTime() / 1000);
  }

  validateInput(field: string, event: any) {
    // Get the value entered in the input field
    let value: string = event.target.value;
    const num = parseInt(value, 10); // Parse the string into an integer

    if (
      value.length == 2 ||
      (field == 'hours' &&
        Number.isInteger(num) &&
        num.toString() === value &&
        value >= '2')
    ) {
      switch (field) {
        case 'hours':
          this.minutesInput.nativeElement.click();
          break;
        case 'minutes':
          this.secondsInput.nativeElement.click();
          break;
        case 'secs':
          this.meridianInput.nativeElement.click();
          break;
      }
    }
    // Allow backspace
    if (
      event.inputType === 'deleteContentBackward' ||
      event.inputType === 'deleteContentForward'
    ) {
      // return;
    }

    const intValue = parseInt(value);

    if (value.length == 1) {
      switch (field) {
        case 'hours':
          if (intValue > 1) {
            event.target.value = value.padStart(2, '0');
          }
          break;
        case 'minutes':
          if (intValue > 5) {
            event.target.value = value.padStart(2, '0');
          }
          break;
        case 'secs':
          if (intValue > 5) {
            event.target.value = value.padStart(2, '0');
          }
          break;
      }
    }

    // Validate if the value is not a number or outside the valid range

    if (
      (isNaN(intValue) ||
        intValue < 0 ||
        (field === 'hours' && intValue > 12) ||
        (field !== 'hours' && intValue > 59 && field != 'meridian') ||
        value.length > 2) &&
      field != 'meridian'
    ) {
      // If the value is invalid, revert to the previous value
      switch (field) {
        case 'hours':
          this.hours = this.hours.substring(0, this.hours.length - 1);
          event.target.value = this.hours;
          break;
        case 'minutes':
          this.minutes = this.minutes.substring(0, this.minutes.length - 1);
          event.target.value = this.minutes;
          break;
        case 'secs':
          this.secs = this.secs.substring(0, this.secs.length - 1);
          event.target.value = this.secs;

          break;
      }
    }
    let timeinSeconds =
      parseInt(this.hours) * 3600 +
      parseInt(this.minutes) * 60 +
      parseInt(this.secs);
    timeinSeconds -= this.timeOffset * 60 - 3600;
    //CHECK
    this.timeInput = timeinSeconds;
    // this.element.fValue = this.updateTime(this.element.fValue, timeinSeconds);
    // this.element.fValue = localToUtc(this.element.fValue);
    console.log(
      this.timeInput,
      this.element.fValue,
      'herrrrrrre',
      this.element.fValue,
    );
    let timeString = `${this.hours}:${this.minutes}:${this.secs} ${this.meridian}`;
    let [time, period] = timeString.split(' '); // Split into time and period (AM/PM)
    const formattedTime = time
      .split(':')
      .map((part) => String(part).padStart(2, '0'))
      .join(':');
    if (/^(AM|Am|aM|am|PM|Pm|pM|pm)/.test(period)) {
      period = period.slice(0, 2);
      console.log('timeperiods', period);
    }
    const formattedTimestring = `${formattedTime} ${period.toUpperCase()}`;
    this.onChange(formattedTimestring);
  }

  validateAM(event: any) {
    const value = event.target.value.toUpperCase(); // Convert the whole input value to uppercase
    // this.meridian = value;

    // Prevent input if the length exceeds 2 or the value is not valid
    if (
      value.length > 2 ||
      (value !== 'A' && value !== 'P' && value !== 'AM' && value !== 'PM')
    ) {
      event.target.value = value.substring(0, value.length - 1); // Truncate the last character
      return;
    }

    // Handle PM addition to fValue
    if (value === 'PM') {
      this.element.fValue += 12 * 3600; // Add 12 hours
    }

    // Log the valid value (you can remove this if not needed)
    console.log('Validated value:', value);
  }

  focusInput(event: any): void {
    event.stopPropagation();
    const inputElement = event.target;

    inputElement.focus();
  }

  backSpace(field: string, event: any) {
    if (event.key == 'Backspace') {
      let value: string = event.target.value;

      if (value.length == 0) {
        switch (field) {
          case 'minutes':
            this.hoursInput.nativeElement.click();
            break;
          case 'secs':
            this.minutesInput.nativeElement.click();
            break;
          case 'meridian':
            this.secondsInput.nativeElement.click();
            break;
        }
      }
    }
  }

  valueChanged(value: any): void {
    this.onChange(value);
    this.element.fValue = value;
  }
  writeValue(input: any) {
    this.element.fValue = input;
    if (input < 86401) {
      this.timeInput = input;
      this.calcTime();
    }
  }

  onChange = (input: any) => {};

  registerOnChange(onChange: any) {
    this.onChange = onChange;
  }
  registerOnTouched(onTouched: any) {}

  calcTime() {
    this.hours = Math.floor(this.timeInput / 3600)
      .toString()
      .padStart(2, '0');
    this.minutes = Math.floor((this.timeInput % 3600) / 60)
      .toString()
      .padStart(2, '0');
    this.secs = (this.timeInput % 60).toString().padStart(2, '0');

    // Determine AM or PM
    if (this.hours != 'NaN')
      this.meridian = parseInt(this.hours) >= 12 ? 'PM' : 'AM';

    // Adjust hours for AM/PM format
    if (parseInt(this.hours) > 12) {
      this.hours = (parseInt(this.hours) % 12).toString().padStart(2, '0');
    }

    // this.hours = (parseInt(this.hours) % 12 || 12).toString().padStart(2, '0');
    //converting seconds to hh mm ss
    if (
      (this.hours == 'NaN' || this.timeInput == undefined || !this.timeInput) &&
      this.blankfValue
    ) {
      this.hours = '';
    }
    if (this.hours == '00') {
      this.hours = '12';
    }
    if (
      (this.minutes == 'NaN' ||
        this.timeInput == undefined ||
        !this.timeInput) &&
      this.blankfValue
    ) {
      this.minutes = '';
    }
    if (
      (this.secs == 'NaN' || this.timeInput == undefined || !this.timeInput) &&
      this.blankfValue
    ) {
      this.secs = '';
    }
    if (
      (this.meridian == 'NaN' ||
        this.timeInput == undefined ||
        !this.timeInput) &&
      this.blankfValue
    ) {
      this.meridian = '';
    }
    // this.element.fValue = '';
  }

  themeClone() {
    return { ...this.element['1240'].theme };
  }

  // parseTime(dateString: string) {
  //   const date = new Date(dateString);

  //   let hours = date.getUTCHours();
  //   const minutes = date.getUTCMinutes();
  //   const seconds = date.getUTCSeconds();

  //   const meridian = hours >= 12 ? 'PM' : 'AM';

  //   // Convert to 12-hour format
  //   hours = hours % 12 || 12; // Convert '0' hour to '12'

  //   return {
  //     hours: hours,
  //     minutes: minutes,
  //     seconds: seconds,
  //     meridian: meridian,
  //   };
  // }
}

// updateTime(dateString: string, totalSeconds: number) {
//   // Convert the string to a Date object
//   const dateObj = new Date(dateString);

//   // Check if the date is valid
//   if (isNaN(dateObj.getTime())) {
//     console.log('Invalid date string', dateObj);
//   }

//   let hours = Math.floor(totalSeconds / 3600);
//   if (this.meridian.toUpperCase() == 'PM' && hours < 12) {
//     hours += 12;
//   }
//   if (this.meridian.toUpperCase() == 'AM' && hours == 12) {
//     hours = 0;
//   }
//   // Calculate hours, minutes, and seconds
//   let minutes = Math.floor((totalSeconds % 3600) / 60);
//   const seconds = totalSeconds % 60;

//   // hours += 6;
//   // minutes += 30;

//   // Update the time part of the date object in UTC
//   dateObj.setUTCHours(hours);
//   dateObj.setUTCMinutes(minutes);
//   dateObj.setUTCSeconds(seconds);

//   return dateObj;
// }
