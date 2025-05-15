import { __decorate, __param } from "tslib";
import { Component, Inject } from '@angular/core';
import { MAT_DIALOG_DATA } from '@angular/material/dialog';
let SaveFilterModalComponent = class SaveFilterModalComponent {
    constructor(dialogRef, elementData) {
        this.dialogRef = dialogRef;
        this.elementData = elementData;
        this.element = {
            name: 'Save as',
            visibility: 2,
            valRepresentation: 11,
            edit: { isEditable: true },
            placeholder: 'Enter name',
            fValue: '',
            1240: {
                edit: { isEditable: true },
                visibility: 2,
            },
        };
        this.btnElement = {
            edit: { isEditable: true },
            1240: { edit: { isEditable: true } },
            name: 'Save',
            key: 'saveCurrentFilter',
            disabled: false,
            theme: {
                'font-family': 'poppins',
                '--btn-hover-color': '#F8F9FA',
                '--btn-click-color': '#E9ECEF',
                '--button-disabled-color': 'yellow  ',
            },
            fIcon: 'save',
            valRepresentation: 2,
        };
    }
    modalClose() {
        this.dialogRef.close();
    }
    SaveClicked() {
        console.log('Save clicked...', structuredClone(this.element));
        let obj = {
            action: 'save',
            name: this.element.fValue,
        };
        this.dialogRef.close(obj);
    }
};
SaveFilterModalComponent = __decorate([
    Component({
        selector: 'app-save-filter-modal',
        templateUrl: './save-filter-modal.component.html',
        styleUrls: ['./save-filter-modal.component.scss'],
    }),
    __param(1, Inject(MAT_DIALOG_DATA))
], SaveFilterModalComponent);
export { SaveFilterModalComponent };
//# sourceMappingURL=save-filter-modal.component.js.map