import { __decorate } from "tslib";
import { Component, Input, ViewChild, } from '@angular/core';
import { REV_VAL_REPRESENTATION, VISIBILITY_ENUM, } from 'src/app/utilities/constants/constants';
import { NG_VALUE_ACCESSOR } from '@angular/forms';
let ColorPickerComponent = class ColorPickerComponent {
    constructor() {
        this.isGradient = false;
        this.displayLabel = '';
        this.menuOpened = false;
        this.REV_VAL_REPRESENTATION = REV_VAL_REPRESENTATION;
        this.VISIBILITY_ENUM = VISIBILITY_ENUM;
        this.onChange = (input) => {
            console.log('$dropdownd VALUE onchange', input);
        };
    }
    ngOnInit() {
        console.log('Initializations', this.element);
        this.colorPickerColor = '#000000';
        this.colorPickerOpacity = '100';
        // this.element.fValue = "#DC143C99"
        this.calculateDisplayLabel();
    }
    calculateDisplayLabel() {
        if (this.element?.['1240']?.valRepresentation ==
            REV_VAL_REPRESENTATION['LIST_COLORPICKER'] ||
            this.element?.['1240']?.valRepresentation ==
                REV_VAL_REPRESENTATION['THRESHOLD_COLORPICKER']) {
            if (this.element?.fValue &&
                typeof this.element.fValue === 'object' &&
                !Array.isArray(this.element.fValue)) {
                this.displayLabel = Object.entries(this.element.fValue)
                    .map(([key, value]) => `${key}: ${value}`)
                    .join(', ');
            }
            //  else {
            //   this.displayLabel = String(this.element?.fValue ?? '');
            // }
        }
        else {
            const found = this.element.valueOptions.find((item) => item?.key?.toLowerCase() == this.element?.fValue?.toLowerCase());
            console.log(found, 'ada', this.element.fValue, this.element.valueOptions);
            this.displayLabel = found ? found.label : this.element.fValue;
        }
    }
    ngAfterViewInit() {
        // if (this.colorPickerContainer) {
        //   this.initializeIro();
        // }
    }
    ngAfterViewChecked() {
        const activeTabContent = document.querySelector('.mat-mdc-tab-body-active .mat-mdc-tab-body-content');
        if (activeTabContent) {
            const contentElement = activeTabContent;
            contentElement.style.visibility = 'visible'; // Explicitly set visibility
            contentElement.style.background = 'white';
        }
    }
    writeValue(input) {
        this.element.fValue = input;
        this.calculateDisplayLabel();
        console.log('$settingDropdown writeValue ', input);
        if (input != null) {
        }
    }
    ngOnChanges(changes) {
        console.log('chanesasd');
    }
    registerOnChange(onChange) {
        this.onChange = onChange;
    }
    registerOnTouched(onTouched) { }
    inputClicked(event) {
        console.log('inputClicked');
        event.preventDefault();
        event.stopPropagation();
    }
    stopPropagation(event) {
        event.stopPropagation();
    }
    setViewMode() {
        // triggering change to notify colormenu component
        this.menuOpened = !this.menuOpened;
        if (this.element?.['1240'].valRepresentation !=
            REV_VAL_REPRESENTATION['LIST_COLORPICKER'] &&
            this.element?.['1240'].valRepresentation !=
                REV_VAL_REPRESENTATION['THRESHOLD_COLORPICKER'] &&
            this.element.fValue != null &&
            this.element.fValue.startsWith('linear-gradient')) {
            this.isGradient = true;
        }
        else {
            this.isGradient = false;
        }
        console.log('setViewMode', this.isGradient);
    }
    closed() {
        this.menuOpened = !this.menuOpened;
    }
    closeMenu() {
        console.log('closeMenucalled');
        this.onChange(this.element.fValue);
        this.menuTrigger.closeMenu();
        this.calculateDisplayLabel();
    }
};
__decorate([
    Input()
], ColorPickerComponent.prototype, "element", void 0);
__decorate([
    Input()
], ColorPickerComponent.prototype, "magicModeEnabled", void 0);
__decorate([
    Input()
], ColorPickerComponent.prototype, "isGradient", void 0);
__decorate([
    ViewChild('menuTrigger')
], ColorPickerComponent.prototype, "menuTrigger", void 0);
__decorate([
    ViewChild('colorPickerContainer', { static: false })
], ColorPickerComponent.prototype, "colorPickerContainer", void 0);
ColorPickerComponent = __decorate([
    Component({
        selector: 'app-color-picker',
        templateUrl: './color-picker.component.html',
        styleUrls: ['./color-picker.component.scss'],
        providers: [
            {
                provide: NG_VALUE_ACCESSOR,
                multi: true,
                useExisting: ColorPickerComponent,
            },
        ],
    })
], ColorPickerComponent);
export { ColorPickerComponent };
//# sourceMappingURL=color-picker.component.js.map