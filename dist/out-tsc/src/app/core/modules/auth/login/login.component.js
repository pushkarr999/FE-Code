import { __decorate } from "tslib";
import { Component, HostListener } from '@angular/core';
import { ToasterComponent } from 'src/app/shared/atomicComponents/toaster/toaster.component';
import { EMAIL_PATTERN } from 'src/app/utilities/constants/constants';
import { showAPIStatus } from 'src/app/utilities/helpers';
let LoginComponent = class LoginComponent {
    constructor(backendService, snackbar, router, commonService, snackBar) {
        this.backendService = backendService;
        this.snackbar = snackbar;
        this.router = router;
        this.commonService = commonService;
        this.snackBar = snackBar;
        this.formSubmitted = false;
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
        this.passwordElement = {
            name: 'Password',
            placeholder: '*****',
            fValue: '',
            edit: {
                isEditable: true,
            },
            type: 'password',
            // pattern: '^$',
            error: 'Password can’t be empty',
            status: '',
        };
        this.rememberMeElement = {
            name: 'Remember me',
            edit: {
                isEditable: true,
            },
            fValue: false,
        };
        this.isEmailInvalid = false;
        this.isLoading = false;
    }
    ngOnInit() {
        // this.callLoginApi();
        localStorage.clear();
        sessionStorage.clear();
    }
    onValueChanged(event, element) {
        // const regex = (event.target.value as string).match(EMAIL_PATTERN);
        // console.log('Email changed ', Validators.pattern());
    }
    gotStatus(status) {
        status === 'INVALID'
            ? (this.isEmailInvalid = true)
            : (this.isEmailInvalid = false);
    }
    navigate(link) {
        this.router.navigateByUrl(link);
    }
    onEnter() {
        this.callLoginApi();
    }
    callLoginApi() {
        const loginApiInput = {
            email: this.emailElement.fValue,
            password: this.passwordElement.fValue,
        };
        this.formSubmitted = true;
        if (loginApiInput.email != undefined &&
            loginApiInput.password != undefined &&
            loginApiInput.email.length > 0 &&
            loginApiInput.password.length > 0 &&
            !this.isLoading &&
            this.emailElement.status == 'VALID' &&
            this.passwordElement.status == 'VALID') {
            this.isLoading = true;
            this.backendService.login(loginApiInput).subscribe((response) => {
                this.isLoading = false;
                // this.router
                //   .navigateByUrl('/loader', { skipLocationChange: true })
                //   .then(() => {
                //     this.router.navigateByUrl('list?collection=devices&key=devices');
                //   });
                // const uniqueOrgList: any[] = [];
                const uniqueOrgList = response.body.result.orgs;
                // orgs.forEach((org: any) => {
                //   const indexOf = uniqueOrgList.findIndex(
                //     (savedOrg) => savedOrg.orgs_id == org.orgs_id
                //   );
                //   if (indexOf == -1) {
                //     uniqueOrgList.push(org);
                //   }
                // });
                console.log('org ', structuredClone(uniqueOrgList));
                if (uniqueOrgList.length == 1) {
                    this.getToken(response.headers.get('emailLogin'), 'emailLogin', uniqueOrgList[0].orgs_id, uniqueOrgList[0].departments_id);
                }
                else {
                    this.commonService.setLoginToken(response.headers.get('emailLogin'));
                    this.commonService.setRememberMe(this.rememberMeElement.fValue);
                    this.commonService.setOrgList(uniqueOrgList);
                    this.router.navigateByUrl('chooseOrg');
                }
                this.snackbar.openFromComponent(ToasterComponent, showAPIStatus(response.data || [{ isSuccess: true }], response.body.message, 'login'));
            }, (error) => {
                this.isLoading = false;
                this.snackbar.openFromComponent(ToasterComponent, showAPIStatus([], error.error.message, 'login'));
            });
        }
    }
    getToken(token, type, orgs_id, departments_id) {
        const tokenData = {
            token: token,
            type: type,
            orgs_id: orgs_id,
            // departments_id: departments_id,
        };
        this.backendService.getToken(tokenData).subscribe((getTokenResult) => {
            this.commonService.setOrgList([]);
            // console.log('!! rememberMe', this.rememberMeElement.fValue);
            const accessToken = getTokenResult.headers.get('access-token');
            const refreshToken = getTokenResult.headers.get('refresh-token');
            const workflowToken = getTokenResult.headers.get('workflow-token');
            let rememberMe = this.rememberMeElement.fValue;
            if (rememberMe == undefined) {
                rememberMe = true;
            }
            this.commonService.setRememberMe(this.rememberMeElement.fValue);
            this.commonService.setToken(accessToken, refreshToken);
            this.commonService.setWorkflowToken(workflowToken);
            if (getTokenResult.body.result &&
                getTokenResult.body.result.orgs?.length > 0) {
                const orgId = getTokenResult.body.result.orgs[0].orgs_id;
                const userId = getTokenResult.body.result._id;
                const roleId = getTokenResult.body.result.orgs[0].roles_id;
                const emailId = getTokenResult.body.result.email;
                const userName = getTokenResult.body.result.name;
                const orgName = getTokenResult.body.result.orgs[0].orgs_name;
                const hasDeveloperModeAccess = getTokenResult.body.result.developermode;
                const hasWorkflowAccess = getTokenResult.body.result.hasWorkflowAccess;
                const hasMagicModeAccess = getTokenResult.body.result.magicmode;
                const rolelevel = getTokenResult.body.result.roleDoc.rolelevel !== undefined
                    ? getTokenResult.body.result.roleDoc.rolelevel
                    : 10;
                console.log('settingrolelevel', rolelevel);
                this.commonService.setDeveloperAccess(hasDeveloperModeAccess);
                this.commonService.setWorkflowAccess(hasWorkflowAccess);
                this.commonService.setMagicModeAccess(hasMagicModeAccess);
                this.commonService.setRoleLevel(rolelevel);
                console.log('setttingrolelevelww', this.commonService.getRoleLevel());
                const data = {
                    orgId: orgId,
                    userId: userId,
                    roleId: roleId,
                    emailId: emailId,
                    userName: userName,
                    orgName: orgName,
                };
                this.commonService.setUserCredentials(data);
            }
            this.router
                .navigateByUrl('/loader', { skipLocationChange: true })
                .then(() => {
                this.router.navigateByUrl('/main');
            });
        }, (error) => {
            this.snackBar.openFromComponent(ToasterComponent, showAPIStatus([], error.error.message, 'login'));
        });
    }
};
__decorate([
    HostListener('window:keydown.enter', ['$event'])
], LoginComponent.prototype, "onEnter", null);
LoginComponent = __decorate([
    Component({
        selector: 'app-login',
        templateUrl: './login.component.html',
        styleUrls: ['./login.component.scss'],
    })
], LoginComponent);
export { LoginComponent };
//# sourceMappingURL=login.component.js.map