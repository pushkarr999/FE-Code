import { __decorate } from "tslib";
import { Component, Input } from '@angular/core';
import { VISIBILITY_ENUM } from 'src/app/utilities/constants/constants';
let ObjectToTextComponent = class ObjectToTextComponent {
    constructor() {
        this.VISIBILITY_ENUM = VISIBILITY_ENUM;
    }
};
__decorate([
    Input()
], ObjectToTextComponent.prototype, "element", void 0);
__decorate([
    Input()
], ObjectToTextComponent.prototype, "magicModeEnabled", void 0);
__decorate([
    Input()
], ObjectToTextComponent.prototype, "inMagicModal", void 0);
ObjectToTextComponent = __decorate([
    Component({
        selector: 'app-object-to-text',
        templateUrl: './object-to-text.component.html',
        styleUrls: ['./object-to-text.component.scss'],
    })
], ObjectToTextComponent);
export { ObjectToTextComponent };
//# sourceMappingURL=object-to-text.component.js.map