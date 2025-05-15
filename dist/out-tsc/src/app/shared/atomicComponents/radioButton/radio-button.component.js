import { __decorate } from "tslib";
import { Component, Input, ViewChild } from '@angular/core';
import { VISIBILITY_ENUM } from 'src/app/utilities/constants/constants';
import { NG_VALUE_ACCESSOR } from '@angular/forms';
let RadioButtonComponent = class RadioButtonComponent {
    constructor(commonService) {
        this.commonService = commonService;
        this.element = {
            name: 'mainLabel',
            edit: { isEditable: true },
            fValue: '',
            valueOptions: [
                { key: 'Label1', canEdit: true, label: 'Label 1' },
                { key: 'Label2', canEdit: true, label: 'Label 2' },
            ],
            visibility: 1,
        };
        this.tooltipText = '';
        this.VISIBILITY_ENUM = VISIBILITY_ENUM;
        this.onChange = (input) => { };
    }
    valueChanged(event) {
        this.onChange(event);
        // this.element.fValue = value;
    }
    writeValue(input) {
        if (input && input != null)
            this.element.fValue = input;
    }
    registerOnChange(onChange) {
        this.onChange = onChange;
    }
    registerOnTouched(onTouched) { }
    // toggleRadio(event: Event){
    //   event.stopPropagation();
    //   console.log('toggling radio before',structuredClone(this.element.fValue),event);
    //   this.element.fValue =!this.element.fValue;
    //   this.onChange(this.element.fValue);
    //   console.log('toggling radio after',structuredClone(this.element.fValue));
    // }
    trackByKey(index, item) {
        // Assuming each item has a unique fieldviews_id or key
        return item.key;
    }
    ngOnInit() {
        this.magicModeEnabled = this.commonService.getMagicMode();
        // if(this.element.valueType == 0 && this.element.fType == 0 && (this.element.fValue == null || this.element.fValue == undefined)){
        //   this.element.fValue = false
        // }
        //indicating a boolean field
        // if (this.element.valueType == 0 && this.element.fType == 0) {
        //   this.element.valueOptions = [
        //     {
        //       key: true,
        //       label: '',
        //     },
        //   ];
        // }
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
], RadioButtonComponent.prototype, "magicModeEnabled", void 0);
__decorate([
    Input()
], RadioButtonComponent.prototype, "element", void 0);
__decorate([
    ViewChild('labelContent')
], RadioButtonComponent.prototype, "labelContent", void 0);
RadioButtonComponent = __decorate([
    Component({
        selector: 'app-radio-button',
        templateUrl: './radio-button.component.html',
        styleUrls: ['./radio-button.component.scss'],
        providers: [
            {
                provide: NG_VALUE_ACCESSOR,
                multi: true,
                useExisting: RadioButtonComponent,
            },
        ],
    })
], RadioButtonComponent);
export { RadioButtonComponent };
//# sourceMappingURL=radio-button.component.js.map