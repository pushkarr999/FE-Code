import { __decorate, __param } from "tslib";
import { Component, Inject } from '@angular/core';
import { MAT_SNACK_BAR_DATA, } from '@angular/material/snack-bar';
let ToasterComponent = class ToasterComponent {
    constructor(data, snackBarRef) {
        this.data = data;
        this.snackBarRef = snackBarRef;
    }
    ngOnInit() {
        if (this.data?.textElipsis) {
            if (this.data.title.length > 30) {
                this.data.title = this.data.title.slice(0, 30) + '...';
            }
            if (this.data.message) {
                if (this.data.message.length > 160) {
                    this.data.message = this.data.message.slice(0, 160) + '...';
                }
            }
        }
    }
    closeToaster() {
        if (this.snackBarRef) {
            this.snackBarRef.dismiss();
        }
    }
    //! GIVE PROPER ICONS
    getCloseIcon() {
        let icon = 'modalcross';
        if (this.data.source == 'valOptions') {
            icon = 'modalcross';
        }
        return icon;
    }
    getIcon() {
        let icon = 'tick';
        if (this.data.isError) {
            icon = 'error';
        }
        else if (this.data.isInfo) {
            icon = 'info';
        }
        else if (this.data.isWarn) {
            icon = 'warn';
        }
        return icon;
    }
};
ToasterComponent = __decorate([
    Component({
        selector: 'app-toaster',
        templateUrl: './toaster.component.html',
        styleUrls: ['./toaster.component.scss'],
    }),
    __param(0, Inject(MAT_SNACK_BAR_DATA))
], ToasterComponent);
export { ToasterComponent };
//# sourceMappingURL=toaster.component.js.map