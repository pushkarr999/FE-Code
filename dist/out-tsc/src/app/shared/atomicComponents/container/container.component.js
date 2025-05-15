import { __decorate } from "tslib";
import { fixLayoutWithScreenSize, flattenObj, getBifurcatedDataFromField, getKeysFromViewMap, getObjectKeys, insertFieldViewsIntoScreenSize, insertIntoViewMap, isNotPresent, isPresent, newGETFormat, removeFromViewMap, returnAPIStatus, showAPIStatus, unflattenObject, } from '../../../utilities/helpers';
import { Component, Input } from '@angular/core';
import { ALLOWED_PLACEHOLDER, CONTAINER_FIELDS, GRID_TYPES, NEW_COMPONENT_DATA, NEW_FIELDS_DATA, NOT_ALLOWED_PLACEHOLDER, REV_VAL_REPRESENTATION, VAL_REPRESENTATION, VISIBILITY_ENUM, rowsBasedOnValRepresentation, } from 'src/app/utilities/constants/constants';
import { ToasterComponent } from '../toaster/toaster.component';
import { debounceTime, filter } from 'rxjs';
import { GridStack, } from 'gridstack';
import { RelatedModalComponent } from '../relatedModal/relatedModal.component';
import { NewFieldModalComponent } from '../new-field-modal/new-field-modal.component';
import { AddRecourceModalComponent } from '../addResourceModal/add-resource-modal.component';
let ContainerComponent = class ContainerComponent {
    constructor(commonService, backendService, snackBar, renderer, activatedRoute, route, dialog) {
        this.commonService = commonService;
        this.backendService = backendService;
        this.snackBar = snackBar;
        this.renderer = renderer;
        this.activatedRoute = activatedRoute;
        this.route = route;
        this.dialog = dialog;
        this.inMagicModal = false;
        this.child = {};
        this.VAL_REPRESENTATION = VAL_REPRESENTATION;
        this.gridInitialized = false;
        this.onMouseOverToggle = false;
        this.totalFormUpdates = 0;
        this.totalFormUpdatesAfterDelete = 0;
        this.listeningGridEvents = false;
        this.numberOfFormsVisible = 0;
        this.containerFieldChangeDueToIncorrectDrop = false;
        this.containerFieldChangeDueToDrop = false;
        this.containerFieldChangeDueMagicModeToggle = false;
        this.containerFieldChangeDueToDelete = false;
        this.containerFieldChangeDueToReorder = false;
        this.rowOptions = {
            animate: false,
            handle: '.drag',
            disableDrag: true,
            disableResize: true,
            cellHeight: 24,
            staticGrid: true,
            float: false,
            minRow: 10,
            acceptWidgets: function (el) {
                let id = el.getAttribute('id') || '0';
                return id == 'newFields' || id == 'components' || id == 'existingField';
            },
            draggable: {
                handle: '.drag',
                scroll: true,
            },
            //resizable: {
            // handles: 'e, se, s, sw, w',
            //},
        };
        this.isTableCardDragged = false;
        this.developerMode = false;
        this.formsInit = 0;
        this.eventHandlers = new Map();
    }
    initializeGridStack() {
        let element = document.getElementById(this.element.key);
        const selectedElement = this.commonService.getSelectedElementKey();
        console.log('This is the gridstack', selectedElement);
        if (this.gridKey == selectedElement.gridKey && this.magicModeEnabled) {
            this.commonService.handleSelect({
                field: this.child[selectedElement.key],
                action: 'edit',
                parentGrid: 'container',
            });
            this.commonService.setSelectedElementKey(selectedElement);
            const element = document.getElementById(selectedElement.key + this.gridKey + 'container');
            // this.commonService.setMagicModeLoaderListener(true);
            if (element !== undefined)
                this.renderer.setStyle(element, 'border', '1px solid #30D5C8');
        }
        if (element) {
            if (this.grid) {
                this.grid.destroy(false); // Destroy the existing GridStack instance to reinitialize
            }
            this.rowOptions = {
                animate: false,
                handle: '.drag',
                staticGrid: false,
                disableDrag: this.magicModeEnabled && !this.inMagicModal ? false : true,
                disableResize: true,
                cellHeight: 24,
                minRow: 6,
                float: false,
                acceptWidgets: function (el) {
                    let id = el.getAttribute('id') || '0';
                    let contentElement = el.querySelector('.grid-stack-content');
                    let gridId = contentElement ? contentElement.id : '';
                    return ((id == 'components' && gridId != '1') ||
                        id == 'newFields' ||
                        id == 'existingField');
                },
                draggable: {
                    handle: '.drag',
                    scroll: true,
                },
                //resizable: {
                // handles: 'e, se, s, sw, w',
                //},
            };
            this.grid = GridStack.init(this.rowOptions, element);
            this.grid.column(2, 'none');
            this.containerWidgets = this.grid.getGridItems();
            this.gridInitialized = true;
            this.gridstackEventListeners();
            // if (!this.magicModeEnabled) this.updateGridItems();
            //   }, 1000);
            // }
            // this.applyCustomColumnStyles(60);
        }
    }
    ngOnInit() {
        //calculates number of forms for loader stopping
        if (this.element.childs == undefined) {
            this.element.childs = {};
        }
        let childValues = Object.values(this.element.childs);
        childValues.forEach((child) => {
            // console.log('This is the childs', child);
            let isValidForm = true;
            if (child.access_view != undefined && child.access_view == false) {
                isValidForm = false;
            }
            if (child['1240']?.isVisible != undefined &&
                child['1240']?.isVisible == false) {
                isValidForm = false;
            }
            if (child['1240'].valRepresentation !=
                REV_VAL_REPRESENTATION['FORM_BUILDER'] &&
                child['1240'].valRepresentation !=
                    REV_VAL_REPRESENTATION['TABLE_CARD'] &&
                child['1240'].valRepresentation != REV_VAL_REPRESENTATION['ROLE_TABLE']) {
                isValidForm = false;
            }
            if (isValidForm) {
                this.numberOfFormsVisible += 1;
            }
        });
        //calculate number of childs to build the no data state
        this.commonService.setGridInitialized('containerInit');
        if (this.element['1240'].childs !== undefined &&
            this.element['1240'].childs !== null) {
            this.numberOfChilds = Object.keys(this.element['1240'].childs).length;
        }
        else {
            this.numberOfChilds = 0;
        }
        //if there are no forms already everything is init
        if (this.numberOfChilds == 0) {
            this.commonService.setGridInitialized('container');
        }
        this.containerFieldChangeDueMagicModeToggle = false;
        // if (this.element.childs !== undefined)
        //   this.element = this.element.childs['1240'];
        // ! SOFT_CODE THIS LATER
        this.activatedRouteSubscription = this.activatedRoute.queryParams.subscribe((params) => {
            if (params['collection'] != undefined) {
                this.collection = params['collection'];
            }
            if (params['tabId'] != undefined) {
                this.tabId = params['tabId'];
            }
        });
        this.child = this.element['1240'].childs || this.element.childs || {};
        this.formDropSubscription = this.commonService
            .getHandleFormDrop()
            .subscribe((formKey) => {
            this.updateContainerOnFormDrop(formKey);
        });
        this.formDeleteSubscription = this.commonService
            .getHandleFormDelete()
            .subscribe((formKey) => {
            this.updateContainerOnFormDelete(formKey);
        });
        // this.magicModeEnabled = this.commonService.getMagicMode();
        if (this.route.url.includes('magic=true') &&
            this.commonService.getMagicModeAccess() == true) {
            this.magicModeEnabled = true;
        }
        else {
            this.magicModeEnabled = false;
        }
        this.magicModeToggleSubscription = this.commonService
            .getMagicModeToggle()
            .subscribe((element) => {
            if (typeof element['isMagicEnabled'] == 'boolean')
                this.magicModeEnabled = element['isMagicEnabled'];
            // this.updateGridItems();
            if (this.magicModeEnabled && !this.inMagicModal) {
                this.gridstackEventListeners();
            }
            else {
                this.gridstackBlockEventListeners();
                //remove borders if any
                let preSelectedElement = this.commonService.getSelectedElementKey();
                if (preSelectedElement.key !== '' &&
                    preSelectedElement.grid == GRID_TYPES[4] &&
                    this.element !== undefined) {
                    const element = document.getElementById(preSelectedElement.key + this.gridKey + 'container');
                    if (element !== undefined && element !== null)
                        this.renderer.setStyle(element, 'border', 'none');
                }
            }
        });
        // this.magicModeEnabled = this.commonService.getMagicMode();
        // this.setGridsterOptions();
        //This listener is for editing field and fieldView of selected element
        this.selectedSubscription = this.commonService
            .getSelectedElement()
            .pipe(filter((elementKey) => {
            const preSelectedElement = this.commonService.getSelectedElementKey();
            const isMatchingKey = elementKey.gridKey === this.gridKey ||
                this.child[preSelectedElement.key] !== undefined;
            return isMatchingKey; // Return true or false based on the condition
        }))
            .subscribe((elementKey) => {
            const preSelectedElement = this.commonService.getSelectedElementKey();
            if (this.magicModeEnabled &&
                elementKey.grid == GRID_TYPES[4] &&
                preSelectedElement.key !== elementKey.key &&
                elementKey.gridKey == this.gridKey &&
                this.child[elementKey.key] !== undefined) {
                this.commonService.handleSelect({
                    field: this.child[elementKey.key],
                    action: 'edit',
                    parentGrid: 'container',
                });
                setTimeout(() => {
                    this.commonService.setSelectedElementKey(elementKey);
                }, 100);
                const element = document.getElementById(elementKey.key + this.gridKey + 'container');
                // this.commonService.setMagicModeLoaderListener(true);
                if (element !== undefined)
                    this.renderer.setStyle(element, 'border', '1px solid #30D5C8');
            }
            if (preSelectedElement.key !== '' &&
                preSelectedElement.grid == GRID_TYPES[4] &&
                elementKey.grid !== GRID_TYPES[4] &&
                this.child[preSelectedElement.key] !== undefined) {
                const element = document.getElementById(preSelectedElement.key + this.gridKey + 'container');
                if (element !== undefined && element !== null)
                    this.renderer.setStyle(element, 'border', 'none');
            }
            // console.log('Before third if', preSelectedElement, this.gridsterPolicy);
            if (preSelectedElement.key !== '' &&
                preSelectedElement.grid == GRID_TYPES[4] &&
                preSelectedElement.key !== elementKey.key &&
                this.child[preSelectedElement.key] !== undefined) {
                const element = document.getElementById(preSelectedElement.key + this.gridKey + 'container');
                if (element !== undefined && element !== null)
                    this.renderer.setStyle(element, 'border', 'none');
            }
            //This condition de-selects selected element when selected element if clicked
            if (preSelectedElement.grid == GRID_TYPES[4] &&
                preSelectedElement.grid == elementKey.grid &&
                preSelectedElement.key == elementKey.key &&
                this.child[preSelectedElement.key] !== undefined) {
                const element = document.getElementById(preSelectedElement.key + this.gridKey + 'container');
                this.commonService.handleSelect({
                    field: this.child[preSelectedElement.key],
                    action: 'deselect',
                    parentGrid: 'container',
                });
                setTimeout(() => {
                    this.commonService.setSelectedElementKey({
                        key: '',
                        grid: '',
                        gridKey: '',
                    });
                }, 100);
                if (element !== undefined && element !== null)
                    this.renderer.setStyle(element, 'border', 'none');
            }
            //this condition deselects item when add tab is clicked
            if (preSelectedElement.key !== '' &&
                preSelectedElement.grid == GRID_TYPES[4] &&
                elementKey.grid !== GRID_TYPES[4] &&
                elementKey.key == 'addTab') {
                const element = document.getElementById(preSelectedElement.key + this.gridKey + 'container');
                setTimeout(() => {
                    this.commonService.setSelectedElementKey({
                        key: '',
                        grid: '',
                        gridKey: '',
                    });
                }, 100);
                if (element !== undefined && element !== null)
                    this.renderer.setStyle(element, 'border', 'none');
            }
        });
        this.widgetDeleteSubscription = this.commonService
            .getWidgetDeleted()
            .pipe(filter((element) => element.parentGridKey === this.gridKey))
            .subscribe((element) => {
            let widgets = this.grid.getGridItems();
            widgets.forEach((widget) => {
                if (widget.gridstackNode.id == element.fieldviews_id) {
                    this.containerFieldChangeDueToDelete = true;
                    const userCredentials = this.commonService.getUserCredentials();
                    let fieldType = element['fieldType'];
                    let data = {};
                    //handle case where change API is not called after delete
                    const isLastElementDeleted = this.isLastElementDeletedFunction(element._id);
                    if (fieldType == 'fieldview') {
                        data = {
                            orgs_id: userCredentials.orgId,
                            users_id: userCredentials.userId,
                            roles_id: userCredentials.roleId,
                            collection: 'fieldviews',
                            // query: [
                            //   ['_id', 'in', [element.fieldviews_id]],
                            //   // more array can be added
                            // ],
                            resourceIds: [element.fieldviews_id],
                        };
                    }
                    else if (fieldType == 'field') {
                        data = {
                            orgs_id: userCredentials.orgId,
                            users_id: userCredentials.userId,
                            roles_id: userCredentials.roleId,
                            collection: 'fields',
                            // query: [
                            //   ['_id', 'in', [element._id]],
                            //   // more array can be added
                            // ],
                            resourceIds: [element._id],
                        };
                    }
                    this.commonService.setMagicModeLoaderListener(true);
                    this.backendService.delete(data).subscribe((result) => {
                        console.log('!! response from delete');
                        let removedFieldViewId = false;
                        this.snackBar.openFromComponent(ToasterComponent, showAPIStatus(result.data || [{ isSuccess: true }], 'Deleted Successfully', 'Delete'));
                        // this.completeViewMap = this.commonService.getCompleteViewMap();
                        // this.getViewMap();
                        if (this.viewMap != undefined) {
                            removedFieldViewId = removeFromViewMap(this.viewMap['body'], element.fieldviews_id);
                            if (this.viewMap['header'] && !removedFieldViewId) {
                                removedFieldViewId = removeFromViewMap(this.viewMap['header'], element.fieldviews_id);
                            }
                            if (this.viewMap['footer'] && !removedFieldViewId) {
                                removedFieldViewId = removeFromViewMap(this.viewMap['footer'], element.fieldviews_id);
                            }
                        }
                        if (removedFieldViewId) {
                            const userCredentials = this.commonService.getUserCredentials();
                            const viewMapToBeUpdated = {
                                orgs_id: userCredentials.orgId,
                                // departments_id: '00000001',
                                users_id: userCredentials.userId,
                                roles_id: userCredentials.roleId,
                                action: 1,
                                data: [
                                    {
                                        view: this.viewMap,
                                        _id: this.viewMapId.substring(0, 8),
                                    },
                                ],
                                collection: 'viewmaps',
                                // "viewMapId": "00000001",
                                // query: [['_id', 'in', [this.viewMapId.substring(0, 8)]]],
                            };
                            // update viewMap
                            this.backendService.updateAPI(viewMapToBeUpdated).subscribe((result) => {
                                let apiResponse = returnAPIStatus(result.data);
                                if (apiResponse.success) {
                                    console.log('!! response from updateAPI', result);
                                    // this.containerFieldChanged(this.changedItems);
                                    this.dialogFieldDropped = false;
                                    this.updatedViewMap = result.data[0].data;
                                    this.grid.removeWidget(widget, true, true);
                                    this.commonService.setCompleteViewMap(result.data[0].data);
                                    if (isLastElementDeleted) {
                                        this.containerFieldChangeDueToDelete = false;
                                        this.commonService.setMagicModeLoaderListener(false);
                                        this.commonService.setUpdateDataInPolicyListener({
                                            type: 'delete',
                                            data: {
                                                viewMap: this.updatedViewMap,
                                                fieldViews: [],
                                            },
                                        });
                                    }
                                    //delete space from container
                                    // this.onDeleteContainerItems(element._id);
                                    // this.commonService.changePage(0);
                                    // this.notifyMain();
                                    this.commonService.setMagicModeLoaderListener(false);
                                    this.snackBar.openFromComponent(ToasterComponent, showAPIStatus(result.data || [{ isSuccess: true }], result.message));
                                }
                                else {
                                    this.commonService.setMagicModeLoaderListener(false);
                                    this.snackBar.openFromComponent(ToasterComponent, showAPIStatus([], result.data[apiResponse.failedIndex || 0].message));
                                }
                            }, (error) => {
                                console.log('!! error from updateAPI');
                                this.snackBar.openFromComponent(ToasterComponent, showAPIStatus([], error.error.message));
                            });
                        }
                    }, (error) => {
                        console.log('!! error from delete');
                        this.snackBar.openFromComponent(ToasterComponent, showAPIStatus([], error.error.message, 'Delete'));
                    });
                }
            });
        });
        this.widgetDragStartSubscription = this.commonService
            .getWidgetDragStart()
            .subscribe((obj) => {
            this.containerFieldChangeDueToDrop = false;
            this.dialogFieldDropped = true;
            let contentElement = obj.element.querySelector('.grid-stack-content');
            let id = contentElement
                ? contentElement.id.substring(0, 8)
                : '';
            let element = document.getElementById(this.element.key || '');
            const newClassName = 'grid-stack-placeholder';
            let newClassStyles = '';
            this.changedItems = {};
            if (element && !(id == '1' && obj.element.id == 'components')) {
                //Mouse over/leave event
                const mouseOverHandler = (event) => this.onMouseOver(event, element);
                const mouseLeaveHandler = (event) => this.onMouseLeave(event, element);
                element.addEventListener('mouseover', mouseOverHandler);
                element.addEventListener('mouseleave', mouseLeaveHandler);
                // Store the handlers to remove them later
                this.eventHandlers.set(element, {
                    mouseover: mouseOverHandler,
                    mouseleave: mouseLeaveHandler,
                });
            }
            if (CONTAINER_FIELDS[obj.element.id] == true ||
                (typeof CONTAINER_FIELDS[obj.element.id] == 'object' &&
                    CONTAINER_FIELDS[obj.element.id].includes(id))) {
                // Define a new CSS class
                newClassStyles = ALLOWED_PLACEHOLDER;
                //sets the width of the placeholder properly
                if (obj.element.id == 'components' && id == '0') {
                    newClassStyles += 'width: 47.7%;';
                }
                else if (obj.element.id == 'components' && id == '5') {
                    newClassStyles += 'width: 97.7% !important;';
                }
            }
            else {
                this.containerFieldChangeDueToIncorrectDrop = true;
                newClassStyles = NOT_ALLOWED_PLACEHOLDER;
            }
            // Create a <style> element and append it to the grid.el
            const styleElement = this.renderer.createElement('style');
            styleElement.innerHTML = `.formContainer > .${newClassName} { ${newClassStyles} }`;
            this.renderer.appendChild(this.grid.el, styleElement);
            this.dynamicallyAddedStyle = styleElement;
            //remembers if table card was dragged
            if (((id == '6' || id == '8' || id == '15') &&
                obj.element.id == 'newFields') ||
                (obj.element.id == 'components' && id == '5')) {
                this.isTableCardDragged = true;
            }
            else {
                this.isTableCardDragged = false;
            }
            // //!THIS SETS THE NODE WIDTH IN CASE OF DETAIL VIEW(Tab drag drop functionality)
            if ((obj.element.id == 'components' && (id == '1' || id == '5')) ||
                (obj.element.id == 'newFields' &&
                    (id == '6' || id == '8' || id == '15'))) {
                let node = obj.element.gridstackNode || {};
                node.w = 12;
            }
            this.previousStateOfGrid = this.grid.getGridItems().map((item) => ({
                x: item.getAttribute('gs-x'),
                y: item.getAttribute('gs-y'),
                h: item.getAttribute('gs-h'),
                w: item.getAttribute('gs-w'),
                el: item,
            }));
        });
        this.gridInitSubscription = this.commonService
            .getGridInitialized()
            .subscribe((element) => {
            if (element == this.element._id) {
                this.formsInit += 1;
                //check all visible forms only
                if (this.numberOfFormsVisible == this.formsInit) {
                    this.commonService.setGridInitialized('container');
                }
            }
        });
        this.widgetDragStopSubscription = this.commonService
            .getWidgetDragStop()
            .subscribe((obj) => {
            this.dialogFieldDropped = true;
            if (this.dynamicallyAddedStyle &&
                this.dynamicallyAddedStyle.parentNode === this.grid.el) {
                this.renderer.removeChild(this.grid.el, this.dynamicallyAddedStyle);
                this.dynamicallyAddedStyle = null; // Reset reference
            }
            let element = document.getElementById(this.element.key || '');
            if (element) {
                // Remove all event listeners
                this.eventHandlers.forEach((handlers, element) => {
                    element.removeEventListener('mouseover', handlers.mouseover);
                    element.removeEventListener('mouseleave', handlers.mouseleave);
                });
                // Clear the event handlers map
                this.eventHandlers.clear();
                console.log('Cleared event handlers');
            }
            if (this.dynamicallyAddedStyle &&
                this.dynamicallyAddedStyle.parentNode === this.grid.el) {
                this.renderer.removeChild(this.grid.el, this.dynamicallyAddedStyle);
                this.dynamicallyAddedStyle = null; // Reset reference
            }
        });
        this.reCalculateContainerLayoutSubscription = this.commonService
            .getReCalculateContainer()
            .pipe(debounceTime(300))
            .subscribe((data) => {
            const isMagicEnabled = this.commonService.getMagicMode();
            const containerArray = [this.element];
            containerArray.forEach((containerObject) => {
                const output = fixLayoutWithScreenSize(containerObject['1240'].childs, rowsBasedOnValRepresentation, '1240', isMagicEnabled);
                const maxHeight = Math.max(output.maxHeight[0], output.maxHeight[1]);
                containerObject['1240'].layout.rows = Math.ceil(maxHeight * 1.5) + 5;
            });
            setTimeout(() => {
                this.initializeGridStack();
                if (this.grid) {
                    const layout = [];
                    for (let ch in this.child) {
                        layout.push({
                            id: this.child[ch].fieldviews_id,
                            x: this.child[ch]['1240'].layout.x,
                            y: this.child[ch]['1240'].layout.y,
                            w: this.child[ch]['1240'].layout.cols,
                            h: this.child[ch]['1240'].layout.rows,
                        });
                    }
                    this.grid.load(layout);
                }
            }, 100);
        });
        this.ctaListener = this.commonService
            .getCtaListener()
            .pipe(debounceTime(100))
            .pipe(filter((element) => {
            if (element &&
                element.cta &&
                element.cta.click &&
                element.cta.click.detail &&
                element.cta.click.detail.gridKey) {
                return element.cta.click.detail.gridKey === this.gridKey;
            }
            return false;
        }))
            .subscribe((element) => {
            console.log('Get cta listener from add modal ', element);
            if (element) {
                switch (element.cta?.click?.detail?.url) {
                    case 'addExistingField':
                        this.addExistingFieldTable(element);
                        break;
                }
            }
        });
    }
    ngOnChanges(changes) {
        if (changes['element'] && this.child) {
            setTimeout(() => {
                this.initializeGridStack();
            }, 100);
        }
    }
    ngOnDestroy() {
        //tell detail that container has destroyed
        this.commonService.setGridInitialized('containerDestroy');
        if (this.selectedSubscription)
            this.selectedSubscription.unsubscribe();
        if (this.activatedRouteSubscription)
            this.activatedRouteSubscription.unsubscribe();
        if (this.formDeleteSubscription)
            this.formDeleteSubscription.unsubscribe();
        if (this.widgetDeleteSubscription)
            this.widgetDeleteSubscription.unsubscribe();
        if (this.formDropSubscription)
            this.formDropSubscription.unsubscribe();
        if (this.magicModeToggleSubscription)
            this.magicModeToggleSubscription.unsubscribe();
        if (this.widgetDragStartSubscription)
            this.widgetDragStartSubscription.unsubscribe();
        if (this.widgetDragStopSubscription)
            this.widgetDragStopSubscription.unsubscribe();
        if (this.gridInitSubscription)
            this.gridInitSubscription.unsubscribe();
        if (this.ctaListener)
            this.ctaListener.unsubscribe();
        this.reCalculateContainerLayoutSubscription &&
            this.reCalculateContainerLayoutSubscription.unsubscribe();
        if (this.grid) {
            this.grid.destroy(true);
        }
    }
    setGridStackOptions() {
        this.rowOptions = {
            animate: false,
            // sizeToContent: true,
            handle: '.drag',
            staticGrid: true,
            disableDrag: true,
            disableResize: true,
            cellHeight: 24,
            float: false,
            minRow: 10,
            acceptWidgets: function (el) {
                let id = el.getAttribute('id') || '0';
                return id == 'newFields' || id == 'components' || id == 'existingField';
            },
            draggable: {
                handle: '.drag',
                scroll: true,
            },
            //resizable: {
            // handles: 'e, se, s, sw, w',
            //},
        };
    }
    ngAfterViewInit() {
        setTimeout(() => {
            // this.initializeGridStack();
        }, 100);
    }
    //~~~
    //~~~
    onMouseOver(event, target) {
        // console.log('entered mouseover event');
        this.onMouseOverToggle = true;
    }
    onMouseLeave(event, target) {
        this.onMouseOverToggle = false;
    }
    gridstackBlockEventListeners() {
        if (!this.magicModeEnabled && this.grid) {
            this.listeningGridEvents = false;
            this.grid.setStatic(true);
        }
    }
    gridstackEventListeners() {
        if (this.magicModeEnabled && this.grid && !this.listeningGridEvents) {
            this.listeningGridEvents = true;
            this.grid.setStatic(false);
            this.grid.opts.disableDrag = false;
            this.grid.on('change', (event, items) => {
                let changedItems = {};
                items?.forEach((item) => {
                    console.log('This is change', item, this.containerFieldChangeDueToIncorrectDrop);
                    let node = item.el?.gridstackNode || {}; // {x, y, width, height, id, ....}
                    let contentElement = item.el?.querySelector('.grid-stack-content');
                    let id = contentElement
                        ? contentElement.id.substring(0, 8)
                        : '';
                    changedItems[id] = node;
                });
                if (this.changedItems == undefined) {
                    this.changedItems = {};
                }
                let objectKeys = Object.keys(changedItems);
                objectKeys.forEach((gridId) => {
                    if (changedItems[gridId]) {
                        this.changedItems[gridId] = {
                            x: structuredClone(changedItems[gridId].x),
                            y: structuredClone(changedItems[gridId].y),
                            w: structuredClone(changedItems[gridId].w),
                            h: structuredClone(changedItems[gridId].h),
                            id: structuredClone(changedItems[gridId].id),
                        };
                    }
                });
                if (!this.containerFieldChangeDueToIncorrectDrop &&
                    !this.containerFieldChangeDueMagicModeToggle &&
                    !this.isTableCardDragged &&
                    !this.dialogFieldDropped &&
                    Object.keys(changedItems).length > 0) {
                    this.containerFieldChanged(changedItems);
                }
                else {
                    this.containerFieldChangeDueMagicModeToggle = false;
                }
                setTimeout(() => {
                    this.containerFieldChangeDueMagicModeToggle = false;
                }, 1000);
            });
            this.grid.on('dropped', (event, previousWidget, newWidget) => {
                console.log('Dropped a widget');
                let elementN = document.getElementById(this.element.key || '');
                if (elementN) {
                    this.onMouseOverToggle = false;
                    // Remove all event listeners
                    this.eventHandlers.forEach((handlers, elementN) => {
                        elementN.removeEventListener('mouseover', handlers.mouseover);
                        elementN.removeEventListener('mouseleave', handlers.mouseleave);
                    });
                    if (previousWidget.el)
                        this.commonService.setWidgetDragStop(event, previousWidget?.el);
                    // Clear the event handlers map
                    this.eventHandlers.clear();
                }
                //delete dropped widget
                let elementDelete = newWidget.el;
                this.grid.removeWidget(elementDelete, true, false);
                let contentElement = previousWidget.el?.querySelector('.grid-stack-content');
                let id = contentElement ? contentElement.id : '';
                let dropId = previousWidget.el?.id || '';
                if (CONTAINER_FIELDS[dropId].includes(id) ||
                    CONTAINER_FIELDS[dropId] == true) {
                    this.commonService.setWidgetDropped(previousWidget.el);
                    let data = [];
                    if (dropId == 'components') {
                        data = NEW_COMPONENT_DATA[id];
                        data[0].dbConfig.source = this.collection;
                        if (this.viewMapType !== undefined) {
                            data[0]['typeId'] = [this.viewMapType];
                        }
                        else {
                            data[0]['typeId'] = ['00000000'];
                        }
                    }
                    else if (dropId == 'newFields') {
                        data = NEW_FIELDS_DATA[id];
                        if (id != '15') {
                            data[0].dbConfig.source = this.collection;
                        }
                    }
                    if (this.viewMapType !== undefined) {
                        data[0]['typeId'] = [this.viewMapType];
                    }
                    else {
                        data[0]['typeId'] = ['00000000'];
                    }
                    let itemComponent = {
                        x: newWidget.x,
                        y: newWidget.y,
                        cols: newWidget.w,
                        rows: newWidget.h,
                    };
                    let item = {
                        data: data,
                        action: 'create',
                    };
                    //add a table for many to many, one to many and table component
                    if (((id == '6' || id == '8') && dropId == 'newFields') ||
                        (dropId == 'components' && id == '5')) {
                        console.log('Add This Table', id);
                        this.containerFieldChangeDueToDrop = true;
                        this.addTable(id, dropId, newWidget);
                    }
                    else {
                        if (data.length > 0) {
                            //calling newfieldModal to get name and key and continuing rest of the flow
                            if (id == '15') {
                                data['collection'] = this.collection;
                                data['isFieldList'] = true;
                                data['gridKey'] = this.gridKey;
                                data['layout'] = itemComponent;
                                data['typeId'] = this.viewMapType;
                                data['type'] = 'addExistingField';
                                data['gridType'] = 'container';
                                data['queryfType'] = [6, 8, 19];
                                //send typeId in type-specific collections for filtering existing fields
                                let resourceType = this.commonService.getResourceType();
                                if (resourceType && resourceType.length > 0) {
                                    if (this.viewMapType == undefined ||
                                        this.viewMapType == '') {
                                        data['queryTypeId'] = '00000000';
                                    }
                                    else {
                                        data['queryTypeId'] = resourceType;
                                    }
                                }
                                this.containerFieldChangeDueToDrop = true;
                                const openDialog = this.dialog.open(AddRecourceModalComponent, {
                                    height: '75vh',
                                    width: '60vw',
                                    data: {
                                        ...data,
                                        presentIds: getObjectKeys(this.child),
                                        availableSpace: 5,
                                    },
                                });
                            }
                            else {
                                this.openNewFieldDialog(item, itemComponent, id, 0, 'components');
                            }
                            // this.onEmptyCellContainer(item, itemComponent);
                        }
                    }
                }
                else {
                    this.containerFieldChangeDueToIncorrectDrop = true;
                    if (newWidget.el) {
                        // this.grid.removeAll();
                        this.grid.removeWidget(newWidget.el, true, false);
                        // Re-add items from previous state
                        this.previousStateOfGrid.forEach((item) => {
                            this.grid.update(item.el, {
                                x: +item.x,
                                y: +item.y,
                                h: +item.h,
                                w: +item.w || 1,
                            });
                        });
                        this.commonService.setWidgetDropped(previousWidget.el);
                    }
                }
            });
            this.grid.on('dragstart', (event, el) => {
                console.log('entered grid dragstart');
                let node = el.gridstackNode || {};
                let newClassStyles = '';
                const newClassName = 'grid-stack-placeholder';
                newClassStyles =
                    ALLOWED_PLACEHOLDER +
                        `
            height: 32px !important;
          `;
                const styleElement = this.renderer.createElement('style');
                styleElement.innerHTML = `.formContainer > .${newClassName} { ${newClassStyles} }`;
                console.log('This is the grid');
                this.renderer.appendChild(this.grid.el, styleElement);
                this.dynamicallyAddedStyle = styleElement;
                this.containerFieldChangeDueToReorder = true;
                this.changedItems = {};
                this.dialogFieldDropped = false;
                // this.commonService.setWidgetDragStart(event, el);
            });
            this.grid.on('dragstop', (event, el) => {
                if (this.dynamicallyAddedStyle &&
                    this.dynamicallyAddedStyle.parentNode === this.grid.el) {
                    this.renderer.removeChild(this.grid.el, this.dynamicallyAddedStyle);
                    this.dynamicallyAddedStyle = null; // Reset reference
                    setTimeout(() => {
                        this.containerFieldChangeDueToReorder = false;
                    }, 2000);
                }
            });
        }
    }
    //This function updates the x manually of all forms beneath dropped form
    updateContainerOnFormDrop(formKey) {
        if (this.child[formKey]) {
            let droppedFormLayout = this.child[formKey][1240].layout;
            let droppedFormX = droppedFormLayout.x;
            let droppedFormY = droppedFormLayout.y;
            let childKeys = Object.keys(this.child);
            childKeys.forEach((childKey) => {
                let childFormLayout = this.child[childKey][1240].layout;
                let childFormX = childFormLayout.x;
                let childFormY = childFormLayout.y;
                if (droppedFormX == childFormX && childFormY > droppedFormY) {
                    this.totalFormUpdates++;
                }
            });
            if (this.totalFormUpdates == 0) {
                this.updateDroppedFormHeight(formKey, []);
            }
            let changedData = [];
            childKeys.forEach((childKey) => {
                let childFormLayout = this.child[childKey][1240].layout;
                let childFormX = childFormLayout.x;
                let childFormY = childFormLayout.y;
                if (droppedFormX == childFormX && childFormY > droppedFormY) {
                    let fields = {};
                    let fieldViews = {};
                    let extra = {};
                    getBifurcatedDataFromField(flattenObj(this.child[childKey]), fields, fieldViews, extra);
                    fieldViews = unflattenObject(fieldViews);
                    fieldViews[1240].layout.y += 2;
                    changedData.push({
                        view: { ...fieldViews },
                        _id: this.child[childKey].fieldviews_id,
                    });
                }
            });
            if (changedData.length > 0) {
                const userCredentials = this.commonService.getUserCredentials();
                const fieldViewData = {
                    orgs_id: userCredentials.orgId,
                    action: 1,
                    // departments_id: '00000001',
                    users_id: userCredentials.userId,
                    roles_id: userCredentials.roleId,
                    data: changedData,
                    collection: 'fieldviews',
                    // "viewMapId": "00000001",
                };
                this.updateDroppedFormHeight(formKey, changedData);
                // this.backendService.updateAPI(fieldViewData).subscribe(
                //   (fieldViewResult: any) => {
                //     console.log('!! response from updateAPI', fieldViewResult);
                //     this.snackBar.openFromComponent(
                //       ToasterComponent,
                //       showAPIStatus(
                //         fieldViewResult.data || [{ isSuccess: true }],
                //         fieldViewResult.message,
                //         'Update',
                //       ),
                //     );
                //     console.log(
                //       'fieldView updated',
                //       fieldViewResult,
                //       this.totalFormUpdates,
                //     );
                //     this.updateDroppedFormHeight(formKey);
                //   },
                //   (error: any) => {
                //     console.log('!! error from updateAPI', error);
                //     this.commonService.setMagicModeLoaderListener(false);
                //     this.snackBar.openFromComponent(
                //       ToasterComponent,
                //       showAPIStatus([], error.error.message),
                //     );
                //     console.log('error while updating', error);
                //   },
                // );
            }
        }
    }
    //This function updates the x manually of all forms beneath dropped form
    updateContainerOnFormDelete(formKey) {
        let droppedFormLayout = this.child[formKey][1240]?.layout;
        let droppedFormX = droppedFormLayout.x;
        let droppedFormY = droppedFormLayout.y;
        let childKeys = Object.keys(this.child);
        childKeys.forEach((childKey) => {
            let childFormLayout = this.child[childKey][1240].layout;
            let childFormX = childFormLayout.x;
            let childFormY = childFormLayout.y;
            if (droppedFormX == childFormX && childFormY > droppedFormY) {
                this.totalFormUpdatesAfterDelete++;
            }
        });
        if (this.totalFormUpdatesAfterDelete == 0) {
            this.updateDroppedFormHeightAfterDelete(formKey, []);
        }
        let changedData = [];
        childKeys.forEach((childKey) => {
            let childFormLayout = this.child[childKey][1240].layout;
            let childFormX = childFormLayout.x;
            let childFormY = childFormLayout.y;
            if (droppedFormX == childFormX && childFormY > droppedFormY) {
                let fields = {};
                let fieldViews = {};
                let extra = {};
                getBifurcatedDataFromField(flattenObj(this.child[childKey]), fields, fieldViews, extra);
                fieldViews = unflattenObject(fieldViews);
                fieldViews[1240].layout.y -= 2;
                changedData.push({
                    view: { ...fieldViews },
                    _id: this.child[childKey].fieldviews_id,
                });
            }
        });
        if (changedData.length > 0) {
            this.updateDroppedFormHeightAfterDelete(formKey, changedData);
        }
    }
    //This function increases the height of the form on which new element is dropped
    updateDroppedFormHeight(formKey, changedData) {
        let fields = {};
        let fieldViews = {};
        let extra = {};
        getBifurcatedDataFromField(flattenObj(this.child[formKey]), fields, fieldViews, extra);
        fieldViews = unflattenObject(fieldViews);
        //!NEED TO CHANGE THIS
        fieldViews[1240].layout.rows += 2;
        console.log('This is the child now', this.child, this.child[formKey], formKey);
        changedData.push({
            view: { ...fieldViews },
            _id: this.child[formKey].fieldviews_id,
        });
        this.updateContainerHeight(3, changedData);
    }
    //This function increases the height of the form on which new element is deleted
    updateDroppedFormHeightAfterDelete(formKey, changedData) {
        let fields = {};
        let fieldViews = {};
        let extra = {};
        getBifurcatedDataFromField(flattenObj(this.child[formKey]), fields, fieldViews, extra);
        fieldViews = unflattenObject(fieldViews);
        //!THIS SHOULD BE CHANGED
        fieldViews[1240].layout.rows -= 2;
        changedData.push({
            view: { ...fieldViews },
            _id: this.child[formKey].fieldviews_id,
        });
        this.updateContainerHeight(-3, changedData);
    }
    containerFieldChanged(changedItem, type) {
        let maxHeight;
        let maxHeight0 = 0;
        let maxHeight1 = 0;
        let changedKeys = Object.keys(changedItem);
        maxHeight = maxHeight0 >= maxHeight1 ? maxHeight0 : maxHeight1;
        let changedData = [];
        changedKeys.forEach((key) => {
            if (this.child[key] !== undefined) {
                let fields = {};
                let fieldViews = {};
                let extra = {};
                getBifurcatedDataFromField(flattenObj(this.child[key]), fields, fieldViews, extra);
                fieldViews = unflattenObject(fieldViews);
                if (fieldViews['1240'].layout !== undefined) {
                    fieldViews['1240'].layout.x = changedItem[key].x;
                    fieldViews['1240'].layout.y = changedItem[key].y;
                    //-2 is for magic mode
                    fieldViews['1240'].layout.rows = changedItem[key].h;
                    fieldViews['1240'].layout.cols = changedItem[key].w;
                }
                if (fieldViews['1240'].valRepresentation == 44) {
                    fieldViews['1240'].layout.rows = changedItem[key].h;
                }
                //add extra rows if table card was dropped
                if (this.isTableCardDragged) {
                    fieldViews['1240'].layout.y +=
                        rowsBasedOnValRepresentation[44].rows - 1;
                }
                if (this.child[key].fieldviews_id != undefined) {
                    let clonedFieldViews = structuredClone(fieldViews);
                    clonedFieldViews['1240'].layout.rows =
                        clonedFieldViews['1240'].layout.rows - 2;
                    changedData.push({
                        view: { ...clonedFieldViews },
                        _id: this.child[key].fieldviews_id,
                    });
                }
            }
        });
        //reset this value to false after a timeout as forEach is async
        setTimeout(() => {
            this.isTableCardDragged = false;
        }, 1000);
        if (changedData.length > 0) {
            this.commonService.setMagicModeLoaderListener(true);
            this.onChangeContainerItems(maxHeight, changedData, type);
        }
        else {
            // this.commonService.changePage(0);
        }
    }
    openNewFieldDialog(item, itemComponent, id, type, componentType) {
        let height = '248px';
        //extra height for forms
        if (id == '0' && componentType == 'components') {
            height = '466px';
        }
        const openDialog = this.dialog.open(NewFieldModalComponent, {
            height: height, //greater height for valuetype and form header(form header configs not implemented yet)
            width: '320px',
            data: {
                id: id,
                componentType: componentType,
                item: item,
            },
        });
        openDialog.afterClosed().subscribe((result) => {
            console.log('afterclose of newfieldmodal', result);
            if (result != null || result != undefined) {
                this.dialogFieldDropped = false;
                let updatedItem = result.item;
                // this.onEmptyCellContainer(updatedItem, layout, id, type)
                this.onEmptyCellContainer(updatedItem, itemComponent);
            }
        });
    }
    //This function is responsible for creating a new table
    addTable(inputId, dropId, droppedWidget) {
        //call modal for getting key and name and continue rest of the flow in afterclosed of modal
        //making a dummy item for passing to modal
        let item = {
            action: 'create',
            data: [{}], // array with one empty object
        };
        this.dialogFieldDropped = true;
        const openDialog = this.dialog.open(NewFieldModalComponent, {
            height: (inputId == '5' && dropId == 'compenents') ||
                (inputId == '16' && dropId == 'compenents')
                ? '323px'
                : inputId == '8' && dropId !== 'components'
                    ? '400px'
                    : inputId == '5' && dropId == 'components'
                        ? '435px'
                        : '350px', //greater height for valuetype and form header(form header configs not implemented yet)
            width: '320px',
            data: {
                id: (inputId == '5' && dropId == 'compenents') ||
                    (inputId == '16' && dropId == 'compenents') ||
                    inputId == '6' ||
                    inputId == '8'
                    ? inputId
                    : inputId == '5' && dropId == 'components'
                        ? inputId
                        : null,
                item: item,
                componentType: inputId == '6' || inputId == '8'
                    ? 'o2mm2m'
                    : inputId == '5' && dropId == 'components'
                        ? 'components'
                        : null,
            },
        });
        openDialog.afterClosed().subscribe((result) => {
            console.log('afterclose of newfieldmodal', result);
            if (result &&
                result.item &&
                result.item.data[0] &&
                result.item.data[0]['headerContents'] &&
                result.item.data[0]['headerContents'].length > 0) {
                this.headerContents = result.item.data[0]['headerContents'];
            }
            if (result &&
                result.item &&
                result.item.data[0] &&
                isPresent(result.item.data[0]['m2mTableType']) &&
                result.item.data[0]['m2mTableType'] != null) {
                this.m2mTableType = result.item.data[0]['m2mTableType'];
            }
            if (result &&
                result.item &&
                result.item.data[0] &&
                result.item.data[0]['partialEdit'] &&
                result.item.data[0]['partialEdit'] != undefined) {
                this.partialEdit = result.item.data[0]['partialEdit'];
            }
            if (result &&
                result.item &&
                result.item.data[0] &&
                result.item.data[0]['readSource'] != undefined) {
                this.readSource = result.item.data[0]['readSource'];
            }
            if (result != null || result != undefined) {
                this.dialogFieldDropped = false;
                const fieldName = result.item.data[0].name;
                const fieldkey = result.item.data[0].key;
                const fType = result.item.data[0].fType;
                console.log('finalnewfieldmodal', fieldName, fieldkey, this.m2mTableType);
                // this.onEmptyCellContainer(updatedItem, layout, id, type)
                // this.onEmptyCellContainer(item, itemComponent);
                if (dropId == 'newFields' && (inputId == '6' || inputId == '8')) {
                    const dialogRef = this.dialog.open(RelatedModalComponent, {
                        height: '539px',
                        width: '320px',
                        data: { buttonId: inputId, m2mTableType: this.m2mTableType },
                    });
                    this.dialogFieldDropped = false;
                    dialogRef.afterClosed().subscribe((result) => {
                        if (result?.buttonId &&
                            result.buttonId != undefined &&
                            result.buttonId != null &&
                            result?.object &&
                            result?.object != undefined &&
                            result?.object != null) {
                            //dbConfig of actual table will be collection of related field
                            let fieldType = fType == null || fType == undefined ? 8 : fType;
                            let fieldData = [
                                {
                                    valueType: 3,
                                    dbConfig: {
                                        source: result.object['dbConfig.source'].key,
                                        idex: false,
                                        dbType: 0,
                                    },
                                },
                                {
                                    fType: fieldType,
                                    valueType: 3,
                                    relation: {},
                                    dbConfig: {
                                        source: this.collection,
                                        idex: false,
                                        dbType: 0,
                                    },
                                    name: fieldName,
                                    key: fieldkey,
                                },
                            ];
                            console.log('injecting field name and key', structuredClone(fieldData), fieldName, fieldkey);
                            //!do we need to insert typeId for o2m field
                            if (this.viewMapType !== undefined) {
                                fieldData[0]['typeId'] = [this.viewMapType];
                                fieldData[1]['typeId'] = [this.viewMapType];
                            }
                            else {
                                fieldData[0]['typeId'] = ['00000000'];
                                fieldData[1]['typeId'] = ['00000000'];
                            }
                            //one to many
                            if (result.buttonId == '6') {
                                const relations = {
                                    source: result.object['dbConfig.source'].key,
                                    queryKey: result.object.key,
                                    projectionKey: 'name',
                                    localKey: '_id',
                                };
                                fieldData[0] = { ...fieldData[0], fType: 100 };
                                fieldData[1] = {
                                    ...fieldData[1],
                                    relation: relations,
                                    fType: 6,
                                };
                            }
                            //many to many
                            else if (result.buttonId == '8') {
                                let relations = {};
                                if (result.m2mTableType != null && result.m2mTableType == 1) {
                                    relations = {
                                        source: result.object.key,
                                        queryKey: '_id',
                                        projectionKey: 'name',
                                    };
                                }
                                else if (result.m2mTableType != null &&
                                    result.m2mTableType == 0) {
                                    relations = {
                                        source: result.object.key,
                                        queryKey: 'id',
                                        projectionKey: 'name',
                                    };
                                }
                                fieldData[0].dbConfig.source = result.object.key;
                                fieldData[0] = { ...fieldData[0], fType: 100 };
                                let fieldType = fType == null || fType == undefined ? 8 : fType;
                                //!THIS WE HAVE TO CONFIRM
                                fieldData[1] = {
                                    ...fieldData[1],
                                    relation: relations,
                                    fType: fieldType,
                                    valueType: 4,
                                };
                            }
                            const userCredentials = this.commonService.getUserCredentials();
                            const apiData = {
                                orgs_id: userCredentials.orgId,
                                action: 1,
                                users_id: userCredentials.userId,
                                roles_id: userCredentials.roleId,
                                data: fieldData,
                                viewMapId: this.viewMapId.substring(0, 8),
                                collection: 'fields',
                            };
                            this.commonService.setMagicModeLoaderListener(true); //!Commented for deriving logic for table softcode
                            this.createFieldsForTable(apiData, dropId, droppedWidget); //!Commented for deriving logic for table softcode
                        }
                    });
                }
                else if (dropId == 'components' && inputId == '5') {
                    let fieldData = [
                        {
                            valueType: 9,
                            fType: 19,
                            relation: {},
                            dbConfig: {
                                source: this.collection,
                                idex: false,
                                dbType: 0,
                            },
                            name: fieldName,
                            key: fieldkey,
                        },
                    ];
                    //!do we need to insert typeId for o2m field
                    if (this.viewMapType !== undefined)
                        fieldData[0]['typeId'] = [this.viewMapType, '00000000'];
                    else
                        fieldData[0]['typeId'] = ['00000000'];
                    const userCredentials = this.commonService.getUserCredentials();
                    const apiData = {
                        orgs_id: userCredentials.orgId,
                        action: 1,
                        users_id: userCredentials.userId,
                        roles_id: userCredentials.roleId,
                        data: fieldData,
                        viewMapId: this.viewMapId.substring(0, 8),
                        collection: 'fields',
                    };
                    this.commonService.setMagicModeLoaderListener(true);
                    this.createFieldsForAOO(apiData, 'table', droppedWidget);
                }
            }
        });
    }
    createFieldsForAOO(apiData, component, droppedWidget) {
        this.backendService.write(apiData).subscribe((result) => {
            let apiResponse = returnAPIStatus(result.data);
            if (apiResponse.success) {
                console.log('Field data created', result);
                if (result.data != undefined) {
                    this.createdField = result.data;
                    this.snackBar.openFromComponent(ToasterComponent, showAPIStatus(result.data || [{ isSuccess: true }], result.message, 'Create'));
                    this.createFieldViewsForAOO(result.data, droppedWidget);
                }
                else if ('error' in result) {
                    this.commonService.setMagicModeLoaderListener(false);
                    this.snackBar.openFromComponent(ToasterComponent, showAPIStatus([], result.data[apiResponse.failedIndex || 0].message));
                }
            }
            else {
                this.commonService.setMagicModeLoaderListener(false);
                this.snackBar.openFromComponent(ToasterComponent, showAPIStatus([], result.data[apiResponse.failedIndex || 0].message, 'write'));
            }
        }, (err) => {
            this.commonService.setMagicModeLoaderListener(false);
            console.log('Error in tab while adding fields: ', err);
        });
    }
    createFieldsForTable(apiData, component, droppedWidget, tableCardData) {
        this.backendService.write(apiData).subscribe((result) => {
            let apiResponse = returnAPIStatus(result.data);
            if (apiResponse.success) {
                if (result.data != undefined) {
                    if (tableCardData) {
                        result.data.push({
                            data: { _id: tableCardData._id, key: tableCardData.key },
                        });
                    }
                    this.createdField = result.data;
                    this.snackBar.openFromComponent(ToasterComponent, showAPIStatus(result.data || [{ isSuccess: true }], result.message, 'Create'));
                    this.createFieldViewsForTable(result.data, droppedWidget);
                }
                else if ('error' in result) {
                    this.commonService.setMagicModeLoaderListener(false);
                    this.snackBar.openFromComponent(ToasterComponent, showAPIStatus([], result.data[apiResponse.failedIndex || 0].message));
                }
            }
            else {
                this.commonService.setMagicModeLoaderListener(false);
                this.snackBar.openFromComponent(ToasterComponent, showAPIStatus([], result.data[apiResponse.failedIndex || 0].message));
            }
        }, (err) => {
            this.commonService.setMagicModeLoaderListener(false);
            console.log('Error in tab while adding fields: ');
        });
    }
    createFieldViewsForAOO(apiResult, droppedWidget) {
        let fieldViewData = [];
        let tableField = {};
        let tableCardField = {};
        //Only proceed if all 3 fields are created
        if (apiResult.length == 1) {
            apiResult.forEach((data) => {
                if (data.data) {
                    //this is a table
                    if (data.data.fType == 19) {
                        tableField = data.data;
                        let viewObject1 = {
                            '1240': {
                                elementType: 3,
                                layout: {
                                    x: 0,
                                    y: 0,
                                    rows: 26,
                                    cols: 12,
                                },
                                theme: {
                                    'font-size': '12px !important',
                                    'font-weight': '500',
                                    color: '#6C757D',
                                },
                                valRepresentation: 4,
                                isVisible: true,
                            },
                        };
                        viewObject1 = {
                            ...viewObject1,
                            headerContents: this.headerContents,
                            partialEdit: this.partialEdit,
                            readSource: this.readSource,
                        };
                        fieldViewData.push({
                            fields_id: data.data._id,
                            name: data.data._id,
                            view: viewObject1,
                        });
                        tableCardField = data.data;
                        let viewObject2 = {
                            '1240': {
                                layout: {
                                    x: 0,
                                    y: droppedWidget.y,
                                    rows: 20,
                                    cols: 2,
                                },
                                valRepresentation: 44,
                                isVisible: true,
                            },
                        };
                        viewObject2 = {
                            ...viewObject2,
                            headerContents: this.headerContents,
                            partialEdit: this.partialEdit,
                            readSource: this.readSource,
                        };
                        fieldViewData.push({
                            fields_id: data.data._id,
                            name: data.data._id,
                            view: viewObject2,
                        });
                    }
                }
            });
            //further ensure if all fields are created
            if (fieldViewData.length == 2) {
                const userCredentials = this.commonService.getUserCredentials();
                const fieldViewApiData = {
                    orgs_id: userCredentials.orgId,
                    users_id: userCredentials.userId,
                    roles_id: userCredentials.roleId,
                    action: 1,
                    data: fieldViewData,
                    collection: 'fieldviews',
                };
                this.backendService.write(fieldViewApiData).subscribe((result) => {
                    console.log('Table fieldView added ', result);
                    let apiResponse = returnAPIStatus(result.data);
                    if (apiResponse.success) {
                        let tableFieldView = {};
                        let tableCardFieldView = {};
                        this.createdFieldView = result.data;
                        result.data.forEach((data) => {
                            if (data.data) {
                                //this is a table
                                if (data.data.view['1240'].valRepresentation == 4) {
                                    tableFieldView = data.data;
                                }
                                else if (data.data.view['1240'].valRepresentation == 44) {
                                    tableCardFieldView = data.data;
                                }
                            }
                        });
                        //store field and fieldView of table and table card
                        let tableData = [tableField, tableFieldView];
                        let tableCardData = [tableCardField, tableCardFieldView];
                        this.createListViewMap(tableData, tableCardData);
                    }
                    else {
                        this.commonService.setMagicModeLoaderListener(false);
                        this.snackBar.openFromComponent(ToasterComponent, showAPIStatus([], result.data[apiResponse.failedIndex || 0].message));
                    }
                }, (error) => {
                    this.commonService.setMagicModeLoaderListener(false);
                    console.log('Error in tab while adding field view ', error);
                });
            }
        }
    }
    createFieldViewsForTable(apiResult, droppedWidget) {
        let fieldViewData = [];
        let tableField = {};
        let tableCardField = {};
        //Only proceed if all 3 fields are created
        if (apiResult.length == 2) {
            apiResult.forEach((data) => {
                if (data.data) {
                    //this is a table
                    if (data.data.fType == 100) {
                        tableField = data.data;
                        let viewObject = {
                            '1240': {
                                elementType: 3,
                                layout: {
                                    x: 0,
                                    y: 0,
                                    rows: 26,
                                    cols: 12,
                                },
                                theme: {
                                    'font-size': '12px !important',
                                    'font-weight': '500',
                                    color: '#6C757D',
                                },
                                valRepresentation: 4,
                                isVisible: true,
                            },
                        };
                        if (this.headerContents && this.headerContents.length > 0) {
                            viewObject = {
                                ...viewObject,
                                headerContents: this.headerContents,
                            };
                        }
                        fieldViewData.push({
                            fields_id: data.data._id,
                            name: data.data._id,
                            view: viewObject,
                        });
                    }
                    else if (data.data.fType != 100) {
                        tableCardField = data.data;
                        let viewObject = {
                            '1240': {
                                layout: {
                                    x: 0,
                                    y: droppedWidget.y,
                                    rows: 20,
                                    cols: 2,
                                },
                                valRepresentation: 44,
                                isVisible: true,
                            },
                        };
                        viewObject = { ...viewObject, headerContents: this.headerContents };
                        fieldViewData.push({
                            fields_id: data.data._id,
                            name: data.data._id,
                            view: viewObject,
                        });
                    }
                }
            });
            //further ensure if all fields are created
            if (fieldViewData.length == 2) {
                const userCredentials = this.commonService.getUserCredentials();
                const fieldViewApiData = {
                    orgs_id: userCredentials.orgId,
                    users_id: userCredentials.userId,
                    roles_id: userCredentials.roleId,
                    action: 1,
                    data: fieldViewData,
                    collection: 'fieldviews',
                };
                this.backendService.write(fieldViewApiData).subscribe((result) => {
                    let apiResponse = returnAPIStatus(result.data);
                    if (apiResponse.success) {
                        let tableFieldView = {};
                        let tableCardFieldView = {};
                        this.createdFieldView = result.data;
                        result.data.forEach((data) => {
                            if (data.data) {
                                //this is a table
                                if (data.data.view['1240'].valRepresentation == 4) {
                                    tableFieldView = data.data;
                                }
                                else if (data.data.view['1240'].valRepresentation == 44) {
                                    tableCardFieldView = data.data;
                                }
                            }
                        });
                        //store field and fieldView of table and table card
                        let tableData = [tableField, tableFieldView];
                        let tableCardData = [tableCardField, tableCardFieldView];
                        this.createListViewMap(tableData, tableCardData);
                    }
                    else {
                        this.commonService.setMagicModeLoaderListener(false);
                        this.snackBar.openFromComponent(ToasterComponent, showAPIStatus([], result.data[apiResponse.failedIndex || 0].message));
                    }
                }, (error) => {
                    this.commonService.setMagicModeLoaderListener(false);
                });
            }
        }
    }
    createFieldViewsForTableExisting(data, viewMapId, createViewMap = false, tableF, tablefV) {
        let fieldViewData = [];
        let tableField = {};
        let tableCardField = {};
        //Only proceed if all 3 fields are created
        const fieldId = data.data._id;
        tableCardField['_id'] = fieldId;
        tableCardField['key'] = data.data.key;
        const fieldView = {
            '1240': {
                layout: {
                    x: 0,
                    y: data.layout.y,
                    rows: 20,
                    cols: 2,
                },
                valRepresentation: 44,
                isVisible: true,
            },
        };
        fieldViewData.push({
            fields_id: fieldId,
            name: fieldId,
            view: fieldView,
        });
        const userCredentials = this.commonService.getUserCredentials();
        const fieldViewApiData = {
            orgs_id: userCredentials.orgId,
            users_id: userCredentials.userId,
            roles_id: userCredentials.roleId,
            action: 1,
            data: fieldViewData,
            collection: 'fieldviews',
        };
        this.backendService.write(fieldViewApiData).subscribe((result) => {
            let apiResponse = returnAPIStatus(result.data);
            if (apiResponse.success) {
                let tableFieldView = {};
                let tableCardFieldView = {};
                this.createdFieldView = result.data;
                result.data.forEach((data) => {
                    if (data.data) {
                        //this is a table
                        if (data.data.view['1240'].valRepresentation == 4) {
                            tableFieldView = data.data;
                        }
                        else if (data.data.view['1240'].valRepresentation == 44) {
                            tableCardFieldView = data.data;
                        }
                    }
                });
                //store field and fieldView of table and table card
                if (createViewMap && tableF && tablefV) {
                    tableField = tableF;
                    tableFieldView = tablefV;
                    let tableData = [tableField, tableFieldView];
                    let tableCardData = [tableCardField, tableCardFieldView];
                    this.createListViewMap(tableData, tableCardData);
                }
                else {
                    let viewObject = {
                        key: data.data.key,
                        fieldviews_id: tableCardFieldView._id,
                        viewMapId: viewMapId,
                    };
                    this.insertTableIntoViewMap(fieldId, viewObject);
                }
            }
            else {
                this.commonService.setMagicModeLoaderListener(false);
                this.snackBar.openFromComponent(ToasterComponent, showAPIStatus([], result.data[apiResponse.failedIndex || 0].message));
            }
        }, (error) => {
            this.commonService.setMagicModeLoaderListener(false);
        });
    }
    //this function calls a write API to create a new list viewMap for o2m,m2m,aoo
    createListViewMap(tableData, tableCardData) {
        // console.log("This is the create listView", fieldData, fieldViewData);
        //check if both fields and fieldViews are properly created
        if (tableData[0]._id &&
            tableData[1]._id &&
            tableCardData[0]._id &&
            tableCardData[1]._id) {
            //construct viewMap
            let viewMap = {
                viewType: 1,
                view: {
                    header: {},
                    body: {},
                },
            };
            viewMap.view.body[tableData[0]._id] = {
                key: tableData[0].key,
                fieldviews_id: tableData[1]._id,
                elementType: 0,
                childs: {},
            };
            const userCredentials = this.commonService.getUserCredentials();
            const fieldViewApiData = {
                orgs_id: userCredentials.orgId,
                users_id: userCredentials.userId,
                roles_id: userCredentials.roleId,
                action: 1,
                tableKey: tableCardData[0]._id,
                data: [viewMap],
                collection: 'viewmaps',
            };
            this.backendService.write(fieldViewApiData).subscribe((result) => {
                let apiResponse = returnAPIStatus(result.data);
                if (apiResponse.success) {
                    let viewObject = {
                        key: tableCardData[0].key,
                        fieldviews_id: tableCardData[1]._id,
                        viewMapId: result.data[0].data._id,
                    };
                    this.insertTableIntoViewMap(tableCardData[0]._id, viewObject);
                }
                else {
                    this.commonService.setMagicModeLoaderListener(false);
                    this.snackBar.openFromComponent(ToasterComponent, showAPIStatus([], result.data[apiResponse.failedIndex || 0].message));
                }
            }, (error) => {
                this.commonService.setMagicModeLoaderListener(false);
            });
        }
    }
    //should optimize this later
    insertTableIntoViewMap(fieldId, viewObj) {
        //ensure if all field views are created
        if (fieldId) {
            let viewMap = structuredClone(this.viewMap);
            insertIntoViewMap(viewMap['body'], this.gridFieldKey, viewObj, fieldId);
            const userCredentials = this.commonService.getUserCredentials();
            const data = {
                orgs_id: userCredentials.orgId,
                // departments_id: '00000001',
                users_id: userCredentials.userId,
                roles_id: userCredentials.roleId,
                action: 1,
                data: [
                    {
                        view: viewMap,
                        _id: this.viewMapId.substring(0, 8),
                    },
                ],
                collection: 'viewmaps',
            };
            this.backendService.updateAPI(data).subscribe((result) => {
                let apiResponse = returnAPIStatus(result.data);
                if (apiResponse.success) {
                    this.updatedViewMap = result.data[0].data;
                    this.commonService.setSelectedElement({
                        key: fieldId,
                        grid: GRID_TYPES[1],
                        gridKey: this.gridKey,
                    });
                    if (Object.keys(this.changedItems).length > 0) {
                        this.containerFieldChanged(this.changedItems, 'table');
                    }
                    else {
                        this.commonService.changePage(0);
                    }
                    this.commonService.setMagicModeLoaderListener(false);
                    this.snackBar.openFromComponent(ToasterComponent, showAPIStatus(result.data || [{ isSuccess: true }], result.message, 'Update'));
                }
                else {
                    this.commonService.setMagicModeLoaderListener(false);
                    this.snackBar.openFromComponent(ToasterComponent, showAPIStatus([], result.data[apiResponse.failedIndex || 0].message));
                }
            }, (err) => {
                this.commonService.setMagicModeLoaderListener(false);
                this.snackBar.openFromComponent(ToasterComponent, showAPIStatus([], err.error.message));
            });
        }
    }
    onEmptyCellContainer(item, itemComponent) {
        const keysInPolicy = Object.keys(this.child);
        let action = item['action'];
        this.dialogFieldDropped = false;
        this.containerFieldChangeDueToDrop = true;
        if (action === 'create' && item.data !== undefined) {
            // item = item['1240'];
            let fieldViews = item.data[1];
            let fields = item.data[0];
            // !SCREEN SIZE HARDCODED
            fieldViews['1240']['layout'].x = itemComponent.x;
            fieldViews['1240']['layout'].y = itemComponent.y;
            fieldViews['1240']['layout'].cols = itemComponent.cols;
            fieldViews['1240']['layout'].rows = 4;
            fieldViews['1240'].isVisible = true;
            fieldViews['1240']['visibility'] =
                VISIBILITY_ENUM['LABEL_WITH_COLON_AND_VALUE'];
            this.createFields(fields, fieldViews);
        }
        else if (action === 'existingField' &&
            !keysInPolicy.includes(item['1240'].key)) {
            item['1240']['layout'].x = itemComponent.x;
            item['1240']['layout'].y = itemComponent.y;
            item['1240']['visibility'] =
                VISIBILITY_ENUM['LABEL_WITH_COLON_AND_VALUE'];
            this.createExistingFieldViews(itemComponent, item);
        }
        else {
            this.throwError('Cannot add same field twice');
        }
    }
    throwError(message) {
        this.snackBar.openFromComponent(ToasterComponent, showAPIStatus([], message));
    }
    // This creates fields on drag and drop of new fields
    createFields(fields, fieldViews) {
        const userCredentials = this.commonService.getUserCredentials();
        const data = {
            orgs_id: userCredentials.orgId,
            // departments_id: '00000001',
            users_id: userCredentials.userId,
            roles_id: userCredentials.roleId,
            data: [fields],
            action: 1,
            typeId: '',
            viewMapId: this.viewMapId.substring(0, 8),
            collection: 'fields',
        };
        this.commonService.setMagicModeLoaderListener(true);
        this.backendService.write(data).subscribe((result) => {
            let apiResponse = returnAPIStatus(result.data);
            if (apiResponse.success) {
                this.createdField = result.data;
                this.createFieldViews(fieldViews, result.data[0].data); //! ONLY HANDLING FOR SINGLE CREATE
                this.snackBar.openFromComponent(ToasterComponent, showAPIStatus(result.data || [{ isSuccess: true }], result.message, 'Create'));
            }
            else {
                this.commonService.setMagicModeLoaderListener(false);
                this.snackBar.openFromComponent(ToasterComponent, showAPIStatus([], result.data[apiResponse.failedIndex || 0].message));
            }
        }, (error) => {
            this.commonService.setMagicModeLoaderListener(false);
            this.snackBar.openFromComponent(ToasterComponent, showAPIStatus([], error.error.message, 'Create'));
        });
    }
    // This creates field views on drag and drop of existing fields
    createExistingFieldViews(itemComponent, item) {
        let fieldId = item['1240'].key;
        let fieldKey = item['1240'].field_key;
        //! CAN BE OPTIMIZED
        let fieldViews = {
            valRepresentation: 0,
            name: item['1240'].name,
            '1240': {
                layout: item['1240'].layout,
                theme: {
                    // 'font-size': '12px !important',
                    'font-weight': '400',
                },
                isVisible: true,
            },
        };
        const userCredentials = this.commonService.getUserCredentials();
        const data = {
            orgs_id: userCredentials.orgId,
            // departments_id: '00000001',
            users_id: userCredentials.userId,
            roles_id: userCredentials.roleId,
            data: [
                {
                    name: fieldId,
                    fields_id: fieldId,
                    view: fieldViews,
                },
            ],
            action: 1,
            source: 'fieldviews',
        };
        this.backendService.write(data).subscribe((result) => {
            let apiResponse = returnAPIStatus(result.data);
            if (apiResponse.success) {
                let fieldviews_id = result.savedData._id;
                let viewMapObj = {
                    key: fieldKey,
                    fieldviews_id: result.savedData._id,
                };
                let fieldObj = {
                    _id: fieldId,
                };
                this.insertInViewMap(viewMapObj, fieldObj, result.savedData);
                this.snackBar.openFromComponent(ToasterComponent, showAPIStatus(result.data || [{ isSuccess: true }], result.message, 'Create'));
            }
            else {
                this.snackBar.openFromComponent(ToasterComponent, showAPIStatus([], result.data[apiResponse.failedIndex || 0].message));
            }
        }, (error) => {
            this.snackBar.openFromComponent(ToasterComponent, showAPIStatus([], error.error.message, 'Create'));
        });
    }
    // This creates field views on drag and drop of new fields
    createFieldViews(fieldViews, field) {
        let fieldId = field._id || '';
        let fieldKey = field.key || '';
        const userCredentials = this.commonService.getUserCredentials();
        const data = {
            orgs_id: userCredentials.orgId,
            // departments_id: '00000001',
            users_id: userCredentials.userId,
            roles_id: userCredentials.roleId,
            data: [
                {
                    name: fieldId,
                    fields_id: fieldId,
                    view: fieldViews,
                },
            ],
            action: 1,
            collection: 'fieldviews',
        };
        this.backendService.write(data).subscribe((result) => {
            let apiResponse = returnAPIStatus(result.data);
            if (apiResponse.success) {
                let viewMapObj = {
                    key: fieldKey,
                    fieldviews_id: result.data[0].data._id,
                };
                if (result.data[0].data.view['1240'].valRepresentation == 33) {
                    // viewMapObj['elementType'] = 3;
                }
                this.createdFieldView = result.data;
                this.insertInViewMap(viewMapObj, field, result.data[0].data);
                this.snackBar.openFromComponent(ToasterComponent, showAPIStatus(result.data || [{ isSuccess: true }], result.message, 'Create'));
            }
            else {
                this.commonService.setMagicModeLoaderListener(false);
                this.snackBar.openFromComponent(ToasterComponent, showAPIStatus([], result.data[apiResponse.failedIndex || 0].message));
            }
        }, (error) => {
            this.commonService.setMagicModeLoaderListener(false);
            this.snackBar.openFromComponent(ToasterComponent, showAPIStatus([], error.error.message, 'Create'));
        });
    }
    // This updates viewMap on drag and drop of new fields
    insertInViewMap(obj, field, fieldView) {
        let id = field._id || '';
        if (id !== '') {
            if (this.gridKey == 'header') {
                this.viewMap.header[id] = obj;
            }
            else if (this.gridKey == 'body') {
                this.viewMap.body[id] = obj;
            }
            else if (this.gridKey == 'footer') {
                this.viewMap.footer[id] = obj;
            }
        }
        insertIntoViewMap(this.viewMap['body'], this.gridFieldKey, obj, id);
        //handle a case in if where the obj goes inside child
        // const data = {
        //   _id: '00000001',
        //   view: this.viewMap,
        // };
        const userCredentials = this.commonService.getUserCredentials();
        const data = {
            orgs_id: userCredentials.orgId,
            // departments_id: '00000001',
            users_id: userCredentials.userId,
            action: 1,
            roles_id: userCredentials.roleId,
            data: [
                {
                    view: this.viewMap,
                    _id: this.viewMapId.substring(0, 8),
                },
            ],
            collection: 'viewmaps',
            // "viewMapId": "00000001",
            // query: [['_id', 'in', [this.viewMapId.substring(0, 8)]]],
        };
        this.backendService.updateAPI(data).subscribe((result) => {
            let apiResponse = returnAPIStatus(result.data);
            if (apiResponse.success) {
                this.updatedViewMap = result.data[0].data;
                if (Object.keys(this.changedItems).length > 0) {
                    this.containerFieldChanged(this.changedItems);
                }
                else {
                    this.containerFieldChangeDueToDrop = false;
                    this.commonService.setUpdateDataInPolicyListener({
                        type: 'create',
                        data: {
                            viewMap: this.updatedViewMap,
                            fieldViews: this.createdFieldView,
                            field: this.createdField,
                            update: [],
                        },
                    });
                    this.commonService.setMagicModeLoaderListener(false);
                }
                console.log('!! response from updateAPI', result);
                this.commonService.setCompleteViewMap(result.data[0].data);
                this.commonService.setViewDetails(result.data.view, result.data._id);
                this.child[id] = newField;
                this.child = structuredClone(this.child);
                let floatingWindow = structuredClone(newField);
                floatingWindow['fieldviews_id'] = fieldView._id;
                this.commonService.setSelectedElementKey({
                    key: id,
                    grid: GRID_TYPES[4],
                    gridKey: this.gridKey,
                });
                this.commonService.handleSelect({
                    field: floatingWindow,
                    action: 'create',
                    parentGrid: 'container',
                });
                // this.commonService.setHandleContainerDrop(this.element._id || '');
                // this.onAddContainerItems(id);
                //--------seemed unnecessary as of now
                // window.dispatchEvent(new Event('resize'));
                this.snackBar.openFromComponent(ToasterComponent, showAPIStatus(result.data || [{ isSuccess: true }], result.message, 'Update'));
            }
            else {
                this.commonService.setMagicModeLoaderListener(false);
                this.snackBar.openFromComponent(ToasterComponent, showAPIStatus([], result.data[apiResponse.failedIndex || 0].message));
            }
        }, (error) => {
            console.log('!! error from updateAPI');
            this.commonService.setMagicModeLoaderListener(false);
            this.snackBar.openFromComponent(ToasterComponent, showAPIStatus([], error.error.message));
        });
        let newField = { ...field, ...fieldView.view };
        newField = insertFieldViewsIntoScreenSize(newField);
        // ! SEVERE SCREEN SIZE HARDCODE
        if (isNotPresent(newField['1240'].isVisible)) {
            newField['1240'].isVisible = true;
        }
        // ! ---------------------------
    }
    //this function increases the height of the container on adding new items based on the heights and position of contents
    onAddContainerItems(field_id) {
        if (this.child[field_id]) {
            let droppedItemrow = this.child[field_id][1240].layout.rows;
            let droppedItemLayout = this.child[field_id][1240].layout;
            let droppedItemX = droppedItemLayout.x;
            let droppedItemY = droppedItemLayout.y;
            let childKeys = Object.keys(this.child);
            let maxHeightX1 = 0;
            let maxHeightX2 = 0;
            childKeys.forEach((childKey) => {
                let childFormLayout = this.child[childKey][1240].layout;
                let childFormRows = childFormLayout.rows;
                let childFormX = childFormLayout.x;
                if (childFormX == 0) {
                    maxHeightX1 += childFormRows;
                }
                if (childFormX == 1) {
                    maxHeightX2 += childFormRows;
                }
            });
            if (droppedItemX == 0) {
                if (maxHeightX1 - droppedItemrow >= maxHeightX2) {
                    this.updateContainerHeight(droppedItemrow + 2, []);
                }
                else if (maxHeightX1 - droppedItemrow < maxHeightX2 &&
                    maxHeightX1 - maxHeightX2 > 0) {
                    this.updateContainerHeight(maxHeightX1 - maxHeightX2 + 1, []);
                }
            }
            if (droppedItemX == 1) {
                if (maxHeightX2 - droppedItemrow >= maxHeightX1) {
                    this.updateContainerHeight(droppedItemrow + 2, []);
                }
                else if (maxHeightX2 - droppedItemrow < maxHeightX1 &&
                    maxHeightX2 - maxHeightX1 > 0) {
                    this.updateContainerHeight(maxHeightX2 - maxHeightX1 + 1, []);
                }
            }
        }
    }
    //this function decreases the height of the container on deleting items based on the heights and position of contents
    onDeleteContainerItems(field_id) {
        if (this.child[field_id]) {
            let droppedItemrow = this.child[field_id][1240].layout.rows;
            let droppedItemLayout = this.child[field_id][1240].layout;
            let droppedItemX = droppedItemLayout.x;
            let droppedItemY = droppedItemLayout.y;
            let childKeys = Object.keys(this.child);
            let maxHeightX1 = 0;
            let maxHeightX2 = 0;
            childKeys.forEach((childKey) => {
                let childFormLayout = this.child[childKey][1240].layout;
                let childFormRows = childFormLayout.rows;
                let childFormX = childFormLayout.x;
                if (childFormX == 0) {
                    maxHeightX1 += childFormRows;
                }
                if (childFormX == 1) {
                    maxHeightX2 += childFormRows;
                }
            });
            if (droppedItemX == 0) {
                if (maxHeightX1 - droppedItemrow >= maxHeightX2) {
                    this.updateContainerHeight(-(droppedItemrow + 2), []);
                }
                else if (maxHeightX1 - droppedItemrow < maxHeightX2 &&
                    maxHeightX1 - maxHeightX2 > 0) {
                    this.updateContainerHeight(-(maxHeightX1 - maxHeightX2 + 1), []);
                }
            }
            if (droppedItemX == 1) {
                if (maxHeightX2 - droppedItemrow >= maxHeightX1) {
                    this.updateContainerHeight(-(droppedItemrow + 2), []);
                }
                else if (maxHeightX2 - droppedItemrow < maxHeightX1 &&
                    maxHeightX2 - maxHeightX1 > 0) {
                    this.updateContainerHeight(-(maxHeightX2 - maxHeightX1 + 1), []);
                }
            }
        }
    }
    onChangeContainerItems(maxHeight, changedData, type) {
        let fields = {};
        let fieldViews = {};
        let extra = {};
        getBifurcatedDataFromField(flattenObj(this.element), fields, fieldViews, extra);
        fieldViews = unflattenObject(fieldViews);
        // let containerHeight = fieldViews[1240].layout.rows;
        // let conversion = 1.5 * maxHeight + 3;
        // if (conversion - containerHeight != 0) {
        //   this.updateContainerHeight(conversion - containerHeight, changedData);
        // } else {
        const userCredentials = this.commonService.getUserCredentials();
        const fieldViewData = {
            orgs_id: userCredentials.orgId,
            // departments_id: '00000001',
            users_id: userCredentials.userId,
            action: 1,
            roles_id: userCredentials.roleId,
            data: changedData,
            collection: 'fieldviews',
            // "viewMapId": "00000001",
            // query: [['_id', 'in', [this.child[key].fieldviews_id]]],
        };
        this.backendService.updateAPI(fieldViewData).subscribe((fieldViewResult) => {
            let apiResponse = returnAPIStatus(fieldViewResult.data);
            if (apiResponse.success) {
                this.snackBar.openFromComponent(ToasterComponent, showAPIStatus(fieldViewResult.data || [{ isSuccess: true }], fieldViewResult.message, 'Update'));
                console.log('ON CHANGE HAS BEEN CALLED');
                this.commonService.setMagicModeLoaderListener(false);
                if (this.containerFieldChangeDueToReorder) {
                    this.containerFieldChangeDueToReorder = false;
                    this.commonService.setUpdateDataInPolicyListener({
                        type: 'reorder',
                        data: {
                            update: fieldViewResult.data,
                        },
                    });
                    this.commonService.setMagicModeLoaderListener(false);
                }
                if (this.containerFieldChangeDueToDelete) {
                    this.containerFieldChangeDueToDelete = false;
                    this.commonService.setUpdateDataInPolicyListener({
                        type: 'delete',
                        data: {
                            viewMap: this.updatedViewMap,
                            fieldViews: fieldViewResult.data,
                        },
                    });
                }
                if (this.containerFieldChangeDueToDrop && type != 'table') {
                    this.containerFieldChangeDueToDrop = false;
                    this.commonService.setUpdateDataInPolicyListener({
                        type: 'create',
                        data: {
                            viewMap: this.updatedViewMap,
                            fieldViews: this.createdFieldView,
                            field: this.createdField,
                            update: fieldViewResult.data,
                        },
                    });
                }
                else if (this.containerFieldChangeDueToDrop && type == 'table') {
                    this.commonService.changePage(0);
                }
            }
            else {
                this.snackBar.openFromComponent(ToasterComponent, showAPIStatus([], fieldViewResult.data[apiResponse.failedIndex || 0].message, 'Update'));
            }
        }, (error) => {
            this.commonService.setMagicModeLoaderListener(false);
            this.snackBar.openFromComponent(ToasterComponent, showAPIStatus([], error.error.message));
        });
        // }
    }
    //This function increases the height of the container in which new element is dropped
    updateContainerHeight(height, changedData) {
        console.log('updating container height by :', height);
        let fields = {};
        let fieldViews = {};
        let extra = {};
        getBifurcatedDataFromField(flattenObj(this.element), fields, fieldViews, extra);
        fieldViews = unflattenObject(fieldViews);
        fieldViews[1240].layout.rows += height;
        changedData.push({
            view: { ...fieldViews },
            _id: this.element.fieldviews_id,
        });
        const userCredentials = this.commonService.getUserCredentials();
        const fieldViewData = {
            orgs_id: userCredentials.orgId,
            // departments_id: '00000001',
            users_id: userCredentials.userId,
            action: 1,
            roles_id: userCredentials.roleId,
            data: changedData,
            collection: 'fieldviews',
            // "viewMapId": "00000001",
            // query: [['_id', 'in', [this.element.fieldviews_id]]],
        };
        this.backendService.updateAPI(fieldViewData).subscribe((fieldViewResult) => {
            let apiResponse = returnAPIStatus(fieldViewResult.data);
            if (apiResponse.success) {
                // this.snackBar.openFromComponent(
                //   ToasterComponent,
                //   showAPIStatus(
                //     fieldViewResult.data || [{ isSuccess: true }],
                //     fieldViewResult.message,
                //     'Update',
                //   ),
                // );
                this.commonService.changePage(0);
            }
            else {
                this.snackBar.openFromComponent(ToasterComponent, showAPIStatus([], fieldViewResult.data[apiResponse.failedIndex || 0].message, 'Update'));
            }
        }, (error) => {
            this.commonService.setMagicModeLoaderListener(false);
            this.snackBar.openFromComponent(ToasterComponent, showAPIStatus([], error.error.message));
        });
    }
    updateContainerHeightAfterDelete() {
        let fields = {};
        let fieldViews = {};
        let extra = {};
        getBifurcatedDataFromField(flattenObj(this.element), fields, fieldViews, extra);
        fieldViews = unflattenObject(fieldViews);
        fieldViews[1240].layout.rows -= 2;
        console.log(fieldViews, 'fieldviews');
        const userCredentials = this.commonService.getUserCredentials();
        const fieldViewData = {
            orgs_id: userCredentials.orgId,
            // departments_id: '00000001',
            users_id: userCredentials.userId,
            roles_id: userCredentials.roleId,
            action: 1,
            data: [{ view: { ...fieldViews }, _id: this.element.fieldviews_id }],
            collection: 'fieldviews',
            // "viewMapId": "00000001",
            // query: [['_id', 'in', [this.element.fieldviews_id]]],
        };
        this.backendService.updateAPI(fieldViewData).subscribe((fieldViewResult) => {
            let apiResponse = returnAPIStatus(fieldViewResult.data);
            if (apiResponse.success) {
                this.snackBar.openFromComponent(ToasterComponent, showAPIStatus(fieldViewResult.data || [{ isSuccess: true }], fieldViewResult.message, 'Update'));
                this.commonService.changePage(0);
            }
            else {
                this.snackBar.openFromComponent(ToasterComponent, showAPIStatus([], fieldViewResult.data[apiResponse.failedIndex || 0].message, 'Update'));
            }
        }, (error) => {
            this.snackBar.openFromComponent(ToasterComponent, showAPIStatus([], error.error.message));
        });
    }
    //this function emits selected element (used in magic mode for selecting an element)
    selectItem(item, event) {
        event.stopPropagation();
        if (this.magicModeEnabled && !this.inMagicModal) {
            if (item !== undefined)
                this.commonService.setSelectedElement({
                    key: item,
                    grid: GRID_TYPES[4],
                    gridKey: this.gridKey,
                });
        }
    }
    //tooltip for developer mode
    getTooltipContent(column) {
        return `
      ${column.key},
      ${column.value.fieldviews_id},
      ${this.viewMapId.substring(0, 8)}
    `;
    }
    isLastElementDeletedFunction(element) {
        //sort according to y
        let elementWithX0 = {};
        let elementWithX1 = {};
        let objectKeys = Object.keys(this.element.childs);
        for (const elementKey of objectKeys) {
            const element = this.element.childs[elementKey]['1240'];
            if (element.layout.x == 0) {
                elementWithX0[elementKey] = element;
            }
            else if (element.layout.x == 1) {
                elementWithX1[elementKey] = element;
            }
        }
        let objectKeys0 = Object.keys(elementWithX0).sort((a, b) => {
            const valueA = elementWithX0[a].layout.y;
            const valueB = elementWithX0[b].layout.y;
            return valueA - valueB;
        });
        let objectKeys1 = Object.keys(elementWithX1).sort((a, b) => {
            const valueA = elementWithX1[a].layout.y;
            const valueB = elementWithX1[b].layout.y;
            return valueA - valueB;
        });
        let isLastInFirstColumn = false;
        let isLastInSecondColumn = false;
        if (objectKeys0.length > 0)
            isLastInFirstColumn = objectKeys0[objectKeys0.length - 1] == element;
        if (objectKeys1.length > 0)
            isLastInSecondColumn = objectKeys1[objectKeys1.length - 1] == element;
        return isLastInFirstColumn || isLastInSecondColumn;
    }
    addExistingFieldTable(element) {
        const ctaData = element.cta.click.detail.data;
        const userCredentails = this.commonService.getUserCredentials();
        const apiData = {
            orgs_id: userCredentails.orgId,
            users_id: userCredentails.userId,
            roles_id: userCredentails.roleId,
            source: ctaData && ctaData['relation.source']
                ? ctaData['relation.source']._id
                : this.tabId,
            viewType: 1,
            tabId: ctaData._id,
        };
        //Set loader true here
        this.commonService.setMagicModeLoaderListener(true);
        this.backendService.getViewMap(apiData).subscribe((response) => {
            console.log('Response of getViewMap in container ', response);
            const viewmaps = response.result.viewmaps;
            if (viewmaps && viewmaps.length != 0) {
                viewmaps.forEach((viMap) => {
                    const [fieldKeys, fieldViewIDs, tableKeys, tableViewIDs, canvasKeys, tabKeys,] = getKeysFromViewMap(viMap.view, {}, [], [], [], {}, [], {});
                    let query = '';
                    console.log('Get read of relation fieldKeys ', fieldKeys, ' fieldviewIds ', fieldViewIDs);
                    this.getViewData(query, fieldKeys, fieldViewIDs, element, viMap.view, viMap._id);
                });
            }
            else {
                this.commonService.setMagicModeLoaderListener(false);
            }
        }, (error) => {
            //Set loader false
            console.log('Error while getting getViewMap ', error);
            if (error.status !== 404) {
                this.commonService.setMagicModeLoaderListener(false);
                this.snackBar.openFromComponent(ToasterComponent, showAPIStatus([], error.error.message));
            }
            else {
                if (ctaData.fType == 19) {
                    console.log('Add fieldview for AoO ctaData ', ctaData);
                    const apiData = [
                        {
                            data: {
                                fType: ctaData.fType,
                                key: ctaData.key,
                                _id: ctaData._id,
                            },
                        },
                    ];
                    this.createFieldViewsForAOO(apiData, {
                        ...element.cta.click.detail.layout,
                    });
                }
                else {
                    const fieldData = [
                        {
                            dbConfig: {
                                source: ctaData['relation.source'].key,
                                idex: false,
                                dbType: 0,
                            },
                            fType: 100,
                            valueType: 3,
                            typeId: [
                                this.viewMapType == null ? '00000000' : this.viewMapType,
                            ],
                        },
                    ];
                    const userCredentials = this.commonService.getUserCredentials();
                    const apiData = {
                        orgs_id: userCredentials.orgId,
                        action: 1,
                        users_id: userCredentials.userId,
                        roles_id: userCredentials.roleId,
                        data: fieldData,
                        viewMapId: this.viewMapId.substring(0, 8),
                        collection: 'fields',
                    };
                    this.createFieldsForTable(apiData, 'table', { ...element.cta.click.detail.layout }, ctaData);
                }
            }
        });
        this.updateField(ctaData.typeId, ctaData._id || '', false);
    }
    getViewData(query, projection, fieldViewId, element, view, viewMapId) {
        let newFieldFormat = newGETFormat(projection, '', [], query, '', '', '');
        const userCredentials = this.commonService.getUserCredentials();
        const data = {
            orgs_id: userCredentials.orgId,
            users_id: userCredentials.userId,
            roles_id: userCredentials.roleId,
            fields: newFieldFormat,
            fieldViews: fieldViewId.filter((fv_id) => fv_id != null),
            collection: element.cta.click.detail.data &&
                element.cta.click.detail.data['relation.source']
                ? element.cta.click.detail.data['relation.source'].key
                : this.collection,
        };
        this.commonService.setMagicModeLoaderListener(true);
        this.backendService.readv4(data).subscribe((response) => {
            console.log('Get read of relation field data ', response);
            // Check for all the fields and fieldviews in viewmap
            const fields = response.result.fields;
            const fieldViews = response.result.fieldView;
            let present = true;
            // Check fields and fieldviews are present or not
            present = this.checkFieldAndFieldViewsPresentInViewMap(fields, fieldViews, view['header'], present);
            if (present) {
                present = this.checkFieldAndFieldViewsPresentInViewMap(fields, fieldViews, view['body'], present);
            }
            let tableField;
            let tableFieldView;
            for (let bodyKey in view['body']) {
                const field = fields.find((f) => f._id === bodyKey);
                if (field && field.fType === 100) {
                    tableField = field;
                    const fieldView = fieldViews.find((fV) => fV.fields_id === field._id);
                    if (fieldView) {
                        tableFieldView = fieldView;
                    }
                }
            }
            console.log('Present flag after read API ', present);
            if (present) {
                //create field view
                this.createFieldViewsForTableExisting(element.cta.click.detail, viewMapId, false);
            }
            else {
                // create field view
                this.createFieldViewsForTableExisting(element.cta.click.detail, viewMapId, true, tableField, tableFieldView);
            }
        }, (error) => {
            // Set loader false
            this.commonService.setMagicModeLoaderListener(false);
            this.snackBar.openFromComponent(ToasterComponent, showAPIStatus([], error.error.message));
        });
    }
    checkFieldAndFieldViewsPresentInViewMap(fields, fieldViews, view, present) {
        for (let key in view) {
            const fieldIndex = fields.findIndex((f) => f._id === key);
            if (fieldIndex != -1) {
                const fieldViewIndex = fieldViews.findIndex((fV) => fV._id === view[key].fieldviews_id);
                if (fieldViewIndex != -1) {
                    if (view[key].childs) {
                        present = this.checkFieldAndFieldViewsPresentInViewMap(fields, fieldViews, view[key].childs, present);
                    }
                }
                else {
                    present = false;
                }
            }
            else {
                present = false;
            }
        }
        return present;
    }
    updateField(typeId, id, remove) {
        let typeArray = [];
        let includesType = true;
        if (typeId == undefined || typeId == null) {
            typeArray = [];
        }
        else {
            typeArray = typeId;
        }
        if (this.viewMapType !== undefined) {
            if ((!typeId || (typeId && !typeId.includes(this.viewMapType))) &&
                !remove) {
                typeArray.push(this.viewMapType);
                includesType = false;
            }
        }
        else {
            if ((!typeId || (typeId && !typeId.includes('00000000'))) && !remove) {
                typeArray.push('00000000');
                includesType = false;
            }
        }
        if (id && !includesType) {
            const userCredentials = this.commonService.getUserCredentials();
            const data = {
                orgs_id: userCredentials.orgId,
                // departments_id: '00000001',
                users_id: userCredentials.userId,
                roles_id: userCredentials.roleId,
                action: 1,
                data: [
                    {
                        typeId: typeArray,
                        _id: id,
                    },
                ],
                collection: 'fields',
                // "viewMapId": "00000001",
                // query: [['_id', 'in', [this.viewMapId.substring(0, 8)]]],
            };
            this.backendService.updateAPI(data).subscribe((result) => {
                //console.log('!! response from updateAPI', result);
                let apiResponse = returnAPIStatus(result.data);
                if (apiResponse.success) {
                    this.snackBar.openFromComponent(ToasterComponent, showAPIStatus(result.data || [{ isSuccess: true }], result.message, 'Update'));
                }
                else {
                    this.commonService.setMagicModeLoaderListener(false);
                    this.snackBar.openFromComponent(ToasterComponent, showAPIStatus([], result.data[apiResponse.failedIndex || 0]));
                }
            }, (error) => {
                //console.log('!! error from updateAPI', error);
                this.commonService.setMagicModeLoaderListener(false);
                this.snackBar.openFromComponent(ToasterComponent, showAPIStatus([], error.error.message));
            });
        }
    }
};
__decorate([
    Input()
], ContainerComponent.prototype, "element", void 0);
__decorate([
    Input()
], ContainerComponent.prototype, "viewMap", void 0);
__decorate([
    Input()
], ContainerComponent.prototype, "viewMapId", void 0);
__decorate([
    Input()
], ContainerComponent.prototype, "viewMapType", void 0);
__decorate([
    Input()
], ContainerComponent.prototype, "typeId", void 0);
__decorate([
    Input()
], ContainerComponent.prototype, "gridKey", void 0);
__decorate([
    Input()
], ContainerComponent.prototype, "tableData", void 0);
__decorate([
    Input()
], ContainerComponent.prototype, "gridFieldKey", void 0);
__decorate([
    Input()
], ContainerComponent.prototype, "inMagicModal", void 0);
ContainerComponent = __decorate([
    Component({
        selector: 'app-container',
        templateUrl: './container.component.html',
        styleUrls: ['./container.component.scss'],
    })
], ContainerComponent);
export { ContainerComponent };
//# sourceMappingURL=container.component.js.map