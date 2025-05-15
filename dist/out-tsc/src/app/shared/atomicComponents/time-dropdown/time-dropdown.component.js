import { __decorate } from "tslib";
import { Component, Input, ViewChild, } from '@angular/core';
import { MatMenuTrigger } from '@angular/material/menu';
import { DaterangepickerDirective, } from 'ngx-daterangepicker-material';
import { NG_VALUE_ACCESSOR } from '@angular/forms';
import dayjs from 'dayjs/esm';
import { VISIBILITY_ENUM } from 'src/app/utilities/constants/constants';
import { ToasterComponent } from '../toaster/toaster.component';
let TimeDropdownComponent = class TimeDropdownComponent {
    constructor(dialogRef, commonService, cdr, snackBar) {
        this.dialogRef = dialogRef;
        this.commonService = commonService;
        this.cdr = cdr;
        this.snackBar = snackBar;
        this.isWidgetRenderer = false;
        this.magicModeEnabled = false;
        this.tooltipText = '';
        this.activeTabIndex = 0;
        this.VISIBILITY_ENUM = VISIBILITY_ENUM;
        this.isRelative = false;
        this.startDate = dayjs().utc().subtract(5, 'days');
        this.endDate = dayjs().subtract(4, 'days');
        this.duration = null;
        this.unitOfTime = null;
        this.closeButtonPolicy = {
            edit: { isEditable: true },
            name: 'Set',
            key: 'set',
            '1240': {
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
                edit: { isEditable: true },
                valRepresentation: 2,
                isVisible: true,
                '1240': {
                    cta: {
                        click: {
                            type: 0,
                            detail: {
                                url: 'changeTimeRange',
                            },
                        },
                    },
                },
            },
        };
        this.timeElement1 = {
            '1240': {
                valRepresentation: 18,
                visibility: 3,
            },
            edit: { isEditable: true },
            name: 'Start Time',
            fValue: 0,
        };
        this.timeElement2 = {
            '1240': {
                valRepresentation: 18,
                visibility: 3,
            },
            edit: { isEditable: true },
            fValue: 0,
        };
        this.onChange = (input) => { };
        const devicePixelRatio = window.devicePixelRatio;
        if (devicePixelRatio >= 1.5) {
            document.documentElement.style.setProperty('--device-pixel-right', '-3px');
        }
        this.selected = {
            startDate: dayjs(),
            endDate: dayjs(),
        };
    }
    ngOnDestroy() {
        this.fullScreenSubscription?.unsubscribe();
    }
    ngAfterViewInit() {
        this.updateTabStyles();
        const tabGroup = document.querySelector('.tabGroup');
        const activeTab = tabGroup?.querySelector('.mat-tab-label-active');
        if (activeTab) {
            activeTab.style.backgroundColor = 'white';
        }
        setTimeout(() => {
            //for tooltip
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
    updateTabStyles() {
        // Get all tab elements
        // setTimeout(() => {
        //   this.cdr.detectChanges();
        // }, 100);
        const tabLabels = document.querySelectorAll('.mat-tab-label');
        tabLabels.forEach((tab, index) => {
            const tabElement = tab;
            if (index === this.activeTabIndex) {
                // Active tab styles
                tabElement.style.backgroundColor = 'white';
                tabElement.style.color = 'black';
            }
            else {
                // Reset non-active tab styles
                tabElement.style.backgroundColor = '#f1f1f1';
                tabElement.style.color = 'gray';
            }
        });
    }
    openDatepicker() {
        this.pickerDirective.open();
    }
    // Handles changes to the duration input
    onDurationChange(value) {
        this.duration = value;
    }
    convertUnixToDates(fValue) {
        if (!Array.isArray(fValue) || fValue.length < 3) {
            throw new Error('Invalid input: fValue must be an array with at least three elements.');
        }
        const startDate = new Date(fValue[1] * 1000); // Convert to milliseconds
        const endDate = new Date(fValue[2] * 1000); // Convert to milliseconds
        const formatOptions = {
            year: 'numeric',
            month: '2-digit',
            day: '2-digit',
            hour: 'numeric',
            minute: '2-digit',
            hour12: true,
        };
        const formatter = new Intl.DateTimeFormat('en-GB', formatOptions);
        const startFormatted = formatter.format(startDate);
        const endFormatted = formatter.format(endDate);
        return `${startFormatted} - ${endFormatted}`;
    }
    selectValue(value) {
        this.isRelative = true;
        this.event = value;
        this.element.fValue = value;
    }
    isEqual(array1, array2) {
        // console.log('Array1:',array1,array2)
        if (!Array.isArray(array1) || !Array.isArray(array2)) {
            return false;
        }
        if (array1.length !== array2.length) {
            return false;
        }
        return array1.every((value, index) => value === array2[index]);
    }
    logSelectedDates(event) {
        this.isRelative = false;
        this.event = event;
    }
    toggleFullScreen(value) {
        if (this.element.edit && this.element.parentGridKey == 'widgetHeader')
            this.element.edit.isEditable = !value;
    }
    ngOnInit() {
        // if (this.pickerDirective) {
        //   this.pickerDirective.open(); // Automatically opens the datepicker
        // }
        this.fullScreenSubscription = this.commonService
            .getFullScreenSubscription()
            .subscribe((value) => {
            this.toggleFullScreen(value);
        });
        if (Array.isArray(this.element.fValue) && this.element.fValue[0] == 0) {
            console.log('Custom date range picker', this.selected);
            this.fValueCalculated = this.convertUnixToDates(this.element.fValue);
            const startDate = dayjs.unix(this.element.fValue[1]);
            const endDate = dayjs.unix(this.element.fValue[2]);
            this.selected = {
                startDate: startDate,
                endDate: endDate,
            };
            this.startDate = this.selected.startDate;
            this.endDate = this.selected.endDate;
            // this.startDate=this.convertUnixToDates(this.element.fValue)[1]
            // this.endDate=this.convertUnixToDates(this.element.fValue)[2]
        }
        else if (Array.isArray(this.element.fValue) &&
            this.element.fValue[0] == 1) {
            console.log('Relative date range picker');
            this.fValueCalculated = this.getMatchingLabel(this.element.valueOptions, this.element.fValue);
        }
        if (this.element['1240'] && this.resourceId) {
            this.element['1240'] = {
                ...this.element['1240'],
                resourceId: this.resourceId,
            };
        }
    }
    // Handles changes to the unit of time selection
    onUnitOfTimeChange(event) {
        console.log('Unit of time changed:', event.value);
        this.unitOfTime = event.value;
    }
    opened() {
        if (this.isPreview) {
            return;
        }
        else {
            console.log('Timepicker opened');
            this.updateTabStyles();
            const tabGroup = document.querySelector('.tabGroup');
            const activeTab = tabGroup?.querySelector('.mat-tab-label-active');
            if (activeTab) {
                activeTab.style.backgroundColor = 'white';
            }
        }
    }
    closed() {
        console.log('Timepicker closed');
    }
    // Clear the inputs
    clearSelections() {
        this.duration = null;
        this.unitOfTime = null;
        console.log('Selections cleared');
    }
    chosenDateTime(e) {
        this.selected = e;
    }
    setButtonClicked() {
        console.log('Checking viewchilds in time dropdown', this.timepicker1, this.timepicker2, this.event?.startDate, this.event?.endDate);
        if (this.event?.endDate == undefined && !this.isRelative) {
            this.snackBar.openFromComponent(ToasterComponent, {
                duration: 2000,
                horizontalPosition: 'start',
                verticalPosition: 'bottom',
                data: {
                    isError: true,
                    title: 'Please Select End Date',
                },
            });
            return;
        }
        if (!this.isRelative) {
            // Convert timepicker values to 24-hour format
            const startDateTime = this.convertTo24HrFormat(parseInt(this.timepicker1.hours), parseInt(this.timepicker1.minutes), parseInt(this.timepicker1.secs), this.timepicker1.meridian);
            const endDateTime = this.convertTo24HrFormat(parseInt(this.timepicker2.hours), parseInt(this.timepicker2.minutes), parseInt(this.timepicker2.secs), this.timepicker2.meridian);
            // Replace the time portion in event.startDate and event.endDate with the new times
            const updatedStartDate = dayjs(this.event?.startDate?.format('YYYY-MM-DD') +
                ' ' +
                startDateTime.split(' ')[1]);
            const updatedEndDate = dayjs(this.event?.endDate?.format('YYYY-MM-DD') +
                ' ' +
                endDateTime.split(' ')[1]);
            const timepicker1Unix = updatedStartDate.unix();
            const timepicker2Unix = updatedEndDate.unix();
            // Check if the new values differ from the current fValue
            if (this.element.fValue &&
                Array.isArray(this.element.fValue) &&
                this.element.fValue[1] === timepicker1Unix &&
                this.element.fValue[2] === timepicker2Unix) {
                console.log('No changes detected. Retaining previous value.');
                this.matMenuTrigger.closeMenu();
                return;
            }
            // Set the new values
            this.element.fValue = [0, timepicker1Unix, timepicker2Unix];
            if (this.element['1240']) {
                this.element['1240'].fValue = [0, timepicker1Unix, timepicker2Unix];
            }
            const localOffset = dayjs().utcOffset();
            this.fValueCalculated = `${updatedStartDate
                .utcOffset(localOffset)
                .format('MM/DD/YYYY hh:mm a')} - ${updatedEndDate
                .utcOffset(localOffset)
                .format('MM/DD/YYYY hh:mm a')}`;
            this.onChange(this.element.fValue);
            this.matMenuTrigger.closeMenu();
            this.commonService.callCta(this.element['1240']);
        }
        else if (this.isRelative) {
            // Handle relative case
            this.element.fValue = this.event;
            if (this.element['1240']) {
                this.element['1240'].fValue = this.event;
            }
            this.fValueCalculated = this.getMatchingLabel(this.element.valueOptions, this.element.fValue);
            this.onChange(this.element.fValue);
            this.matMenuTrigger.closeMenu();
            console.log('Element before callcta', this.element['1240']);
            this.commonService.callCta(this.element['1240']);
        }
    }
    getMatchingLabel(valueOptions, fValue) {
        // Iterate through each valueOption to find a matching key
        const matchingOption = valueOptions.find((option) => {
            // Compare each element of fValue and option.key (both are arrays)
            return this.areArraysEqual(option.key, fValue);
        });
        // If a matching option is found, return its label
        return matchingOption ? matchingOption.label : '';
    }
    // Helper function to compare arrays
    areArraysEqual(arr1, arr2) {
        if (arr1.length !== arr2.length)
            return false;
        for (let i = 0; i < arr1.length; i++) {
            if (arr1[i] !== arr2[i])
                return false;
        }
        return true;
    }
    ngAfterViewChecked() {
        const activeTabContent = document.querySelector('.mat-mdc-tab-body-active .mat-mdc-tab-body-content');
        if (activeTabContent) {
            const contentElement = activeTabContent;
            contentElement.style.visibility = 'visible'; // Explicitly set visibility
        }
    }
    convertTo24HrFormat(hours, minutes, seconds, meridian) {
        let hourIn24Format = hours;
        // Convert to 24-hour format based on meridian
        if (meridian === 'PM' && hourIn24Format !== 12) {
            hourIn24Format += 12; // Convert PM hours to 24-hour format, except 12 PM (noon)
        }
        else if (meridian === 'AM' && hourIn24Format === 12) {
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
    valueChanged(event) {
        this.onChange(event);
    }
    writeValue(input) {
        if (input && input != null)
            this.element.fValue = input;
        this.commonService.callCta(this.element['1240']);
    }
    registerOnChange(onChange) {
        this.onChange = onChange;
    }
    registerOnTouched(onTouched) { }
};
__decorate([
    Input()
], TimeDropdownComponent.prototype, "parent", void 0);
__decorate([
    Input()
], TimeDropdownComponent.prototype, "element", void 0);
__decorate([
    Input()
], TimeDropdownComponent.prototype, "menuTrigger", void 0);
__decorate([
    Input()
], TimeDropdownComponent.prototype, "resourceId", void 0);
__decorate([
    Input()
], TimeDropdownComponent.prototype, "isWidgetRenderer", void 0);
__decorate([
    Input()
], TimeDropdownComponent.prototype, "parentPolicy", void 0);
__decorate([
    Input()
], TimeDropdownComponent.prototype, "isPreview", void 0);
__decorate([
    ViewChild(MatMenuTrigger)
], TimeDropdownComponent.prototype, "matMenuTrigger", void 0);
__decorate([
    ViewChild(DaterangepickerDirective, { static: false })
], TimeDropdownComponent.prototype, "pickerDirective", void 0);
__decorate([
    ViewChild('timepicker1')
], TimeDropdownComponent.prototype, "timepicker1", void 0);
__decorate([
    ViewChild('timepicker2')
], TimeDropdownComponent.prototype, "timepicker2", void 0);
__decorate([
    ViewChild('labelContent')
], TimeDropdownComponent.prototype, "labelContent", void 0);
__decorate([
    Input()
], TimeDropdownComponent.prototype, "magicModeEnabled", void 0);
TimeDropdownComponent = __decorate([
    Component({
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
], TimeDropdownComponent);
export { TimeDropdownComponent };
//# sourceMappingURL=time-dropdown.component.js.map