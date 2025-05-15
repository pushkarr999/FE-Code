import { __decorate } from "tslib";
import { Component, EventEmitter, Input, Output, ViewChild, } from '@angular/core';
import { NG_VALUE_ACCESSOR } from '@angular/forms';
import { VISIBILITY_ENUM } from 'src/app/utilities/constants/constants';
import { epochToUtc, formatStrDateandTime, isPresent, updateJSON, utcToLocal, } from 'src/app/utilities/helpers';
let DatePickerComponent = class DatePickerComponent {
    set fValue(value) {
        // this.ngOnInit();
    }
    ngOnDestroy() {
        if (this.tableCardAffectedChangesSubscription) {
            this.tableCardAffectedChangesSubscription.unsubscribe();
        }
    }
    ngOnInit() {
        if (!!this.tableInput) {
            this.element = structuredClone(this.element);
            this.element.fValue = structuredClone(this.tableInput);
        }
        this.formatTime();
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
                                    this.formatTime();
                                }
                            });
                        }
                    });
                }
            });
        }
    }
    formatTime() {
        if (!this.element.fValue || this.element.fValue == null) {
            // this.element.fValue = new Date();
            // this.valueChanged(this.element.fValue);
            this.formattedDateTime = '';
            // this.dateTimeInput = new Date();
        }
        else {
            // this.element.fValue = epochToUtc(this.element.fValue);
            if ((typeof this.element.fValue === 'string' &&
                isNaN(parseInt(this.element.fValue))) ||
                (typeof this.element.fValue === 'string' &&
                    this.element.fValue.includes('/'))) {
                this.dateTimeInput = formatStrDateandTime(this.element.fValue);
            }
            else {
                this.dateTimeInput = utcToLocal(epochToUtc(this.element.fValue));
            }
            // this.dateTimeInput.setHours(0, 0, 0, 0);
            // this.dateTimeInput = new Date((this.dateTimeInput as any) * 1000) as Date;
            this.formattedDateTime = this.formatDateTime(this.dateTimeInput);
            // setTimeout(() => {
            //   this.valueChanged(this.formattedDateTime);
            // }, 100);
        }
    }
    // ngOnChanges(changes: SimpleChanges) {
    //   if (changes['element']) {
    //     // const previousValue = changes['element'].previousValue;
    //     // const currentValue = changes['element'].currentValue;
    //     // console.log('Element changedas:', { previousValue, currentValue });
    //     // You can perform other actions here based on the new values
    //   }
    // }
    constructor(commonService) {
        this.commonService = commonService;
        this.expression = false;
        this.tooltipText = '';
        this.emitOutput = new EventEmitter();
        this.insideTableCard = false;
        this.valueChange = new EventEmitter();
        this.showDatepicker = true;
        this.formattedDateTime = '';
        this.validatedDate = true;
        this.VISIBILITY_ENUM = VISIBILITY_ENUM;
        this.validDate = true;
        this.onChange = (input) => { };
    }
    ngOnChanges(change) {
        if (!!change['tableInput']) {
            this.element.fValue = structuredClone(this.tableInput);
        }
    }
    openMatMenu() {
        this.dateTimePicker = structuredClone(this.dateTimeInput);
        if (this.validDate)
            this.showDatepicker = true;
        // this.dateTimePicker.open();
    }
    closeMenu() {
        // console.log(
        //   'hii',
        //   this.dateTimePicker,
        //   Math.floor((this.dateTimePicker as any) / 1000)
        // );
        // this.dateTimeInput = this.dateTimePicker;
        this.showDatepicker = false;
        // this.emitOutput.emit({
        //   value: Math.floor((this.dateTimePicker as any) / 1000),
        // });
        // this.onChange((this.dateTimePicker as any) / 1000);
    }
    stopPropagation(event) {
        if (event.target !== null && event.target.className == 'setButton') {
            let error = false;
            //Check date time is correct
            //if not correct throw error
            // else close menu and update value
            //setting only the date without affecting original time
            if (this.dateTimePicker && this.dateTimeInput != undefined) {
                this.dateTimeInput.setFullYear(this.dateTimePicker.getFullYear(), this.dateTimePicker.getMonth(), this.dateTimePicker.getDate());
                this.dateTimePicker = this.dateTimeInput;
            }
            else {
                if (this.dateTimePicker)
                    this.dateTimeInput = this.dateTimePicker;
            }
            // this.dateTimeInput = structuredClone(this.dateTimePicker);
            this.showDatepicker = false;
            // this.element.fValue = localToUtc(structuredClone(this.dateTimeInput));
            this.formattedDateTime = this.formatDateTime(this.dateTimeInput);
            this.valueChanged(this.formattedDateTime);
        }
        else {
            event.stopPropagation();
        }
    }
    valueChanged(value) {
        this.onChange(value);
        this.valueChange.emit({ value: value, key: this.element.key });
        this.element.fValue = value;
    }
    writeValue(input) {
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
        console.log('writevaluedatee', this.formattedDateTime, this.dateTimeInput);
    }
    registerOnChange(onChange) {
        this.onChange = onChange;
    }
    registerOnTouched(onTouched) { }
    inputChanges(event) {
        this.valueChanged(event?.target?.value);
        let date = event?.target?.value;
        const expectedLength = 10;
        const formatRegex = /^(0[1-9]|[12][0-9]|3[01])\/(0[1-9]|1[0-2])\/\d{4}$/;
        if (date.length == 0) {
            this.validatedDate = true;
            this.dateTimeInput = null;
            this.dateTimePicker = null;
        }
        else if (date.length == expectedLength &&
            formatRegex.test(date) &&
            this.isValidDate(date)) {
            this.validatedDate = true;
            // Split the date and time components
            let [day, month, year] = date.split('/').map(Number);
            let localDate = new Date(year, month - 1, day, 0, 0, 0);
            const timezoneOffset = localDate.getTimezoneOffset(); // in minutes
            localDate = new Date(localDate.getTime());
            this.dateTimeInput = localDate;
            // this.element.fValue = localDate;
        }
        else {
            this.validatedDate = false;
        }
    }
    formatDateTime(date) {
        console.log('formatDateTime', date);
        // Ensure the date is valid
        const validDate = new Date(date);
        if (isNaN(validDate.getTime())) {
            console.error('Invalid date');
            return 'Invalid Date';
        }
        // Format the date without comma and with uppercase AM/PM
        const options = {
            year: 'numeric',
            month: '2-digit',
            day: '2-digit',
            // hour: '2-digit',
            // minute: '2-digit',
            // second: '2-digit',
            hour12: true,
        };
        let formattedDate = new Intl.DateTimeFormat('en-GB', options).format(validDate);
        // Replace comma with hyphen (leave AM/PM as uppercase)
        formattedDate = formattedDate
            .replace(',', ' -')
            .replace('am', 'AM')
            .replace('pm', 'PM');
        return formattedDate;
    }
    onDateTimeInputChange(value) {
        this.valueChanged(value);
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
        }
        else if (period.toLowerCase() === 'am' && hours24 === 12) {
            hours24 = 0; // Midnight case
        }
        // Ensure that all parts are valid numbers
        if (!isNaN(+year) &&
            !isNaN(+month) &&
            !isNaN(+day) &&
            !isNaN(hours24) &&
            !isNaN(+minutes) &&
            !isNaN(+seconds)) {
            // Construct the new date object, preserving seconds
            this.dateTimeInput = new Date(+year, +month - 1, +day, hours24, +minutes, +seconds);
            this.formattedDateTime = this.formatDateTime(this.dateTimeInput);
        }
        else {
            console.error('Invalid numeric values in date or time');
        }
    }
    isValidDate(dateStr) {
        // Regular expression to check the basic format and days valid for each month
        const regex = /^(0[1-9]|[12][0-9]|3[01])\/(0[1-9]|1[0-2])\/(\d{4})$/;
        // If the regex doesn't match, return false (invalid format)
        const match = dateStr.match(regex);
        if (!match)
            return false;
        // Extract the day, month, and year from the matched string
        const [, day, month, year] = match;
        // Convert to numbers
        const dayInt = +day;
        const monthInt = +month;
        const yearInt = +year;
        // Function to calculate the number of days in a given month
        const daysInMonth = (m, y) => {
            return m === 2
                ? y % 4 === 0 && (y % 100 !== 0 || y % 400 === 0)
                    ? 29
                    : 28 // February leap year check
                : [31, 30, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31][m - 1]; // Other months
        };
        // Validate day range for the specific month
        if (dayInt > daysInMonth(monthInt, yearInt))
            return false;
        return true; // The date is valid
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
    Input()
], DatePickerComponent.prototype, "element", void 0);
__decorate([
    Input()
], DatePickerComponent.prototype, "magicModeEnabled", void 0);
__decorate([
    Input()
], DatePickerComponent.prototype, "expression", void 0);
__decorate([
    ViewChild('labelContent')
], DatePickerComponent.prototype, "labelContent", void 0);
__decorate([
    Input()
], DatePickerComponent.prototype, "fValue", null);
__decorate([
    Output()
], DatePickerComponent.prototype, "emitOutput", void 0);
__decorate([
    Input()
], DatePickerComponent.prototype, "insideTableCard", void 0);
__decorate([
    Input()
], DatePickerComponent.prototype, "rowId", void 0);
__decorate([
    Input()
], DatePickerComponent.prototype, "tableId", void 0);
__decorate([
    Input()
], DatePickerComponent.prototype, "tableInput", void 0);
__decorate([
    Output()
], DatePickerComponent.prototype, "valueChange", void 0);
__decorate([
    ViewChild('dateDialog')
], DatePickerComponent.prototype, "menu", void 0);
DatePickerComponent = __decorate([
    Component({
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
], DatePickerComponent);
export { DatePickerComponent };
//# sourceMappingURL=date-picker.component.js.map