import { __decorate } from "tslib";
import { Component, HostListener } from '@angular/core';
import { ToasterComponent } from 'src/app/shared/atomicComponents/toaster/toaster.component';
import { EMAIL_PATTERN, } from 'src/app/utilities/constants/constants';
import { showAPIStatus } from 'src/app/utilities/helpers';
let SignupComponent = class SignupComponent {
    onEnter() {
        this.sendSignupLink();
    }
    constructor(router, _backendService, _snackbar, commonService) {
        this.router = router;
        this._backendService = _backendService;
        this._snackbar = _snackbar;
        this.commonService = commonService;
        // signUpElements: FieldInterface[] | any[] =
        // [
        this.emailElement = {
            name: 'E-mail',
            key: 'email',
            placeholder: 'Enter Email-ID',
            fValue: '',
            edit: {
                isEditable: true,
            },
            pattern: EMAIL_PATTERN,
            error: 'Invalid Email Format',
            status: '',
        };
    }
    navigate(link) {
        this.router.navigateByUrl(link);
    }
    setInvalid(value, field) {
        console.log('$invalid', value);
        if (value == 'INVALID') {
            field.invalid = true;
        }
        else {
            field.invalid = false;
        }
    }
    sendSignupLink() {
        if (this.emailElement.invalid) {
            return;
        }
        const sendLinkData = { email: this.emailElement.fValue, type: 'register' };
        this._backendService.sendLink(sendLinkData).subscribe((sendLinkResult) => {
            console.log('$sendLinkResult', sendLinkResult);
            this._snackbar.openFromComponent(ToasterComponent, showAPIStatus(sendLinkResult.data || [{ isSuccess: true }], sendLinkResult.body.message, 'sendMail'));
            this.commonService.setAuthDetail(sendLinkData);
            this.router.navigateByUrl('verifyMail');
        }, (error) => {
            this._snackbar.openFromComponent(ToasterComponent, showAPIStatus([], error.error.message, 'sendMail'));
        });
    }
};
__decorate([
    HostListener('window:keydown.enter', ['$event'])
], SignupComponent.prototype, "onEnter", null);
SignupComponent = __decorate([
    Component({
        selector: 'app-signup',
        templateUrl: './signup.component.html',
        styleUrls: ['./signup.component.scss'],
    })
], SignupComponent);
export { SignupComponent };
//# sourceMappingURL=signup.component.js.map