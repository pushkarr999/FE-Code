import { __decorate } from "tslib";
import { Component, Input, ViewChild, Output, EventEmitter, } from '@angular/core';
import { NG_VALUE_ACCESSOR } from '@angular/forms';
import { VISIBILITY_ENUM } from 'src/app/utilities/constants/constants';
import { TimepickerComponent } from '../timepicker/timepicker.component';
import { ToasterComponent } from '../toaster/toaster.component';
import { epochToUtc, formatStrDateandTime, isPresent, updateJSON, } from 'src/app/utilities/helpers';
let DateTimePickerComponent = class DateTimePickerComponent {
    constructor(snackBar, commonService) {
        this.snackBar = snackBar;
        this.commonService = commonService;
        this.tooltipText = '';
        this.magicModeEnabled = false;
        this.insideTableCard = false;
        this.valueChange = new EventEmitter();
        this.VISIBILITY_ENUM = VISIBILITY_ENUM;
        this.showDatepicker = true;
        this.validatedDate = true;
        this.timeElement = {
            1240: {
                valRepresentation: 18,
                visibility: 3,
            },
            edit: { isEditable: true },
            fValue: '',
        };
        this.formattedDateTime = '';
        this.timePicker = {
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
        this.onChange = (input) => {
            console.log('WRITE VALUE', input);
            this.valueChange.emit({ value: input, key: this.element.key });
        };
    }
    set fValue(value) {
        // console.log('setting fValue',value,this.element.key)
        // this.ngOnInit();
        // this.recalcFvalueOnchange()
    }
    ngOnDestroy() {
        if (this.tableCardAffectedChangesSubscription) {
            this.tableCardAffectedChangesSubscription.unsubscribe();
        }
    }
    ngOnInit() {
        let dateIntermediate;
        //if this is a table textbox then deep copy the reference of row
        if (!!this.tableInput) {
            this.element = structuredClone(this.element);
        }
        this.formatOnTime();
        if (this.tableInput !== undefined) {
            this.tableCardAffectedChangesSubscription = this.commonService
                .getTableCardAffectedChanges()
                .subscribe((table) => {
                console.log('$tableCardAffectedChangesSubscription ', this.element.name, table._id, this.rowId, this.tableId);
                if (table._id == this.tableId) {
                    table.fValue.forEach((row) => {
                        if ((row.idx == this.rowId || row._id == this.rowId) &&
                            isPresent(row?.$affected)) {
                            row?.$affected?.forEach((aff) => {
                                if (aff.key == this.element.key) {
                                    this.element = structuredClone(this.element);
                                    this.element = updateJSON(this.element, aff);
                                    console.log('$VALUS SET ', row, this.element);
                                    this.formatOnTime();
                                }
                            });
                        }
                    });
                }
            });
        }
    }
    formatOnTime() {
        let dateIntermediate;
        if (!this.element?.fValue || this.element?.fValue == null) {
            this.formattedDateTime = '';
        }
        else if (Math.abs(this.element.fValue) <= 86401) {
            //valrep switch from time to date
            dateIntermediate = new Date().setHours(0, 0, 0, 0);
        }
        else {
            if ((typeof this.element.fValue === 'string' &&
                isNaN(parseInt(this.element.fValue))) ||
                (typeof this.element.fValue === 'string' &&
                    this.element.fValue.includes('/') &&
                    this.element.fValue.includes(':'))) {
                this.dateTimeInput = formatStrDateandTime(this.element.fValue);
            }
            else {
                dateIntermediate = this.epochToUtc(this.element.fValue);
                this.dateTimeInput = this.utcToLocal(structuredClone(dateIntermediate));
            }
            this.formattedDateTime = this.formatDateTime(this.dateTimeInput);
            // setTimeout(() => {
            //   this.valueChanged(this.formattedDateTime);
            // }, 100);
            console.log('time element set', this.timeElement, this.element.key);
            let date = this.formattedDateTime;
            //set time element fvalue
            const expectedLength = 23;
            const formatRegex = /^(\d{2})\/(\d{2})\/(\d{4}), (\d{2}):(\d{2}):(\d{2}) ([Aa][Mm]|[Pp][Mm])$/;
            if (date.length == expectedLength && formatRegex.test(date)) {
                // Split the date and time components
                let [datePart, timePart] = date.split(', ');
                let [day, month, year] = datePart.split('/').map(Number);
                let [time, period] = timePart.split(' ');
                let [hours, minutes, seconds] = time.split(':').map(Number);
                if (period.toUpperCase() == 'PM' && hours < 12) {
                    hours = +hours + 12;
                }
                else if (period.toUpperCase() === 'AM' && hours == 12) {
                    hours = 0;
                }
                this.timeElement.fValue = hours * 3600 + minutes * 60 + +seconds;
                console.log('time element set', this.timeElement, this.element.key);
            }
        }
        console.log('Updated elementdt:', structuredClone(this.element));
    }
    ngOnChanges(change) {
        if (!!change['tableInput']) {
            this.element.fValue = structuredClone(this.tableInput);
        }
    }
    openMatMenu() {
        this.dateTimePicker = structuredClone(this.dateTimeInput);
        this.showDatepicker = true;
        console.log('no dates formatted', this.formattedDateTime);
        if (this.formattedDateTime && this.formattedDateTime != undefined) {
            const [date, time] = this.formattedDateTime.split(', ');
            const [timePart, meridian] = time.split(' ');
            let [hours, minutes, seconds] = timePart.split(':');
            if (meridian.toUpperCase() == 'PM' && hours < 12)
                hours = +hours + 12;
            else if (meridian.toUpperCase() === 'AM' && hours == 12)
                hours = 0;
            this.timeElement.fValue = hours * 3600 + minutes * 60 + +seconds;
        }
        else if (this.formattedDateTime == 'Invalid Date' ||
            this.formattedDateTime == undefined) {
        }
    }
    closeMenu() {
        this.showDatepicker = false;
    }
    stopPropagation(event) {
        if (event.target !== null && event.target.className == 'setButton') {
            let error = false;
            let errorMsg = '';
            //Check date time is correct
            //if not correct throw error
            // else close menu and update value
            if (this.timePickerData.hours == '' ||
                this.timePickerData.minutes == '' ||
                this.timePickerData.secs == '' ||
                this.timePickerData.meridian == '' ||
                this.dateTimePicker == null ||
                this.dateTimePicker == undefined) {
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
            }
            else {
                if (this.timePickerData) {
                    this.selectedTime = this.timePickerData.getSelectedTime();
                    let a = this.updateTime(this.dateTimePicker, this.selectedTime);
                    this.dateTimePicker = a;
                    // You can now use the selected time as needed
                }
                else {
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
                this.valueChanged(this.formattedDateTime);
            }
        }
        else {
            event.stopPropagation();
        }
    }
    writeValue(input) {
        console.log('Form value global add record write value ', input);
        this.validatedDate = true; //resetting flag after fetching new value
        if (input)
            this.element.fValue = input;
        this.element.fValue = input;
        if (this.element.fValue &&
            (this.element.fValue != null || this.element.fValue != undefined)) {
            if (typeof this.element.fValue === 'string') {
                this.dateTimeInput = formatStrDateandTime(this.element.fValue);
            }
            else {
                this.dateTimeInput = new Date(epochToUtc(this.element.fValue));
            }
            this.formattedDateTime = structuredClone(this.formatDateTime(this.dateTimeInput));
        }
        else {
            this.formattedDateTime = '';
        }
    }
    inputChanges(event) {
        this.valueChanged(event?.target?.value);
        let date = event?.target?.value;
        const expectedLength = 23;
        const formatRegex = 
        // /^(\d{2})\/(\d{2})\/(\d{4}), (0[1-9]|1[0-2]):(0[0-9]|[1-5][0-9]):(0[0-9]|[1-5][0-9]) ([Aa][Mm]|[Pp][Mm])$/;
        /^([0-2][1-9]|3[01])\/(0[1-9]|1[0-2])\/(\d{4}), (0[1-9]|1[0-2]):(0[0-9]|[1-5][0-9]):(0[0-9]|[1-5][0-9]) ([Aa][Mm]|[Pp][Mm])$/;
        // console.log('inputchange', date.length,formatRegex.test(date),this.isValidDateTime(date))
        if (date.length == 0) {
            this.validatedDate = true;
            this.dateTimeInput = null;
            this.dateTimePicker = null;
            this.timeElement.fValue = null;
        }
        else if (date.length == expectedLength &&
            formatRegex.test(date) &&
            this.isValidDateTime(date)) {
            this.validatedDate = true;
            // Split the date and time components
            this.formattedDateTime = date;
            let [datePart, timePart] = date.split(', ');
            let [day, month, year] = datePart.split('/').map(Number);
            let [time, period] = timePart.split(' ');
            let [hours, minutes, seconds] = time.split(':').map(Number);
            if (period.toUpperCase() === 'PM' && hours < 12) {
                hours = +hours + 12;
            }
            else if (period.toUpperCase() === 'AM' && hours === 12) {
                hours = 0;
            }
            let localDate = new Date(year, month - 1, day, hours, minutes, seconds);
            const timezoneOffset = localDate.getTimezoneOffset(); // in minutes
            localDate = new Date(localDate.getTime() + timezoneOffset);
            this.dateTimeInput = localDate;
            if (period.toUpperCase() == 'PM' && hours < 12)
                hours = +hours + 12;
            else if (period.toUpperCase() === 'AM' && hours == 12)
                hours = 0;
            this.timeElement.fValue = hours * 3600 + minutes * 60 + +seconds;
        }
        else {
            this.validatedDate = false;
        }
    }
    valueChanged(value) {
        this.onChange(value);
        this.element.fValue = value;
    }
    //for triggering change for upadting element in time compoenet
    onValueChanged() {
        this.element = { ...this.element };
        this.timeElement = { ...this.timeElement };
    }
    registerOnChange(onChange) {
        this.onChange = onChange;
    }
    registerOnTouched(onTouched) { }
    formatDateTime(date) {
        console.log('formatDateTime', date);
        // Ensure the date is valid
        const validDate = new Date(date);
        if (isNaN(validDate.getTime())) {
            console.error('Invalid date');
            // return 'Invalid Date';
        }
        // Format the date without comma and with uppercase AM/PM
        const options = {
            year: 'numeric',
            month: '2-digit',
            day: '2-digit',
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit',
            hour12: true,
        };
        let formattedDate = new Intl.DateTimeFormat('en-GB', options).format(validDate);
        // Replace comma with hyphen (leave AM/PM as uppercase)
        formattedDate = formattedDate.replace('am', 'AM').replace('pm', 'PM');
        return formattedDate;
    }
    //to update only time without affecting date
    updateTime(dateObj, timeInput) {
        if (!dateObj) {
            console.log('Invalid date object');
            return null;
        }
        const { hours, minutes, seconds, meridian } = timeInput;
        // Convert the hours to a 24-hour format based on the meridian (AM/PM)
        let hours24 = parseInt(hours, 10);
        if (meridian.toUpperCase() == 'PM' && hours24 != 12) {
            hours24 += 12;
        }
        else if (meridian.toUpperCase() == 'AM' && hours24 == 12) {
            hours24 = 0; // Midnight case
        }
        // Get the current date parts (local time)
        const year = dateObj.getFullYear();
        const month = dateObj.getMonth(); // 0-indexed (0 = January)
        const day = dateObj.getDate();
        // Create a new date object with the updated time (in local time zone)
        const updatedDate = new Date(year, month, day, hours24, parseInt(minutes, 10), parseInt(seconds, 10));
        return updatedDate;
    }
    recalcFvalueOnchange() {
        this.valueChanged(this.element.fValue);
        let date = this.element.fValue;
        const expectedLength = 23;
        const formatRegex = 
        // /^(\d{2})\/(\d{2})\/(\d{4}), (0[1-9]|1[0-2]):(0[0-9]|[1-5][0-9]):(0[0-9]|[1-5][0-9]) ([Aa][Mm]|[Pp][Mm])$/;
        /^([0-2][1-9]|3[01])\/(0[1-9]|1[0-2])\/(\d{4}), (0[1-9]|1[0-2]):(0[0-9]|[1-5][0-9]):(0[0-9]|[1-5][0-9]) ([Aa][Mm]|[Pp][Mm])$/;
        console.log('changeFinputchangecalc', this.element.fValue, this.element.key, date.length, formatRegex.test(date), this.isValidDateTime(date));
        if (date.length == 0) {
            this.validatedDate = true;
            this.dateTimeInput = null;
            this.dateTimePicker = null;
            this.timeElement.fValue = null;
        }
        else if (date.length == expectedLength &&
            formatRegex.test(date) &&
            this.isValidDateTime(date)) {
            this.validatedDate = true;
            // Split the date and time components
            this.formattedDateTime = date;
            let [datePart, timePart] = date.split(', ');
            let [day, month, year] = datePart.split('/').map(Number);
            let [time, period] = timePart.split(' ');
            let [hours, minutes, seconds] = time.split(':').map(Number);
            if (period.toUpperCase() === 'PM' && hours < 12) {
                hours = +hours + 12;
            }
            else if (period.toUpperCase() === 'AM' && hours === 12) {
                hours = 0;
            }
            let localDate = new Date(year, month - 1, day, hours, minutes, seconds);
            const timezoneOffset = localDate.getTimezoneOffset(); // in minutes
            localDate = new Date(localDate.getTime() + timezoneOffset);
            this.dateTimeInput = localDate;
            if (period.toUpperCase() == 'PM' && hours < 12)
                hours = +hours + 12;
            else if (period.toUpperCase() === 'AM' && hours == 12)
                hours = 0;
            this.timeElement.fValue = hours * 3600 + minutes * 60 + +seconds;
            console.log('changeFvaule', this.element.fValue, this.formattedDateTime);
            this.element.fValue = structuredClone(this.formattedDateTime);
            // this.element.fValue = structuredClone(this.element.fValue)
        }
        else {
            this.validatedDate = false;
        }
    }
    //db to ui(epoch to utc)
    epochToUtc(epoch) {
        let epochVal = parseInt(epoch, 10);
        const utcDate = new Date(epochVal * 1000).toUTCString();
        return utcDate;
    }
    //frontend to ui (utc to local)
    utcToLocal(utcDateString) {
        const utcDate = new Date(utcDateString);
        const localTime = new Date(utcDate.getTime());
        return localTime;
    }
    //ui to frontend (local to utc)
    localToUtc(localDateTimeString) {
        const localDate = new Date(localDateTimeString); // This automatically converts to UTC based on the time zone in the string
        const utcString = localDate.toUTCString(); // Converts date to UTC and formats it in the required format
        return utcString;
    }
    //ui to db(utc to epoch)
    utcToEpoch(dateString) {
        const date = new Date(dateString);
        return Math.floor(date.getTime() / 1000);
    }
    isValidDateTime(dateTimeStr) {
        // Regular expression to check basic format
        const regex = /^([0-2][1-9]|3[01])\/(0[1-9]|1[0-2])\/(\d{4}), (0[1-9]|1[0-2]):([0-5][0-9]):([0-5][0-9]) ([Aa][Mm]|[Pp][Mm])$/;
        // If the regex doesn't match, return false
        const match = dateTimeStr.match(regex);
        if (!match) {
            return false; // If match is null, the format is invalid
        }
        // Extract components from the matched string
        const [, day, month, year, hour, minute, second, period] = match;
        // Function to calculate the number of days in a month (including leap year check)
        const daysInMonth = (m, y) => m === 2
            ? y % 4 === 0 && (y % 100 !== 0 || y % 400 === 0)
                ? 29
                : 28
            : [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31][m - 1];
        // Validate the date and time components
        return (+month >= 1 &&
            +month <= 12 &&
            +day >= 1 &&
            +day <= daysInMonth(+month, +year) &&
            +hour >= 1 &&
            +hour <= 12 &&
            +minute < 60 &&
            +second < 60 &&
            (period.toUpperCase() === 'AM' || period.toUpperCase() === 'PM'));
    }
    ngAfterViewInit() {
        setTimeout(() => {
            if (this.labelContent?.nativeElement?.scrollWidth >
                this.labelContent?.nativeElement?.clientWidth ||
                this.labelContent?.nativeElement?.scrollWidth >
                    this.labelContent?.nativeElement?.offsetWidth) {
                this.tooltipText = this.element.name;
            }
            else {
                this.tooltipText = undefined;
            }
        }, 1000);
    }
};
__decorate([
    ViewChild('labelContent')
], DateTimePickerComponent.prototype, "labelContent", void 0);
__decorate([
    Input()
], DateTimePickerComponent.prototype, "element", void 0);
__decorate([
    Input()
], DateTimePickerComponent.prototype, "magicModeEnabled", void 0);
__decorate([
    ViewChild(TimepickerComponent)
], DateTimePickerComponent.prototype, "timePickerData", void 0);
__decorate([
    Input()
], DateTimePickerComponent.prototype, "insideTableCard", void 0);
__decorate([
    Input()
], DateTimePickerComponent.prototype, "rowId", void 0);
__decorate([
    Input()
], DateTimePickerComponent.prototype, "tableId", void 0);
__decorate([
    Input()
], DateTimePickerComponent.prototype, "fValue", null);
__decorate([
    Input()
], DateTimePickerComponent.prototype, "tableInput", void 0);
__decorate([
    Output()
], DateTimePickerComponent.prototype, "valueChange", void 0);
__decorate([
    ViewChild('dateDialog')
], DateTimePickerComponent.prototype, "menu", void 0);
DateTimePickerComponent = __decorate([
    Component({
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
], DateTimePickerComponent);
export { DateTimePickerComponent };
//# sourceMappingURL=date-time-picker.component.js.map