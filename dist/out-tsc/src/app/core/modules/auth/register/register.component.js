import { __decorate } from "tslib";
import { Component, HostListener } from '@angular/core';
import { ToasterComponent } from 'src/app/shared/atomicComponents/toaster/toaster.component';
import { EMAIL_PATTERN, MOBILE_NUM_PATTERN, NAME_PATTERN, ORG_PATTERN, PASSWORD_PATTERN, } from 'src/app/utilities/constants/constants';
let RegisterComponent = class RegisterComponent {
    constructor(_commonService, _backendService, _router, _snackbar) {
        this._commonService = _commonService;
        this._backendService = _backendService;
        this._router = _router;
        this._snackbar = _snackbar;
        this.registerElements = [
            {
                name: 'E-mail',
                key: 'email',
                placeholder: 'Enter Email-ID',
                fValue: '',
                edit: {
                    isEditable: false,
                },
                pattern: EMAIL_PATTERN,
                error: 'Invalid Email Format',
                status: '',
                autoComplete: false,
            },
            {
                name: 'User Name',
                placeholder: 'Enter User Name',
                fValue: '',
                key: 'name',
                edit: {
                    isEditable: true,
                },
                pattern: NAME_PATTERN,
                error: 'Invalid User Name',
                status: '',
                autoComplete: false,
            },
            {
                name: 'Company Name',
                placeholder: 'Enter Company Name',
                fValue: '',
                key: 'orgName',
                edit: {
                    isEditable: true,
                },
                pattern: ORG_PATTERN,
                error: 'Invalid Company Name',
                status: '',
                autoComplete: false,
            },
            {
                name: 'Phone Number',
                placeholder: 'Enter Phone number',
                fValue: '',
                key: 'mobNum',
                edit: {
                    isEditable: true,
                },
                pattern: MOBILE_NUM_PATTERN,
                error: 'Invalid Phone Number',
                status: '',
                autoComplete: false,
            },
            {
                name: 'Password',
                placeholder: 'Enter Password',
                fValue: '',
                key: 'password',
                edit: {
                    isEditable: true,
                },
                pattern: PASSWORD_PATTERN,
                type: 'password',
                error: 'Invalid Password',
                status: '',
                autoComplete: false,
            },
        ];
        this.isLoading = false;
    }
    ngOnInit() {
        this._commonService.setUserVerified(false);
        this.authData = this._commonService.getAuthDetail();
        console.log('AUTH DETAILS ', this.authData);
        const authkeys = Object.keys(this.authData || {});
        this.registerElements.forEach((element) => {
            if (authkeys.includes(element.key)) {
                if (element.key == 'mobNum') {
                    element.fValue = this.authData[element.key].split('-')[1];
                }
                else {
                    element.fValue = this.authData[element.key];
                }
                element.edit.isEditable = false;
            }
        });
        this._commonService.resetAuthDetail();
    }
    beforeUnloadHander(event) {
        event.preventDefault();
        console.log('reload');
        return (event.returnValue = 'Are you sure you want to exit?');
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
    onEnter() {
        this.registerUser();
    }
    registerUser() {
        if (this.isLoading)
            return;
        console.log('$calling registerUser');
        const registerData = {
            countryCode: '+91',
            type: this.authData.type,
            email: this.authData.email,
        };
        let isValid = true;
        this.registerElements.forEach((element) => {
            if (element.edit && element.edit.isEditable) {
                registerData[element.key] = element.fValue;
                if (element.invalid && isValid) {
                    isValid = false;
                    console.log('$invalid', element);
                    this._snackbar.openFromComponent(ToasterComponent, {
                        duration: 5000,
                        horizontalPosition: 'start',
                        verticalPosition: 'bottom',
                        data: {
                            isError: true,
                            title: `Invalid ${element.name}`,
                            // message: 'Org created successfully',
                        },
                    });
                }
            }
        });
        if (!isValid) {
            return;
        }
        const token = this._commonService.getLoginToken();
        this.isLoading = true;
        this._backendService
            .register(registerData, { token: token, type: this.authData.type })
            .subscribe((data) => {
            console.log('$register successfully registered ', data);
            this.isLoading = false;
            this._snackbar.openFromComponent(ToasterComponent, {
                duration: 5000,
                horizontalPosition: 'start',
                verticalPosition: 'bottom',
                data: {
                    isSuccess: true,
                    title: 'Registration Successfully',
                    message: 'Org created successfully',
                },
            });
            this._commonService.setAuthDetail({});
            this._router.navigateByUrl('login');
        }, (error) => {
            this.isLoading = false;
            this._snackbar.openFromComponent(ToasterComponent, {
                duration: 5000,
                horizontalPosition: 'start',
                verticalPosition: 'bottom',
                data: {
                    isError: true,
                    title: 'Error',
                    message: error.error.message,
                },
            });
            console.log('$error: ', error);
        });
    }
};
__decorate([
    HostListener('window:beforeunload', ['$event'])
], RegisterComponent.prototype, "beforeUnloadHander", null);
__decorate([
    HostListener('window:keydown.enter', ['$event'])
], RegisterComponent.prototype, "onEnter", null);
RegisterComponent = __decorate([
    Component({
        selector: 'app-register',
        templateUrl: './register.component.html',
        styleUrls: ['./register.component.scss'],
    })
], RegisterComponent);
export { RegisterComponent };
//# sourceMappingURL=register.component.js.map