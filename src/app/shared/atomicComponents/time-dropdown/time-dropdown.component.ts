import { Component, Input, ViewChild, AfterViewInit } from '@angular/core';
import { MatDialogRef } from '@angular/material/dialog';
import { MatMenuTrigger } from '@angular/material/menu';
import { TimepickerComponent } from '../timepicker/timepicker.component';
import {
  DaterangepickerDirective,
  NgxDaterangepickerMd,
} from 'ngx-daterangepicker-material';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';
import dayjs from 'dayjs/esm';
import utc from 'dayjs/esm/plugin/utc';
import { VISIBILITY_ENUM } from 'src/app/utilities/constants/constants';
import { CommonService } from 'src/app/core/commonServices/common.service';

@Component({
  selector: 'app-time-dropdown',
  templateUrl: './time-dropdown.component.html',
  styleUrls: ['./time-dropdown.component.scss'],
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      multi: true,
      useExisting: TimeDropdownComponent,
    },
  ],
})
export class TimeDropdownComponent implements ControlValueAccessor {
  constructor(public dialogRef: MatDialogRef<TimeDropdownComponent>,private commonService: CommonService) {
    this.selected = {
      startDate: dayjs(), endDate: dayjs() 
    };
  }
  @Input() element!: any;
  @Input() menuTrigger!: MatMenuTrigger;
  @Input() resourceId!: string;
  @ViewChild(MatMenuTrigger) matMenuTrigger!: MatMenuTrigger;
  @ViewChild(DaterangepickerDirective, { static: false })
  pickerDirective!: DaterangepickerDirective;
  @ViewChild('timepicker1') timepicker1!: TimepickerComponent; // Accessing first timepicker
  @ViewChild('timepicker2') timepicker2!: TimepickerComponent;
  selected: { startDate: dayjs.Dayjs; endDate: dayjs.Dayjs };
  event: any
  VISIBILITY_ENUM = VISIBILITY_ENUM;
  isRelative: boolean = false;
  startDate = dayjs().utc().subtract(5, 'days');
  endDate = dayjs().subtract(4, 'days');
  duration: number | null = null;
  unitOfTime: string | null = null;
  fValueCalculated!:string
  closeButtonPolicy: { [key: string]: any } = {
    name: 'Set',
    key: 'set',
    theme: {
      stroke: 'transparent !important',
      color: '#326EE9',
      '--button-hover-color': '#F8F9FA',
      '--button-click-color': '#E9ECEF',
      '--button-disabled-color': '#000000',
      'font-family': 'poppins',
      'font-weight': '400',
    },
    canEdit: true,
    valRepresentation: 2,
  };
  
  openDatepicker() {
    this.pickerDirective.open();
  }
  timeElement1: any = {
    '1240': {
      valRepresentation: 18,
    },
    canEdit: true,
    name:"Start Time",
    fValue: 8565,
  };
  timeElement2: any = {
    '1240': {
      valRepresentation: 18,
    },
    canEdit: true,
    fValue: 8565,
  };
  // Handles changes to the duration input
  onDurationChange(value: number): void {
    console.log('Duration changed:', value);
    this.duration = value;
  }
  convertUnixToDates(fValue: number[]): any {
    if (!Array.isArray(fValue) || fValue.length < 3) {
      throw new Error("Invalid input: fValue must be an array with at least three elements.");
    }
  
    const startDate = new Date(fValue[1] * 1000).toISOString(); // Convert to milliseconds and format
    const endDate = new Date(fValue[2] * 1000).toISOString();   // Convert to milliseconds and format
  
    return `${startDate}-${endDate}`;
  }
  selectValue(value: any) {
    console.log('Getting value from buttons:', value);
    this.isRelative = true;
    this.event = value;
    this.element.fValue = value;
  }
  isEqual(array1: any[], array2: any[]): boolean {
    // console.log('Array1:',array1,array2)
    if (!Array.isArray(array1) || !Array.isArray(array2)) {
      return false;
    }
    if (array1.length !== array2.length) {
      return false;
    }
    return array1.every((value, index) => value === array2[index]);
  }
  logSelectedDates(event: any): void {
    this.isRelative = false;
    console.log(
      'Selected dates:',
      event,
      this.selected,
      event.startDate.format('YYYY-MM-DD HH:mm:ss'),
      event.endDate.format('YYYY-MM-DD HH:mm:ss'),
    );
    this.event = event;
  }
  ngOnInit(): void {
    // if (this.pickerDirective) {
      //   this.pickerDirective.open(); // Automatically opens the datepicker
      // }
      console.log(
        'Checking viewchilds in time dropdown',
        this.timepicker1,
        this.timepicker2,
      );
      if(Array.isArray(this.element.fValue)&& this.element.fValue[0]==0){
        console.log("Custom date range picker",this.selected)
        this.fValueCalculated=this.convertUnixToDates(this.element.fValue)
        const startDate = dayjs.unix(this.element.fValue[1]);
    const endDate = dayjs.unix(this.element.fValue[2]);
    this.selected = {
      startDate: startDate,
      endDate: endDate
    };
    this.startDate=this.selected.startDate;
    this.endDate=this.selected.endDate;
        // this.startDate=this.convertUnixToDates(this.element.fValue)[1]
        // this.endDate=this.convertUnixToDates(this.element.fValue)[2]
      }else if(Array.isArray(this.element.fValue)&& this.element.fValue[0]==1){
        console.log("Relative date range picker")
        this.fValueCalculated=this.getMatchingLabel(this.element.valueOptions,this.element.fValue)
      }
      
      console.log('Time element in time dropdown: ', this.event,this.resourceId);
      if(this.element['1240'] && this.resourceId){
        this.element['1240'] = { ...this.element['1240'], resourceId: this.resourceId };
      }
  }

