import { __decorate } from "tslib";
import { Component, HostListener } from '@angular/core';
import { ToasterComponent } from 'src/app/shared/atomicComponents/toaster/toaster.component';
import { EMAIL_PATTERN } from 'src/app/utilities/constants/constants';
import { showAPIStatus } from 'src/app/utilities/helpers';
let ForgotPasswordComponent = class ForgotPasswordComponent {
    constructor(backendService, snackBar, router, commonService) {
        this.backendService = backendService;
        this.snackBar = snackBar;
        this.router = router;
        this.commonService = commonService;
        this.emailElement = {
            name: 'E-mail',
            placeholder: 'user@domain.com',
            fValue: '',
            edit: {
                isEditable: true,
            },
            pattern: EMAIL_PATTERN,
            error: 'Invalid Email Format',
            status: '',
        };
        this.isEmailInvalid = false;
        this.isLoading = false;
    }
    ngOnInit() {
        this.commonService.resetAuthDetail();
        // this.callLoginApi();
    }
    goBack() {
        this.router.navigate(['/login']);
    }
    onEnter() {
        this.sendVerificationMail(this.emailElement, this.isEmailInvalid);
    }
    sendVerificationMail(emailElement, isEmailInvalid) {
        if (this.emailElement.status == 'VALID' && !this.isLoading) {
            this.isLoading = true;
            // call send link api
            const data = {
                email: emailElement.fValue,
                type: 'forgot',
            };
            this.backendService.sendLink(data).subscribe((result) => {
                this.isLoading = false;
                this.commonService.setAuthDetail(data);
                this.snackBar.openFromComponent(ToasterComponent, showAPIStatus(result.data || [{ isSuccess: true }], result.body.message, 'mail'));
                this.router.navigateByUrl('/verifyMail');
            }, (error) => {
                this.isLoading = false;
                this.snackBar.openFromComponent(ToasterComponent, showAPIStatus([], error.error.message, 'mail'));
            });
        }
    }
    onValueChanged(event, element) { }
};
__decorate([
    HostListener('window:keydown.enter', ['$event'])
], ForgotPasswordComponent.prototype, "onEnter", null);
ForgotPasswordComponent = __decorate([
    Component({
        selector: 'app-forgot-password',
        templateUrl: './forgot-password.component.html',
        styleUrls: ['./forgot-password.component.scss'],
    })
], ForgotPasswordComponent);
export { ForgotPasswordComponent };
//# sourceMappingURL=forgot-password.component.js.map