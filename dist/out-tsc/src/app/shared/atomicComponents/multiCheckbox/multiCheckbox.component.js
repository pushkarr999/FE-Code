import { __decorate } from "tslib";
import { Component, Input, ViewChild, } from '@angular/core';
import { NG_VALUE_ACCESSOR } from '@angular/forms';
import { REV_TYPE_ENUM, TYPE_ENUM_ICON, VISIBILITY_ENUM, } from 'src/app/utilities/constants/constants';
let MultiCheckboxComponent = class MultiCheckboxComponent {
    constructor() {
        this.tooltipText = '';
        this.VISIBILITY_ENUM = VISIBILITY_ENUM;
        this.REV_TYPE_ENUM = REV_TYPE_ENUM;
        this.TYPE_ENUM = TYPE_ENUM_ICON;
        this.checkboxStatus = [];
        this.onChange = (input) => { };
    }
    ngOnInit() {
        this.formatValue();
    }
    ngOnChanges(changes) {
        this.formatValue();
    }
    formatValue() {
        if (this.element.fType == 16 && this.element.fValue == null) {
            this.element.fValue = [];
        }
        else if (this.element.fType == REV_TYPE_ENUM['MULTI_SELECTION'] &&
            this.element.fValue != null &&
            this.element.valueOptions) {
            this.checkboxStatus = this.element?.valueOptions.map((item) => this.element.fValue.includes(item.key));
        }
        this.element = structuredClone(this.element);
        if (this.rowValue !== undefined) {
            if (this.element.valueOptions !== undefined)
                this.element.valueOptions[0].key =
                    this.element.valueOptions[0].key + this.rowValue['_id'];
        }
    }
    toggleCheckbox(key) {
        // Check element type before proceeding
        // if (this.element['1240'].elementType != 10) {
        //   if (this.element.edit && this.element.edit.isEditable) {
        // Initialize fValue properly as an array or boolean
        if (Array.isArray(this.element.fValue)) {
            const index = this.element.fValue.indexOf(key);
            // Toggle the presence of the key in the array
            if (index === -1) {
                this.element.fValue.push(key);
            }
            else {
                this.element.fValue.splice(index, 1);
            }
            // } else if (typeof this.element.fValue === 'boolean') {
            //   // Toggle boolean value
            //   this.element.fValue = !this.element.fValue;
        }
        else {
            // Set fValue to default if undefined or another type
            this.element.fValue = [];
            this.element.fValue.push(key);
        }
        this.onChange(this.element.fValue);
        // }
        // } else {
        //   if (this.element.fValue == undefined) {
        //     this.element.fValue = [];
        //   }
        //   // this.element.fValue = !this.element.fValue;
        //   this.onChange(this.element.fValue);
        // }
    }
    writeValue(input) {
        console.log('writevaluecheckbox', structuredClone(input));
        // if (input && input != null) {
        //   this.element.fValue = input;
        //   if (
        //     this.element.type == REV_TYPE_ENUM['MULTI_SELECTION'] &&
        //     this.element.fValue == null
        //   ) {
        //     this.element.fValue = [];
        //   } else if (
        //     this.element.type == REV_TYPE_ENUM['MULTI_SELECTION'] &&
        //     this.element.fValue != null &&
        //     this.element.valueOptions
        //   ) {
        //     this.checkboxStatus = this.element?.valueOptions.map((item) =>
        //       this.element.fValue.includes(item.key),
        //     );
        //   }
        // }
    }
    registerOnChange(onChange) {
        this.onChange = onChange;
    }
    registerOnTouched(onTouched) { }
    trackByKey(index, item) {
        // Assuming each item has a unique fieldviews_id or key
        return item.key;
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
], MultiCheckboxComponent.prototype, "element", void 0);
__decorate([
    Input()
], MultiCheckboxComponent.prototype, "rowValue", void 0);
__decorate([
    Input()
], MultiCheckboxComponent.prototype, "magicModeEnabled", void 0);
__decorate([
    ViewChild('labelContent')
], MultiCheckboxComponent.prototype, "labelContent", void 0);
MultiCheckboxComponent = __decorate([
    Component({
        selector: 'app-multiCheckbox',
        templateUrl: './multiCheckbox.component.html',
        styleUrls: ['./multiCheckbox.component.scss'],
        providers: [
            {
                provide: NG_VALUE_ACCESSOR,
                multi: true,
                useExisting: MultiCheckboxComponent,
            },
        ],
    })
], MultiCheckboxComponent);
export { MultiCheckboxComponent };
//# sourceMappingURL=multiCheckbox.component.js.map