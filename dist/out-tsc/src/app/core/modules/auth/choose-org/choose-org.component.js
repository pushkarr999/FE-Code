import { __decorate } from "tslib";
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { ToasterComponent } from 'src/app/shared/atomicComponents/toaster/toaster.component';
import { showAPIStatus } from 'src/app/utilities/helpers';
let ChooseOrgComponent = class ChooseOrgComponent {
    constructor(commonService, backendService, snackBar, router) {
        this.commonService = commonService;
        this.backendService = backendService;
        this.snackBar = snackBar;
        this.router = router;
        this.isChangeOrgModal = false;
        this.orgSelected = new EventEmitter();
        this.orgList = [
            {
                title: 'Org 1',
                icon: 'delete',
            },
            {
                title: 'Org 2',
                icon: 'magicAdd',
            },
            {
                title: 'Org 1',
                icon: 'delete',
            },
            {
                title: 'Org 2',
                icon: 'magicAdd',
            },
            {
                title: 'Org 1',
                icon: 'delete',
            },
            {
                title: 'Org 2',
                icon: 'magicAdd',
            },
            {
                title: 'Org 1',
                icon: 'delete',
            },
            {
                title: 'Org 2',
                icon: 'magicAdd',
            },
            {
                title: 'Org 1',
                icon: 'delete',
            },
            {
                title: 'Org 2',
                icon: 'magicAdd',
            },
            {
                title: 'Org 1',
                icon: 'delete',
            },
            {
                title: 'Org 2',
                icon: 'magicAdd',
            },
            {
                title: 'Org 1',
                icon: 'delete',
            },
            {
                title: 'Org 2',
                icon: 'magicAdd',
            },
            {
                title: 'Org 1',
                icon: 'delete',
            },
            {
                title: 'Org 2',
                icon: 'magicAdd',
            },
            {
                title: 'Org 1',
                icon: 'delete',
            },
            {
                title: 'Org 2',
                icon: 'magicAdd',
            },
            {
                title: 'Org 1',
                icon: 'delete',
            },
            {
                title: 'Org 2',
                icon: 'magicAdd',
            },
            {
                title: 'Org 1',
                icon: 'delete',
            },
            {
                title: 'Org 2',
                icon: 'magicAdd',
            },
            {
                title: 'Org 1',
                icon: 'delete',
            },
            {
                title: 'Org 2',
                icon: 'magicAdd',
            },
            {
                title: 'Org 1',
                icon: 'delete',
            },
            {
                title: 'Org 2',
                icon: 'magicAdd',
            },
        ];
        this.filteredOrgList = [];
        this.searchOrgElement = {
            placeholder: 'Search',
            fValue: '',
            edit: {
                isEditable: true,
            },
            prefixIcon: 'search',
        };
        this.isLoading = false;
    }
    searchOrg() {
        const filtered = this.orgList.filter((org) => {
            return org.title
                .toLowerCase()
                .includes(this.searchOrgElement.fValue.toLowerCase());
        });
        this.filteredOrgList = filtered;
    }
    ngOnInit() {
        let orgs = this.commonService.getOrgList();
        if (this.isChangeOrgModal) {
            const userCredentials = this.commonService.getUserCredentials();
            const data = {
                roles_id: userCredentials.roleId,
                users_id: userCredentials.userId,
                orgs_id: userCredentials.orgId,
                collection: 'users',
                fields: {
                    nameOfOrgs: 1,
                    query: `_id eq '${userCredentials.userId}'`,
                },
            };
            this.backendService.readv4(data).subscribe((result) => {
                console.log('orgs list read result', result.result.data.nameOfOrgs);
                if (result.result.data.nameOfOrgs) {
                    orgs = result.result.data.nameOfOrgs.map((org) => ({
                        title: name,
                        orgs_id: org._id,
                        orgs_name: org.name,
                    }));
                    orgs?.forEach((org) => {
                        const indexOf = this.orgList.findIndex((savedOrg) => savedOrg.orgs_id == org.orgs_id);
                        if (indexOf == -1) {
                            this.orgList.push({
                                title: org.orgs_name,
                                orgs_id: org.orgs_id,
                                departments_id: org.departments_id,
                                icon: 'magicAdd',
                            });
                        }
                    });
                }
            });
        }
        this.orgList = [];
        orgs?.forEach((org) => {
            const indexOf = this.orgList.findIndex((savedOrg) => savedOrg.orgs_id == org.orgs_id);
            if (indexOf == -1) {
                this.orgList.push({
                    title: org.orgs_name,
                    orgs_id: org.orgs_id,
                    departments_id: org.departments_id,
                    icon: 'magicAdd',
                });
            }
        });
        console.log('$chooseOrg Init', orgs, this.orgList);
        this.filteredOrgList = this.orgList || [];
    }
    chooseOrg(org) {
        this.orgSelected.emit(org);
        const token = this.isChangeOrgModal
            ? this.getTokenForModal()
            : this.commonService.getLoginToken();
        const type = this.isChangeOrgModal
            ? 'refreshToken'
            : this.commonService.getLoginTokenType();
        console.log('Logging the orgs ', token, type, org.orgs_id, org.departments_id);
        this.getToken(token, type, org.orgs_id);
    }
    getTokenForModal() {
        const rememberMe = this.commonService.getRememberMe();
        const sessionToken = sessionStorage.getItem('refreshToken');
        const localToken = localStorage.getItem('refreshToken');
        console.log('rememberMe flag for choose Org:', rememberMe);
        console.log('localStorage accessToken:', localToken);
        console.log('sessionStorage accessToken:', sessionToken);
        if (rememberMe) {
            // Use the token from localStorage
            return localToken ?? '';
        }
        else if (sessionToken) {
            // Use the token from sessionStorage
            return sessionToken;
        }
        // Fallback: return an empty string
        return '';
    }
    getToken(token, type, orgs_id) {
        const tokenData = {
            token: token,
            type: type,
            orgs_id: orgs_id,
            // departments_id: departments_id,
        };
        this.isLoading = true;
        this.backendService.getToken(tokenData).subscribe((getTokenResult) => {
            this.isLoading = false;
            this.commonService.setOrgList([]);
            console.log('Token getTokenResult is here ', getTokenResult.headers);
            const accessToken = getTokenResult.headers.get('access-token');
            const refreshToken = getTokenResult.headers.get('refresh-token');
            const workflowToken = getTokenResult.headers.get('workflow-token');
            console.log('Workflow token here ', workflowToken);
            this.commonService.setToken(accessToken, refreshToken);
            this.commonService.setWorkflowToken(workflowToken);
            if (getTokenResult.body.result &&
                getTokenResult.body.result.orgs?.length > 0) {
                const orgId = getTokenResult.body.result.orgs[0].orgs_id;
                const userId = getTokenResult.body.result._id;
                const roleId = getTokenResult.body.result.orgs[0].roles_id;
                const emailId = getTokenResult.body.result.email;
                const orgName = getTokenResult.body.result.orgs[0].orgs_name;
                const userName = getTokenResult.body.result.name;
                const hasDeveloperModeAccess = getTokenResult.body.result.developermode;
                const hasWorkflowAccess = getTokenResult.body.result.hasWorkflowAccess;
                const hasMagicModeAccess = getTokenResult.body.result.magicmode;
                const rolelevel = getTokenResult.body.result.roleDoc.rolelevel !== undefined
                    ? getTokenResult.body.result.roleDoc.rolelevel
                    : 10;
                this.commonService.setDeveloperAccess(hasDeveloperModeAccess);
                this.commonService.setWorkflowAccess(hasWorkflowAccess);
                this.commonService.setMagicModeAccess(hasMagicModeAccess);
                this.commonService.setRoleLevel(rolelevel);
                const data = {
                    orgId: orgId,
                    userId: userId,
                    roleId: roleId,
                    emailId: emailId,
                    orgName: orgName,
                    userName: userName,
                };
                this.commonService.setUserCredentials(data);
            }
            this.router
                .navigateByUrl('/loader', { skipLocationChange: true })
                .then(() => {
                this.router.navigateByUrl('/main');
            });
        }, (error) => {
            this.isLoading = false;
            this.snackBar.openFromComponent(ToasterComponent, showAPIStatus([], error.error.message, 'chooseOrg'));
        });
    }
};
__decorate([
    Input()
], ChooseOrgComponent.prototype, "isChangeOrgModal", void 0);
__decorate([
    Output()
], ChooseOrgComponent.prototype, "orgSelected", void 0);
ChooseOrgComponent = __decorate([
    Component({
        selector: 'app-choose-org',
        templateUrl: './choose-org.component.html',
        styleUrls: ['./choose-org.component.scss'],
    })
], ChooseOrgComponent);
export { ChooseOrgComponent };
//# sourceMappingURL=choose-org.component.js.map