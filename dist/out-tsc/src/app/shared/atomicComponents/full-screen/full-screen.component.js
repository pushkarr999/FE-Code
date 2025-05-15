import { __decorate, __param } from "tslib";
import { DOCUMENT } from '@angular/common';
import { Component, Inject, HostListener } from '@angular/core';
import { MAT_DIALOG_DATA } from '@angular/material/dialog';
let FullScreenComponent = class FullScreenComponent {
    constructor(dialogRef, dialogData, document) {
        this.dialogRef = dialogRef;
        this.dialogData = dialogData;
        this.document = document;
    }
    ngOnInit() {
        console.log('Getting dialogData ', this.dialogData);
        this.widgetCardFields = this.dialogData.widgetCardFields;
        this.dashBoardViewMap = structuredClone(this.dialogData.dashboardViewMap);
        this.viewMap = this.dialogData.viewMap;
        this.gridOptions = this.dialogData.gridOptions;
        this.isEmpty = this.dialogData.isEmpty;
        Object.keys(this.dashBoardViewMap.view.body).forEach((bodyId) => {
            if (this.dashBoardViewMap.view.body[bodyId].key === 'canvas') {
                this.dashBoardViewMap.view.body[bodyId].key =
                    `${this.dashBoardViewMap.view.body[bodyId].key}fullScreen`;
                if (this.dashBoardViewMap.view.body[bodyId].childs) {
                    Object.keys(this.dashBoardViewMap.view.body[bodyId].childs).forEach((bodyChildId) => {
                        this.dashBoardViewMap.view.body[bodyId]['childs'][bodyChildId].key =
                            `${this.dashBoardViewMap.view.body[bodyId]['childs'][bodyChildId].key}fullScreen`;
                    });
                }
            }
        });
    }
    ngOnDestory() {
        console.log('Calling ngOnDestory in fullScreen');
    }
    onEsc(event) {
        this.destroyDialog();
    }
    destroyDialog() {
        this.dialogRef.close(); // Close the dialog
    }
};
__decorate([
    HostListener('document:keydown.escape', ['$event'])
], FullScreenComponent.prototype, "onEsc", null);
FullScreenComponent = __decorate([
    Component({
        selector: 'app-full-screen',
        templateUrl: './full-screen.component.html',
        styleUrls: ['./full-screen.component.scss'],
    }),
    __param(1, Inject(MAT_DIALOG_DATA)),
    __param(2, Inject(DOCUMENT))
], FullScreenComponent);
export { FullScreenComponent };
//# sourceMappingURL=full-screen.component.js.map