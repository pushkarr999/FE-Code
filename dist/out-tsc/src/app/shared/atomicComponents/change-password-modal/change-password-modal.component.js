import { __decorate } from "tslib";
import { Component } from '@angular/core';
import { ToasterComponent } from '../toaster/toaster.component';
import { showAPIStatus } from 'src/app/utilities/helpers';
let ChangePasswordModalComponent = class ChangePasswordModalComponent {
    constructor(dialogRef, commonService, backendService, router, snackBar) {
        this.dialogRef = dialogRef;
        this.commonService = commonService;
        this.backendService = backendService;
        this.router = router;
        this.snackBar = snackBar;
        this.forgotPassBtn = {
            edit: { isEditable: true },
            name: 'Forgot Password',
            key: 'forgotPassword',
            '1240': {
                name: 'Forgot Password',
                key: 'forgotPassword',
                theme: {
                    stroke: 'transparent !important',
                    color: '#326EE9',
                    '--button-hover-color': '#F8F9FA',
                    '--button-click-color': '#E9ECEF',
                    '--button-disabled-color': '#000000',
                    'font-family': 'poppins',
                    'font-weight': '400',
                },
                edit: { isEditable: true },
                valRepresentation: 2,
            },
        };
        this.currentPasswordElement = {
            '1240': {
                valRepresentation: 29,
                layout: {
                    rows: 1,
                    cols: 1,
                    x: 0,
                    y: 10,
                },
                theme: {
                    'min-width': '92% !important',
                    // "max-width": '50% !important'
                    'justify-content': 'start !important',
                    // color: '#212529 !important',
                },
                edit: { isEditable: true },
                visibility: 2,
                name: 'Current Password',
            },
            key: 'trpkqhocfr',
            name: 'Current Password',
            help: '',
            edit: { isEditable: true },
            isVisible: true,
            tempfValue: '',
            fValue: '',
        };
        this.newPasswordElement = {
            '1240': {
                valRepresentation: 29,
                layout: {
                    rows: 1,
                    cols: 1,
                    x: 0,
                    y: 10,
                },
                theme: {
                    'min-width': '92% !important',
                    // "max-width": '50% !important'
                    'justify-content': 'start !important',
                    // color: '#212529 !important',
                },
                edit: { isEditable: true },
                visibility: 2,
                name: 'New Password',
            },
            key: 'trpkqhocfr',
            name: 'New Password',
            help: `• Minimum 8 and Maximum 24 Characters 
             • Contains 1 uppercase and 1 lowercase letter
             • Contains 1 number 
             • Contains 1 special character`,
            edit: { isEditable: true },
            isVisible: true,
            tempfValue: '',
            fValue: '',
        };
        this.updateBtn = {
            edit: { isEditable: true },
            name: 'Update',
            key: 'Update',
            '1240': {
                name: 'Update',
                key: 'Update',
                fIcon: 'saveBlue',
                theme: {
                    stroke: '#326EE9',
                    color: '#326EE9',
                    '--button-hover-color': '#F8F9FA',
                    '--button-click-color': '#E9ECEF',
                    '--button-disabled-color': '#000000',
                    'font-family': 'poppins',
                    'font-weight': '400',
                },
                edit: { isEditable: true },
                valRepresentation: 2,
            },
        };
    }
    updateClicked($event) {
        let isNewPassProper = this.checkPasswordRegex();
        console.log('Update clicked', this.newPasswordElement.fValue, isNewPassProper);
        if (!isNewPassProper) {
            this.snackBar.openFromComponent(ToasterComponent, {
                duration: 5000,
                horizontalPosition: 'start',
                verticalPosition: 'bottom',
                data: {
                    isError: true,
                    title: `Password doesn't satisfy these conditions`,
                    message: `• Minimum 8 and Maximum 24 Characters \n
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
        else if (isNewPassProper &&
            this.currentPasswordElement.fValue == this.newPasswordElement.fValue) {
            this.snackBar.openFromComponent(ToasterComponent, showAPIStatus([], 'Please enter password that is not matching with the current password'));
            return;
        }
        else if (isNewPassProper && this.currentPasswordElement.fValue != '') {
            const userCredentials = this.commonService.getUserCredentials();
            const data = {
                orgs_id: userCredentials.orgId,
                users_id: userCredentials.userId,
                roles_id: userCredentials.roleId,
                oldPass: this.currentPasswordElement.fValue,
                newPass: this.newPasswordElement.fValue,
            };
            //Waiting for API payload and endpoint
            console.log('api input', data);
            // this.isLoading = true;
            this.backendService.changePassword(data).subscribe((result) => {
                console.log('resultsuccess', result);
                // this.isLoading = false;
                // this.commonService.resetAuthDetail();
                this.snackBar.openFromComponent(ToasterComponent, showAPIStatus(result.data || [{ isSuccess: true }], result.body.message, 'changePassword'));
                this.dialogRef.close();
                localStorage.clear();
                sessionStorage.clear();
                this.router.navigate(['/login']);
            }, (error) => {
                console.log('error', error);
                // this.isLoading = false;
                // if (
                //   error.status == UNAUTHORIZED &&
                //   error.statusText == 'Unauthorized'
                // ) {
                //   // this.setError.next(error);
                //   // this.commonService.setPassError(error);
                // }
                this.snackBar.openFromComponent(ToasterComponent, showAPIStatus([], error.error.message, 'changePassword'));
            });
            // this.snackBar.openFromComponent(
            //   ToasterComponent,
            //   showAPIStatus(
            //     [
            //       {
            //         isSuccess: true,
            //       },
            //     ],
            //     'Waiting for API payload and endpoint',
            //   ),
            // );
        }
        else if (this.currentPasswordElement.fValue == '') {
            this.snackBar.openFromComponent(ToasterComponent, showAPIStatus([], 'Current Password field is mandatory.'));
            return;
        }
    }
    checkPasswordRegex() {
        const passwordPattern = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*(),.?":{}|<>])[A-Za-z\d!@#$%^&*(),.?":{}|<>]{8,24}$/;
        return passwordPattern.test(this.newPasswordElement.fValue);
    }
    forgotClicked() {
        const userCredentials = this.commonService.getUserCredentials();
        console.log('forgot Clicked', userCredentials.emailId);
        const data = {
            email: userCredentials.emailId,
            type: 'forgot',
        };
        this.backendService.sendLink(data).subscribe((result) => {
            this.commonService.setAuthDetail(data);
            this.snackBar.openFromComponent(ToasterComponent, showAPIStatus(result.data || [{ isSuccess: true }], result.body.message, 'mail'));
            this.dialogRef.close();
            this.router.navigateByUrl('/verifyMail');
        }, (error) => {
            this.snackBar.openFromComponent(ToasterComponent, showAPIStatus([], error.error.message, 'mail'));
        });
    }
    close() {
        this.dialogRef.close();
    }
};
ChangePasswordModalComponent = __decorate([
    Component({
        selector: 'app-change-password-modal',
        templateUrl: './change-password-modal.component.html',
        styleUrls: ['./change-password-modal.component.scss'],
    })
], ChangePasswordModalComponent);
export { ChangePasswordModalComponent };
//# sourceMappingURL=change-password-modal.component.js.map