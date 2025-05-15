import { __decorate } from "tslib";
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { VISIBILITY_ENUM } from 'src/app/utilities/constants/constants';
let MagicToggleComponent = class MagicToggleComponent {
    constructor() {
        this.removeLabelMinWith = false;
        this.emitToggle = new EventEmitter();
        this.VISIBILITY_ENUM = VISIBILITY_ENUM;
    }
    ngOnInit() {
        if (this.element.fValue == null || this.element.fValue == undefined) {
            this.element.fValue = false;
        }
    }
    toggle() {
        if (this.element.edit?.isEditable) {
            this.element.fValue = !this.element.fValue;
            this.emitToggle?.emit(this.element.fValue);
        }
    }
};
__decorate([
    Input()
], MagicToggleComponent.prototype, "element", void 0);
__decorate([
    Input()
], MagicToggleComponent.prototype, "removeLabelMinWith", void 0);
__decorate([
    Output()
], MagicToggleComponent.prototype, "emitToggle", void 0);
MagicToggleComponent = __decorate([
    Component({
        selector: 'app-magic-toggle',
        templateUrl: './magic-toggle.component.html',
        styleUrls: ['./magic-toggle.component.scss'],
    })
], MagicToggleComponent);
export { MagicToggleComponent };
//# sourceMappingURL=magic-toggle.component.js.map