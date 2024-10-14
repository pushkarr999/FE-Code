import { Component, ElementRef, Input, ViewChild } from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';
import { VISIBILITY_ENUM } from 'src/app/utilities/constants/constants';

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

  @ViewChild('hoursInput') hoursInput!: ElementRef;
  @ViewChild('minutesInput') minutesInput!: ElementRef;
  @ViewChild('secondsInput') secondsInput!: ElementRef;
  @ViewChild('meridianInput') meridianInput!: ElementRef;

  VISIBILITY_ENUM = VISIBILITY_ENUM;

  hours: string = '';
  minutes: string = '';
  secs: string = '';
  meridian: string = 'AM';

  ngOnInit() {
    // this.element.fValue = 79340;

    this.hours = Math.floor(parseInt(this.element.fValue) / 3600)
      .toString()
      .padStart(2, '0');
    this.minutes = Math.floor((parseInt(this.element.fValue) % 3600) / 60)
      .toString()
      .padStart(2, '0');
    this.secs = (parseInt(this.element.fValue) % 60)
      .toString()
      .padStart(2, '0');

    // Determine AM or PM
    this.meridian = parseInt(this.hours) >= 12 ? 'PM' : 'AM';

    // Adjust hours for AM/PM format
    if (parseInt(this.hours) > 12) {
      this.hours = (parseInt(this.hours) % 12).toString();
    }

    // this.hours = (parseInt(this.hours) % 12 || 12).toString().padStart(2, '0');
    //converting seconds to hh mm ss
    if (this.hours == 'NaN') {
      this.hours = '00';
    }
    if (this.minutes == 'NaN') {
      this.minutes = '00';
    }
    if (this.secs == 'NaN') {
      this.secs = '00';
    }
    if (this.meridian == 'NaN') {
      this.meridian = 'AM';
    }
  }

  validateInput(field: string, event: any) {
    // Get the value entered in the input field
    let value: string = event.target.value;

    if (value.length == 2) {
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
    this.element.fValue =
      parseInt(this.hours) * 3600 +
      parseInt(this.minutes) * 60 +
      parseInt(this.secs);
    this.onChange(this.element.fValue);
  }

  validateAM(event: any) {
    const key = event.key;

    // Convert input to uppercase
    const value = event.target.value;

    // Prevent input if the length exceeds 2
    if (
      value.length > 2 ||
      (value !== 'A' &&
        value !== 'P' &&
        value !== 'AM' &&
        value !== 'PM' &&
        value !== 'a' &&
        value !== 'p' &&
        value !== 'aM' &&
        value !== 'pM' &&
        value !== 'am' &&
        value !== 'pm')
    ) {
      event.target.value = value.substring(0, value.length - 1);
      if (value == 'PM' || value == 'pM' || value == 'pm') {
        this.element.fValue += 12 * 3600;
      }
      return;
    }

    // Only allow 'A', 'M', 'P'
    if (!/^[AMP]+$/.test(key.toUpperCase())) {
      // event.preventDefault();
      return;
    }

    // Only allow 'AM' or 'PM'
    if (value !== 'AM' && value !== 'PM') {
      // event.preventDefault();
      return;
    }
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
  }

  onChange = (input: any) => {};

  registerOnChange(onChange: any) {
    this.onChange = onChange;
  }
  registerOnTouched(onTouched: any) {}
}
