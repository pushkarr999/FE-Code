import { __decorate } from "tslib";
import { Component } from '@angular/core';
import { ToasterComponent } from '../toaster/toaster.component';
import { VAL_REPRESENTATION } from 'src/app/utilities/constants/constants';
import { BAD_REQUEST, CREATED, FORBIDDEN, INTERNAL_SERVER_ERROR, NOT_FOUND, SUCCESSFUL, UNAUTHORIZED, } from 'src/app/utilities/constants/statusCode';
let InviteModalComponent = class InviteModalComponent {
    constructor(router, commonService, backendService, dialogRef, snackbar) {
        this.router = router;
        this.commonService = commonService;
        this.backendService = backendService;
        this.dialogRef = dialogRef;
        this.snackbar = snackbar;
        this.chips = [];
        this.inputValue = '';
        this.emailValid = true;
        this.selectedRole = '';
        this.VAL_REPRESENTATION = VAL_REPRESENTATION;
        this.magicModeEnabled = false;
        this.element = {
            '1240': {
                isVisible: true,
                valRepresentation: 37,
                layout: {
                    x: 0,
                    y: 0,
                    rows: 3,
                    cols: 3,
                },
                theme: {
                    width: '100%',
                },
                visibility: 3,
                valueType: 3,
                fValue: '',
                key: 'rolesDropdownInInviteUser',
                fIcon: 'removeUC',
                relation: {
                    source: 'roles',
                    projectionKey: 'name',
                    queryKey: '_id',
                },
                edit: {
                    isEditable: true,
                },
                'edit.isEditable': true,
                fType: 7,
                placeHolder: 'Select a role',
            },
            visibility: 3,
            valueType: 3,
            fValue: '',
            key: 'rolesDropdownInInviteUser',
            fIcon: 'removeUC',
            relation: {
                source: 'roles',
                projectionKey: 'name',
                queryKey: '_id',
            },
            edit: {
                isEditable: true,
            },
            'edit.isEditable': true,
            fType: 7,
            placeHolder: 'Select a role',
            valueOptions: [],
        };
        this.inviteBtn = {
            edit: { isEditable: true },
            name: 'Invite',
            key: 'invite',
            '1240': {
                name: 'Invite',
                key: 'invite',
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
                isVisible: true,
                valRepresentation: 2,
            },
        };
    }
    ngOnInit() {
        if (this.router.url.includes('magic=true') &&
            this.commonService.getMagicModeAccess() == true) {
            this.magicModeEnabled = true;
        }
        else {
            this.magicModeEnabled = false;
        }
        setTimeout(() => {
            const inputElement = document.getElementById('.input-span');
            inputElement?.focus(); // Focus the input field when the modal opens
        }, 0);
    }
    callAPI() {
        if (this.element.fType == 6 ||
            this.element.fType == 3 ||
            this.element.fType == 8 ||
            this.element.fType == 7) {
            const userCredentials = this.commonService.getUserCredentials();
            const apiInput = {
                orgs_id: userCredentials.orgId,
                users_id: userCredentials.userId,
                roles_id: userCredentials.roleId,
                fields: {},
                // collection: this.element.relation?.source,
                collection: 'roles',
                showHidden: false,
            };
            apiInput.fields['listTable'] = {};
            apiInput.fields['listTable']['_id'] = 1;
            // apiInput.fields['listTable']['query'] = element.relation.expr.replace(
            //   '${dbConfig.source}',
            //   `'${element.dbConfig.source}'`,
            // );
            apiInput.fields['listTable']['name'] = 1;
            this.backendService.readv4(apiInput).subscribe((result) => {
                result.result.data.listTable = result.result.data.listTable.map((item) => {
                    if (item._id && item.name) {
                        return { key: item._id, name: item.name };
                    }
                    else if (item.key && item.name) {
                        return item;
                    }
                    else {
                        return item;
                    }
                });
                this.element.valueOptions = result.result.data.listTable;
                // this.ids = result.result.data.listTable.map((item: { key: any }) => {
                //   return item.key;
                // });
            });
        }
    }
    callDropDownCta(element) { }
    convertToChip(event) {
        const keyboardEvent = event;
        if (keyboardEvent.key === 'Enter') {
            keyboardEvent.preventDefault();
            const emailPattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
            const inputElement = keyboardEvent.target;
            const textValue = inputElement.value.trim();
            // Check if input matches email format
            if (emailPattern.test(textValue)) {
                this.chips.push(textValue);
                this.inputValue = ''; // Clear input after adding valid email
                this.emailValid = true; // Email is valid
                const textareaElement = document.querySelector('.textArea');
                if (textareaElement) {
                    textareaElement.scrollTop = textareaElement.scrollHeight;
                }
            }
            else {
                // Handle invalid email
                this.emailValid = false; // Flag for error style in template
            }
        }
    }
    removeChip(chip) {
        this.chips = this.chips.filter((c) => c !== chip); // Remove chip
    }
    handleChipAdded(newChip) {
        this.chips.push(newChip);
    }
    handleChipRemoved(chip) {
        this.chips = this.chips.filter((c) => c !== chip); // Remove chip from the array
    }
    inviteClicked() {
        //adding chip if invite clicked but not converted to chip
        if (this.inputValue != '') {
            const emailPattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
            // const inputElement = keyboardEvent.target as HTMLInputElement;
            const textValue = this.inputValue.trim();
            // Check if input matches email format
            if (emailPattern.test(textValue)) {
                this.chips.push(textValue);
                this.inputValue = ''; // Clear input after adding valid email
                this.emailValid = true; // Email is valid
                const textareaElement = document.querySelector('.textArea');
                if (textareaElement) {
                    textareaElement.scrollTop = textareaElement.scrollHeight;
                }
            }
            else {
                // Handle invalid email
                this.emailValid = false; // Flag for error style in template
            }
        }
        this.selectedRole = this.element.fValue;
        //   {
        //     "orgs_id": "00000001",
        //     "users_id": "00000001",
        //     "roles_id": "00000001",
        //     "email": "inviter@yopmail.com",
        //     "type": "invitation",
        //     "invites": [
        //         {
        //             "email": "invitee1@yopmail.com",
        //             "orgs_id": "00000002",
        //             "roles_id": "00000003"
        //         },
        //         {
        //             "email": "invitee2@yopmail.com",
        //             "orgs_id": "00000002",
        //             "roles_id": "00000003"
        //         }
        //     ]
        // }
        const userCredentials = this.commonService.getUserCredentials();
        const apiInput = {
            orgs_id: userCredentials.orgId,
            users_id: userCredentials.userId,
            roles_id: userCredentials.roleId,
            email: userCredentials.emailId,
            type: 'invitation',
            invites: this.chips.map((email) => ({
                email: email,
                orgs_id: userCredentials.orgId,
                roles_id: this.selectedRole,
            })),
        };
        if (Object.keys(apiInput.invites).length == 0 || this.selectedRole == '') {
            if (this.selectedRole == '' && Object.keys(apiInput.invites).length > 0) {
                this.snackbar.openFromComponent(ToasterComponent, {
                    duration: 5000,
                    horizontalPosition: 'start',
                    verticalPosition: 'bottom',
                    data: {
                        isError: true,
                        message: 'Please select role',
                        title: 'Error',
                    },
                });
            }
            else if (this.selectedRole != '' &&
                Object.keys(apiInput.invites).length == 0) {
                this.snackbar.openFromComponent(ToasterComponent, {
                    duration: 5000,
                    horizontalPosition: 'start',
                    verticalPosition: 'bottom',
                    data: {
                        isError: true,
                        message: 'Please enter mails',
                        title: 'Error',
                    },
                });
            }
            else {
                this.snackbar.openFromComponent(ToasterComponent, {
                    duration: 5000,
                    horizontalPosition: 'start',
                    verticalPosition: 'bottom',
                    data: {
                        isError: true,
                        message: 'Please enter all information',
                        title: 'Error',
                    },
                });
            }
        }
        else {
            this.backendService.sendLink(apiInput).subscribe((data) => {
                for (let key in data.body.data) {
                    const statuses = data.body.data.map((item) => item.status);
                    const allSuccess = statuses.every((status) => status === SUCCESSFUL || status === CREATED);
                    const allFailure = statuses.every((status) => status === BAD_REQUEST ||
                        status === UNAUTHORIZED ||
                        status === FORBIDDEN ||
                        status === NOT_FOUND ||
                        status === INTERNAL_SERVER_ERROR);
                    const failedCount = statuses.filter((status) => status !== SUCCESSFUL && status !== CREATED).length;
                    const totalCount = data.body.data.length;
                    if (allSuccess) {
                        //logic for all success: Success Toaster and Close the Modal
                        this.snackbar.openFromComponent(ToasterComponent, {
                            duration: 5000,
                            horizontalPosition: 'start',
                            verticalPosition: 'bottom',
                            data: {
                                isSuccess: true,
                                message: 'E-Mails Sent Successfully',
                                title: 'Success!',
                            },
                        });
                        this.close(data);
                        return;
                    }
                    else if (allFailure) {
                        //logic for all fail: Error Toaster and Keep the Modal Opened
                        this.snackbar.openFromComponent(ToasterComponent, {
                            duration: 5000,
                            horizontalPosition: 'start',
                            verticalPosition: 'bottom',
                            data: {
                                isError: true,
                                message: 'Failed to send emails',
                                title: 'Error!',
                            },
                        });
                        return;
                    }
                    else {
                        //logic for partial success: Error Toaster and Close the Modal
                        this.snackbar.openFromComponent(ToasterComponent, {
                            duration: 500000,
                            horizontalPosition: 'start',
                            verticalPosition: 'bottom',
                            data: {
                                isSuccess: true,
                                title: 'Success',
                                message: `${totalCount - failedCount} out of the ${totalCount} emails were sent successfully`,
                            },
                        });
                        this.close(data);
                        return;
                    }
                }
            });
        }
    }
    close(data) {
        this.dialogRef.close(data);
    }
};
InviteModalComponent = __decorate([
    Component({
        selector: 'app-invite-modal',
        templateUrl: './invite-modal.component.html',
        styleUrls: ['./invite-modal.component.scss'],
    })
], InviteModalComponent);
export { InviteModalComponent };
//# sourceMappingURL=invite-modal.component.js.map