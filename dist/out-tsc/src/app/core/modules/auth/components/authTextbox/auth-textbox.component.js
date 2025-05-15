import { __decorate } from "tslib";
import { EventEmitter, Component, Input, Output } from '@angular/core';
import { FormControl, Validators, } from '@angular/forms';
let AuthTextboxComponent = class AuthTextboxComponent {
    constructor(backendService, commonService) {
        this.backendService = backendService;
        this.commonService = commonService;
        this.element = {
            autoComplete: true,
            name: 'Label 1',
            edit: {
                isEditable: true,
            },
            placeholder: 'Placeholder',
        };
        this.newPassword = '';
        this.hide = true;
        this.input = new EventEmitter();
        this.value = new EventEmitter();
        this.fieldStatus = new EventEmitter();
    }
    ngOnInit() {
        // getting error if got pattern errors from api - reset password
        this.getPassErrorSubscription = this.commonService
            .getPassError()
            .subscribe((error) => { });
        if (this.element.type == 'password') {
            this.hide = true;
        }
        else {
            this.hide = false;
        }
        if (this.element.error && this.element.passType == 'change') {
            this.textboxFormField = new FormControl({
                value: this.element.fValue,
                disabled: this.element.edit && !this.element.edit.isEditable,
            }, [Validators.required, this.equalValidator.bind(this)]);
            this.textboxFormField.statusChanges.subscribe((status) => {
                this.element.status = status;
            });
        }
        else if (this.element.error) {
            this.textboxFormField = new FormControl({
                value: this.element.fValue,
                disabled: this.element.edit && !this.element.edit.isEditable,
            }, [Validators.required, Validators.pattern(this.element.pattern)]);
            // this.textboxFormField.markAsTouched()
            this.textboxFormField.statusChanges.subscribe((status) => {
                this.element.status = status;
                this.fieldStatus.emit(status);
            });
        }
    }
    ngOnDestroy() {
        if (this.getPassErrorSubscription)
            this.getPassErrorSubscription.unsubscribe();
    }
    // getErrors(control: any, errorKey: string) {
    //   return control.controls[errorKey]?.errors?.customError;
    // }
    changeVisibility() {
        if (this.element.edit && this.element.edit.isEditable) {
            this.hide = !this.hide;
        }
    }
    equalValidator(control) {
        let valid = false;
        valid = control.value === this.newPassword;
        return valid
            ? null
            : { customError: "Password doesn't match with new password" };
    }
    inputChanges(event) {
        this.input.emit(event);
    }
    valueChanges(event) {
        this.value.emit(event);
    }
};
__decorate([
    Input()
], AuthTextboxComponent.prototype, "element", void 0);
__decorate([
    Input()
], AuthTextboxComponent.prototype, "newPassword", void 0);
__decorate([
    Output()
], AuthTextboxComponent.prototype, "input", void 0);
__decorate([
    Output()
], AuthTextboxComponent.prototype, "value", void 0);
__decorate([
    Output()
], AuthTextboxComponent.prototype, "fieldStatus", void 0);
AuthTextboxComponent = __decorate([
    Component({
        selector: 'app-auth-textbox',
        templateUrl: './auth-textbox.component.html',
        styleUrls: ['./auth-textbox.component.scss'],
    })
], AuthTextboxComponent);
export { AuthTextboxComponent };
//# sourceMappingURL=auth-textbox.component.js.map