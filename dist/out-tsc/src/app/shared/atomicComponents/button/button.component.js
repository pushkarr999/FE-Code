import { __decorate } from "tslib";
import { Component, EventEmitter, Input, Output, ViewChild, } from '@angular/core';
import { MatMenuTrigger } from '@angular/material/menu';
import { AFFECTED_ACTION, ELEMENT_TYPES, VAL_REPRESENTATION, } from 'src/app/utilities/constants/constants';
import { isNotPresent, isPresent, updateJSON } from 'src/app/utilities/helpers';
let ButtonComponent = class ButtonComponent {
    constructor(commonService, router, overlayContainer, renderer, activatedRoute) {
        this.commonService = commonService;
        this.router = router;
        this.overlayContainer = overlayContainer;
        this.renderer = renderer;
        this.activatedRoute = activatedRoute;
        this.insideAccordion = false;
        this.insideForm = false;
        this.resourceId = '';
        this.canvasId = '';
        this.insideTableCard = false;
        this.insideTable = false;
        this.tooltipText = '';
        this.submitEmitter = new EventEmitter();
        this.clickEmitter = new EventEmitter();
        this.isMenuOpen = false;
        this.isLinkActive = false;
        this.isMagicMode = false;
        this.isLoading = false;
        this.VAL_REPRESENTATION = VAL_REPRESENTATION;
        this.ELEMENT_TYPES = ELEMENT_TYPES;
        this.elementType = -1;
    }
    ngOnInit() {
        this.elementType = this.element?.['1240']?.elementType || -1;
        this.activatedRouteSubscription = this.activatedRoute.queryParams.subscribe((params) => {
            if (params['magic'] != 'undefined' &&
                params['magic'] == 'true' &&
                this.commonService.getMagicModeAccess() == true)
                this.isMagicMode = true;
            else {
                this.isMagicMode = false;
            }
        });
        if (this.insideTable) {
            this.element = structuredClone(this.element);
            this.tableCardAffectedChangesSubscription = this.commonService
                .getTableCardAffectedChanges()
                .subscribe((table) => {
                console.log('$tableCardAffectedChangesSubscription ', this.element.name, table._id, this.rowId, this.tableId);
                // if (this.rowId == '00000034') this.element['1240'].isVisible = false;
                if (table._id == this.tableId) {
                    table.fValue.forEach((row) => {
                        if ((row.idx == this.rowId || row._id == this.rowId) &&
                            isPresent(row?.$affected)) {
                            row?.$affected?.forEach((aff) => {
                                if (aff.key == this.element.key) {
                                    this.element = structuredClone(this.element);
                                    this.element = updateJSON(this.element, aff);
                                    // this.element = {};
                                    console.log('$VALUS SETBUTTOn ', row, structuredClone(this.element), document.getElementById('00057184'));
                                }
                            });
                        }
                    });
                }
            });
        }
    }
    ngOnChanges(changes) {
        // console.log('buttonchanges', changes, this.element.key);
    }
    ngOnDestroy() {
        this.activatedRouteSubscription?.unsubscribe();
        this.tableCardAffectedChangesSubscription?.unsubscribe();
    }
    callCta(item, event, type) {
        console.log('caaliing cta');
        if (!this.isLoading) {
            this.isMenuOpen = !this.isMenuOpen;
            this.clickEmitter.emit(event);
            if (type === 'menu') {
                this.commonService.setMenuOpen(true, this.menuTrigger);
                const overlayPane = document.querySelector('.cdk-overlay-pane .mat-mdc-menu-panel');
                if (overlayPane) {
                    overlayPane.style.marginTop = '8px';
                }
            }
            else {
                const menuOpen = this.commonService.getMenuOpen();
                if (menuOpen.open && menuOpen.matMenuTrigger) {
                    menuOpen.matMenuTrigger.closeMenu();
                    this.commonService.setMenuOpen(false, null);
                }
            }
            console.log('$calling cta ', this.resourceId, item);
            if (item?.edit &&
                item.edit?.isEditable &&
                item.cta !== undefined &&
                item.cta['click'] != undefined &&
                item.cta['click']?.detail?.data?.params != undefined &&
                this.resourceId) {
                item.cta['click'].detail.data.params.resourceId = this.resourceId;
            }
            if (item?.edit &&
                item.edit?.isEditable &&
                item.cta !== undefined &&
                item.cta['click'] != undefined &&
                item.cta['click'].detail.url == 'closeMagic') {
                this.commonService.callCta(item);
            }
            else if (item?.edit &&
                item.edit?.isEditable &&
                item.cta !== undefined &&
                item.cta['click'] != undefined &&
                item.cta['click'].type == 1) {
                if (this.resourceId != '') {
                    item.cta['click'].detail.url = this.resourceId;
                    item.cta['click'].detail.data.params.resourceId = this.resourceId;
                    this.commonService.callCta(item);
                }
                else {
                    if (!isNotPresent(item.cta)) {
                        this.commonService.callCta(item);
                    }
                    this.submitEmitter.emit();
                }
            }
            //! ADDED ELSE IF IN PLACE OF IF IT WAS CAUSING
            else if (item?.edit &&
                item.edit?.isEditable &&
                item.cta !== undefined &&
                item.cta['click'] != undefined &&
                item.cta['click'].detail.url == 'removeWidget') {
                if (this.matMenuElement) {
                    this.matMenuElement.closeMenu();
                }
                item['resourceId'] = this.resourceId;
                item['canvasId'] = this.canvasId;
                this.commonService.callCta(item);
            }
            else if (item?.edit &&
                item.edit?.isEditable &&
                item.cta !== undefined &&
                item.cta['click'] != undefined &&
                item.cta['click'].detail.url == 'addWidgetModalInDetail') {
                item['resourceId'] = this.resourceId;
                this.commonService.callCta(item);
            }
            else if (item?.edit &&
                item.edit?.isEditable &&
                item.cta !== undefined &&
                item.cta['click'] != undefined &&
                item.cta['click'].detail.url == 'download') {
                item['resourceId'] = this.resourceId;
                this.commonService.callCta(item);
            }
            else {
                if (this.matMenuElement) {
                    this.matMenuElement.closeMenu();
                }
                if (!isNotPresent(item?.cta)) {
                    this.commonService.callCta(item);
                }
                if (!this.insideForm)
                    this.submitEmitter.emit();
            }
            if (item?.affectee) {
                for (let aff of item?.affectee) {
                    if (!!aff &&
                        !!aff.action &&
                        aff.action.includes(AFFECTED_ACTION['onClick'])) {
                        this.commonService.setApplyAffectee(aff);
                    }
                }
            }
        }
        // setTimeout(() => {
        //   this.isLoading = !this.isLoading;
        // }, 3000);
    }
    setContainerStyle($event) { }
    closeMenu() {
        this.isMenuOpen = !this.isMenuOpen;
    }
    isEditable() {
        return (this.element.edit && !this.element.edit.isEditable);
    }
    ngAfterViewInit() {
        //for overflow
        setTimeout(() => {
            if (this.labelContent?.nativeElement?.scrollWidth >
                this.labelContent?.nativeElement?.clientWidth ||
                this.labelContent?.nativeElement?.scrollWidth >
                    this.labelContent?.nativeElement?.offsetWidth) {
                this.tooltipText = this.element.name;
            }
            else {
                this.tooltipText = undefined;
            }
        }, 1000);
    }
};
__decorate([
    Input()
], ButtonComponent.prototype, "element", void 0);
__decorate([
    Input()
], ButtonComponent.prototype, "insideAccordion", void 0);
__decorate([
    Input()
], ButtonComponent.prototype, "insideForm", void 0);
__decorate([
    Input()
], ButtonComponent.prototype, "resourceId", void 0);
__decorate([
    Input()
], ButtonComponent.prototype, "canvasId", void 0);
__decorate([
    Input()
], ButtonComponent.prototype, "matMenuElement", void 0);
__decorate([
    Input()
], ButtonComponent.prototype, "insideTableCard", void 0);
__decorate([
    Input()
], ButtonComponent.prototype, "insideTable", void 0);
__decorate([
    Input()
], ButtonComponent.prototype, "rowId", void 0);
__decorate([
    Input()
], ButtonComponent.prototype, "tableId", void 0);
__decorate([
    ViewChild('labelContent')
], ButtonComponent.prototype, "labelContent", void 0);
__decorate([
    Output()
], ButtonComponent.prototype, "submitEmitter", void 0);
__decorate([
    Output()
], ButtonComponent.prototype, "clickEmitter", void 0);
__decorate([
    ViewChild(MatMenuTrigger)
], ButtonComponent.prototype, "menuTrigger", void 0);
ButtonComponent = __decorate([
    Component({
        selector: 'app-button',
        templateUrl: './button.component.html',
        styleUrls: ['./button.component.scss'],
    })
], ButtonComponent);
export { ButtonComponent };
//# sourceMappingURL=button.component.js.map