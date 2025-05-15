import { __decorate, __param } from "tslib";
import { Component, Inject, ViewChild } from '@angular/core';
import { MAT_DIALOG_DATA } from '@angular/material/dialog';
let ChangeOrgModalComponent = class ChangeOrgModalComponent {
    constructor(router, backendService, commonService, dialogRef, activatedRoute, route, data) {
        this.router = router;
        this.backendService = backendService;
        this.commonService = commonService;
        this.dialogRef = dialogRef;
        this.activatedRoute = activatedRoute;
        this.route = route;
        this.data = data;
        this.displayedColumns = ['check'];
        this.isLoading = true;
        this.closeButtonPolicy = {
            edit: { isEditable: true },
            '1240': {
                theme: {
                    color: '#6C757D',
                    '--button-background-color': '#EAF1F8',
                    '--button-hover-color': '#DEE2E6',
                    '--button-click-color': '#CED4DA',
                },
                valRepresentation: 2,
                fIcon: 'modalcross',
                name: '',
                visibility: 1,
                edit: { isEditable: true },
                stroke: false,
                white: true,
                elementType: 11,
            },
        };
    }
    ngOnInit() { }
    close() {
        this.dialogRef.close();
    }
};
__decorate([
    ViewChild('searchBar')
], ChangeOrgModalComponent.prototype, "searchBar", void 0);
ChangeOrgModalComponent = __decorate([
    Component({
        selector: 'app-change-org-modal',
        templateUrl: './change-org-modal.component.html',
        styleUrls: ['./change-org-modal.component.scss'],
    }),
    __param(6, Inject(MAT_DIALOG_DATA))
], ChangeOrgModalComponent);
export { ChangeOrgModalComponent };
//# sourceMappingURL=change-org-modal.component.js.map