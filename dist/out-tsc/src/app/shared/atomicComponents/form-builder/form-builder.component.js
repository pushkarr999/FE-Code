import { __decorate } from "tslib";
import { Component, Input, Output, EventEmitter, ViewChild, } from '@angular/core';
import { FormControl, FormGroup, } from '@angular/forms';
import { filter, timer } from 'rxjs';
import { AFFECTED_ACTION, ALLOWED_PLACEHOLDER, FORM_FIELDS, FORM_READ_SOURCE, GRID_TYPES, NEW_COMPONENT_DATA, NEW_FIELDS_DATA, NOT_ALLOWED_PLACEHOLDER, REV_TYPE_ENUM, REV_VAL_REPRESENTATION, VALREP_FOR_TYPE, VALUE_TYPE_ENUM, VAL_REPRESENTATION, VISIBILITY_ENUM, } from 'src/app/utilities/constants/constants';
import { applyAffectee, convertArrayToObject, flattenObj, getBifurcatedDataFromField, getPartialEditValue, insertFieldViewsIntoScreenSize, insertIntoViewMap, isNotPresent, localToUtc, mergeArrayOfObjects, removeFromViewMap, showAPIStatus, returnAPIStatus, unflattenObject, parseInfluxData, makeGridsterPolicy, addUnits, areObjectsEqual, } from 'src/app/utilities/helpers';
import { ToasterComponent } from '../toaster/toaster.component';
import { GridStack, } from 'gridstack';
import { ValOptionsComponent } from '../valOptions/valOptions.component';
import { RelatedModalComponent } from '../relatedModal/relatedModal.component';
import { AddRecourceModalComponent } from '../addResourceModal/add-resource-modal.component';
import { MatMenuTrigger } from '@angular/material/menu';
import { NewFieldModalComponent } from '../new-field-modal/new-field-modal.component';
let FormBuilderComponent = class FormBuilderComponent {
    isNumeric(str) {
        // Regular expression to check if the string contains only digits
        const regex = /^[+-]?\d+$/;
        return regex.test(str);
    }
    isFloat(str) {
        // Regular expression to check if the string is a valid float
        const regex = /^[+-]?\d+(\.\d+)?$/;
        return regex.test(str);
    }
    getObjectValues(obj) {
        // return policy as array
        if (obj != undefined)
            return Object.values(obj);
        else
            return [];
    }
    constructor(dialog, formBuilder, // angular form builder used to create form.,
    commonService, backendService, snackBar, renderer, activatedRoute, socketService, route) {
        this.dialog = dialog;
        this.formBuilder = formBuilder;
        this.commonService = commonService;
        this.backendService = backendService;
        this.snackBar = snackBar;
        this.renderer = renderer;
        this.activatedRoute = activatedRoute;
        this.socketService = socketService;
        this.route = route;
        this.bgColor = 'transparent'; // background color of gridster
        this.isMagic = true; // whether magic mode is enabled or not
        this.viewMapId = '';
        this.viewMapType = '';
        this.typeId = '';
        this.dontHandleSelect = false;
        this.inMagicModal = false;
        this.noAccess = false;
        this.gridInitialized = false;
        this.isLoading = false;
        this.isBodyLoading = false;
        this.showHiddenElements = false;
        this.listeningGridEvents = false;
        this.totalChangeEventsAfterFormFieldDelete = 0;
        this.formFieldChangeDueToDelete = false;
        this.formFieldChangeDueToReorder = false;
        this.formFieldChangeDueToDrop = false;
        this.formFieldChangeDueToIncorrectDrop = false;
        this.onMouseOverToggle = false;
        this.VAL_REPRESENTATION = VAL_REPRESENTATION; // ENUM containing all the valRepresentation
        this.FORM_READ_SOURCE = FORM_READ_SOURCE;
        this.screenSize = 1400; // screen size of window
        this.selectedItem = ''; // which item is selected in magic mode while editing
        this.magicModeEnabled = false; // whether magic mode is enabled
        this.developerMode = false;
        this.formTheme = {
            key: 'icon123',
            theme: {
                scale: 1,
                width: '16px',
            },
        };
        this.formSubmit = {
            '1240': {
                fValue: 'plus',
                layout: {
                    x: 11,
                    y: 0,
                    rows: 2,
                    cols: 1,
                },
                theme: {
                    scale: 1,
                    width: '16px',
                    cursor: 'pointer',
                },
            },
            cta: {
                click: {
                    type: 0,
                    detail: {
                        url: 'formSubmit',
                    },
                },
            },
            valRepresentation: 7,
        };
        this.changedItems = {};
        this.ctaEmitter = new EventEmitter(); // Output EventEmitter for formBuilder used to emit to parent.
        this.activeTabIndex = 0;
        this.gridsterPolicy = {};
        this.tempGridsterPolicy = this.gridsterPolicy;
        this.eventHandlers = new Map();
        this.totalColumns = 1;
        this.dialogFieldDropped = true;
        this.rowOptions = {
            animate: false,
            staticGrid: true,
            sizeToContent: true,
            handle: '.drag',
            disableDrag: false,
            disableResize: true,
            cellHeight: 48,
            margin: 0,
            float: true,
            minRow: 2,
            maxRow: 2,
            acceptWidgets: function (el) {
                let id = el.getAttribute('id') || '0';
                return id == 'newFields' || id == 'components' || id == 'existingField';
            },
            draggable: {
                handle: '.drag',
                scroll: true,
            },
            // resizable: {
            //   handles: 'e, se, s, sw, w',
            // },
        };
        this.formHeaderRowOptions = {
            staticGrid: true,
            disableDrag: true,
            disableResize: true,
            animate: false,
            handle: '.drag',
            cellHeight: 20,
            margin: 0,
            float: false,
            minRow: 10,
            acceptWidgets: false,
            draggable: {
                handle: '.drag',
                scroll: true,
            },
            static: true,
            // resizable: {
            //   handles: 'e, se, s, sw, w',
            // },
        };
        this.componentInit = true;
        this.isHardwareFormDisable = false;
        this.isSaveClicked = false;
        this.isFetchClicked = false;
        this.isUpdating = false;
    }
    ngOnInit() {
        this.formType = this.element.formType;
        this.resourceId = this.commonService.getResourceID();
        this.disabled = this.resourceId == 'addRecord' ? true : false;
        if (!this.componentInit)
            this.componentInit = true;
        this.socketDataSubscription = this.socketService
            .getEmitDataListener()
            .subscribe((socketData) => {
            const socketDataKeys = Object.keys(socketData);
            this.oldValue.forEach((value) => {
                const key = Object.keys(value)[0];
                if (socketDataKeys.includes(key)) {
                    value[key] = socketData[key];
                }
            });
            const newValue = [];
            let isValueUpdated = false;
            let policyArray = Object.values(this.gridsterPolicy);
            this.fieldsFormArray.controls.forEach((value, index) => {
                const key = Object.keys(value.controls)[0];
                if (socketDataKeys.includes(key)) {
                    // value[key] = socketData[key];
                    // value.controls.setValue(socketData[key]);
                    // console.log("THIS IS THE SOCKET DATA",structuredClone(socketData));
                    const dataOnkey = socketData[key];
                    if (dataOnkey &&
                        dataOnkey.value != undefined &&
                        dataOnkey.time != undefined) {
                        let policy = policyArray.find((obj) => obj.key === key);
                        // console.log("THIS IS THE VALUE NOW",structuredClone(policy));
                        if (policy['1240'] && policy['1240'].valRepresentation != 60) {
                            value.controls[key].setValue(parseInfluxData(dataOnkey));
                        }
                        else {
                            //directly setting fValue because we have set and calculated units there
                            policy.fValue = { value: dataOnkey.value };
                            addUnits(policy);
                            value.controls[key].setValue(policy.fValue);
                        }
                    }
                    else if (dataOnkey &&
                        dataOnkey.value != undefined &&
                        dataOnkey.time == undefined) {
                        let policy = policyArray.find((obj) => obj.key === key);
                        // console.log("THIS IS THE VALUE NOW",structuredClone(policy));
                        if (policy['1240'] && policy['1240'].valRepresentation != 60) {
                            value.controls[key].setValue(parseInfluxData(dataOnkey));
                        }
                        else {
                            //directly setting fValue because we have set and calculated units there
                            policy.fValue = { value: dataOnkey.value };
                            addUnits(policy);
                            value.controls[key].setValue(policy.fValue);
                        }
                        // value.controls[key].setValue(dataOnkey.value);
                    }
                    else if (dataOnkey &&
                        dataOnkey.value == undefined &&
                        dataOnkey.time != undefined) {
                        value.controls[key].setValue(dataOnkey.time);
                    }
                    else {
                        let policy = policyArray.find((obj) => obj.key === key);
                        // console.log("THIS IS THE VALUE NOW",structuredClone(policy));
                        if (policy['1240'] && policy['1240'].valRepresentation != 58) {
                            value.controls[key].setValue(dataOnkey);
                        }
                        else {
                            value.controls[key].setValue(policy.fValue);
                        }
                    }
                    isValueUpdated = true;
                }
                // newValue.push(value);
            });
            this.isBodyLoading = false;
            this.isLoading = false;
            if (this.hardwareTimeoutSubscription) {
                console.log('$socket fetched successfully');
                this.clearTimeout();
                this.commonService.setHardwareFormDisable(false);
                this.snackBar.openFromComponent(ToasterComponent, {
                    duration: 5000,
                    horizontalPosition: 'start',
                    verticalPosition: 'bottom',
                    data: {
                        isSuccess: true,
                        title: 'Success',
                        message: this.isSaveClicked
                            ? 'Configuration sync successfully'
                            : 'Data fetched successfully',
                    },
                });
            }
            if (isValueUpdated) {
                // this.fieldsFormArray.patchValue(newValue);
            }
        });
        this.hardwareFormDisableSubscription = this.commonService
            .getHardwareFormDisable()
            .subscribe((data) => {
            if (data != undefined) {
                this.isHardwareFormDisable = data;
            }
        });
        if (this.element['1240'].childs !== undefined &&
            this.element['1240'].childs !== null) {
            this.numberOfChilds = Object.keys(this.element['1240'].childs).length;
        }
        else {
            this.numberOfChilds = 0;
        }
        // this.magicModeEnabled = this.commonService.getMagicMode();
        if (this.route.url.includes('magic=true') &&
            this.commonService.getMagicModeAccess() == true) {
            this.magicModeEnabled = true;
        }
        else {
            this.magicModeEnabled = false;
        }
        this.activatedRouteSubscription = this.activatedRoute.queryParams.subscribe((params) => {
            if (params['collection'] != undefined) {
                this.collection = params['collection'];
                const navbarFieldsData = this.commonService?.getNavbarFieldsData();
                // 🔄 Find related modals for each source
                const roleId = this.commonService?.getUserCredentials().roleId;
                const relatedModal = navbarFieldsData?.find((field) => field.key === this.collection);
                console.log('$noACCESS ', roleId, relatedModal?.access);
                if (relatedModal &&
                    relatedModal.accessControl &&
                    !relatedModal?.access['updt']?.includes(roleId)) {
                    this.noAccess = true;
                }
            }
        });
        // this.gridsterPolicy=ele
        this.addControls();
        this.setGridStackOptions();
        this.subscription = this.commonService
            .getCtaListener()
            .subscribe((element) => {
            if (element.cta) {
                if (element.cta['click']?.type == 0) {
                    this.ctaFunctionCaller(element);
                }
            }
        });
        this.magicModeToggleSubscription = this.commonService
            .getMagicModeToggle()
            .subscribe((element) => {
            if (typeof element['isMagicEnabled'] == 'boolean')
                this.magicModeEnabled = element['isMagicEnabled'];
            // this.gridster.$options.api.resize();[]
            // this.setGridsterOptions();
            if (this.magicModeEnabled) {
                // this.gridstackEventListeners();
            }
            else {
                this.gridstackBlockEventListeners();
                //remove borders if any
                let preSelectedElement = this.commonService.getSelectedElementKey();
                if (preSelectedElement.key !== '' &&
                    preSelectedElement.grid == GRID_TYPES[1] &&
                    this.element !== undefined) {
                    const element = document.getElementById(preSelectedElement.key + this.gridKey + 'form');
                    if (element !== undefined && element !== null)
                        this.renderer.setStyle(element, 'border', 'none');
                }
            }
        });
        this['tempGridsterPolicy'] = structuredClone(this.gridsterPolicy);
        //this emits event for every value change for global save
        this.fieldViewValRepSubscription = this.commonService
            .getFieldViewValRep()
            .subscribe((data) => {
            let policyKeys = Object.keys(this.gridsterPolicy);
            policyKeys.forEach((key) => {
                if (this.gridsterPolicy[key].key == data.oldValue.key) {
                    if (data.newValue['1240'].layout.rows >
                        data.oldValue['1240'].layout.rows) {
                        this.commonService.setHandleFormDrop(this.element._id || '');
                    }
                    else if (data.newValue['1240'].layout.rows <
                        data.oldValue['1240'].layout.rows) {
                        this.commonService.setHandleFormDelete(this.element._id || '');
                    }
                }
            });
        });
        this.widgetDragStartSubscription = this.commonService
            .getWidgetDragStart()
            .subscribe((obj) => {
            let contentElement = obj.element.querySelector('.grid-stack-content');
            let id = contentElement
                ? contentElement.id.substring(0, 8)
                : '';
            // let element: any = document.getElementById(this.element.key || '');
            let element = document.getElementById(this.element.key + (this.element._id || ''));
            const newClassName = 'grid-stack-placeholder';
            let newClassStyles = '';
            if (element) {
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
            //dont trigger change for these type of fields from NEW_FIELDS_DATA
            // if (
            //   id == '5' ||
            //   id == '6' ||
            //   id == '7' ||
            //   id == '8' ||
            //   id == '9' ||
            //   id == '15' ||
            //   id == '16'
            // ) {
            //always triggering dialogFieldDropped true as newFieldModal is opened
            this.dialogFieldDropped = true;
            // }
            if (FORM_FIELDS[obj.element.id] == true ||
                FORM_FIELDS[obj.element.id].includes(id)) {
                // Observe changes in the child elements of the host element
                if (element) {
                    //Mouse over/leave event
                    this.observer.observe(element, {
                        childList: true,
                        subtree: false,
                        attributes: true,
                        attributeFilter: ['class'],
                    });
                }
                this.formFieldChangeDueToIncorrectDrop = false;
                // Define a new CSS class
                newClassStyles = ALLOWED_PLACEHOLDER;
            }
            else {
                this.formFieldChangeDueToIncorrectDrop = true;
                newClassStyles = NOT_ALLOWED_PLACEHOLDER;
            }
            // Create a <style> element and append it to the grid.el
            const styleElement = this.renderer.createElement('style');
            styleElement.innerHTML = `.formClass > .${newClassName} { ${newClassStyles} }`;
            this.renderer.appendChild(this.grid.el, styleElement);
            this.dynamicallyAddedStyle = styleElement;
            this.previousStateOfGrid = this.grid.getGridItems().map((item) => ({
                x: item.getAttribute('gs-x'),
                y: item.getAttribute('gs-y'),
                el: item,
            }));
        });
        this.widgetDragStopSubscription = this.commonService
            .getWidgetDragStop()
            .subscribe((obj) => {
            this.dialogFieldDropped = true;
            // console.log('Cleared event handlers get drag stop', this.eventHandlers);
            let element = document.getElementById(this.element.key + (this.element._id || ''));
            if (element) {
                // Remove all event listeners
                this.eventHandlers.forEach((handlers, element) => {
                    element.removeEventListener('mouseover', handlers.mouseover);
                    element.removeEventListener('mouseleave', handlers.mouseleave);
                });
                // Clear the event handlers map
                this.eventHandlers.clear();
            }
            if (this.observer) {
                this.observer.disconnect();
            }
            // Clear the debounce timeout
            if (this.debounceTimeout) {
                clearTimeout(this.debounceTimeout);
            }
            if (this.dynamicallyAddedStyle &&
                this.dynamicallyAddedStyle.parentNode === this.grid.el) {
                this.formFieldChangeDueToIncorrectDrop = false;
                this.renderer.removeChild(this.grid.el, this.dynamicallyAddedStyle);
                this.dynamicallyAddedStyle = null; // Reset reference
            }
        });
        //This listener is for editing field and fieldView of selected element
        this.selectedSubscription = this.commonService
            .getSelectedElement()
            .pipe(filter((elementKey) => {
            const preSelectedElement = this.commonService.getSelectedElementKey();
            const isMatchingKey = elementKey.gridKey === this.gridKey ||
                this.gridsterPolicy[preSelectedElement.key] !== undefined;
            return isMatchingKey; // Return true or false based on the condition
        }))
            .subscribe((elementKey) => {
            const preSelectedElement = this.commonService.getSelectedElementKey();
            if (this.magicModeEnabled &&
                elementKey.grid == GRID_TYPES[1] &&
                preSelectedElement.key !== elementKey.key &&
                elementKey.gridKey == this.gridKey &&
                this.gridsterPolicy[elementKey.key] !== undefined) {
                //console.log('Inside first if');
                this.commonService.handleSelect({
                    field: this.gridsterPolicy[elementKey.key],
                    action: 'edit',
                    parentGrid: 'form',
                });
                setTimeout(() => {
                    this.commonService.setSelectedElementKey(elementKey);
                }, 100);
                const element = document.getElementById(elementKey.key + this.gridKey + 'form');
                // this.commonService.setMagicModeLoaderListener(true);
                if (element !== undefined)
                    this.renderer.setStyle(element, 'border', '1px solid #30D5C8');
            }
            if (preSelectedElement.key !== '' &&
                preSelectedElement.grid == GRID_TYPES[1] &&
                elementKey.grid !== GRID_TYPES[1] &&
                this.gridsterPolicy[preSelectedElement.key] !== undefined) {
                const element = document.getElementById(preSelectedElement.key + this.gridKey + 'form');
                //console.log('Inside third if', element);
                if (element !== undefined && element !== null)
                    this.renderer.setStyle(element, 'border', 'none');
            }
            // //console.log('Before third if', preSelectedElement, this.gridsterPolicy);
            if (preSelectedElement.key !== '' &&
                preSelectedElement.grid == GRID_TYPES[1] &&
                preSelectedElement.key !== elementKey.key &&
                this.gridsterPolicy[preSelectedElement.key] !== undefined) {
                const element = document.getElementById(preSelectedElement.key + this.gridKey + 'form');
                //console.log('Inside third if', element);
                if (element !== undefined && element !== null)
                    this.renderer.setStyle(element, 'border', 'none');
            }
            //This condition de-selects selected element when selected element if clicked
            if (preSelectedElement.grid == GRID_TYPES[1] &&
                preSelectedElement.grid == elementKey.grid &&
                preSelectedElement.key == elementKey.key &&
                this.gridsterPolicy[preSelectedElement.key] !== undefined) {
                const element = document.getElementById(preSelectedElement.key + this.gridKey + 'form');
                this.commonService.handleSelect({
                    field: this.gridsterPolicy[preSelectedElement.key],
                    action: 'deselect',
                    parentGrid: 'form',
                });
                setTimeout(() => {
                    this.commonService.setSelectedElementKey({
                        key: '',
                        grid: '',
                        gridKey: '',
                    });
                }, 100);
                //console.log('Inside fourth if', element);
                if (element !== undefined && element !== null)
                    this.renderer.setStyle(element, 'border', 'none');
            }
            //this condition deselects item when add tab is clicked
            if (preSelectedElement.key !== '' &&
                preSelectedElement.grid == GRID_TYPES[1] &&
                elementKey.grid !== GRID_TYPES[1] &&
                this.gridsterPolicy[preSelectedElement.key] !== undefined &&
                elementKey.key == 'addTab') {
                const element = document.getElementById(preSelectedElement.key + this.gridKey + 'form');
                setTimeout(() => {
                    this.commonService.setSelectedElementKey({
                        key: '',
                        grid: '',
                        gridKey: '',
                    });
                }, 100);
                // //console.log('add tab if', element);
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
                    this.formFieldChangeDueToDelete = true;
                    let fieldType = element['fieldType'];
                    //handle a case where there are no change events
                    let objectKeys = Object.keys(this.gridsterPolicy).sort((a, b) => {
                        const valueA = this.gridsterPolicy[a][1240].layout.y;
                        const valueB = this.gridsterPolicy[b][1240].layout.y;
                        return valueA - valueB;
                    });
                    const userCredentials = this.commonService.getUserCredentials();
                    let data = {};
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
                    if (Object.keys(data).length > 0) {
                        this.backendService.delete(data).subscribe((result) => {
                            //console.log('!! response from delete', result);
                            let removedFieldViewId = false;
                            this.snackBar.openFromComponent(ToasterComponent, showAPIStatus(result.data || [{ isSuccess: true }], result.message, 'delete'));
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
                                        this.commonService.setCompleteViewMap(result.data[0].data);
                                        this.updatedViewMap = result.data[0].data;
                                        //call update policy of last element is deleted
                                        if (objectKeys.length > 0 &&
                                            objectKeys[objectKeys.length - 1] == element._id) {
                                            this.commonService.setUpdateDataInPolicyListener({
                                                type: 'delete',
                                                data: {
                                                    viewMap: this.updatedViewMap,
                                                    fieldViews: [],
                                                },
                                            });
                                        }
                                        this.dialogFieldDropped = false;
                                        this.grid.removeWidget(widget, false, true);
                                        //removed update of containers
                                        // if (
                                        //   element._id == objectKeys[objectKeys.length - 1]
                                        // ) {
                                        //   if (this.element._id)
                                        //     // this.commonService.setHandleFormDelete(
                                        //     //   this.element._id
                                        //     // );
                                        // }
                                        // this.notifyMain();
                                        this.snackBar.openFromComponent(ToasterComponent, showAPIStatus(result.data || [{ isSuccess: true }], result.message, 'Update'));
                                    }
                                    else {
                                        this.snackBar.openFromComponent(ToasterComponent, showAPIStatus([], result.data[apiResponse.failedIndex || 0].message));
                                    }
                                }, (error) => {
                                    //console.log('!! error from updateAPI', error);
                                    this.snackBar.openFromComponent(ToasterComponent, showAPIStatus([], error.error.message));
                                });
                            }
                        }, (error) => {
                            //console.log('!! error from delete', error);
                            this.snackBar.openFromComponent(ToasterComponent, showAPIStatus([], error.error.message, 'delete'));
                        });
                    }
                }
            });
        });
    }
    closeMenu() {
        this.menuTrigger.closeMenu(); // This will close the mat-menu programmatically
    }
    ngOnDestroy() {
        if (this.subscription)
            this.subscription.unsubscribe();
        if (this.activatedRouteSubscription)
            this.activatedRouteSubscription.unsubscribe();
        if (this.socketDataSubscription)
            this.socketDataSubscription.unsubscribe();
        if (this.fieldViewValRepSubscription)
            this.fieldViewValRepSubscription.unsubscribe();
        if (this.widgetDragStartSubscription)
            this.widgetDragStartSubscription.unsubscribe();
        if (this.widgetDragStopSubscription)
            this.widgetDragStopSubscription.unsubscribe();
        if (this.widgetDeleteSubscription)
            this.widgetDeleteSubscription.unsubscribe();
        if (this.selectedSubscription)
            this.selectedSubscription.unsubscribe();
        if (this.magicModeToggleSubscription)
            this.magicModeToggleSubscription.unsubscribe();
        this.clearTimeout();
        if (this.hardwareFormDisableSubscription)
            this.hardwareFormDisableSubscription.unsubscribe();
        if (this.grid) {
            this.grid.destroy(true);
        }
        // if (this.element !== undefined && this.element.key !== undefined)
        // this.commonService.deleteGlobalSave(this.element.key);
    }
    ctaFunctionCaller(element) {
        if (element.cta) {
            if (element.cta['click'].detail?.url) {
                const functionName = element.cta['click'].detail?.url;
                switch (functionName) {
                    case 'formSubmit':
                        this.onSubmit(element);
                        break;
                    case 'addExistingField':
                        this.addExistingField(element);
                        break;
                }
            }
        }
    }
    ngOnChanges(changes) {
        // this.calculate(window.innerWidth);
        // // this.gridsterPolicy=ele
        if (changes['gridsterPolicy'] && this.gridsterPolicy) {
            setTimeout(() => {
                this.initializeGridStack();
            }, 150);
        }
        this.addControls();
    }
    ngAfterViewInit() {
        // this.initializeGridStack();
        let formElement = document.getElementById(this.element.key + 'form');
        // Create a MutationObserver to watch for changes in child elements
        this.observer = new MutationObserver(() => {
            if (formElement) {
                const children = formElement.querySelectorAll('.grid-stack-placeholder');
                if (children.length > 0) {
                    this.renderer.setStyle(formElement, 'border', '1px solid #30D5C8');
                }
                else {
                    this.renderer.removeStyle(formElement, 'border');
                }
            }
        });
    }
    onMouseOver(event, target) {
        this.onMouseOverToggle = true;
    }
    onMouseLeave(event, target) {
        this.onMouseOverToggle = false;
    }
    setGridStackOptions() {
        let policyKeys = Object.keys(this.gridsterPolicy);
        this.rowOptions = {
            animate: false,
            handle: '.drag',
            staticGrid: false,
            disableDrag: true,
            disableResize: true,
            cellHeight: 48,
            margin: 0,
            minRow: policyKeys.length + 1,
            maxRow: policyKeys.length + 1,
            float: false,
            acceptWidgets: function (el) {
                let id = el.getAttribute('id') || '0';
                return id == 'newFields' || id == 'components' || id == 'existingField';
            },
            draggable: {
                handle: '.drag',
                scroll: true,
            },
            resizable: {
                handles: 'e, se, s, sw, w',
            },
        };
        // this.initializeGridStack();
    }
    initializeGridStack() {
        if (this.element.key !== undefined) {
            //if an element is already selected then draw a border around it
            const selectedElement = this.commonService.getSelectedElementKey();
            if (this.gridKey == selectedElement.gridKey && this.magicModeEnabled) {
                this.commonService.handleSelect({
                    field: this.gridsterPolicy[selectedElement.key],
                    action: 'edit',
                    parentGrid: 'form',
                });
                this.commonService.setSelectedElementKey(selectedElement);
                const element = document.getElementById(selectedElement.key + this.gridKey + 'form');
                // this.commonService.setMagicModeLoaderListener(true);
                if (element !== undefined)
                    this.renderer.setStyle(element, 'border', '1px solid #30D5C8');
            }
            let element = document.getElementById(this.element.key + (this.element._id || ''));
            let totalHeight = 0;
            //console.log('This is the gridstack', element, this.gridsterPolicy);
            Object.keys(this.gridsterPolicy).forEach((key) => {
                //console.log('this.gridsterPolicy[key] ', this.gridsterPolicy[key]);
                totalHeight = totalHeight + this.gridsterPolicy[key][1240].layout.rows;
            });
            //console.log('total height', totalHeight);
            if (element) {
                if (this.grid) {
                    this.grid.destroy(false); // Destroy the existing GridStack instance to reinitialize
                }
                let policyKeys = Object.keys(this.gridsterPolicy);
                this.rowOptions = {
                    animate: false,
                    handle: '.drag',
                    staticGrid: false,
                    disableDrag: this.magicModeEnabled && !this.inMagicModal ? false : true,
                    disableResize: true,
                    cellHeight: 48,
                    margin: 0,
                    minRow: totalHeight + 1,
                    maxRow: totalHeight + 1,
                    float: false,
                    acceptWidgets: function (el) {
                        let id = el.getAttribute('id') || '0';
                        return (id == 'newFields' || id == 'components' || id == 'existingField');
                    },
                    draggable: {
                        handle: '.drag',
                        scroll: true,
                    },
                    resizable: {
                        handles: 'e, se, s, sw, w',
                    },
                };
                this.grid = GridStack.init(this.rowOptions, element);
                this.grid.column(1, 'none');
                this.gridInitialized = true;
                this.commonService.setGridInitialized(this.element.parentGridKey);
                console.log('Form Grid initialised now');
                this.renderer.setStyle(element, 'background-size', `100px 62px, calc(${100 / this.grid.getColumn()}% + 0px) 100px, 20px 20px, 20px 20px`);
                //console.log('Initializing gridstack', this.grid);
                // if (this.magicModeEnabled && !this.listeningGridEvents) {
                //   setTimeout(() => {
                this.gridstackEventListeners();
                // }, 1500);
                // }
                // this.applyCustomColumnStyles(60);
            }
        }
    }
    gridstackBlockEventListeners() {
        if (!this.magicModeEnabled && this.grid) {
            //console.log('Blocking events');
            this.listeningGridEvents = false;
            this.grid.setStatic(true);
        }
    }
    gridstackEventListeners() {
        if (this.magicModeEnabled && this.grid) {
            //console.log('Listening to events in form');
            this.listeningGridEvents = true;
            this.grid.setStatic(false);
            this.grid.opts.disableDrag = false;
            this.grid.on('change', (event, items) => {
                let changedItems = {};
                console.log('Form Field Has changed once', event, items);
                items?.forEach((item) => {
                    //console.log('This is change', item);
                    let node = item.el?.gridstackNode || {}; // {x, y, width, height, id, ....}
                    let contentElement = item.el?.querySelector('.grid-stack-content');
                    let id = contentElement
                        ? contentElement.id.substring(0, 8)
                        : '';
                    changedItems[id] = node;
                });
                //console.log('These are changed items', changedItems);
                // if (this.formFieldChangeDueToDelete) {
                //   this.totalChangeEventsAfterFormFieldDelete =
                //     Object.keys(changedItems).length;
                // }
                this.changedItems = changedItems;
                if (!this.formFieldChangeDueToIncorrectDrop &&
                    !this.dialogFieldDropped &&
                    Object.keys(changedItems).length > 0) {
                    console.log('Form Field Has changed once', changedItems, this.dialogFieldDropped);
                    this.formFieldChanged(changedItems, {});
                }
            });
            this.grid.on('dropped', (event, previousWidget, newWidget) => {
                //delete dropped widget
                let elementN = document.getElementById(this.element.key + (this.element._id || ''));
                //console.log('Cleared event handlers', this.eventHandlers, elementN);
                if (elementN) {
                    this.onMouseOverToggle = false;
                    // Remove all event listeners
                    this.eventHandlers.forEach((handlers, elementN) => {
                        //console.log('These are the events', handlers.mouseover);
                        elementN.removeEventListener('mouseover', handlers.mouseover);
                        elementN.removeEventListener('mouseleave', handlers.mouseleave);
                    });
                    if (previousWidget.el)
                        this.commonService.setWidgetDragStop(event, previousWidget?.el);
                    // Clear the event handlers map
                    this.eventHandlers.clear();
                }
                let elementDelete = newWidget.el;
                this.grid.removeWidget(elementDelete, true, false);
                //console.log('This is dropped', previousWidget.el);
                //console.log('All grid items', this.grid.save());
                let contentElement = previousWidget.el?.querySelector('.grid-stack-content');
                let id = contentElement ? contentElement.id : '';
                let type = contentElement
                    ? Number(contentElement.getAttribute('field-type'))
                    : null;
                let dropId = previousWidget.el?.id || '';
                if (FORM_FIELDS[dropId].includes(id)) {
                    this.commonService.setWidgetDropped(previousWidget.el);
                    let data = [];
                    let item = {};
                    if (dropId == 'components') {
                        data = NEW_COMPONENT_DATA[id];
                        data[0].dbConfig.source = this.collection;
                        if (this.viewMapType !== undefined && this.viewMapType != '') {
                            data[0]['typeId'] = [this.viewMapType];
                        }
                        else {
                            data[0]['typeId'] = ['00000000'];
                        }
                        item = {
                            data: data,
                            action: 'create',
                        };
                    }
                    else if (dropId == 'newFields') {
                        if (id != '15') {
                            data = NEW_FIELDS_DATA[id];
                            data[0].dbConfig.source = this.collection;
                            if (this.viewMapType !== undefined && this.viewMapType != '') {
                                data[0]['typeId'] = [this.viewMapType];
                            }
                            else {
                                data[0]['typeId'] = ['00000000'];
                            }
                            item = {
                                data: data,
                                action: 'create',
                            };
                        }
                        else if (id == '15') {
                            console.log('existing field has been dropped');
                            data = structuredClone(NEW_FIELDS_DATA[id][0]);
                            data['collection'] = this.collection;
                            data['isFieldList'] = true;
                            data['gridKey'] = this.gridKey;
                            data['type'] = 'addExistingField';
                            data['availableSpace'] = 5;
                            data['gridType'] = 'form';
                            data['layout'] = {
                                x: newWidget.x,
                                y: newWidget.y,
                                cols: newWidget.w,
                                rows: newWidget.h,
                            };
                            data['readSource'] = this.element.readSource;
                            //send typeId in type-specific collections for filtering existing fields
                            let resourceType = this.commonService.getResourceType();
                            if (resourceType && resourceType.length > 0) {
                                if (this.viewMapType == undefined || this.viewMapType == '') {
                                    data['queryTypeId'] = '00000000';
                                }
                                else {
                                    data['queryTypeId'] = resourceType;
                                }
                            }
                            //removing turquoise borders
                            let formElement = document.getElementById(this.element.key + 'form');
                            this.renderer.removeStyle(formElement, 'border');
                            const openDialog = this.dialog.open(AddRecourceModalComponent, {
                                height: '75vh',
                                width: '60vw',
                                data: {
                                    ...data,
                                    presentIds: this.getObjectKeys(this.gridsterPolicy),
                                },
                            });
                        }
                    }
                    // } else if (dropId == 'existingField') {
                    //   let label = previousWidget.el?.getAttribute('label');
                    //   let key = previousWidget.el?.getAttribute('key');
                    //   let id = previousWidget.el?.getAttribute('field_id');
                    //   let typeId = previousWidget.el?.getAttribute('typeId');
                    //   item = {
                    //     label,
                    //     action: 'existingFields',
                    //     key,
                    //     _id: id,
                    //     field_id: id,
                    //   };
                    //   this.updateField(typeId, id || '', false);
                    // }
                    let layout = {
                        x: newWidget.x,
                        y: newWidget.y,
                        cols: newWidget.w,
                        rows: data[1]['1240'].layout.rows, //! TEST THIS
                    };
                    if (data.length > 0 || item.key != undefined) {
                        this.formFieldChangeDueToDrop = true;
                        //call newfield modal and in after close call on empty cell form with modified item
                        //dialog field dropped?
                        //dont call on id 15 call straight on empty cell form
                        if (id == '15') {
                            //for existing field drop
                            this.onEmptyCellForm(item, layout, id, type || 0);
                        }
                        else {
                            this.openNewFieldDialog(item, layout, id, type || 0);
                        }
                        // this.onEmptyCellForm(item, layout, id, type || 0);
                    }
                    this.setGridStackOptions();
                }
                else {
                    //console.log('Ineligible item dropped onto grid; reverting...');
                    if (newWidget.el) {
                        this.grid.removeAll();
                        // Re-add items from previous state
                        this.previousStateOfGrid.forEach((item) => {
                            this.grid.addWidget(item.el, { x: item.x, y: item.y });
                        });
                        this.commonService.setWidgetDropped(previousWidget.el);
                    }
                }
            });
            this.grid.on('dragstart', (event, el) => {
                //console.log('entered grid dragstart', event, el);
                let node = el.gridstackNode || {};
                let newClassStyles = '';
                const newClassName = 'grid-stack-placeholder';
                this.formFieldChangeDueToIncorrectDrop = false;
                newClassStyles =
                    ALLOWED_PLACEHOLDER +
                        `
            height: 32px !important;
          `;
                const styleElement = this.renderer.createElement('style');
                styleElement.innerHTML = `.formClass > .${newClassName} { ${newClassStyles} }`;
                //console.log('This is the grid', this.grid.el);
                this.formFieldChangeDueToReorder = true;
                this.renderer.appendChild(this.grid.el, styleElement);
                this.dialogFieldDropped = false;
                this.dynamicallyAddedStyle = styleElement;
                // this.commonService.setWidgetDragStart(event, el);
            });
            this.grid.on('dragstop', (event, el) => {
                //console.log('entered dragstop placeholder');
                if (this.dynamicallyAddedStyle &&
                    this.dynamicallyAddedStyle.parentNode === this.grid.el) {
                    this.renderer.removeChild(this.grid.el, this.dynamicallyAddedStyle);
                    this.dynamicallyAddedStyle = null; // Reset reference
                    setTimeout(() => {
                        this.formFieldChangeDueToReorder = false;
                    }, 1000);
                    //console.log('removed reorder placeholder');
                }
            });
        }
    }
    getObjectKeys(input) {
        return Object.keys(input);
    }
    updateField(data, remove) {
        let typeArray = [];
        let fieldData = [];
        for (let field of data) {
            let includesType = true;
            if (field.typeId == undefined || field.typeId == null) {
                typeArray = [];
            }
            else {
                typeArray = structuredClone(field.typeId);
            }
            if (this.viewMapType !== undefined) {
                if ((!field.typeId ||
                    (field.typeId && !field.typeId.includes(this.viewMapType))) &&
                    !remove) {
                    typeArray.push(this.viewMapType);
                    includesType = false;
                }
            }
            else {
                if ((!field.typeId ||
                    (field.typeId && !field.typeId.includes('00000000'))) &&
                    !remove) {
                    typeArray.push('00000000');
                    includesType = false;
                }
            }
            if (!includesType) {
                fieldData.push({
                    _id: field._id,
                    typeId: typeArray,
                });
            }
        }
        if (fieldData.length > 0) {
            const userCredentials = this.commonService.getUserCredentials();
            const apiData = {
                orgs_id: userCredentials.orgId,
                // departments_id: '00000001',
                users_id: userCredentials.userId,
                roles_id: userCredentials.roleId,
                action: 1,
                data: fieldData,
                collection: 'fields',
                // "viewMapId": "00000001",
                // query: [['_id', 'in', [this.viewMapId.substring(0, 8)]]],
            };
            this.backendService.updateAPI(apiData).subscribe((result) => {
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
    addControls() {
        // function which adds controls to form.
        this.fieldsFormArray = this.formBuilder.array([]);
        Object.keys(this.gridsterPolicy).forEach((gridKey) => {
            const item = this.gridsterPolicy[gridKey];
            // if (
            //   item &&
            //   item['1240'] &&
            //   item['1240'].valRepresentation == REV_VAL_REPRESENTATION['FORM_HEADER']
            // ) {
            const tempFormGroup = this.addFormGroup(item);
            this.fieldsFormArray.push(tempFormGroup);
            // }
        });
        this.commonService.setGlobalFormOldValue(this.element.key + '', mergeArrayOfObjects(structuredClone(this.fieldsFormArray.value)));
        this.commonService.setGlobalFormNewValue(this.element.key + '', {});
        if (this.componentInit) {
            this.oldValue = structuredClone(this.fieldsFormArray.value || {});
            this.componentInit = false;
        }
        this.formValueChanges();
    }
    formValueChanges() {
        this.fieldsFormArray.valueChanges.subscribe((value) => {
            if (this.isUpdating)
                return; // Prevent recursion
            if (this.element.key !== undefined) {
                // console.log('FORM RAW VALUIE ', structuredClone(value),this.oldValue);
                const newValue = mergeArrayOfObjects(structuredClone(value));
                const oldValue = mergeArrayOfObjects(this.oldValue);
                const returnValue = getPartialEditValue(newValue, oldValue);
                //LOGIC FOR EXCLUDING ALREADY UPDATED DATA FROM MODALS
                // let updatedModalData=this.commonService.getModalUpdateData()
                // if(updatedModalData&&updatedModalData!=undefined){
                //   const updatedKeys=Object.keys(updatedModalData)
                //   updatedKeys.forEach(key=>{
                //     if(returnValue[key]===undefined){
                //       delete returnValue[key]
                //     }
                //   })
                // }
                this.updateFValueInElement(newValue);
                if (Object.keys(returnValue).length > 0) {
                    //NEW PROCESS
                    this.commonService.setGlobalFormNewValue(this.element.key, returnValue);
                    //OLD PROCESS
                    const existingSaveValue = this.commonService.getGlobalSaveByKey(this.element.key);
                    if (existingSaveValue) {
                        this.commonService.pushGlobalSave({ ...existingSaveValue, ...returnValue }, this.element.key);
                        // //console.log(
                        //   'new saved value ',
                        //   { ...existingSaveValue, ...returnValue },
                        //   this.element.key,
                        // );
                    }
                    else {
                        //console.log('new saved value ', returnValue, this.element.key);
                        this.commonService.pushGlobalSave(returnValue, this.element.key);
                    }
                }
                const policyKeys = Object.keys(this.gridsterPolicy);
                policyKeys.forEach((key) => {
                    const affectee = this.gridsterPolicy[key];
                    if (affectee.visible_edit_affectee) {
                        applyAffectee(affectee.visible_edit_affectee, this.commonService);
                    }
                    if (affectee.affectee) {
                        for (let aff of affectee.affectee) {
                            if (!!aff &&
                                !!aff.action &&
                                aff.action.includes(AFFECTED_ACTION['onChange'])) {
                                this.commonService.setApplyAffectee(aff);
                            }
                        }
                    }
                });
                this.isUpdating = true;
                this.updateFormControls();
                this.isUpdating = false;
            }
        });
        if (this.collection == 'dashboards' || this.collection == 'widgets')
            this.fieldsFormArray.controls.forEach((control, index) => {
                let previousValue = control.value;
                control.valueChanges.subscribe((newValue) => {
                    console.log('$$Old value:', previousValue);
                    console.log('$$New value:', newValue);
                    console.log('$$VALUE CHANGED ', !areObjectsEqual(newValue, previousValue));
                    if (!areObjectsEqual(newValue, previousValue)) {
                        console.log(`$$Field at index ${index} changed.`);
                        previousValue = newValue;
                        this.commonService.triggerPreviewWidget(newValue);
                    }
                });
            });
    }
    onDataEmitted(newData) {
        this.fieldsFormArray.controls.forEach((control, index) => {
            if (control instanceof FormGroup) {
                const formGroup = control;
                let valueOptionsControl = formGroup.get('valueOptions');
                if (this.inMagicModal) {
                    valueOptionsControl = formGroup.get('magicModalvalueOptions');
                }
                if (valueOptionsControl) {
                    const valueOptionsArray = valueOptionsControl;
                    valueOptionsArray.setValue(newData.value);
                }
            }
        });
        console.log('data emitted', newData, this.fieldsFormArray);
    }
    getChildsArray(
    //! mostly deprecated
    key, parentIdx, childIndex, childKey) {
        let childGroup = this.fieldsFormArray.controls[parentIdx].get(key);
        this.childArray = childGroup;
        return childGroup;
    }
    formFieldChanged(changedItem, droppedElement) {
        let allGridItems = this.grid.getGridItems().reduce((acc, item) => {
            const gridItem = {
                x: parseInt(item.getAttribute('gs-x') || '1'),
                y: parseInt(item.getAttribute('gs-y') || '1'),
                h: parseInt(item.getAttribute('gs-h') || '1'),
                id: item.id,
                w: parseInt(item.getAttribute('gs-w') || '1'),
                el: item,
            };
            if (gridItem.id)
                acc[gridItem.id] = gridItem;
            return acc;
        }, {});
        //remember the layout of dropped element
        let droppedElementLayout = {
            x: -1,
            y: -1,
            rows: -1,
        };
        console.log('[CHANGE] droppedElement', structuredClone(droppedElement));
        if (droppedElement &&
            droppedElement['1240'] &&
            !Array.isArray(droppedElement)) {
            droppedElementLayout = droppedElement['1240']?.layout;
        }
        else if (Array.isArray(droppedElement)) {
            droppedElementLayout = droppedElement[0]['1240']?.layout;
            console.log('[CHANGE] droppedElement', structuredClone(droppedElementLayout));
            let numberOfRows = 0;
            for (let element of droppedElement) {
                let currentElement = element['1240']?.layout;
                numberOfRows += currentElement.rows;
            }
            droppedElementLayout['rows'] = numberOfRows;
        }
        let objectKeys = Object.keys(allGridItems).sort((a, b) => {
            const valueA = allGridItems[a].y;
            const valueB = allGridItems[b].y;
            return valueA - valueB;
        });
        //check if all the y are unique and they do no overlap
        let newPositions = {};
        let isOverLap = false;
        //make sure the first element has y of 0
        if (objectKeys.length > 0) {
            let firstElementLayout = allGridItems[objectKeys[0]];
            //only reset the first y if the element is not dropped on the top
            if ((firstElementLayout?.y != 0 &&
                Object.keys(droppedElementLayout).length == 0) ||
                (firstElementLayout?.y != 0 && droppedElementLayout.y != 0)) {
                isOverLap = true;
                this.gridsterPolicy[objectKeys[0]][1240].layout.y = 0;
                changedItem[objectKeys[0]] = {
                    x: 0,
                    y: 0,
                    w: 1,
                    h: firstElementLayout.h,
                };
                allGridItems[objectKeys[0]].x = 0;
                allGridItems[objectKeys[0]].y = 0;
                allGridItems[objectKeys[0]].w = 1;
                allGridItems[objectKeys[0]].h = firstElementLayout.h;
                // if (this.formFieldChangeDueToDelete) {
                //   this.totalChangeEventsAfterFormFieldDelete++;
                // }
            }
            let droppedElementLayoutY = droppedElementLayout.y;
            let droppedElementLayoutH = droppedElementLayout.rows;
            objectKeys.forEach((key, ind) => {
                if ((ind != 0 && droppedElementLayoutY != 0) ||
                    (ind == 0 && droppedElementLayoutY == 0)) {
                    let currentLayout = allGridItems[key];
                    let previousLayout = allGridItems[objectKeys[ind - 1]];
                    if (droppedElementLayoutY == 0) {
                        previousLayout = {
                            y: droppedElementLayoutY,
                            h: droppedElementLayoutH,
                        };
                    }
                    //if layout coincides with droppendElement then increase its y
                    if (currentLayout.y == droppedElementLayoutY) {
                        // currentLayout.y = currentLayout.y + droppedElementLayoutH;
                        previousLayout.y = droppedElementLayoutY;
                        previousLayout.h = droppedElementLayoutH;
                    }
                    if (currentLayout.y != previousLayout.y + previousLayout.h) {
                        // if (this.formFieldChangeDueToDelete) {
                        //   this.totalChangeEventsAfterFormFieldDelete++;
                        // }
                        isOverLap = true;
                        this.gridsterPolicy[key][1240].layout.y =
                            previousLayout.y + previousLayout.h;
                        changedItem[objectKeys[ind]] = {
                            x: 0,
                            y: previousLayout.y + previousLayout.h,
                            w: 1,
                            h: currentLayout.h,
                        };
                        allGridItems[objectKeys[ind]].x = 0;
                        allGridItems[objectKeys[ind]].y =
                            previousLayout.y + previousLayout.h;
                        allGridItems[objectKeys[ind]].w = 1;
                        allGridItems[objectKeys[ind]].h = currentLayout.h;
                    }
                }
            });
            let changedKeys = Object.keys(changedItem);
            let changedData = [];
            console.log('[CHANGE] these are the changed items', changedKeys);
            this.droppedFieldView = {};
            changedKeys.forEach((key, ind) => {
                if (this.gridsterPolicy[key] !== undefined) {
                    let fields = {};
                    let fieldViews = {};
                    let extra = {};
                    getBifurcatedDataFromField(flattenObj(this.gridsterPolicy[key]), fields, fieldViews, extra);
                    fieldViews = unflattenObject(fieldViews);
                    if (fieldViews['1240'].layout !== undefined) {
                        fieldViews['1240'].layout.x = changedItem[key].x;
                        fieldViews['1240'].layout.y = changedItem[key].y;
                        fieldViews['1240'].layout.rows = changedItem[key].h;
                        fieldViews['1240'].layout.cols = changedItem[key].w;
                    }
                    if (this.gridsterPolicy[key].fieldviews_id != undefined) {
                        changedData.push({
                            view: { ...fieldViews },
                            _id: this.gridsterPolicy[key].fieldviews_id,
                        });
                    }
                    //console.log('This is the changed fieldview', fieldViews);
                }
            });
            if (changedData.length > 0) {
                if (!this.dialogFieldDropped) {
                    this.commonService.setMagicModeLoaderListener(true);
                }
                const userCredentials = this.commonService.getUserCredentials();
                const fieldViewData = {
                    orgs_id: userCredentials.orgId,
                    users_id: userCredentials.userId,
                    roles_id: userCredentials.roleId,
                    action: 1,
                    data: changedData,
                    collection: 'fieldviews',
                    // "viewMapId": "00000001",
                    // query: [['_id', 'in', [this.gridsterPolicy[key].fieldviews_id]]],
                };
                this.backendService.updateAPI(fieldViewData).subscribe((fieldViewResult) => {
                    //console.log('!! response from updateAPI', fieldViewResult);
                    let apiResponse = returnAPIStatus(fieldViewResult.data);
                    if (apiResponse.success) {
                        if (!this.dialogFieldDropped) {
                            // this.snackBar.openFromComponent(
                            //   ToasterComponent,
                            //   showAPIStatus(
                            //     fieldViewResult.data || [{ isSuccess: true }],
                            //     fieldViewResult.message,
                            //     'update',
                            //   ),
                            // );
                        }
                        if (this.formFieldChangeDueToReorder) {
                            this.formFieldChangeDueToReorder = false;
                            this.commonService.setUpdateDataInPolicyListener({
                                type: 'reorder',
                                data: {
                                    update: fieldViewResult.data,
                                },
                            });
                            this.commonService.setMagicModeLoaderListener(false);
                        }
                        if (this.formFieldChangeDueToDrop) {
                            this.formFieldChangeDueToDrop = false;
                            this.commonService.setUpdateDataInPolicyListener({
                                type: 'create',
                                data: {
                                    viewMap: this.updatedViewMap,
                                    fieldViews: this.createdFieldView,
                                    field: this.createdField,
                                    update: fieldViewResult.data,
                                },
                            });
                            this.commonService.setMagicModeLoaderListener(false);
                        }
                        console.log('This is the updated data', structuredClone(this.formFieldChangeDueToDelete), structuredClone(this.formFieldChangeDueToDrop));
                        if (!this.formFieldChangeDueToDelete &&
                            !this.formFieldChangeDueToDrop) {
                            this.commonService.setMagicModeLoaderListener(false);
                        }
                        if (this.formFieldChangeDueToDelete) {
                            this.formFieldChangeDueToDelete = false;
                            this.commonService.setMagicModeLoaderListener(false);
                            if (this.element._id) {
                                this.commonService.setUpdateDataInPolicyListener({
                                    type: 'delete',
                                    data: {
                                        viewMap: this.updatedViewMap,
                                        fieldViews: fieldViewResult.data,
                                    },
                                });
                                // this.commonService.setHandleFormDelete(this.element._id);
                                //console.log('Change form now');
                            }
                        }
                    }
                    else {
                        this.commonService.setMagicModeLoaderListener(false);
                        this.snackBar.openFromComponent(ToasterComponent, showAPIStatus([], fieldViewData.data[apiResponse.failedIndex || 0].message, 'Update'));
                    }
                }, (error) => {
                    this.commonService.setMagicModeLoaderListener(false);
                    if (!this.dialogFieldDropped) {
                        this.snackBar.openFromComponent(ToasterComponent, showAPIStatus([], error.error.message));
                    }
                });
            }
        }
    }
    openValOptionsDialog(fields, fieldViews, action) {
        //removing turquoise borders
        let formElement = document.getElementById(this.element.key + 'form');
        this.renderer.removeStyle(formElement, 'border');
        console.log('valoptions element', this.selectedElement, fields);
        const dialogRef = this.dialog.open(ValOptionsComponent, {
            height: '41.34rem',
            width: '20rem',
            data: { action, valueType: fields.valueType, title: fields?.name },
        });
        dialogRef.afterClosed().subscribe((result) => {
            // this.createFields(fields, fieldViews);
            // //console.log(
            //   result.action.action,
            //   'bro this is the action for modal',
            //   result,
            // );
            if (result?.labels &&
                result.labels != undefined &&
                result.labels != null &&
                result?.action &&
                result?.action != undefined &&
                result?.action != null) {
                this.dialogFieldDropped = false;
                if (result.action == 'create') {
                    //console.log(result.action, 'bro this is the action for modal');
                    const valOptions = result.labels.map((r) => ({
                        label: r.label,
                        key: r.key,
                    }));
                    //console.log('Fields ', fields, 'fieldViews', fieldViews);
                    //console.log(valOptions, 'The valoptions dialog was closed');
                    fields = { ...fields, valueOptions: valOptions };
                    // this.formFieldChanged(this.changedItems, fieldViews);
                    this.createFields(fields, fieldViews);
                }
            }
        });
    }
    openRelatedDialog(fields, fieldViews, buttonId) {
        //removing turquoise borders
        let formElement = document.getElementById(this.element.key + 'form');
        this.renderer.removeStyle(formElement, 'border');
        const dialogRef = this.dialog.open(RelatedModalComponent, {
            height: '539px',
            width: '320px',
            data: { buttonId },
        });
        dialogRef.afterClosed().subscribe((result) => {
            // //console.log(
            //   'helo',
            //   result,
            //   'The RelatedModal dialog was closed breadcrumb:',
            //   result.breadcrumb,
            // );
            this.dialogFieldDropped = false;
            if (result?.buttonId &&
                result.buttonId != undefined &&
                result.buttonId != null &&
                result?.object &&
                result?.object != undefined &&
                result?.object != null) {
                if (result.buttonId == '6') {
                    const relations = {
                        source: result.object['dbConfig.source'].key,
                        queryKey: result.object.key,
                        projectionKey: 'name',
                        localKey: '_id',
                    };
                    fields = { ...fields, relation: relations };
                }
                else if (result.buttonId == '7') {
                    //set textbox valRep for influx fields
                    if (result.object['dbConfig.dbType'] != undefined) {
                        if (result.object['dbConfig.dbType'] == 1) {
                            fieldViews[1240].valRepresentation = 11;
                        }
                    }
                    const relations = {
                        source: result.object.key,
                        queryKey: '_id',
                        projectionKey: 'name',
                    };
                    fields = { ...fields, relation: relations };
                }
                else if (result.buttonId == '8') {
                    const relations = {
                        source: result.object.key,
                        queryKey: '_id',
                        projectionKey: 'name',
                    };
                    fields = { ...fields, relation: relations };
                }
                else if (result.buttonId == '9') {
                    let addedType = result.object.fType;
                    fieldViews[1240].valRepresentation = VALREP_FOR_TYPE[addedType];
                    if (result.breadcrumb.length > 0 && result.object.fType == '7') {
                        const relations = {
                            source: result.object['relation.source'].key,
                            projectionKey: 'name',
                            queryKey: '_id',
                        };
                        fields = {
                            ...fields,
                            relation: relations,
                            edit: { isEditable: false },
                        };
                    }
                    if (result.breadcrumb.length > 1 && result.object.fType != '7') {
                        //console.log('level 0 field updated ');
                        const relations = {
                            source: result.object['dbConfig.source'].key,
                            projectionKey: result.object.key,
                            queryKey: '_id',
                            localKey: result.breadcrumb[result.breadcrumb.length - 1].key,
                            rfType: result.object.fType,
                        };
                        fields = {
                            ...fields,
                            relation: relations,
                            edit: { isEditable: false },
                        };
                    }
                }
                // this.formFieldChanged(this.changedItems, fieldViews);
                this.createFields(fields, fieldViews);
            }
            else {
            }
        });
    }
    openNewFieldDialog(item, layout, id, type) {
        //removing turquoise borders
        let formElement = document.getElementById(this.element.key + 'form');
        this.renderer.removeStyle(formElement, 'border');
        const dailogData = {
            id: id,
            item: item,
        };
        let height = '248px';
        if (this.collection.includes('devices')) {
            dailogData['componentType'] = 'newFields';
            dailogData['isHardwareForm'] =
                this.element.readSource === FORM_READ_SOURCE['HARDWARE'];
            height = '360px';
            if (id == '5' || id == '16')
                height = '450px';
        }
        else {
            if (id == '5' || id == '16')
                height = '323px';
        }
        const openDialog = this.dialog.open(NewFieldModalComponent, {
            height: height,
            width: '320px',
            data: dailogData,
        });
        openDialog.afterClosed().subscribe((result) => {
            console.log('afterclose of newfieldmodal', result);
            if (result != null || result != undefined) {
                this.dialogFieldDropped = false;
                let updatedItem = result.item;
                this.onEmptyCellForm(updatedItem, layout, id, type);
            }
        });
    }
    onEmptyCellForm(item, itemComponent, id, type) {
        const keysInPolicy = Object.keys(structuredClone(this.gridsterPolicy) || {});
        let action = item['action'];
        //console.log('existing fieldview to be created ', itemComponent);
        if (action === 'create' && item.data !== undefined) {
            // droppedElement = droppedElement['1240'];
            let fieldViews = item.data[1];
            let fields = item.data[0];
            // !SCREEN SIZE HARDCODED
            fieldViews['1240']['layout'].x = itemComponent.x;
            fieldViews['1240']['layout'].y = itemComponent.y;
            fieldViews['1240']['layout'].cols = itemComponent.cols;
            fieldViews['1240']['layout'].rows = itemComponent.rows;
            fieldViews['1240']['isVisible'] = true;
            fieldViews['1240']['visibility'] =
                VISIBILITY_ENUM['LABEL_WITH_COLON_AND_VALUE'];
            //console.log(item, 'thisisitemman', id, fields, fieldViews, item.action);
            this.droppedFieldView = fieldViews;
            if (id == '5' || id == '16') {
                this.openValOptionsDialog(fields, fieldViews, item.action);
            }
            else if (id == '6' || id == '7' || id == '8' || id == '9') {
                this.openRelatedDialog(fields, fieldViews, id);
            }
            else {
                this.createFields(fields, fieldViews);
            }
        }
        else if (action === 'existingFields' &&
            !keysInPolicy.includes(item._id)) {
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
            viewMapId: this.viewMapId.substring(0, 8),
            collection: 'fields',
            action: 1,
        };
        this.commonService.setMagicModeLoaderListener(true);
        this.backendService.write(data).subscribe((result) => {
            //console.log('!! response from write', result);
            let apiResponse = returnAPIStatus(result.data);
            if (apiResponse.success) {
                this.createdField = result.data;
                this.createFieldViews(fieldViews, result.data[0].data);
            }
            else {
                this.commonService.setMagicModeLoaderListener(false);
                this.snackBar.openFromComponent(ToasterComponent, showAPIStatus([], result.data[apiResponse.failedIndex || 0].message, 'Create'));
            }
            // this.snackBar.openFromComponent(
            //   ToasterComponent,
            //   showAPIStatus(result.data, result.message, 'Create'),
            // );
        }, (error) => {
            console.log('!! error from write', error);
            this.commonService.setMagicModeLoaderListener(false);
            this.snackBar.openFromComponent(ToasterComponent, showAPIStatus([], error.error.message, 'Create'));
        });
    }
    // This creates field views on drag and drop of existing fields
    createExistingFieldViews(itemComponent, item) {
        // let fieldId: string = item.key;
        // let fieldKey: string = item.field_key;
        let fieldData = item.data;
        let apiData = [];
        let currentY = itemComponent.y;
        if (fieldData && fieldData.length > 0) {
            this.droppedFieldView = [];
            for (let field of fieldData) {
                let layout = {
                    y: currentY,
                    x: itemComponent.x,
                    cols: 1,
                    rows: 1,
                };
                //JSON Editor for one to many
                if (item.fType == 6) {
                    layout['rows'] = 2;
                }
                currentY = layout['y'] + layout['rows'];
                let influxvalRep;
                if (field.fType == 7) {
                    const modelFields = this.commonService.getNavbarFieldsData();
                    console.log('modelFields ', modelFields, field);
                    const relatedModal = modelFields.find((relatedModalfield) => {
                        if (relatedModalfield.key == field['relation.source'].key) {
                            return field;
                        }
                    });
                    if (relatedModal?.dbConfig?.dbType == 1) {
                        influxvalRep = 60;
                    }
                }
                let fieldViews = {
                    name: field.name,
                    '1240': {
                        valRepresentation: influxvalRep ||
                            VALREP_FOR_TYPE[field.fType] ||
                            11,
                        visibility: VISIBILITY_ENUM['LABEL_WITH_COLON_AND_VALUE'],
                        layout: layout,
                        isVisible: true,
                    },
                };
                apiData.push({
                    name: field.key,
                    fields_id: field._id,
                    view: fieldViews,
                });
                this.droppedFieldView.push(fieldViews);
            }
            const userCredentials = this.commonService.getUserCredentials();
            const data = {
                orgs_id: userCredentials.orgId,
                // departments_id: '00000001',
                users_id: userCredentials.userId,
                roles_id: userCredentials.roleId,
                data: apiData,
                collection: 'fieldviews',
                action: 1,
            };
            this.commonService.setMagicModeLoaderListener(true);
            this.backendService.write(data).subscribe((result) => {
                //console.log('!! response from write', result, item);
                let apiResponse = returnAPIStatus(result.data);
                if (apiResponse.success) {
                    let viewMapObjs = [];
                    let fieldIds = [];
                    for (let fieldView of result.data) {
                        let viewMapObj = {
                            key: fieldView.data.name,
                            fieldviews_id: fieldView.data._id,
                        };
                        const fieldObj = fieldData.find((obj) => obj._id == fieldView.data.fields_id);
                        viewMapObjs.push(viewMapObj);
                        fieldIds.push(fieldObj);
                    }
                    this.createdFieldView = result.data;
                    console.log('THESE ARE THE CREATED VIEWMAP OBJECTS', viewMapObjs, fieldIds);
                    this.insertInViewMap(viewMapObjs, fieldIds, result.data, 'existingField');
                }
                else {
                    this.snackBar.openFromComponent(ToasterComponent, showAPIStatus([], result.data[apiResponse.failedIndex || 0].message, 'Create'));
                }
            }, (error) => {
                //console.log('!! error from write', error);
                this.snackBar.openFromComponent(ToasterComponent, showAPIStatus([], error.error.message, 'Create'));
            });
        }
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
            collection: 'fieldviews',
            action: 1,
        };
        this.backendService.write(data).subscribe((result) => {
            let apiResponse = returnAPIStatus(result.data);
            if (apiResponse.success) {
                //console.log('!! response from write', result);
                let viewMapObj = {
                    key: fieldKey,
                    fieldviews_id: result.data[0].data._id,
                };
                this.createdFieldView = result.data;
                this.insertInViewMap(viewMapObj, field, result.data[0].data);
                // this.snackBar.openFromComponent(
                //   ToasterComponent,
                //   showAPIStatus(
                //     result.data || [{ isSuccess: true }],
                //     result.message,
                //     'create',
                //   ),
                // );
            }
            else {
                this.commonService.setMagicModeLoaderListener(false);
                this.snackBar.openFromComponent(ToasterComponent, showAPIStatus([], result.data[apiResponse.failedIndex || 0].message, 'Create'));
            }
        }, (error) => {
            //console.log('!! error from write', error);
            this.commonService.setMagicModeLoaderListener(false);
            this.snackBar.openFromComponent(ToasterComponent, showAPIStatus([], error.error.message, 'Create'));
        });
    }
    // This updates viewMap on drag and drop of new fields
    insertInViewMap(obj, field, fieldView, action = 'create') {
        let id = field._id || '';
        if (action != 'existingField') {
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
        }
        //incase of existingField obj, field, fieldView will be an array
        if (action == 'existingField') {
            insertIntoViewMap(this.viewMap['body'], this.gridFieldKey, obj, field);
        }
        else {
            insertIntoViewMap(this.viewMap['body'], this.gridFieldKey, obj, id);
        }
        //handle a case in if where the obj goes inside child
        // const data = {
        //   _id: '00000001',
        //   view: this.viewMap,
        // };
        //console.log('View Map ID ', this.viewMapId);
        const userCredentials = this.commonService.getUserCredentials();
        const data = {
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
        //in case of existing field I will get an array of fieldViews and fields
        //This is mostly not needed now
        let newField = [];
        if (action == 'existingField') {
            if (Array.isArray(field)) {
                for (let index in field) {
                    let fieldObj = { ...field[index], ...fieldView[index].data.view };
                    if (isNotPresent(fieldObj['1240'].isVisible)) {
                        fieldObj['1240'].isVisible = true;
                    }
                    newField.push(fieldObj);
                }
            }
        }
        else {
            let newField = { ...field, ...fieldView.view };
            newField = insertFieldViewsIntoScreenSize(newField);
            // ! SEVERE SCREEN SIZE HARDCODE
            if (isNotPresent(newField['1240'].isVisible)) {
                newField['1240'].isVisible = true;
            }
        }
        this.backendService.updateAPI(data).subscribe((result) => {
            let apiResponse = returnAPIStatus(result.data);
            if (apiResponse.success) {
                this.updatedViewMap = result.data[0].data;
                if (Object.keys(this.changedItems).length > 0) {
                    this.formFieldChanged(this.changedItems, this.droppedFieldView);
                }
                else {
                    this.formFieldChangeDueToDrop = false;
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
                //console.log('!! response from updateAPI', result);
                // this.commonService.setCompleteViewMap(result.data);
                this.commonService.setCommonViewMap(result.data);
                this.commonService.setViewDetails(result.data.view, result.data._id);
                //insert into gridsterPolicy
                if (action != 'existingField') {
                    if (this.gridsterPolicy !== undefined) {
                        this.gridsterPolicy[id] = newField;
                        this.gridsterPolicy = structuredClone(this.gridsterPolicy);
                        this.addControls();
                    }
                    else {
                        this.gridsterPolicy = {};
                        this.gridsterPolicy[id] = newField;
                        this.gridsterPolicy = structuredClone(this.gridsterPolicy);
                        this.addControls();
                    }
                    this.tempGridsterPolicy = structuredClone(this.gridsterPolicy);
                    let floatingWindow = structuredClone(newField);
                    floatingWindow['fieldviews_id'] = fieldView._id;
                    this.commonService.setSelectedElementKey({
                        key: id,
                        grid: GRID_TYPES[1],
                        gridKey: this.gridKey,
                    });
                    this.commonService.handleSelect({
                        field: floatingWindow,
                        parentGrid: 'form',
                        action: action, // can be existingField
                    });
                }
                else {
                    if (this.gridsterPolicy !== undefined) {
                        for (let field of newField) {
                            this.gridsterPolicy[field['_id']] = field;
                        }
                        this.gridsterPolicy = structuredClone(this.gridsterPolicy);
                        this.addControls();
                    }
                    else {
                        this.gridsterPolicy = {};
                        for (let field of newField) {
                            this.gridsterPolicy[field['_id']] = field;
                        }
                        this.gridsterPolicy = structuredClone(this.gridsterPolicy);
                        this.addControls();
                    }
                    this.tempGridsterPolicy = structuredClone(this.gridsterPolicy);
                }
                this.setGridStackOptions();
                this.snackBar.openFromComponent(ToasterComponent, showAPIStatus(result.data || [{ isSuccess: true }], result.message, 'Update'));
            }
            else {
                this.commonService.setMagicModeLoaderListener(false);
                this.snackBar.openFromComponent(ToasterComponent, showAPIStatus([], result.data[apiResponse.failedIndex || 0].message, 'Update'));
            }
        }, (error) => {
            //console.log('!! error from updateAPI', error);
            this.commonService.setMagicModeLoaderListener(false);
            this.snackBar.openFromComponent(ToasterComponent, showAPIStatus([], error.error.message));
        });
        // ! ---------------------------
    }
    selectItem(item, event) {
        // function called when clicked on element in magic mode.
        if (event != undefined)
            event.stopPropagation();
        if (this.magicModeEnabled && !this.inMagicModal) {
            if (item !== undefined)
                this.commonService.setSelectedElement({
                    key: item,
                    grid: GRID_TYPES[1],
                    gridKey: this.gridKey,
                });
        }
    }
    recursiveSetFkeys(element) {
        // recursively sets key to random .
        if (!isNotPresent(element.key)) {
            element['key'] =
                VAL_REPRESENTATION[element.valRepresentation] +
                    Math.floor(1000 + Math.random() * 9000);
            element['fId'] =
                VAL_REPRESENTATION[element.valRepresentation] +
                    Math.floor(1000 + Math.random() * 9000);
        }
        if (element.hasOwnProperty('childs')) {
            let childs = Object.keys(element.childs);
            childs.forEach((child) => {
                this.recursiveSetFkeys(child);
            });
        }
        // if (element.hasOwnProperty('data')) {
        //   let data = Object.keys(element.data);
        //   data.forEach((child: any) => {
        //     this.recursiveSetFkeys(element.data[child]);
        //   });
        // }
    }
    addFormGroup(item) {
        //> returns formGroup object to be added to the form.
        let returnGroup;
        // item = item['1240'];
        switch (item.valueType) {
            case 0:
                // item.edit.isEditable || item.canEdit
                returnGroup = this.formBuilder.group({
                    [item.key]: new FormControl({
                        value: item.fValue,
                        disabled: !item.edit.isEditable,
                    }, [this.booleanValidator]),
                });
                break;
            case 1:
                returnGroup = this.formBuilder.group({
                    [item.key]: new FormControl({
                        value: item.fValue,
                        disabled: !item.edit.isEditable,
                    }, [this.integerValidator]),
                });
                break;
            case 2:
                //console.log('Form group for float value', item.fValue);
                if (item && item.fValue && Number.isInteger(item.fValue)) {
                    returnGroup = this.formBuilder.group({
                        [item.key]: new FormControl({
                            value: /^-?\d+\.\d+$/.test(item.fValue)
                                ? item.value.toFixed(1)
                                : item.fValue,
                            disabled: !item.edit.isEditable,
                        }, [this.floatValidator]),
                    });
                    break;
                }
                else if (item &&
                    item.fValue &&
                    item['1240'] &&
                    item['1240'].valRepresentation == 60) {
                    if (item.fValue.hasOwnProperty('value')) {
                        returnGroup = this.formBuilder.group({
                            [item.key]: new FormControl({
                                value: item.fValue.value,
                                disabled: !item.edit.isEditable,
                            }, [this.floatValidator]),
                        });
                    }
                    else {
                        returnGroup = this.formBuilder.group({
                            [item.key]: new FormControl({
                                value: item.fValue,
                                disabled: !item.edit.isEditable,
                            }, [this.floatValidator]),
                        });
                    }
                    break;
                }
                else {
                    returnGroup = this.formBuilder.group({
                        [item.key]: new FormControl({
                            value: item.fValue,
                            disabled: !item.edit.isEditable,
                        }, [this.floatValidator]),
                    });
                    break;
                }
            case 3:
                returnGroup = this.formBuilder.group({
                    [item.key]: new FormControl({
                        value: item.fValue,
                        disabled: !item.edit.isEditable,
                    }, [this.shortTextValidator]),
                });
                break;
            default:
                // //console.log(
                //   'Default case for valueType',
                //   item.fValue,
                //   item.key,
                //   item.type,
                // );
                if (item.fType === 8 && /^access.(view|control)$/g.test(item.key)) {
                    //console.log('Item key hereeeeeeeee ', item.key);
                    returnGroup = this.formBuilder.group({
                        [item.key]: new FormControl({
                            value: Array.isArray(item.fValue)
                                ? item.fValue.map((val) => val._id)
                                : [],
                            disabled: !item.edit.isEditable,
                        }, []),
                    });
                }
                else {
                    returnGroup = this.formBuilder.group({
                        [item.key]: new FormControl({
                            value: item.fValue,
                            disabled: !item.edit.isEditable,
                        }, []),
                    });
                }
                break;
        }
        return returnGroup;
    }
    updateFormControls() {
        Object.keys(this.gridsterPolicy).forEach((gridKey) => {
            const item = this.gridsterPolicy[gridKey];
            // Use `at(index)` instead of `find()` for FormArray
            const index = Object.keys(this.gridsterPolicy).indexOf(gridKey);
            const formGroup = this.fieldsFormArray.at(index);
            if (!formGroup) {
                console.warn(`FormGroup not found for ${gridKey}`);
                return; // Skip if formGroup is undefined
            }
            const control = formGroup.controls[item.key];
            if (item.edit.isEditable) {
                control.enable(); // Enable when editable
            }
            else {
                control.disable(); // Disable when not editable
            }
        });
    }
    //> different validators
    shortText(control) {
        let valid;
        if (control.value &&
            control.value.length <= 3 &&
            control.value.length >= 1) {
            valid = true;
        }
        return valid ? null : { customError: 'min 1 and max 3' };
    }
    shortTextValidator(control) {
        let valid;
        if (control.value &&
            control.value.length <= 25 &&
            control.value.length >= 3) {
            valid = true;
        }
        return valid ? null : { customError: 'minimum 3 max 25' };
    }
    booleanValidator(control) {
        const valid = typeof control.value === 'boolean';
        return valid ? null : { customError: 'Must be either true or false' };
    }
    integerValidator(control) {
        const numberRegex = /^[0-9]+$/;
        const valid = numberRegex.test(control.value);
        return valid ? null : { customError: 'Should be an integer value' };
    }
    floatValidator(control) {
        const floatRegex = /^-?\d+(\.\d+)?$/;
        let value = control.value;
        // if (value && !value.includes('.')) value = value + '.0';
        return floatRegex.test(value)
            ? null
            : { customError: 'Value should be float value' };
    }
    longTextValidator(control) {
        let valid;
        if (control.value &&
            control.value.length >= 2 &&
            control.value.length <= 250) {
            valid = true;
        }
        return valid ? null : { customError: 'minimum 2 max 250' };
    }
    //>  returns the error for the field.
    getErrors(control, errorKey) {
        return control.controls[errorKey]?.errors?.customError;
    }
    addExistingField(element) {
        let cta = element.cta;
        let gridKey = cta?.click?.detail?.gridKey;
        let layout = cta?.click?.detail?.layout;
        if (gridKey == this.gridKey) {
            let data = cta?.click?.detail?.data;
            let item = {
                action: 'existingFields',
                data: data,
            };
            const userCredentials = this.commonService.getUserCredentials();
            let fields = {};
            if (data && Array.isArray(data)) {
                for (let field of data) {
                    fields[field.key] = 1;
                }
                let readData = {
                    orgs_id: userCredentials.orgId,
                    users_id: userCredentials.userId,
                    roles_id: userCredentials.roleId,
                    fields: fields,
                    fieldViews: [],
                    collection: this.collection,
                };
                this.formFieldChangeDueToDrop = true;
                //read api to insert in policy
                this.backendService.readv4(readData).subscribe((result) => {
                    this.createdField = [];
                    for (let field of result.result.fields) {
                        this.createdField.push({
                            data: field,
                        });
                    }
                    this.onEmptyCellForm(item, layout, '', 0);
                }, (error) => {
                    console.log('!! error from read');
                    this.commonService.setMagicModeLoaderListener(false);
                    this.isLoading = false;
                });
                this.updateField(data, false);
            }
        }
    }
    // function called when form is submitted
    onSubmit(item) {
        if ((this.isHardwareFormDisable &&
            this.element.readSource === FORM_READ_SOURCE['HARDWARE']) ||
            this.noAccess)
            return;
        if ((!this.magicModeEnabled || this.inMagicModal) &&
            this.resourceId != 'addRecord' &&
            this.resourceId != 'addResource') {
            item = structuredClone(item);
            let errorMsg = '';
            for (let item of this.fieldsFormArray.value) {
                let currKey;
                currKey = Object.keys(item)[0];
                // //console.log(
                //   'Current key ',
                //   currKey,
                //   ' items key ',
                //   item,
                //   item[currKey],
                // );
                if (currKey && item[currKey] != undefined) {
                    for (const policyKey in this.gridsterPolicy) {
                        if (this.gridsterPolicy[policyKey].key === currKey) {
                            const policyItem = this.gridsterPolicy[policyKey];
                            if (policyItem.valueType != undefined) {
                                let inputValue = item[currKey];
                                if ((VALUE_TYPE_ENUM[policyItem.valueType] == 'integer' ||
                                    VALUE_TYPE_ENUM[policyItem.valueType] == 'float') &&
                                    inputValue.length == 0) {
                                    // console.log('Inside int null case');
                                    // item[currKey] = null;
                                    this.snackBar.openFromComponent(ToasterComponent, showAPIStatus([], `${policyItem?.name} cannot be empty`, 'Update'));
                                    return;
                                }
                                if (VALUE_TYPE_ENUM[policyItem.valueType] == 'integer' &&
                                    inputValue.length > 0) {
                                    console.log('in validation of integer', inputValue);
                                    if (policyItem.fType == REV_TYPE_ENUM['DATETIME'] ||
                                        policyItem.fType == REV_TYPE_ENUM['DATE'] ||
                                        policyItem.fType == REV_TYPE_ENUM['TIME']) {
                                        //checking datetime format
                                        if (policyItem[1240].valRepresentation ==
                                            REV_VAL_REPRESENTATION['DATE_TIME_PICKER']) {
                                            // //console.log(
                                            //   'in validation of DateTime',
                                            //   policyItem[1240].valRepresentation,
                                            // );
                                            // const dateTimeRegex =
                                            //   /^\d{2}\/\d{2}\/\d{4}, \d{2}:\d{2}:\d{2} (AM|PM)$/;
                                            const dateTimeRegex = /^(0[1-9]|[12]\d|3[01])\/(0[1-9]|1[0-2])\/\d{4}, (0[1-9]|1[0-2]):[0-5]\d:[0-5]\d ([Aa][Mm]|[Pp][Mm])$/;
                                            // Validate the format first using regex
                                            //&& inputValue.length !== 23  //! condition not met yet so keeping
                                            if (!dateTimeRegex.test(inputValue)) {
                                                // console.error('Invalid format: should be DD/MM/YYYY, HH:MM:SS AM/PM');
                                                errorMsg = `${policyItem.name}: Invalid format`;
                                            }
                                            else {
                                                // Ensure the input has both date and time parts
                                                const [datePart, timePartWithPeriod] = inputValue.split(', '); // Split by comma and space
                                                if (!datePart || !timePartWithPeriod) {
                                                    // console.error('Invalid input format: missing date or time part');
                                                    errorMsg = `${policyItem.name}: Invalid format`;
                                                }
                                                const [day, month, year] = datePart.split('/'); // Keep these as strings for now
                                                const [timePart, period] = timePartWithPeriod.split(' '); // Split time and period (AM/PM)
                                                const [hours, minutes, seconds] = timePart.split(':'); // Keep these as strings for now
                                                // Ensure all parts are present
                                                if (!day ||
                                                    !month ||
                                                    !year ||
                                                    !hours ||
                                                    !minutes ||
                                                    !seconds ||
                                                    !period) {
                                                    // console.error('Incomplete date or time values');
                                                    errorMsg = `${policyItem.name}: Incomplete/Invalid date or time values`;
                                                }
                                                // Convert day, month, year, hours, minutes, and seconds to numbers
                                                const dayNum = parseInt(day, 10);
                                                const monthNum = parseInt(month, 10);
                                                const yearNum = parseInt(year, 10);
                                                const hoursNum = parseInt(hours, 10);
                                                const minutesNum = parseInt(minutes, 10);
                                                const secondsNum = parseInt(seconds, 10);
                                                // Validate month range
                                                if (monthNum < 1 || monthNum > 12) {
                                                    // console.error('Invalid month: must be between 1 and 12');
                                                    errorMsg = `${policyItem.name}: Invalid Date and Time`;
                                                }
                                                // Validate day range (considering leap years)
                                                const isLeapYear = (year) => (year % 4 === 0 && year % 100 !== 0) ||
                                                    year % 400 === 0;
                                                const daysInMonth = [
                                                    31,
                                                    isLeapYear(yearNum) ? 29 : 28,
                                                    31,
                                                    30,
                                                    31,
                                                    30,
                                                    31,
                                                    31,
                                                    30,
                                                    31,
                                                    30,
                                                    31,
                                                ];
                                                if (dayNum < 1 || dayNum > daysInMonth[monthNum - 1]) {
                                                    // console.error(
                                                    //   `Day must be between 1 and ${
                                                    //     daysInMonth[monthNum - 1]
                                                    //   } for month ${monthNum}`
                                                    // );
                                                    errorMsg = `${policyItem.name}: Invalid Date and Time`;
                                                }
                                                // Validate year range (optional, modify as per your requirement)
                                                if (yearNum < 1000 || yearNum > 3500) {
                                                    // console.error('Invalid year');
                                                    errorMsg = `${policyItem.name}: Invalid Date`;
                                                }
                                                // Validate hours, minutes, and seconds range
                                                if (hoursNum < 1 || hoursNum > 12) {
                                                    // console.error('Invalid hours: must be between 1 and 12');
                                                    errorMsg = `${policyItem.name}: Invalid Time`;
                                                }
                                                if (minutesNum < 0 || minutesNum >= 60) {
                                                    // console.error('Invalid minutes: must be between 0 and 59');
                                                    errorMsg = `${policyItem.name}: Invalid Time`;
                                                }
                                                if (secondsNum < 0 || secondsNum >= 60) {
                                                    // console.error('Invalid seconds: must be between 0 and 59');
                                                    errorMsg = `${policyItem.name}: Invalid Time`;
                                                }
                                                // Validate AM/PM
                                                if (period.toLowerCase() !== 'am' &&
                                                    period.toLowerCase() !== 'pm') {
                                                    // console.error('Invalid period: must be AM or PM');
                                                    errorMsg = `${policyItem.name}: Invalid Time`;
                                                }
                                                // Convert to 24-hour format based on AM/PM
                                                let hours24 = hoursNum;
                                                if (period.toLowerCase() === 'pm' && hoursNum < 12) {
                                                    hours24 += 12;
                                                }
                                                else if (period.toLowerCase() === 'am' &&
                                                    hoursNum === 12) {
                                                    hours24 = 0; // Midnight case
                                                }
                                                // If all validations pass, create the Date object
                                                let newDate = new Date(yearNum, monthNum - 1, dayNum, hours24, minutesNum, secondsNum);
                                                // Convert the date to UTC or use as needed
                                                inputValue = localToUtc(newDate);
                                            }
                                            if (inputValue === undefined || inputValue === null)
                                                errorMsg = `${policyItem.name}: Invalid Date and Time`;
                                            // this.valueChanged(this.element.fValue);
                                            //console.log(inputValue, 'successfully changed and saved');
                                            // const dateTimeRegex =
                                            //   /^(0[1-9]|[12][0-9]|3[01])\/(0[1-9]|1[0-2])\/\d{4}, (0[1-9]|1[0-2]):([0-5][0-9]):([0-5][0-9]) (AM|PM)$/;
                                            // const dateTimeRegex =
                                            //   /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), \d{1,2} (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \d{4} \d{2}:\d{2}:\d{2} GMT$/;
                                            // if (1) {
                                            //   if (errorMsg.length > 0) {
                                            //     errorMsg += `, ${policyItem.label} : invalid Format `;
                                            //   } else {
                                            //     errorMsg += `${policyItem.label}: invalid Format`;
                                            //   }
                                            // }
                                        }
                                        else if (policyItem[1240].valRepresentation ==
                                            REV_VAL_REPRESENTATION['DATE_PICKER']) {
                                            // //console.log(
                                            //   'in validation of Date',
                                            //   policyItem[1240].valRepresentation,
                                            // );
                                            const dateRegex = /^(0[1-9]|[12]\d|3[01])\/(0[1-9]|1[0-2])\/\d{4}$/;
                                            // &&
                                            // inputValue.length !== 10  //! reverify
                                            if (!dateRegex.test(inputValue)) {
                                                errorMsg = `${policyItem.name}: Invalid format`;
                                            }
                                            else {
                                                // Split the date part
                                                const [day, month, year] = inputValue.split('/'); // Keep these as strings for now
                                                // Ensure all parts are present
                                                if (!day || !month || !year) {
                                                    errorMsg = `${policyItem.name}: Incomplete/Invalid Date`;
                                                }
                                                // Convert day, month, and year to numbers
                                                const dayNum = parseInt(day, 10);
                                                const monthNum = parseInt(month, 10);
                                                const yearNum = parseInt(year, 10);
                                                // Validate month range
                                                if (monthNum < 1 || monthNum > 12) {
                                                    errorMsg = `${policyItem.name}: Invalid Date`;
                                                }
                                                // Validate day range (considering leap years)
                                                const isLeapYear = (year) => (year % 4 === 0 && year % 100 !== 0) ||
                                                    year % 400 === 0;
                                                const daysInMonth = [
                                                    31,
                                                    isLeapYear(yearNum) ? 29 : 28,
                                                    31,
                                                    30,
                                                    31,
                                                    30,
                                                    31,
                                                    31,
                                                    30,
                                                    31,
                                                    30,
                                                    31,
                                                ];
                                                if (dayNum < 1 || dayNum > daysInMonth[monthNum - 1]) {
                                                    errorMsg = `${policyItem.name}: Invalid Date`;
                                                }
                                                // Validate year range (optional, modify as per your requirement)
                                                // if (yearNum < 900 || yearNum > 2500) {
                                                //   errorMsg = `${policyItem.label}: Invalid year`;
                                                // }
                                                // If all validations pass, create the Date object
                                                let newDate = new Date(yearNum, monthNum - 1, dayNum);
                                                // Convert the date to UTC or use as needed
                                                inputValue = localToUtc(newDate);
                                            }
                                            if (inputValue === undefined || inputValue === null)
                                                errorMsg = `${policyItem.name}: Invalid Date`;
                                            // this.valueChanged(this.element.fValue);
                                            //console.log(inputValue, 'successfully changed and saved');
                                        }
                                        else if (policyItem[1240].valRepresentation ==
                                            REV_VAL_REPRESENTATION['TIME_PICKER']) {
                                            // //console.log(
                                            //   'in validation of Time',
                                            //   policyItem[1240].valRepresentation,
                                            // );
                                            const timeRegex = /^(0[0-9]|1[0-2]):([0-5][0-9]):([0-5][0-9]) ([Aa][Mm]|[Pp][Mm])$/;
                                            if (!timeRegex.test(inputValue)) {
                                                errorMsg = `${policyItem.name}: Invalid format`;
                                            }
                                            // Split the time into parts
                                            const [time, period] = inputValue.split(' ');
                                            const [hours, minutes, seconds] = time.split(':');
                                            // Ensure all parts are present
                                            if (!hours || !minutes || !seconds || !period) {
                                                errorMsg = `${policyItem.name}: Incomplete/Invalid Time`;
                                            }
                                            // Convert hours, minutes, and seconds to numbers
                                            const hoursNum = parseInt(hours, 10);
                                            const minutesNum = parseInt(minutes, 10);
                                            const secondsNum = parseInt(seconds, 10);
                                            // Validate hour range (01-12 for 12-hour format)
                                            if (hoursNum < 1 || hoursNum > 12) {
                                                errorMsg = `${policyItem.name}: Invalid Time`;
                                            }
                                            // Validate minute and second range (0-59)
                                            if (minutesNum < 0 || minutesNum > 59) {
                                                errorMsg = `${policyItem.name}: Invalid Time`;
                                            }
                                            if (secondsNum < 0 || secondsNum > 59) {
                                                errorMsg = `${policyItem.name}: Invalid Time`;
                                            }
                                            // Additional check for invalid characters like alphanumerics
                                            if (isNaN(hoursNum) ||
                                                isNaN(minutesNum) ||
                                                isNaN(secondsNum)) {
                                                errorMsg = `${policyItem.name}: Invalid Time`;
                                            }
                                            // Apply AM/PM conversion to 24-hour format
                                            let adjustedHours = hoursNum;
                                            if (period.toUpperCase() === 'PM' && hoursNum !== 12) {
                                                adjustedHours = hoursNum + 12; // Convert PM hours to 24-hour format
                                            }
                                            else if (period.toUpperCase() == 'AM' &&
                                                hoursNum === 12) {
                                                adjustedHours = 0; // Midnight case (12 AM)
                                            }
                                            // If all validations pass, convert the time into seconds
                                            if (!errorMsg) {
                                                inputValue =
                                                    adjustedHours * 3600 + minutesNum * 60 + secondsNum;
                                                // Use the validated time as needed
                                                // //console.log(
                                                //   inputValue,
                                                //   'successfully changed and saved',
                                                // );
                                            }
                                            else {
                                                console.error(errorMsg);
                                            }
                                        }
                                        if (policyItem[1240].valRepresentation ==
                                            REV_VAL_REPRESENTATION['DATE_TIME_PICKER'] ||
                                            policyItem[1240].valRepresentation ==
                                                REV_VAL_REPRESENTATION['DATE_PICKER']) {
                                            inputValue = this.utcToEpoch(inputValue);
                                        }
                                        if (!(errorMsg.length > 0)) {
                                            item[currKey] = inputValue;
                                        }
                                    }
                                    if (!this.isNumeric(inputValue)) {
                                        if (!Number.isNaN(inputValue))
                                            if (policyItem.fType != 5)
                                                if (inputValue.includes('.') ||
                                                    !this.isNumeric(inputValue)) {
                                                    if (errorMsg.length > 0) {
                                                        errorMsg += `, ${policyItem.name} , should be an integer`;
                                                    }
                                                    else {
                                                        errorMsg += `${policyItem.name} should be an integer`;
                                                    }
                                                }
                                        // this.throwError(`not a number ${policyItem.label}`);
                                    }
                                    else {
                                        item[currKey] = parseInt(item[currKey]);
                                    }
                                }
                                else if (VALUE_TYPE_ENUM[policyItem.valueType] == 'float' &&
                                    inputValue !== null &&
                                    inputValue?.length > 0) {
                                    if (this.isNumeric(inputValue)) {
                                        item[currKey] = parseFloat(inputValue);
                                    }
                                    if (Number.isInteger(parseFloat(inputValue))) {
                                        //this was commented for some reason
                                        item[currKey] = parseFloat(item[currKey]);
                                    }
                                    else if (typeof inputValue == 'boolean' ||
                                        typeof inputValue == 'string') {
                                        if (typeof inputValue == 'string') {
                                            if (!isNaN(+inputValue)) {
                                                item[currKey] = +inputValue;
                                            }
                                            else {
                                                if (!inputValue.includes('.')) {
                                                }
                                                if (errorMsg.length > 0) {
                                                    errorMsg += `, ${policyItem.name} should be a float`;
                                                }
                                                else {
                                                    errorMsg += `${policyItem.name} should be a float`;
                                                }
                                            }
                                        }
                                        else {
                                            if (errorMsg.length > 0) {
                                                errorMsg += `, ${policyItem.name} should be a float`;
                                            }
                                            else {
                                                errorMsg += `${policyItem.name} should be a float`;
                                            }
                                        }
                                    }
                                    // if (!this.isFloat(inputValue)) {
                                    //   if (errorMsg.length > 0) {
                                    //     errorMsg += `, ${policyItem.label} should be a float`;
                                    //   } else {
                                    //     errorMsg += `${policyItem.label} should be a float`;
                                    //   }
                                    //   // this.throwError(`not a  ${policyItem.label}`);
                                    // } else {
                                    //   item[currKey] = parseFloat(item[currKey]);
                                    // }
                                }
                                else if (VALUE_TYPE_ENUM[policyItem.valueType] == 'boolean' &&
                                    inputValue !== null &&
                                    inputValue.length > 0) {
                                    //console.log('in validation of boolean', typeof inputValue);
                                    if (inputValue !== 'true' && inputValue !== 'false') {
                                        if (errorMsg.length > 0) {
                                            errorMsg += `, ${policyItem.name} should be a boolean`;
                                        }
                                        else {
                                            errorMsg += `${policyItem.name} should be a boolean`;
                                        }
                                    }
                                }
                                else if (VALUE_TYPE_ENUM[policyItem.valueType] == 'string' &&
                                    inputValue?.length > 0) {
                                    item[currKey] = inputValue;
                                }
                                if (errorMsg && errorMsg.length > 0) {
                                    this.throwError(errorMsg);
                                    return;
                                }
                                // //console.log(
                                //   'matching value type...',
                                //   TYPE_ENUM_ICON[policyItem.valueType],
                                //   typeof inputValue,
                                //   item[currKey],
                                // );
                            }
                        }
                    }
                }
            }
            const setOldValue = structuredClone(this.fieldsFormArray.value);
            const newValue = mergeArrayOfObjects(structuredClone(this.fieldsFormArray.value));
            const oldValue = mergeArrayOfObjects(this.oldValue);
            const returnValue = getPartialEditValue(newValue, oldValue);
            item.fValue = returnValue;
            //! HARDCODE CHANGE AFTERWARDS
            item.cta = {
                click: {
                    type: 0,
                    detail: {
                        url: 'updateAPI',
                    },
                },
            };
            if (!isNotPresent(item.fValue) &&
                Object.keys(item.fValue).length > 0 &&
                (!this.magicModeEnabled || this.inMagicModal) &&
                !errorMsg) {
                this.updateAPI(item, oldValue, setOldValue);
            }
            else {
                // showAPIStatus()
                this.snackBar.openFromComponent(ToasterComponent, {
                    duration: 2000,
                    horizontalPosition: 'start',
                    verticalPosition: 'bottom',
                    data: {
                        isInfo: true,
                        title: 'No changes to save',
                    },
                });
            }
            this.fieldsFormArray.markAllAsTouched();
        }
    }
    updateAPI(item, oldValue, newValue) {
        const userCredentials = this.commonService.getUserCredentials();
        const selectedElementDbConfig = this.commonService.getDbConfig();
        let data = {};
        if (isNotPresent(this.element.partialEdit) || this.element.partialEdit) {
            data = convertArrayToObject(item.fValue);
        }
        else {
            data = { ...oldValue, ...convertArrayToObject(newValue) };
        }
        const dataKeys = Object.keys(data);
        // dataKeys.forEach((key) => {
        //   if (isNotPresent(data[key])) {
        //     delete data[key];
        //   }
        // });
        console.log('new Data: after', data);
        data['_id'] = this.commonService.getResourceID();
        if (this.inMagicModal) {
            const magicModalData = this.commonService.getMagicModalData();
            this.collection = magicModalData.collection;
            let newDataWithoutModal = {};
            dataKeys.forEach((key) => {
                let newKey = key;
                if (key.includes('magicModal')) {
                    newKey = key.slice(10);
                }
                newDataWithoutModal[newKey] = data[key];
            });
            data = newDataWithoutModal;
            data['_id'] = magicModalData['resourceId'];
        }
        const updateData = {
            orgs_id: userCredentials.orgId,
            users_id: userCredentials.userId,
            roles_id: userCredentials.roleId,
            data: [data],
            collection: this.collection,
            action: 1,
            viewMapId: this.viewMapId.substring(0, 8),
            // query: [['_id', 'in', [this.resourceId]]],
        };
        // if (this.collection != 'fields') {
        //   updateData.typeId = '00000001';
        //   updateData.viewMapId = this.viewMapId.substring(0, 8);
        // }
        if (selectedElementDbConfig &&
            selectedElementDbConfig.collectionType &&
            selectedElementDbConfig.collectionType != undefined) {
            if (selectedElementDbConfig.collectionType == true) {
                if (!this.inMagicModal) {
                    updateData.typeId = this.viewMapType;
                    if ((this.viewMapType == undefined || this.viewMapType == '') &&
                        this.typeId != undefined) {
                        updateData.typeId = this.typeId;
                    }
                }
                updateData.viewMapId = this.viewMapId.substring(0, 8);
            }
            else if (selectedElementDbConfig.collectionType == false) {
                updateData.viewMapId = this.viewMapId.substring(0, 8);
            }
        }
        //!TEMPORARY HARDCODE FOR WORKFLOWS
        if (this.collection == 'workflows' && this.resourceId != undefined) {
            updateData['typeId'] = this.resourceId;
        }
        this.isLoading = true;
        if (this.element.readSource === FORM_READ_SOURCE['HARDWARE']) {
            this.commonService.setHardwareFormDisable(true);
        }
        this.isSaveClicked = true;
        this.isFetchClicked = false;
        this.backendService.updateAPI(updateData).subscribe((result) => {
            let apiResponse = returnAPIStatus(result.data);
            if (apiResponse.success) {
                // const updatedData = flattenObj(result.data);
                // this.oldValue = structuredClone(newValue);
                if (this.element.readSource === FORM_READ_SOURCE['HARDWARE']) {
                    this.startTimer('save');
                }
                let resultData = result.data[0].data;
                let resultKeys = Object.keys(result.data[0].data);
                for (let resultKey of resultKeys) {
                    this.oldValue.forEach((value) => {
                        const valueKey = Object.keys(value)[0];
                        if (valueKey == resultKey) {
                            value[valueKey] = resultData[resultKey];
                        }
                        if (this.inMagicModal) {
                            if (valueKey == 'magicModal' + resultKey) {
                                value[valueKey] = resultData[resultKey];
                            }
                        }
                    });
                    // if (this.oldValue[resultKey] != undefined) {
                    //   this.oldValue[resultKey] = structuredClone(resultData[resultKey]);
                    // }
                }
                const oldValueObject = mergeArrayOfObjects(this.oldValue);
                this.commonService.setGlobalFormOldValue(this.element.key + '', structuredClone(oldValueObject));
                if (this.inMagicModal && this.isMagic) {
                    this.commonService.setUpdateDataInPolicyListener({
                        type: 'form_' + this.collection,
                        data: resultData,
                    });
                }
                this.commonService.setGlobalFormNewValue(this.element.key + '', {});
                // this.data = { ...this.data, ...updatedData };
                // this.makePolicy();
                if (this.element.readSource === FORM_READ_SOURCE['SOFTWARE'] ||
                    !this.element.readSource) {
                    this.isLoading = false;
                    this.snackBar.openFromComponent(ToasterComponent, showAPIStatus(result.data || [{ isSuccess: true }], result.message, 'Update'));
                }
            }
            else {
                this.isLoading = false;
                this.isSaveClicked = false;
                this.isFetchClicked = false;
                this.snackBar.openFromComponent(ToasterComponent, showAPIStatus([], result.data[apiResponse.failedIndex || 0].message, 'Update'));
            }
        }, (error) => {
            if (this.element.readSource === FORM_READ_SOURCE['HARDWARE']) {
                this.commonService.setHardwareFormDisable(false);
            }
            this.isLoading = false;
            this.isSaveClicked = false;
            this.isFetchClicked = false;
            this.snackBar.openFromComponent(ToasterComponent, showAPIStatus([], 'An error occured', 'Update'));
        });
    }
    onRefresh() {
        //console.log('Inside onrefresh');
        // this.commonService.changePage(0);
        if ((this.magicModeEnabled ||
            this.resourceId == 'addRecord' ||
            this.resourceId == 'addResource' ||
            (this.isHardwareFormDisable &&
                this.element.readSource === FORM_READ_SOURCE['HARDWARE'])) &&
            !this.inMagicModal) {
            return;
        }
        const fieldKeys = {};
        Object.keys(this.gridsterPolicy).forEach((gridKey) => {
            fieldKeys[this.gridsterPolicy[gridKey].key + ''] = 1;
        });
        this.getViewData(fieldKeys);
    }
    getViewData(fieldKeys) {
        const userCredentials = this.commonService.getUserCredentials();
        const readSource = isNotPresent(this.element.readSource)
            ? 0
            : this.element.readSource;
        if (this.inMagicModal) {
            const magicModalData = this.commonService.getMagicModalData();
            this.collection = magicModalData.collection;
            this.resourceId = magicModalData['resourceId'];
            console.log('$fieldKeys ', fieldKeys);
            const fieldKeysArray = Object.keys(fieldKeys || {});
            let newFieldKeys = {};
            fieldKeysArray.forEach((fieldKey) => {
                if (fieldKey.includes('magicModal')) {
                    let newKey = fieldKey.slice(10);
                    newFieldKeys[newKey] = 1;
                }
            });
            fieldKeys = newFieldKeys;
        }
        const data = {
            orgs_id: userCredentials.orgId,
            users_id: userCredentials.userId,
            roles_id: userCredentials.roleId,
            fields: { ...fieldKeys, query: `_id eq '${this.resourceId}' ` },
            fieldViews: [],
            conditionSource: `getSource eq ${readSource}`,
            collection: this.collection,
        };
        this.isBodyLoading = true;
        if (this.element.readSource === FORM_READ_SOURCE['HARDWARE']) {
            this.commonService.setHardwareFormDisable(true);
        }
        this.isSaveClicked = false;
        this.isFetchClicked = true;
        this.backendService.readv4(data).subscribe((result) => {
            console.log('OUTPUT OF FETCH  ', result);
            if (this.element.readSource === FORM_READ_SOURCE['HARDWARE']) {
                this.startTimer('fetch');
            }
            if (result.result.data && Object.keys(result.result.data).length != 0) {
                if (this.inMagicModal) {
                    const dataKeys = Object.keys(result.result.data || {});
                    dataKeys.forEach((key) => {
                        result.result.data['magicModal' + key] = result.result.data[key];
                    });
                }
                // Object.keys(this.gridsterPolicy).forEach((gridKey: string) => {
                //   let parsedValues: any = structuredClone(
                //     parseTypeSelectionAndM2MField(
                //       this.gridsterPolicy[gridKey],
                //       result.result.data || {},
                //     ),
                //   );
                //   this.gridsterPolicy[gridKey].fValue = parsedValues;
                //   console.log("This is the parsedValue in form builder on refresh",parsedValues)
                //   // this.gridsterPolicy[gridKey].valueOptions = parsedValues.valueOptions
                //   // this.gridsterPolicy = {
                //   //   ...this.gridsterPolicy, // spread the current gridsterPolicy to maintain other properties
                //   //   [gridKey]: {
                //   //     ...this.gridsterPolicy[gridKey], // spread the specific gridKey object to maintain other properties
                //   //     fValue: parseTypeSelectionAndM2MField(
                //   //       this.gridsterPolicy[gridKey],
                //   //       result.result.data
                //   //     )
                //   //   }
                //   // }
                //   // result.result.data[this.gridsterPolicy[gridKey].key + ''];
                // });
                makeGridsterPolicy(this.gridsterPolicy, result.result.fields, result.result.fieldView, result.result.data, 0, 0, 0, this.commonService);
                const transformedData = {};
                Object.keys(result.result.data).forEach((key) => {
                    const matchedEntry = Object.values(structuredClone(this.gridsterPolicy)).find((policy) => policy.key === key);
                    if (matchedEntry) {
                        transformedData[key] = matchedEntry?.fValue;
                    }
                    else {
                        transformedData[key] = result.result.data[key]; // Keep original if not found in policy
                    }
                });
                console.log('Logging gridsterpolicy and result data for checking form value', structuredClone(this.gridsterPolicy), result.result.data);
                // Object.keys(transformedData|| {}).forEach((dkey) => {
                //   this.dropDownSelectionChanged(
                //     { value: transformedData[dkey] },
                //     dkey,
                //   );
                // });
                Object.keys(result.result.data || {}).forEach((dkey) => {
                    let value = null;
                    for (let gPolicy in this.gridsterPolicy) {
                        if (this.gridsterPolicy[gPolicy].key === dkey) {
                            value = this.gridsterPolicy[gPolicy].fValue;
                        }
                    }
                    this.dropDownSelectionChanged({ value: value != null ? value : result.result.data[dkey] }, dkey);
                });
                // this.addControls();
                const resultData = result.result.data;
                const resultKeys = Object.keys(resultData || {});
                for (let resultKey of resultKeys) {
                    this.oldValue.forEach((value) => {
                        const valueKey = Object.keys(value)[0];
                        if (valueKey == resultKey) {
                            value[valueKey] = resultData[resultKey];
                        }
                    });
                    // if (this.oldValue[resultKey] != undefined) {
                    //   this.oldValue[resultKey] = structuredClone(resultData[resultKey]);
                    // }
                }
            }
            if (this.element.readSource === FORM_READ_SOURCE['SOFTWARE'] ||
                !this.element.readSource) {
                this.isBodyLoading = false;
            }
        }, (error) => {
            if (this.element.readSource === FORM_READ_SOURCE['HARDWARE']) {
                this.commonService.setHardwareFormDisable(false);
            }
            this.commonService.setMagicModeLoaderListener(false);
            this.isBodyLoading = false;
            this.isSaveClicked = false;
            this.isFetchClicked = false;
        });
    }
    trackById(index, item) {
        // Assuming each item has a unique fieldviews_id or key
        return item._id;
    }
    updateFValueInElement(newValue) {
        if (!!this.element.childs) {
            for (let ch in this.element.childs) {
                if (this.element.childs[ch].key != undefined &&
                    newValue[this.element.childs[ch].key] != undefined) {
                    // 'with',structuredClone( newValue[this.element.childs[ch].key as string]), structuredClone(newValue));
                    this.element.childs[ch].fValue =
                        newValue[this.element.childs[ch].key];
                    if (!!this.element.childs[ch]['1240']) {
                        this.element.childs[ch]['1240'].fValue =
                            newValue[this.element.childs[ch].key];
                    }
                }
            }
        }
    }
    utcToEpoch(datestring) {
        const date = new Date(datestring);
        return Math.floor(date.getTime() / 1000);
    }
    // Handler for selection change event
    dropDownSelectionChanged(event, key) {
        // Update the FormArray value if needed
        this.fieldsFormArray.controls.forEach((ctrl) => {
            const controlByKey = ctrl.controls[key];
            if (!!controlByKey) {
                controlByKey.setValue(event.value);
            }
        });
        // const control = this.fieldsFormArray.controls.find((ctrl) => {
        //   console.log("Selection controls find ", ctrl, ctrl.get(key))
        //   ctrl.get(key)
        // });
        // console.log(`Selection ${key} control:`, control);
        // if (control) {
        //   control.get(key)?.setValue(event.value);
        // }
    }
    //tooltip for developer mode
    getTooltipContent(column) {
        return `
      ${column._id},
      ${column.fieldviews_id},
      ${this.viewMapId.substring(0, 8)}
    `;
    }
    startTimer(type) {
        this.clearTimeout();
        this.hardwareTimeoutSubscription = timer(10000).subscribe(() => {
            if (type === 'save') {
                this.isLoading = false;
            }
            else {
                this.isBodyLoading = false;
            }
            console.log('$socket fetched error');
            this.commonService.setHardwareFormDisable(false);
            this.snackBar.openFromComponent(ToasterComponent, {
                duration: 5000,
                horizontalPosition: 'start',
                verticalPosition: 'bottom',
                data: {
                    isError: true,
                    title: 'Error',
                    message: 'No Response received',
                },
            });
        });
    }
    clearTimeout() {
        if (this.hardwareTimeoutSubscription) {
            this.hardwareTimeoutSubscription.unsubscribe();
            this.hardwareTimeoutSubscription = null;
        }
    }
};
__decorate([
    Input()
], FormBuilderComponent.prototype, "bgColor", void 0);
__decorate([
    Input()
], FormBuilderComponent.prototype, "isMagic", void 0);
__decorate([
    Input()
], FormBuilderComponent.prototype, "gridKey", void 0);
__decorate([
    Input()
], FormBuilderComponent.prototype, "gridFieldKey", void 0);
__decorate([
    Input()
], FormBuilderComponent.prototype, "element", void 0);
__decorate([
    Input()
], FormBuilderComponent.prototype, "viewMap", void 0);
__decorate([
    Input()
], FormBuilderComponent.prototype, "viewMapId", void 0);
__decorate([
    Input()
], FormBuilderComponent.prototype, "viewMapType", void 0);
__decorate([
    Input()
], FormBuilderComponent.prototype, "typeId", void 0);
__decorate([
    Input()
], FormBuilderComponent.prototype, "dontHandleSelect", void 0);
__decorate([
    ViewChild(MatMenuTrigger)
], FormBuilderComponent.prototype, "menuTrigger", void 0);
__decorate([
    Input()
], FormBuilderComponent.prototype, "inMagicModal", void 0);
__decorate([
    Output()
], FormBuilderComponent.prototype, "ctaEmitter", void 0);
__decorate([
    Input()
], FormBuilderComponent.prototype, "activeTab", void 0);
__decorate([
    Input()
], FormBuilderComponent.prototype, "selectedElement", void 0);
__decorate([
    Input()
], FormBuilderComponent.prototype, "gridsterPolicy", void 0);
__decorate([
    Input()
], FormBuilderComponent.prototype, "totalColumns", void 0);
FormBuilderComponent = __decorate([
    Component({
        selector: 'app-form-builder',
        templateUrl: './form-builder.component.html',
        styleUrls: ['./form-builder.component.scss'],
    })
], FormBuilderComponent);
export { FormBuilderComponent };
//# sourceMappingURL=form-builder.component.js.map