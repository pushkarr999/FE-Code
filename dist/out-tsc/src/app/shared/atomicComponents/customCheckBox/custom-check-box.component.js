import { __decorate } from "tslib";
import { Component, Input, ViewEncapsulation, } from '@angular/core';
import { DeleteFilterModalComponent } from '../deleteFilterModal/delete-filter-modal.component';
import { VISIBILITY_ENUM } from 'src/app/utilities/constants/constants';
let CustomCheckBoxComponent = class CustomCheckBoxComponent {
    constructor(commonService, backendService, route, dialog) {
        this.commonService = commonService;
        this.backendService = backendService;
        this.route = route;
        this.dialog = dialog;
        this.VISIBILITY_ENUM = VISIBILITY_ENUM;
        // @Input() isMagicModeEnabled!: boolean;
        this.isMagicModeEnabled = false;
    }
    ngOnDestroy() {
        if (this.magicModeToggleSubscription)
            this.magicModeToggleSubscription.unsubscribe();
    }
    // sectionKey = this.section.key;
    ngOnInit() {
        this.completeElement.fValue = false;
        this.route.queryParams.subscribe((params) => {
            if (params['magic'] != undefined &&
                params['magic'] == 'true' &&
                this.commonService.getMagicModeAccess() == true) {
                this.isMagicModeEnabled = true;
            }
            else {
                this.isMagicModeEnabled = false;
            }
        });
        this.magicModeToggleSubscription = this.commonService
            .getMagicModeToggle()
            .subscribe((element) => {
            if (typeof element['isMagicEnabled'] == 'boolean') {
                this.isMagicModeEnabled = element['isMagicEnabled'];
            }
        });
    }
    selectedElement(event) {
        if (this.isMagicModeEnabled ||
            (!this.isMagicModeEnabled &&
                this.completeElement.edit &&
                !this.completeElement.edit?.isEditable)) {
            return true;
        }
        if (event.target) {
            this.completeElement.fValue =
                event.target.checked || !this.completeElement.fValue;
        }
        let obj = {
            element: this.completeElement,
            sectionKey: this.section.key,
        };
        this.commonService.updateCheckBoxListener(obj);
        return true;
    }
    deleteClicked() {
        if (!this.isMagicModeEnabled) {
            const deleteDialog = this.dialog.open(DeleteFilterModalComponent, {
                height: '10rem',
                width: '25rem',
                data: this.completeElement,
            });
            deleteDialog.afterClosed().subscribe((result) => {
                if (!!result && result.action === 'delete') {
                    this.commonService.updateDeleteFilterListener(result.element);
                }
            });
        }
    }
};
__decorate([
    Input()
], CustomCheckBoxComponent.prototype, "element", void 0);
__decorate([
    Input()
], CustomCheckBoxComponent.prototype, "completeElement", void 0);
__decorate([
    Input()
], CustomCheckBoxComponent.prototype, "section", void 0);
CustomCheckBoxComponent = __decorate([
    Component({
        selector: 'app-custom-check-box',
        templateUrl: './custom-check-box.component.html',
        styleUrls: ['./custom-check-box.component.scss'],
        encapsulation: ViewEncapsulation.None,
    })
], CustomCheckBoxComponent);
export { CustomCheckBoxComponent };
//# sourceMappingURL=custom-check-box.component.js.map