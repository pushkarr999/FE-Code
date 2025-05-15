import { __decorate } from "tslib";
import { Component, Input, } from '@angular/core';
import { GridStack, } from 'gridstack';
import { DEFAULT_WIDGET_DIMENSIONS_RESTRICTIONS, VAL_REPRESENTATION, } from 'src/app/utilities/constants/constants';
import { flattenObj, getBifurcatedDataFromField, unflattenObject, } from 'src/app/utilities/helpers';
let CanvasComponent = class CanvasComponent {
    constructor(commonService, backendService, snackBar) {
        this.commonService = commonService;
        this.backendService = backendService;
        this.snackBar = snackBar;
        this.element = {
            name: 'Graphical Component',
        };
        this.isMagicModal = false;
        this.isLoading = false;
        this.DEFAULT_WIDGET_DIMENSIONS_RESTRICTIONS = DEFAULT_WIDGET_DIMENSIONS_RESTRICTIONS;
        this.VISIBLITY_ENUM = {
            0: 'SHOW_ONLY_HEADER',
            1: 'SHOW_ONLY_BODY',
            2: 'SHOW_BOTH_HEADER_AND_BODY',
        };
        this.settingElement = {
            '1240': {
                fValue: 'kebab',
                theme: {
                    width: '16px',
                },
                childs: {
                    addBtn: {
                        valRepresentation: 2,
                        name: 'Add',
                        isVisible: true,
                        1240: {
                            name: 'Add',
                            valRepresentation: 2,
                            isVisible: true,
                            cta: {
                                click: {
                                    type: 0,
                                    detail: {
                                        url: 'addWidgetModalInDetail',
                                    },
                                },
                            },
                            layout: {
                                x: 0,
                                y: 0,
                                rows: 2,
                                cols: 1,
                            },
                        },
                    },
                    editBtn: {
                        valRepresentation: 2,
                        isVisible: true,
                        name: 'Edit',
                        1240: {
                            isVisible: true,
                            valRepresentation: 2,
                            name: 'Edit',
                            layout: {
                                x: 0,
                                y: 2,
                                rows: 2,
                                cols: 1,
                            },
                            cta: {
                                click: {
                                    type: 0,
                                    detail: {
                                        url: 'toggleEditWidgetHeader',
                                    },
                                },
                            },
                        },
                    },
                },
            },
        };
        this.magicModeEnabled = true;
        this.VAL_REPRESENTATION = VAL_REPRESENTATION;
    }
    ngOnInit() {
        this.widgetPolicies = this.commonService.getWidgetPolicies();
        this.ctaSubscription = this.commonService
            .getCtaListener()
            .subscribe((element) => {
            if (element.cta) {
                if (element.cta['click']?.type == 0) {
                    this.ctaFunctionCaller(element);
                }
            }
        });
        this.fullScreenSubscription = this.commonService
            .getFullScreenSubscription()
            .subscribe((value) => {
            if (value) {
                this.grid.disable();
                this.commonService.setCanvasState(this.toggleElement.key, false);
            }
        });
        this.addWidgetListener = this.commonService
            .getAddWidgetListener()
            .subscribe((addWidget) => {
            const keys = Object.keys(addWidget);
            keys.forEach((key) => {
                if (this.element.childs)
                    this.element.childs[key + Math.random() * 1000] = addWidget[key];
            });
        });
    }
    ngOnDestroy() {
        this.addWidgetListener?.unsubscribe();
        this.ctaSubscription?.unsubscribe();
        if (this.grid)
            this.grid.destroy();
        this.fullScreenSubscription?.unsubscribe();
        // this.commonService.setCanvasState(
        //   this.element.key as string,
        //   false,
        // );
    }
    ngAfterViewInit() {
        this.initializeGridStack();
    }
    onSubmit() { }
    getObjectValues(obj) {
        // return policy as array
        if (obj != undefined)
            return Object.values(obj);
        else
            return [];
    }
    initializeGridStack() {
        console.log('initializeGridStack in canvas ');
        if (this.element.key !== undefined) {
            let element = document.getElementById(this.element.key);
            if (element) {
                if (this.grid) {
                    this.grid.destroy(false); // Destroy the existing GridStack instance to reinitialize
                }
                const isEditable = this.commonService.getCanvasState(this.element.key);
                let policyKeys = Object.keys(this.element.childs || {});
                this.rowOptions = {
                    animate: false,
                    handle: '.drag',
                    disableDrag: false,
                    disableResize: false,
                    staticGrid: false,
                    cellHeight: 48,
                    margin: '10px',
                    minRow: 0,
                    maxRow: 100,
                    float: true,
                    alwaysShowResizeHandle: true,
                    acceptWidgets: function (el) {
                        let id = el.getAttribute('id') || '0';
                        return (id == 'newFields' || id == 'components' || id == 'existingField');
                    },
                    draggable: {
                        handle: '.drag',
                        scroll: true,
                    },
                    resizable: {
                        handles: 'se',
                    },
                };
                this.grid = GridStack.init(this.rowOptions, element);
                this.grid.disable();
                this.grid.column(12, 'none');
                this.toggleEditWidget({
                    fValue: isEditable,
                });
                this.gridstackEventListener();
                this.gridInitialized = true;
                this.commonService.setGridInitialized(this.element.parentGridKey);
            }
        }
    }
    gridstackEventListener() {
        this.grid.on('change', (event, items) => {
            console.log('These are change event');
            // window.dispatchEvent(new Event('resize'));
            let changedItems = {};
            items?.forEach((item) => {
                let node = item.el?.gridstackNode || {}; // {x, y, width, height, id, ....}
                let contentElement = item.el?.querySelector('.grid-stack-content');
                let id = contentElement
                    ? contentElement.id.substring(0, 8)
                    : '';
                changedItems[id] = node;
            });
            this.canvasFieldChanged(changedItems);
        });
    }
    canvasFieldChanged(changedItem) {
        let changedKeys = Object.keys(changedItem);
        let changedData = [];
        console.log('These are the changed keys', changedKeys);
        changedKeys.forEach((key) => {
            this.commonService.setWidgetResized(key);
            if (this.element.childs !== undefined &&
                this.element.childs[key] !== undefined) {
                let fields = {};
                let fieldViews = {};
                let extra = {};
                getBifurcatedDataFromField(flattenObj(this.element.childs[key]), fields, fieldViews, extra);
                fieldViews = unflattenObject(fieldViews);
                if (fieldViews['1240'].layout !== undefined) {
                    fieldViews['1240'].layout.x = changedItem[key].x;
                    fieldViews['1240'].layout.y = changedItem[key].y;
                    fieldViews['1240'].layout.rows = changedItem[key].h;
                    fieldViews['1240'].layout.cols = changedItem[key].w;
                }
                if (this.element.childs[key].fieldviews_id != undefined) {
                    changedData.push({
                        view: { ...fieldViews },
                        _id: this.element.childs[key].fieldviews_id,
                    });
                }
            }
        });
        if (changedData.length > 0) {
            const userCredentials = this.commonService.getUserCredentials();
            const fieldViewData = {
                orgs_id: userCredentials.orgId,
                users_id: userCredentials.userId,
                action: 1,
                roles_id: userCredentials.roleId,
                data: changedData,
                collection: 'fieldviews',
            };
            this.commonService.setDashboardFieldviews(changedData);
            // this.commonService.setGraphicData({ isLoading: true, data: null });
            // this.backendService.updateAPI(fieldViewData).subscribe(
            //   (fieldViewResult: any) => {
            //     let apiResponse = returnAPIStatus(fieldViewResult.data);
            //     if (apiResponse.success) {
            //       this.snackBar.openFromComponent(
            //         ToasterComponent,
            //         showAPIStatus(
            //           fieldViewResult.data || [{ isSuccess: true }],
            //           'Widget updated successfully',
            //           'Update',
            //         ),
            //       );
            //       this.commonService.setGraphicData({ isLoading: false, data: null });
            //       // this.onAddContainerItems(mainChangedItem)
            //     } else {
            //       this.commonService.setMagicModeLoaderListener(false);
            //       this.snackBar.openFromComponent(
            //         ToasterComponent,
            //         showAPIStatus(
            //           [],
            //           fieldViewResult.data[apiResponse.failedIndex || 0].message,
            //           'Update',
            //         ),
            //       );
            //     }
            //   },
            //   (error: any) => {
            //     this.commonService.setMagicModeLoaderListener(false);
            //     this.snackBar.openFromComponent(
            //       ToasterComponent,
            //       showAPIStatus(
            //         [],
            //         'Failed to add widget. Please try again.',
            //         'Update',
            //       ),
            //     );
            //   },
            // );
        }
    }
    ctaFunctionCaller(element) {
        if (element.cta) {
            if (element.cta['click'].detail?.url) {
                const functionName = element.cta['click'].detail?.url;
                switch (functionName) {
                    case 'toggleEditWidgetHeader':
                        this.toggleEditWidgetHeader(element);
                        break;
                    case 'toggleEditWidget':
                        this.toggleEditWidget(element);
                        break;
                }
            }
        }
    }
    toggleEditWidgetHeader(element) {
        this.grid.enable();
    }
    toggleEditWidget(toggleElement) {
        console.log('$toggleOnInit ', toggleElement);
        this.toggleElement = toggleElement;
        if (toggleElement.fValue) {
            this.grid.enable();
        }
        else {
            this.grid.disable();
        }
        this.commonService.setCanvasState(this.element.key, toggleElement.fValue);
    }
    trackByFieldViewId(index, item) {
        // Assuming each item has a unique fieldviews_id or key
        return item.fieldviews_id;
    }
};
__decorate([
    Input()
], CanvasComponent.prototype, "element", void 0);
__decorate([
    Input()
], CanvasComponent.prototype, "isMagicModal", void 0);
CanvasComponent = __decorate([
    Component({
        selector: 'app-canvas',
        templateUrl: './canvas.component.html',
        styleUrls: ['./canvas.component.scss'],
    })
], CanvasComponent);
export { CanvasComponent };
//# sourceMappingURL=canvas.component.js.map