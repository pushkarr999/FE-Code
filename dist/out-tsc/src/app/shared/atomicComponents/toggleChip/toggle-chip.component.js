import { __decorate } from "tslib";
import { Component, Input, ViewChild, EventEmitter, Output, } from '@angular/core';
import { NG_VALUE_ACCESSOR } from '@angular/forms';
import { VISIBILITY_ENUM } from 'src/app/utilities/constants/constants';
import { isPresent, updateJSON } from 'src/app/utilities/helpers';
let ToggleChipComponent = class ToggleChipComponent {
    constructor(commonService) {
        this.commonService = commonService;
        this.insideTableCard = false;
        this.valueChange = new EventEmitter();
        this.captionLabel = '';
        this.tooltipText = '';
        this.VISIBILITY_ENUM = VISIBILITY_ENUM;
        this.onChange = (input) => {
            // setTimeout(() => {
            //   this.commonService.callCta(this.element);
            // }, 500);
        };
    }
    ngOnDestroy() {
        if (this.tableCardAffectedChangesSubscription) {
            this.tableCardAffectedChangesSubscription.unsubscribe();
        }
    }
    ngOnInit() {
        //assigning default value for boolean type
        if (this.element.fType == 0 && this.element.fValue == null) {
            this.element.fValue = false;
        }
        //if this is a table textbox then deep copy the reference of row
        if (this.tableInput != undefined) {
            this.element = structuredClone(this.element);
            this.element.fValue = structuredClone(this.tableInput);
        }
        this.setCaptions();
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
                                    this.setCaptions();
                                }
                            });
                        }
                    });
                }
            });
        }
    }
    ngOnChanges(changes) {
        if (changes['tableInput'] != undefined) {
            this.element.fValue = changes['tableInput'].currentValue;
        }
    }
    callCta(element) {
        element.fValue = structuredClone(element.data.pop());
        element.data.unshift(structuredClone(element.fValue));
    }
    toggleChip(element) {
        if (!this.magicModeEnabled && element.edit && element.edit.isEditable) {
            if (this.element && this.element.fType == 0) {
                this.element.fValue = !this.element.fValue;
                this.valueChange.emit({
                    value: this.element.fValue,
                    key: this.element.key,
                });
            }
            this.setCaptions();
            this.onChange(element.fValue);
        }
    }
    writeValue(value) {
        this.valueChange.emit({ value: value, key: this.element.key });
        this.element.fValue = value;
        this.setCaptions();
        //set caption label accordingly
    }
    registerOnChange(onChange) {
        this.onChange = onChange;
    }
    registerOnTouched(onTouched) { }
    //fucntion to set captions to call oninit,toggle and write value
    setCaptions() {
        if (this.element && this.element.fType == 0) {
            const valueOptions = this.element.valueOptions || [
                { key: true, label: 'True' },
                { key: false, label: 'False' },
            ];
            const trueOption = valueOptions.find((option) => option.key == true);
            const falseOption = valueOptions.find((option) => option.key == false);
            if (this.element.fValue) {
                this.captionLabel = trueOption?.label ?? 'True';
            }
            else {
                this.captionLabel = falseOption?.label ?? 'False';
            }
        }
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
], ToggleChipComponent.prototype, "element", void 0);
__decorate([
    Input()
], ToggleChipComponent.prototype, "magicModeEnabled", void 0);
__decorate([
    Input()
], ToggleChipComponent.prototype, "insideTableCard", void 0);
__decorate([
    Input()
], ToggleChipComponent.prototype, "rowId", void 0);
__decorate([
    Input()
], ToggleChipComponent.prototype, "tableId", void 0);
__decorate([
    Input()
], ToggleChipComponent.prototype, "tableInput", void 0);
__decorate([
    Output()
], ToggleChipComponent.prototype, "valueChange", void 0);
__decorate([
    ViewChild('labelContent')
], ToggleChipComponent.prototype, "labelContent", void 0);
ToggleChipComponent = __decorate([
    Component({
        selector: 'app-toggle-chip',
        templateUrl: './toggle-chip.component.html',
        styleUrls: ['./toggle-chip.component.scss'],
        providers: [
            {
                provide: NG_VALUE_ACCESSOR,
                multi: true,
                useExisting: ToggleChipComponent,
            },
        ],
    })
], ToggleChipComponent);
export { ToggleChipComponent };
//# sourceMappingURL=toggle-chip.component.js.map