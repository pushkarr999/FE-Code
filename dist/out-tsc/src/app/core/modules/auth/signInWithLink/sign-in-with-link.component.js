import { __decorate } from "tslib";
import { Component, HostListener } from '@angular/core';
import { ToasterComponent } from 'src/app/shared/atomicComponents/toaster/toaster.component';
import { EMAIL_PATTERN } from 'src/app/utilities/constants/constants';
import { showAPIStatus } from 'src/app/utilities/helpers';
let SignInWithLinkComponent = class SignInWithLinkComponent {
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
    onEnter() {
        this.signInWithLink(this.emailElement, this.isEmailInvalid);
    }
    ngOnInit() {
        this.commonService.resetAuthDetail();
        // this.callLoginApi();
    }
    goBack() {
        this.router.navigate(['/login']);
    }
    gotStatus(status) {
        status === 'INVALID'
            ? (this.isEmailInvalid = true)
            : (this.isEmailInvalid = false);
    }
    signInWithLink(emailElement, isEmailInvalid) {
        if (this.emailElement.status == 'VALID' && !this.isLoading) {
            this.isLoading = true;
            // call send link api
            const data = {
                email: emailElement.fValue,
                type: 'linkLogin',
            };
            this.backendService.sendLink(data).subscribe((result) => {
                this.isLoading = false;
                console.log('!! response from sendLink', result);
                this.commonService.setAuthDetail(data);
                this.snackBar.openFromComponent(ToasterComponent, showAPIStatus(result.data || [{ isSuccess: true }], result.body.message, 'sendMail'));
                this.router.navigateByUrl('verifyMail');
            }, (error) => {
                this.isLoading = false;
                console.log('!! error from sendLink', error);
                this.snackBar.openFromComponent(ToasterComponent, showAPIStatus([], error.error.message, 'sendMail'));
            });
        }
    }
    onValueChanged(event, element) {
        console.log('Email changed ', event.target.value);
    }
};
__decorate([
    HostListener('window:keydown.enter', ['$event'])
], SignInWithLinkComponent.prototype, "onEnter", null);
SignInWithLinkComponent = __decorate([
    Component({
        selector: 'app-sign-in-with-link',
        templateUrl: './sign-in-with-link.component.html',
        styleUrls: ['./sign-in-with-link.component.scss'],
    })
], SignInWithLinkComponent);
export { SignInWithLinkComponent };
//# sourceMappingURL=sign-in-with-link.component.js.map