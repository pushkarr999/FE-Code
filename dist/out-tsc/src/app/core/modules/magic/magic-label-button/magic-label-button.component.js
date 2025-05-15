import { __decorate } from "tslib";
import { Component, Input, } from '@angular/core';
import { ValOptionsComponent } from 'src/app/shared/atomicComponents/valOptions/valOptions.component';
let MagicLabelButtonComponent = class MagicLabelButtonComponent {
    constructor(dialog, commonService) {
        this.dialog = dialog;
        this.commonService = commonService;
        this.valOptions = [];
    }
    ngOnInit() {
        if (this.selectedElement == undefined) {
            this.selectedElement = this.element;
        }
        this.valOptions = structuredClone(this.selectedElement.valueOptions || []);
    }
    ngOnChanges(changes) {
        // console.log();
        this.valOptions = structuredClone(this.selectedElement.valueOptions || []);
    }
    ngOnDestroy() {
        if (this.newDataSubscription) {
            this.newDataSubscription.unsubscribe();
        }
    }
    openValOptions(valOptions) {
        let action = 'edit';
        //if it is a boolean type and valOptions are empty then insert manually
        if (this.selectedElement.valueType == 0 && valOptions.length == 0) {
            valOptions = [
                { key: true, label: 'True' },
                { key: false, label: 'False' },
            ];
        }
        this.dialog.open(ValOptionsComponent, {
            height: '41.3rem',
            width: '20rem',
            data: {
                action,
                valOptions,
                apiData: {
                    _id: this.selectedElement._id,
                    fieldKey: 'valueOptions',
                    collectionKey: 'fields',
                },
                valueType: this.selectedElement.valueType,
                title: this.selectedElement.name,
            },
        });
    }
    onClickAction() {
        if (this.selectedElement.fType == 4 ||
            this.selectedElement.fType == 0 ||
            this.selectedElement.fType == 16) {
            this.newDataSubscription = this.commonService
                .getCodeUpdate()
                .subscribe((newCode) => {
                if (newCode != undefined) {
                    //formatting
                    const updatedArray = newCode.map((item) => {
                        return {
                            label: item.label,
                            key: item.key,
                        };
                    });
                    // this.selectedElement.valueOptions = updatedArray;
                    this.element.fValue = updatedArray;
                    this.valOptions = updatedArray;
                    this.newDataSubscription && this.newDataSubscription.unsubscribe();
                }
            });
            this.openValOptions(this.valOptions);
        }
    }
};
__decorate([
    Input()
], MagicLabelButtonComponent.prototype, "element", void 0);
__decorate([
    Input()
], MagicLabelButtonComponent.prototype, "selectedElement", void 0);
MagicLabelButtonComponent = __decorate([
    Component({
        selector: 'app-magic-label-button',
        templateUrl: './magic-label-button.component.html',
        styleUrls: ['./magic-label-button.component.scss'],
    })
], MagicLabelButtonComponent);
export { MagicLabelButtonComponent };
//# sourceMappingURL=magic-label-button.component.js.map