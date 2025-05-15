import { __decorate } from "tslib";
import { Component, Input } from '@angular/core';
let AuthButtonComponent = class AuthButtonComponent {
    constructor() {
        this.element = {
            name: 'Submit',
            edit: {
                isEditable: true,
            },
        };
        this.isLoading = false;
    }
    ngOnInit() { }
    btnClicked(element) { }
};
__decorate([
    Input()
], AuthButtonComponent.prototype, "element", void 0);
__decorate([
    Input()
], AuthButtonComponent.prototype, "isLoading", void 0);
AuthButtonComponent = __decorate([
    Component({
        selector: 'app-auth-button',
        templateUrl: './auth-button.component.html',
        styleUrls: ['./auth-button.component.scss'],
    })
], AuthButtonComponent);
export { AuthButtonComponent };
//# sourceMappingURL=auth-button.component.js.map