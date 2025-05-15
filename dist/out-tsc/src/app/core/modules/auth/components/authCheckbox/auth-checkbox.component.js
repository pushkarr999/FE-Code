import { __decorate } from "tslib";
import { Component, EventEmitter, Input, Output } from '@angular/core';
let AuthCheckboxComponent = class AuthCheckboxComponent {
    constructor() {
        this.emitClick = new EventEmitter();
        this.onChange = (input) => { };
    }
    toggleCheckbox(event, key) {
        this.emitClick.emit(this.element.fValue);
        if (this.selectedElement)
            this.selectedElement[this.element.key] =
                this.element.fValue;
        this.onChange(this.element.fValue);
    }
    ngOnInit() { }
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
], AuthCheckboxComponent.prototype, "element", void 0);
__decorate([
    Input()
], AuthCheckboxComponent.prototype, "selectedElement", void 0);
__decorate([
    Output()
], AuthCheckboxComponent.prototype, "emitClick", void 0);
AuthCheckboxComponent = __decorate([
    Component({
        selector: 'app-auth-checkbox',
        templateUrl: './auth-checkbox.component.html',
        styleUrls: ['./auth-checkbox.component.scss'],
    })
], AuthCheckboxComponent);
export { AuthCheckboxComponent };
//# sourceMappingURL=auth-checkbox.component.js.map