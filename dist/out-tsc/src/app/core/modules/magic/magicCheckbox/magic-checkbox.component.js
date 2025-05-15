import { __decorate } from "tslib";
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { VISIBILITY_ENUM } from 'src/app/utilities/constants/constants';
let MagicCheckboxComponent = class MagicCheckboxComponent {
    constructor() {
        this.isInsideModal = false;
        this.emitClick = new EventEmitter();
        this.VISIBILITY_ENUM = VISIBILITY_ENUM;
        this.onChange = (input) => { };
    }
    toggleCheckbox(event, key) {
        // console.log('ELEMENT in checkbox : ', this.selectedElement, this.element);
        this.emitClick.emit(this.element.fValue);
        if (this.selectedElement)
            this.selectedElement[this.element.key] =
                this.element.fValue;
        this.onChange(this.element.fValue);
    }
    toggleArrayCheckbox(event, key) {
        // console.log('toggleArrayCheckbox ', event, key);
        if (this.element.fValue == undefined) {
            this.element.fValue = [];
        }
        const index = this.element.fValue.findIndex((value) => {
            return value == key;
        });
        if (index == -1) {
            this.element.fValue.push(key);
        }
        else {
            this.element.fValue.splice(index, 1);
        }
        this.emitClick.emit(this.element.fValue);
        this.onChange(this.element.fValue);
        // console.log('toggle toggle', this.element);
    }
    ngOnInit() {
        // console.log('Element in checkbox ', this.element);
        this.element.valueOptions?.forEach((openOption) => {
            if (this.element.fValue.includes(openOption.key)) {
                openOption.fValue = true;
            }
            else {
                openOption.fValue = false;
            }
        });
        // console.log('$$ checkbox ', structuredClone(this.element.valueOptions));
    }
    writeValue(input) {
        this.element.fValue = input;
    }
    registerOnChange(onChange) {
        this.onChange = onChange;
    }
    registerOnTouched(onTouched) { }
};
__decorate([
    Input()
], MagicCheckboxComponent.prototype, "element", void 0);
__decorate([
    Input()
], MagicCheckboxComponent.prototype, "selectedElement", void 0);
__decorate([
    Input()
], MagicCheckboxComponent.prototype, "isInsideModal", void 0);
__decorate([
    Output()
], MagicCheckboxComponent.prototype, "emitClick", void 0);
MagicCheckboxComponent = __decorate([
    Component({
        selector: 'app-magic-checkbox',
        templateUrl: './magic-checkbox.component.html',
        styleUrls: ['./magic-checkbox.component.scss'],
    })
], MagicCheckboxComponent);
export { MagicCheckboxComponent };
//# sourceMappingURL=magic-checkbox.component.js.map