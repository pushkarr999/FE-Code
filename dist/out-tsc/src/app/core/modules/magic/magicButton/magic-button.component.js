import { __decorate } from "tslib";
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { ELEMENT_TYPES } from 'src/app/utilities/constants/constants';
let MagicButtonComponent = class MagicButtonComponent {
    constructor() {
        this.submitEmitter = new EventEmitter();
        this.ELEMENT_TYPES = ELEMENT_TYPES;
        this.elementType = -1;
    }
    ngOnInit() {
        this.elementType = this.element.elementType || -1;
    }
    callClick(event, element) {
        this.submitEmitter.emit();
    }
};
__decorate([
    Input()
], MagicButtonComponent.prototype, "element", void 0);
__decorate([
    Output()
], MagicButtonComponent.prototype, "submitEmitter", void 0);
MagicButtonComponent = __decorate([
    Component({
        selector: 'app-magic-button',
        templateUrl: './magic-button.component.html',
        styleUrls: ['./magic-button.component.scss'],
    })
], MagicButtonComponent);
export { MagicButtonComponent };
//# sourceMappingURL=magic-button.component.js.map