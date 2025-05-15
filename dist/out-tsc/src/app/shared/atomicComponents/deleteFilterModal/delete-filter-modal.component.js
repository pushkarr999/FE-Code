import { __decorate, __param } from "tslib";
import { Component, Inject } from '@angular/core';
import { MAT_DIALOG_DATA } from '@angular/material/dialog';
let DeleteFilterModalComponent = class DeleteFilterModalComponent {
    constructor(dialogRef, router, data, activatedRoute) {
        this.dialogRef = dialogRef;
        this.router = router;
        this.data = data;
        this.activatedRoute = activatedRoute;
        this.removeRelation = false;
        this.btnElement = {
            name: 'Delete',
            key: 'deleteCurrentFilter',
            edit: { isEditable: true },
            '1240': {
                name: 'Delete',
                key: 'deleteCurrentFilter',
                theme: {
                    stroke: 'transparent !important',
                    color: '#F36565',
                    '--button-hover-color': '#F8F9FA',
                    '--button-click-color': '#E9ECEF',
                    '--button-disabled-color': '#000000',
                    'font-family': 'poppins',
                    'font-weight': '400',
                },
                fIcon: 'magicDelete',
                valRepresentation: 2,
            },
        };
    }
    ngOnInit() {
        if (this.data.field && this.data.field == 'removeRelation') {
            this.removeRelation = true;
        }
        this.activatedRouteSubscription = this.activatedRoute.queryParams.subscribe((params) => {
            if (params['collection'] != undefined) {
                this.collection = params['collection'];
                // this.viewMapKey =
            }
        });
    }
    modalClose() {
        this.dialogRef.close();
    }
    ngOnDestroy() {
        this.activatedRouteSubscription.unsubscribe();
    }
    deleteClicked() {
        console.log('Delete clicked...');
        let obj = {
            action: 'delete',
            element: this.data,
        };
        this.dialogRef.close(obj);
    }
};
DeleteFilterModalComponent = __decorate([
    Component({
        selector: 'app-delete-filter-modal',
        templateUrl: './delete-filter-modal.component.html',
        styleUrls: ['./delete-filter-modal.component.scss'],
    }),
    __param(2, Inject(MAT_DIALOG_DATA))
], DeleteFilterModalComponent);
export { DeleteFilterModalComponent };
//# sourceMappingURL=delete-filter-modal.component.js.map