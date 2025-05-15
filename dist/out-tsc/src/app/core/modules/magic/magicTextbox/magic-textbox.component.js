import { __decorate } from "tslib";
import { Component, EventEmitter, Input, Output } from '@angular/core';
let MagicTextboxComponent = class MagicTextboxComponent {
    constructor() {
        this.isInsideModal = false;
        this.change = new EventEmitter();
        this.input = new EventEmitter();
        this.enterPress = new EventEmitter();
        this.isExpr = false;
    }
    inputChanges(event) {
        // console.log('INPUT CHANGED', event);
        this.change.emit(event);
    }
    ngOnInit() {
        if (this.element.key === 'exprfields' ||
            this.element.key === 'exproperator' ||
            this.element.key === 'exprvalue') {
            this.isExpr = true;
        }
        else {
            this.isExpr = false;
        }
    }
    valueChanges(event) {
        // console.log('EVENT CHANGED', event, this.input);
        if (event.target && event.target.value) {
            if (this.element.fType === 1 || this.element.fType === 2) {
                event.target.value = parseFloat(event.target.value);
            }
        }
        this.input.emit(event);
    }
    onKeyDown(event) {
        if (event.key === 'Enter') {
            this.enterPress.emit(event);
        }
    }
};
__decorate([
    Input()
], MagicTextboxComponent.prototype, "element", void 0);
__decorate([
    Input()
], MagicTextboxComponent.prototype, "smallTextbox", void 0);
__decorate([
    Input()
], MagicTextboxComponent.prototype, "isInsideModal", void 0);
__decorate([
    Input()
], MagicTextboxComponent.prototype, "error", void 0);
__decorate([
    Output()
], MagicTextboxComponent.prototype, "change", void 0);
__decorate([
    Output()
], MagicTextboxComponent.prototype, "input", void 0);
__decorate([
    Output()
], MagicTextboxComponent.prototype, "enterPress", void 0);
MagicTextboxComponent = __decorate([
    Component({
        selector: 'app-magic-textbox',
        templateUrl: './magic-textbox.component.html',
        styleUrls: ['./magic-textbox.component.scss'],
    })
], MagicTextboxComponent);
export { MagicTextboxComponent };
//# sourceMappingURL=magic-textbox.component.js.map