  // Handles changes to the unit of time selection
  onUnitOfTimeChange(event: any): void {
    console.log('Unit of time changed:', event.value);
    this.unitOfTime = event.value;
  }
  opened() {
    console.log('Timepicker opened');
  }
  closed() {
    console.log('Timepicker closed');
  }
  // Clear the inputs
  clearSelections(): void {
    this.duration = null;
    this.unitOfTime = null;
    console.log('Selections cleared');
  }

  chosenDateTime(e: any): void {
    this.selected = e;
  }
  setButtonClicked(): void {
    console.log(
      'Checking viewchilds in time dropdown',
      this.timepicker1,
      this.timepicker2,
    );
    if (!this.isRelative) {
      const startDateTime = this.convertTo24HrFormat(
        parseInt(this.timepicker1.hours),
        parseInt(this.timepicker1.minutes),
        parseInt(this.timepicker1.secs),
        this.timepicker1.meridian,
      );
      const endDateTime = this.convertTo24HrFormat(
        parseInt(this.timepicker2.hours),
        parseInt(this.timepicker2.minutes),
        parseInt(this.timepicker2.secs),
        this.timepicker2.meridian,
      );

      // Replace the time portion in event.startDate and event.endDate with the new times
      const updatedStartDate = dayjs(
        this.event?.startDate?.format('YYYY-MM-DD') +
          ' ' +
          startDateTime.split(' ')[1],
      );
      const updatedEndDate = dayjs(
        this.event?.endDate?.format('YYYY-MM-DD') +
          ' ' +
          endDateTime.split(' ')[1],
      );

      // Convert the updated start and end dates to Unix timestamps
      const timepicker1Unix = updatedStartDate.unix();
      const timepicker2Unix = updatedEndDate.unix();
      console.log(
        'logging final setbutton values',
        `[0,${timepicker1Unix},${timepicker2Unix}]`,
        timepicker1Unix,
        timepicker2Unix,
      );
      // this.closeMenu()
      // Return the array with 0 and the Unix timestamps for timepicker1 and timepicker2
      this.element.fValue = [0, timepicker1Unix, timepicker2Unix];
      if(this.element['1240']){
        this.element['1240'].fValue = [0, timepicker1Unix, timepicker2Unix]
      }
      const localOffset=dayjs().utcOffset()
      console.log(
        'Setting element fvalue in time dropdown',
        this.element.fValue,updatedStartDate.utcOffset(localOffset).format('YYYY-MM-DD')
      );
      this.fValueCalculated=`${updatedStartDate.utcOffset(localOffset).format('YYYY-MM-DDTHH:mm:ss.SSS[Z]')} - ${updatedEndDate.utcOffset(localOffset).format('YYYY-MM-DDTHH:mm:ss.SSS[Z]') }`
      this.onChange(this.element.fValue);
      this.matMenuTrigger.closeMenu()
      // return [0, timepicker1Unix, timepicker2Unix];
    } else if (this.isRelative) {
      this.element.fValue = this.event;
      if(this.element['1240']){

        this.element['1240'].fValue = this.event
      }
      this.fValueCalculated=this.getMatchingLabel(this.element.valueOptions,this.element.fValue)
      console.log(
        'Setting element fvalue in time dropdown',
        this.element.fValue,
      );
      // this.menuTrigger.closeMenu();
      this.onChange(this.element.fValue);
      this.matMenuTrigger.closeMenu()
      console.log("Element bfore callcta",this.element['1240'])
      this.commonService.callCta(this.element['1240'])
    }
  }
  getMatchingLabel(valueOptions: any[], fValue: any): string {
    // Iterate through each valueOption to find a matching key
    const matchingOption = valueOptions.find(option => {
      // Compare each element of fValue and option.key (both are arrays)
      return this.areArraysEqual(option.key, fValue);
    });
  
    // If a matching option is found, return its label
    return matchingOption ? matchingOption.label : '';
  }
  
  // Helper function to compare arrays
  areArraysEqual(arr1: any[], arr2: any[]): boolean {
    if (arr1.length !== arr2.length) return false;
  
    for (let i = 0; i < arr1.length; i++) {
      if (arr1[i] !== arr2[i]) return false;
    }
  
    return true;
  }
  
  convertTo24HrFormat(
    hours: number,
    minutes: number,
    seconds: number,
    meridian: string,
  ): string {
    let hourIn24Format = hours;

    // Convert to 24-hour format based on meridian
    if (meridian === 'PM' && hourIn24Format !== 12) {
      hourIn24Format += 12; // Convert PM hours to 24-hour format, except 12 PM (noon)
    } else if (meridian === 'AM' && hourIn24Format === 12) {
      hourIn24Format = 0; // 12 AM is midnight (00:00)
    }

    // Ensure all parts are in two-digit format
    const formattedTime = dayjs()
      .hour(hourIn24Format)
      .minute(minutes)
      .second(seconds)
      .format('YYYY-MM-DD HH:mm:ss');

    return formattedTime;
  }
  valueChanged(event: any): void {
    console.log('Value changed in time dropdown', event);

    this.onChange(event);
  
  }
  writeValue(input: any) {
    if (input && input != null) this.element.fValue = input;
    console.log("Logging value of fvalue in writevalue",this.element.fValue);
    this.commonService.callCta(this.element['1240'])
  }

  onChange = (input: any) => {};

  registerOnChange(onChange: any) {
    this.onChange = onChange;
  }

  registerOnTouched(onTouched: any) {}
}
