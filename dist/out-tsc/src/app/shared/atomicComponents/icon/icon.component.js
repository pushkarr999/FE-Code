import { __decorate } from "tslib";
import { Component, Input, ViewChild, } from '@angular/core';
import { MatMenuTrigger } from '@angular/material/menu';
import { isPresent, updateJSON } from 'src/app/utilities/helpers';
let IconComponent = class IconComponent {
    constructor(commonService, router) {
        this.commonService = commonService;
        this.router = router;
        this.resourceId = '';
        this.canvasId = '';
        this.magicModeEnabled = false;
        this.isWidgetRenderer = false;
        this.gridKey = '';
        this.insideTableCard = false;
        this.insideTable = false;
        this.isMenuOpen = false;
        this.menuRowHeight = 0;
    }
    ngOnDestroy() {
        if (this.tableCardAffectedChangesSubscription) {
            this.tableCardAffectedChangesSubscription.unsubscribe();
        }
        this.fullScreenSubscription?.unsubscribe();
    }
    ngOnInit() {
        if (this.router.url.includes('magic=true') &&
            this.commonService.getMagicModeAccess() == true) {
            this.magicModeEnabled = true;
        }
        else {
            this.magicModeEnabled = false;
        }
        this.fullScreenSubscription = this.commonService
            .getFullScreenSubscription()
            .subscribe((value) => {
            this.toggleFullScreen(value);
        });
        if (this.element &&
            this.element['1240'] &&
            this.element['1240'].hasOwnProperty('childs')) {
            for (let childs in this.element['1240']['childs']) {
                if (this.element['1240']['childs'][childs] !== undefined) {
                    let childElement = this.element['1240']['childs'][childs];
                    if (childElement['1240']?.layout !== undefined &&
                        childElement['1240'].isVisible == true)
                        this.menuRowHeight += childElement['1240'].layout?.rows;
                }
            }
        }
        if (this.insideTable) {
            this.tableCardAffectedChangesSubscription = this.commonService
                .getTableCardAffectedChanges()
                .subscribe((table) => {
                console.log('$tableCardAffectedChangesSubscription ', this.element.name, table._id, this.rowId, this.tableId);
                if (table._id == this.tableId) {
                    table.fValue.forEach((row) => {
                        if ((row.idx == this.rowId || row._id == this.rowId) &&
                            isPresent(row?.$affected)) {
                            row?.$affected?.forEach((aff) => {
                                if (aff.key == this.element.key) {
                                    this.element = structuredClone(this.element);
                                    this.element = updateJSON(this.element, aff);
                                    console.log('$VALUS SET ', row, this.element);
                                }
                            });
                        }
                    });
                }
            });
        }
    }
    ngOnChanges(changes) {
        console.log('Changes detected in icon');
    }
    toggleFullScreen(value) {
        if (this.element.edit && this.element.parentGridKey == 'widgetHeader')
            this.element.edit.isEditable = !value;
    }
    get areAnyChildrenVisible() {
        return (this.element['1240'].childs &&
            Object.values(this.element['1240'].childs).some((child) => child['1240'].isVisible == true));
    }
    closeMenu() {
        console.log('Calling closeMenu');
        this.isMenuOpen = !this.isMenuOpen;
    }
    closeMenuTrigger() {
        console.log('closing trigger now');
        if (this.trigger) {
            // this.trigger.closeMenu();
        }
    }
    callCta(element) {
        if (!this.magicModeEnabled &&
            this.element.edit &&
            this.element.edit?.isEditable) {
            this.isMenuOpen = !this.isMenuOpen;
            console.log('In callCta of icon component', this.isMenuOpen);
            if (this.resourceId)
                element.resourceId = this.resourceId;
            this.commonService.callCta(element);
        }
    }
};
__decorate([
    Input()
], IconComponent.prototype, "element", void 0);
__decorate([
    Input()
], IconComponent.prototype, "selected", void 0);
__decorate([
    Input()
], IconComponent.prototype, "resourceId", void 0);
__decorate([
    Input()
], IconComponent.prototype, "canvasId", void 0);
__decorate([
    Input()
], IconComponent.prototype, "magicModeEnabled", void 0);
__decorate([
    Input()
], IconComponent.prototype, "parentPolicy", void 0);
__decorate([
    Input()
], IconComponent.prototype, "isWidgetRenderer", void 0);
__decorate([
    Input()
], IconComponent.prototype, "gridKey", void 0);
__decorate([
    Input()
], IconComponent.prototype, "insideTableCard", void 0);
__decorate([
    Input()
], IconComponent.prototype, "insideTable", void 0);
__decorate([
    Input()
], IconComponent.prototype, "rowId", void 0);
__decorate([
    Input()
], IconComponent.prototype, "tableId", void 0);
__decorate([
    ViewChild('menuIcon')
], IconComponent.prototype, "menuIcon", void 0);
__decorate([
    Input()
], IconComponent.prototype, "isPreview", void 0);
__decorate([
    ViewChild(MatMenuTrigger)
], IconComponent.prototype, "trigger", void 0);
IconComponent = __decorate([
    Component({
        selector: 'app-icon',
        templateUrl: './icon.component.html',
        styleUrls: ['./icon.component.scss'],
    })
], IconComponent);
export { IconComponent };
//# sourceMappingURL=icon.component.js.map