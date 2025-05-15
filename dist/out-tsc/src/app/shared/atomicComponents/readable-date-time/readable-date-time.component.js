import { __decorate } from "tslib";
import { Component, Input, ViewChild, } from '@angular/core';
import { ToasterComponent } from '../toaster/toaster.component';
import { VISIBILITY_ENUM } from 'src/app/utilities/constants/constants';
import { formatTimeInDay, formatUnixTimestamp, isNotPresent, isPresent, updateJSON, } from 'src/app/utilities/helpers';
let ReadableDateTimeComponent = class ReadableDateTimeComponent {
    ngOnChanges(changes) {
        if (typeof this.item.fValue === 'number') {
            this.formatValue();
            this.beforeTruncated = this.item.name;
            if (this.item.name &&
                this.item.name.length > 25 &&
                !this.item.skipValidation &&
                this.item.elementType == 7) {
                this.item.name = this.item.name.substring(0, 157) + '...';
                this.truncated = true;
            }
            else if (this.item.name &&
                this.item.name.length > 25 &&
                !this.item.skipValidation) {
                this.item.name = this.item.name.substring(0, 22) + '...';
                this.truncated = true;
            }
        }
    }
    formatValue() {
        if (isNotPresent(this.format)) {
            if (this.item.fType == 5) {
                this.format = 'DD-MM-YY, HH:mm:SS a';
            }
            else if (this.item.fType == 17) {
                this.format = 'DD-MM-YY';
            }
            else if (this.item.fType == 18) {
                this.format = 'HH:mm:SS a';
            }
            else {
                this.format = 'DD-MM-YY, HH:mm:SS a';
            }
        }
        if (isPresent(this.tableInput)) {
            this.item.tempfValue = structuredClone(this.tableInput);
        }
        // console.log('$readable', structuredClone(this.item.tempfValue));
        if (this.item.tempfValue) {
            if (this.item.fType == 18) {
                const formatedValue = formatTimeInDay(this.tableInput || this.item.tempfValue, this.format);
                // this.item = { ...this.item, fValue: formatedValue };
                this.item['fValue'] = formatedValue;
                console.log('$readable time format', this.item.fValue, formatedValue);
            }
            else {
                const formatedValue = formatUnixTimestamp(this.tableInput || this.item.tempfValue, this.format);
                // this.item = { ...this.item, fValue: formatedValue };
                this.item['fValue'] = formatedValue;
                // console.log('$readable time format', this.item.fValue, formatedValue);
            }
        }
        else {
            this.item['fValue'] = '';
        }
    }
    ngOnDestroy() {
        if (this.tableCardAffectedChangesSubscription) {
            this.tableCardAffectedChangesSubscription.unsubscribe();
        }
    }
    ngOnInit() {
        // console.log('$readableDATETIME FORMAT ', structuredClone(this.item));
        if (this.tableInput !== undefined) {
            this.item = structuredClone(this.item);
        }
        if (isNotPresent(this.format)) {
            if (this.item.fType == 5) {
                this.format = 'DD-MM-YY, HH:mm:SS a';
            }
            else if (this.item.fType == 17) {
                this.format = 'DD-MM-YY';
            }
            else if (this.item.fType == 18) {
                this.format = 'HH:mm:SS a';
            }
            else {
                this.format = 'DD-MM-YY, HH:mm:SS a';
            }
        }
        this.formatValue();
        this.beforeTruncated = this.item.name;
        if (this.item.name &&
            this.item.name.length > 25 &&
            !this.item.skipValidation &&
            this.item.elementType == 7) {
            this.item.name = this.item.name.substring(0, 157) + '...';
            this.truncated = true;
        }
        else if (this.item.name &&
            this.item.name.length > 25 &&
            !this.item.skipValidation) {
            this.item.name = this.item.name.substring(0, 22) + '...';
            this.truncated = true;
        }
        if (this.tableInput !== undefined) {
            this.tableCardAffectedChangesSubscription = this.commonService
                .getTableCardAffectedChanges()
                .subscribe((table) => {
                console.log('$tableCardAffectedChangesSubscription ', this.item.name, table._id, this.rowId, this.tableId);
                if (table._id == this.tableId) {
                    table.fValue.forEach((row) => {
                        if ((row.idx == this.rowId || row._id == this.rowId) &&
                            isPresent(row?.$affected)) {
                            row?.$affected?.forEach((aff) => {
                                if (aff.key == this.item.key) {
                                    this.item = structuredClone(this.item);
                                    this.item = updateJSON(this.item, aff);
                                    console.log('$VALUS SET ', row, this.item);
                                    this.tableInput = this.item.fValue;
                                    this.formatValue();
                                }
                            });
                        }
                    });
                }
            });
        }
    }
    ngAfterViewInit() {
        setTimeout(() => {
            if (this.labelContent?.nativeElement?.scrollWidth >
                this.labelContent?.nativeElement?.clientWidth ||
                this.labelContent?.nativeElement?.scrollWidth >
                    this.labelContent?.nativeElement?.offsetWidth ||
                this.truncated) {
                this.tooltipText = this.beforeTruncated;
                this.headerTooltipText = this.item.fValue
                    ? this.item.fValue
                    : this.item.name
                        ? this.item.name
                        : '';
            }
            else {
                this.tooltipText = undefined;
                this.headerTooltipText = undefined;
            }
        }, 1000);
    }
    constructor(snackBar, commonService) {
        this.snackBar = snackBar;
        this.commonService = commonService;
        this.format = '';
        this.insideTableCard = false;
        this.VISIBILITY_ENUM = VISIBILITY_ENUM;
        this.tooltipText = '';
        this.truncated = false;
        this.beforeTruncated = '';
        this.onChange = (input) => {
            // console.log('On change triggered ');
            this.writeValue(input);
        };
    }
    registerOnChange(onChange) {
        this.onChange = onChange;
    }
    registerOnTouched(onTouched) { }
    writeValue(input) {
        // console.log('On change triggered', input);
        this.formatValue();
    }
    copyClicked(label) {
        this.snackBar.openFromComponent(ToasterComponent, {
            duration: 5000,
            horizontalPosition: 'end',
            verticalPosition: 'top',
            data: {
                isSuccess: true,
                title: name + ' copied to clipboard!!',
            },
        });
    }
};
__decorate([
    Input()
], ReadableDateTimeComponent.prototype, "item", void 0);
__decorate([
    Input()
], ReadableDateTimeComponent.prototype, "visibility", void 0);
__decorate([
    Input()
], ReadableDateTimeComponent.prototype, "isMagicModeEnabled", void 0);
__decorate([
    Input()
], ReadableDateTimeComponent.prototype, "format", void 0);
__decorate([
    Input()
], ReadableDateTimeComponent.prototype, "tableInput", void 0);
__decorate([
    Input()
], ReadableDateTimeComponent.prototype, "insideTableCard", void 0);
__decorate([
    Input()
], ReadableDateTimeComponent.prototype, "rowId", void 0);
__decorate([
    Input()
], ReadableDateTimeComponent.prototype, "tableId", void 0);
__decorate([
    ViewChild('labelContents')
], ReadableDateTimeComponent.prototype, "labelContent", void 0);
ReadableDateTimeComponent = __decorate([
    Component({
        selector: 'app-readable-date-time',
        templateUrl: './readable-date-time.component.html',
        styleUrls: ['./readable-date-time.component.scss'],
    })
], ReadableDateTimeComponent);
export { ReadableDateTimeComponent };
//# sourceMappingURL=readable-date-time.component.js.map