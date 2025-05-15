import { __decorate } from "tslib";
import { Component, HostListener } from '@angular/core';
import { ToasterComponent } from 'src/app/shared/atomicComponents/toaster/toaster.component';
import { BAD_REQUEST } from 'src/app/utilities/constants/statusCode';
import { showAPIStatus } from 'src/app/utilities/helpers';
let ChangePasswordComponent = class ChangePasswordComponent {
    constructor(backendService, commonService, snackBar, router) {
        this.backendService = backendService;
        this.commonService = commonService;
        this.snackBar = snackBar;
        this.router = router;
        this.newPassword = {
            name: 'New password',
            placeholder: '*****',
            fValue: '',
            edit: {
                isEditable: true,
            },
            type: 'password',
            error: 'Password can’t be empty',
        };
        this.confirmPassword = {
            name: 'Confirm new password',
            placeholder: '*****',
            fValue: '',
            edit: {
                isEditable: true,
            },
            type: 'password',
            error: 'Password can’t be empty',
            passType: 'change',
        };
        this.isPasswordValid = true;
        this.arePasswordsDifferent = false;
        this.isLoading = false;
    }
    ngOnInit() {
        // this.callLoginApi();
        this.commonService.setUserVerified(false);
    }
    onValueChanged(event, newPassword, confirmPassword) {
        if (newPassword.fValue !== confirmPassword.fValue) {
            this.arePasswordsDifferent = true;
        }
        else if (newPassword.fValue === confirmPassword.fValue) {
            this.arePasswordsDifferent = false;
        }
    }
    onEnter() {
        this.resetPassword(this.newPassword, this.confirmPassword);
    }
    resetPassword(newPassword, confirmPassword) {
        if (this.arePasswordsDifferent !== true &&
            newPassword.fValue != '' &&
            !this.isLoading) {
            const authData = this.commonService.getAuthDetail();
            const data = {
                password: newPassword.fValue,
                confirmPassword: confirmPassword.fValue,
                token: this.commonService.getLoginToken(),
                email: authData.email,
                type: authData.type,
            };
            if (!this.validatePassword(confirmPassword.fValue)) {
                this.snackBar.openFromComponent(ToasterComponent, {
                    duration: 5000,
                    horizontalPosition: 'start',
                    verticalPosition: 'bottom',
                    data: {
                        isError: true,
                        title: `Password doesn't satisfy these conditions`,
                        message: `• Minimum 6 and Maximum 24 Characters \n
               • Contains 1 uppercase and 1 lowercase letter\n
               • Contains 1 number \n
               • Contains 1 special character`,
                        textElipsis: false,
                        element: {
                            theme: {
                                'white-space': 'pre-line',
                                width: '20rem !important',
                                'line-height': '8px',
                                'padding-top': '0.5rem',
                            },
                        },
                    },
                });
                return;
            }
            this.isLoading = true;
            this.backendService.resetPassword(data).subscribe((result) => {
                this.isLoading = false;
                this.commonService.resetAuthDetail();
                this.snackBar.openFromComponent(ToasterComponent, showAPIStatus(result.data || [{ isSuccess: true }], result.body.message, 'changePassword'));
                this.router.navigateByUrl('/login');
            }, (error) => {
                this.isLoading = false;
                if (error.status == BAD_REQUEST &&
                    error.statusText == 'Bad Request') {
                    // this.setError.next(error);
                    this.commonService.setPassError(error);
                }
                this.snackBar.openFromComponent(ToasterComponent, showAPIStatus([], error.error.message, 'changePassword'));
            });
        }
    }
    // callLoginApi() {
    validatePassword(inputStr) {
        return (inputStr.length >= 6 &&
            inputStr.length <= 24 &&
            /[A-Z]/.test(inputStr) &&
            /[a-z]/.test(inputStr) &&
            /[0-9]/.test(inputStr) &&
            /[!@#$%^&*(),.?":{}|<>]/.test(inputStr));
    }
};
__decorate([
    HostListener('window:keydown.enter', ['$event'])
], ChangePasswordComponent.prototype, "onEnter", null);
ChangePasswordComponent = __decorate([
    Component({
        selector: 'app-change-password',
        templateUrl: './change-password.component.html',
        styleUrls: ['./change-password.component.scss'],
    })
], ChangePasswordComponent);
export { ChangePasswordComponent };
//# sourceMappingURL=change-password.component.js.map