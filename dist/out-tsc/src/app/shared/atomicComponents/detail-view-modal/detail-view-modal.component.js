import { __decorate, __param } from "tslib";
import { Component, Inject, ViewChild, } from '@angular/core';
import { MAT_DIALOG_DATA } from '@angular/material/dialog';
import { API_SUCCESS, DEFAULT_WIDGET_DIMENSIONS, FAILURE, LOADER_FALLBACK_TIMEOUT, rowsBasedOnValRepresentation, SUCCESS, } from 'src/app/utilities/constants/constants';
import { addAffectee, fieldValidationAccordingToValueType, findObjectWithValRepresentation, fixLayoutWithScreenSize, getKeysFromViewMap, getNewValuesForDifferingKeys, insertRectangles, isNotPresent, makeGridsterPolicy, newGETFormat, returnAPIStatus, showAPIStatus, } from 'src/app/utilities/helpers';
import { ToasterComponent } from '../toaster/toaster.component';
import { filter } from 'rxjs';
let DetailViewModalComponent = class DetailViewModalComponent {
    constructor(commonService, dialogRef, backendService, snackBar, dialogData) {
        this.commonService = commonService;
        this.dialogRef = dialogRef;
        this.backendService = backendService;
        this.snackBar = snackBar;
        this.dialogData = dialogData;
        this.modalName = '';
        this.genericGridsterPolicy = { header: {}, body: {}, footer: {} };
        this.gridsterPolicy = { header: {}, body: {}, footer: {} };
        this.noViewMapFound = true;
        this.gridstackOptions = {
            staticGrid: false,
            animate: false,
            handle: '.drag',
            disableDrag: false,
            disableResize: true,
            cellHeight: 16,
            margin: 0,
            float: false,
            minRow: 10,
            acceptWidgets: function (el) {
                let id = el.getAttribute('id') || '0';
                let contentElement = el.querySelector('.grid-stack-content');
                let gridId = contentElement ? contentElement.id : '';
                return id == 'components' && gridId == '1';
            },
            draggable: {
                handle: '.drag',
                scroll: true,
            },
        };
        this.gridstackBodyOptions = {
            staticGrid: false,
            animate: false,
            handle: '.drag',
            disableDrag: false,
            disableResize: true,
            cellHeight: 16,
            margin: 0,
            float: false,
            minRow: 10,
            acceptWidgets: function (el) {
                let id = el.getAttribute('id') || '0';
                let contentElement = el.querySelector('.grid-stack-content');
                let gridId = contentElement ? contentElement.id : '';
                return id == 'components' && gridId == '1';
            },
            draggable: {
                handle: '.drag',
                scroll: true,
            },
        };
        this.gridstackHeaderOptions = {
            staticGrid: true,
            animate: false,
            handle: '.drag',
            disableDrag: false,
            disableResize: true,
            cellHeight: 16,
            margin: 0,
            float: true,
            minRow: 10,
            acceptWidgets: false,
            draggable: {
                handle: '.drag',
                scroll: true,
            },
        };
        this.collectionType = true;
        this.collection = '';
        this.resourceId = 'addResource';
        this.numberOfGridsForLoaderInit = 0;
        this.gridInits = 0;
        this.collectionId = '00056390';
        this.closeButtonPolicy = {
            edit: { isEditable: true },
            '1240': {
                theme: {
                    color: '#6C757D',
                    '--button-background-color': '#EAF1F8',
                    '--button-hover-color': '#DEE2E6',
                    '--button-click-color': '#CED4DA',
                },
                // theme: {
                //   'background-color': '#282B2E',
                //   color: 'red',
                //   'margin-right': '1rem',
                // },
                valRepresentation: 2,
                fIcon: 'modalcross',
                name: '',
                visibility: 1,
                edit: { isEditable: true },
                stroke: false,
                white: true,
                elementType: 11,
            },
        };
        this.addBtn = {
            valRepresentation: 2,
            fIcon: '',
            theme: {
                border: '#326EE9 1px solid !important',
                'margin-left': '24px',
                // width: '61px !important',
                height: '32px !important',
                'border-radius': '4px !important',
                color: '#326EE9',
                'font-family': 'Poppins',
                stroke: '#326EE9 !important',
                display: 'flex',
                'align-items': 'center',
                cursor: 'pointer',
                background: '#fff',
            },
            name: 'Create Widget',
            cta: {
                click: {
                    type: 1,
                    detail: {
                        url: 'addResource',
                        view: 'detail',
                        data: {
                            params: {
                                resourceId: 'addResource',
                                collection: 'devices',
                            },
                        },
                    },
                },
            },
            edit: { isEditable: true },
            key: 'fields.addResource',
            _id: '00000000',
            fieldviews_id: '00000000',
        };
        this.alreadyAddedWidgetsInArray = [];
        this.alreadyAddedWidgets = '';
        this.selectedWidgets = [];
        this.dataToBeUpdated = {
            resource: {},
            widgetViewMaps: [],
            resourceViewMapView: {},
            fields: [],
            fieldViews: [],
        };
    }
    ngOnDestroy() {
        this.commonService.setDetailViewModal(false);
        this.gridInitSubscription?.unsubscribe();
    }
    ngOnInit() {
        console.log(' dialogData', this.dialogData);
        this.commonService.setDetailViewModal(true);
        this.collection = this.dialogData.collection;
        this.typeId = this.dialogData.element._id;
        this.viewMapType = this.typeId;
        this.modalName = this.dialogData.element.name;
        this.resourceId = this.dialogData.resourceId;
        this.commonService.setResourceID(this.resourceId);
        this.isLoading = true;
        this.isBodyLoading = true;
        this.gridInitSubscription = this.commonService
            .getGridInitialized()
            .pipe(filter((element) => {
            return element != undefined && element.includes('container');
        }))
            .subscribe((element) => {
            console.log('$GRIDINIT ', element, this.gridInits, this.numberOfGridsForLoaderInit);
            if (element == 'containerInit') {
                this.numberOfGridsForLoaderInit += 1;
            }
            else if (element == 'containerDestroy') {
                this.numberOfGridsForLoaderInit -= 1;
            }
            else if (element == 'container') {
                this.gridInits += 1;
                // this.isBodyLoading = true;
                if (this.bodyContainer &&
                    this.gridInits == this.numberOfGridsForLoaderInit) {
                    console.log('Stop the loader now', this.timeOutId);
                    if (this.collectionType == true) {
                        let genericGrids = Object.keys(this.entireCommonViewMap?.view?.body).length;
                        let typeSpecificGrids = 0;
                        if (this.entireTypeViewMap) {
                            typeSpecificGrids = Object.keys(this.entireTypeViewMap?.view?.body).length;
                        }
                        if (genericGrids + typeSpecificGrids ==
                            this.numberOfGridsForLoaderInit) {
                            this.bodyContainer.nativeElement.style.opacity = '0';
                            this.bodyContainer.nativeElement.style.display = 'block';
                            setTimeout(() => {
                                this.bodyContainer.nativeElement.style.transition =
                                    'opacity 0.3s ease-in-out';
                                this.bodyContainer.nativeElement.style.opacity = '1';
                            }, 10); // Small delay to ensure transition works
                            console.log('GRIDINIT DONE');
                            // this.bodyContainer.nativeElement.style.display = 'block';
                            this.isBodyLoading = false;
                            clearTimeout(this.timeOutId);
                        }
                    }
                    else {
                        this.bodyContainer.nativeElement.style.opacity = '0';
                        this.bodyContainer.nativeElement.style.display = 'block';
                        setTimeout(() => {
                            this.bodyContainer.nativeElement.style.transition =
                                'opacity 0.3s ease-in-out';
                            this.bodyContainer.nativeElement.style.opacity = '1';
                        }, 10); // Small delay to ensure transition works
                        this.isBodyLoading = false;
                        clearTimeout(this.timeOutId);
                    }
                }
            }
        });
        this.getViewMap(this.typeId);
        this.getViewMap('00000000', true);
    }
    loaderFallBackCondition() {
        //fallback condition if loading not stopped
        this.timeOutId = setTimeout(() => {
            let style = this.bodyContainer.nativeElement.style.display;
            if (this.isBodyLoading && style != 'block') {
                this.snackBar.openFromComponent(ToasterComponent, {
                    duration: 5000,
                    horizontalPosition: 'start',
                    verticalPosition: 'bottom',
                    data: {
                        isError: true,
                        title: `Something went wrong!`,
                        message: `Please contact admin`,
                        textElipsis: false,
                        element: {
                            theme: {
                                'white-space': 'pre-line',
                                width: '20rem !important',
                                'line-height': '8px',
                                'padding-top': '0.5rem',
                            },
                        },
                    },
                });
                this.isBodyLoading = false;
                if (this.bodyContainer) {
                    this.bodyContainer.nativeElement.style.opacity = '0';
                    this.bodyContainer.nativeElement.style.display = 'block';
                    setTimeout(() => {
                        this.bodyContainer.nativeElement.style.transition =
                            'opacity 0.3s ease-in-out';
                        this.bodyContainer.nativeElement.style.opacity = '1';
                    }, 10); // Small delay to ensure transition works
                }
            }
        }, LOADER_FALLBACK_TIMEOUT);
    }
    findMatchingFields(policy, keys) {
        let result = []; // Result is now an array of objects
        for (const fieldid in policy) {
            const currentField = policy[fieldid];
            let keyIndex;
            // Check if the key matches
            if (currentField.key) {
                keyIndex = keys.indexOf(currentField.key);
                if (keyIndex !== -1) {
                    // Push the entire fieldid element (as an object) into the result array
                    result.push({ [currentField.key]: currentField });
                    // Pop the matched key from the keys array
                    keys.splice(keyIndex, 1);
                }
            }
            // Recursively check childs if they exist
            if (currentField.childs) {
                const childResult = this.findMatchingFields(currentField.childs, keys);
                // Concatenate the child results into the main result array
                result = result.concat(childResult);
            }
            // Stop traversing if no keys are left to match
            if (keys.length === 0) {
                break;
            }
        }
        return result;
    }
    addRecord(element) {
        let updateFields = {};
        let formValues = this.commonService.getGlobalFormValue();
        const differingValue = getNewValuesForDifferingKeys(formValues.oldValue, formValues.newValue, false);
        let keys = Object.keys(differingValue);
        let matchingFields = this.findMatchingFields(this.genericGridsterPolicy['body'], keys);
        if (keys.length > 0) {
            matchingFields = matchingFields.concat(this.findMatchingFields(this.gridsterPolicy['body'], keys));
        }
        let errorMsg = FAILURE;
        const diffKeys = Object.keys(differingValue);
        // if (keys.length > 0) {
        for (let key of diffKeys) {
            // let unflattenObj = unflattenObject(differingValue[key]);
            // console.log
            // updateFields = deepMerge(unflattenObj, updateFields);
            const foundField = matchingFields.find((item) => item[key]);
            if (foundField) {
                let policyItem = foundField[key];
                errorMsg = fieldValidationAccordingToValueType(policyItem, differingValue, key, this.snackBar);
                if (errorMsg === FAILURE)
                    return;
            }
        }
        // }
        if (errorMsg === SUCCESS) {
            const userCredentials = this.commonService.getUserCredentials();
            const updateData = {
                orgs_id: userCredentials.orgId,
                users_id: userCredentials.userId,
                roles_id: userCredentials.roleId,
                data: [differingValue],
                collection: this.collection,
                viewMapId: [this.genericViewMapId, this.viewMapId],
                action: 1,
                typeId: this.typeId,
                // query: [['_id', 'in', [this.resourceId]]],
            };
            if (Object.keys(differingValue).length > 0) {
                this.isBodyLoading = true;
                if (this.bodyContainer) {
                    this.gridInits = 0;
                    this.bodyContainer.nativeElement.style.display = 'none';
                }
                if (this.timeOutId == undefined)
                    this.loaderFallBackCondition();
                this.backendService.write(updateData).subscribe((result) => {
                    let apiResponse = returnAPIStatus(result.data);
                    if (apiResponse.success) {
                        let error = false;
                        result.data.forEach((d) => {
                            if (!API_SUCCESS.includes(d.status)) {
                                error = true;
                                this.snackBar.openFromComponent(ToasterComponent, showAPIStatus([], d.message, 'write'));
                            }
                        });
                        if (!error) {
                            this.commonService.resetGlobalFormValue();
                            // const qParams = this.activatedRoute.snapshot.queryParams;
                            let developerMode = this.commonService.getDeveloperMode();
                            let developerAccess = this.commonService.getDeveloperAccess();
                            if (developerMode == true && developerAccess == false) {
                                developerMode = false;
                                this.commonService.setDeveloperModeSubscription(developerMode);
                            }
                            this.snackBar.openFromComponent(ToasterComponent, showAPIStatus(result.data, result.message));
                            console.log('result.data ', result);
                            this.selectedWidgets.push(result?.data[0]?.data?._id);
                            this.updateDashboard();
                            // this.route.navigate(['/list'], {
                            //   queryParams: {
                            //     collection: qParams['collection'],
                            //     collectionId: qParams['collectionId'],
                            //     tabId: qParams['tabId'],
                            //     developer: developerMode,
                            //     // key: qParams['key'],
                            //   },
                            // });
                        }
                    }
                    else {
                        this.isBodyLoading = false;
                        if (this.bodyContainer) {
                            this.bodyContainer.nativeElement.style.opacity = '0';
                            this.bodyContainer.nativeElement.style.display = 'block';
                            setTimeout(() => {
                                this.bodyContainer.nativeElement.style.transition =
                                    'opacity 0.3s ease-in-out';
                                this.bodyContainer.nativeElement.style.opacity = '1';
                            }, 10); // Small delay to ensure transition works
                        }
                        this.snackBar.openFromComponent(ToasterComponent, showAPIStatus([], result.data[apiResponse.failedIndex || 0].message, 'write'));
                    }
                }, (error) => {
                    this.snackBar.openFromComponent(ToasterComponent, showAPIStatus([], error.error.message));
                });
            }
            console.log('Add Record has been called');
        }
        else {
            this.snackBar.openFromComponent(ToasterComponent, showAPIStatus([], 'No data to save', 'write'));
        }
    }
    viewMapTypes(arg0, data, viewMapTypes) {
        throw new Error('Method not implemented.');
    }
    close() {
        this.dialogRef.close();
    }
    updateDashboard() {
        let dashboardData = this.dialogData.addWidgetData.dashboard;
        this.dialogData.addWidgetData.widgets.forEach((widget) => {
            if (Array.isArray(widget.value)) {
                this.alreadyAddedWidgets += "'" + widget.value + "', ";
                this.alreadyAddedWidgetsInArray.push(...widget.value);
            }
        });
        let data = {};
        data[dashboardData.canvasKey] = this.alreadyAddedWidgetsInArray.concat(this.selectedWidgets);
        //!TEMPORARY FIX OF ARRAY OF ARRAY INSERTING IN CANVAS KEY IN DASHBOARD
        let widgetIds = [];
        data[dashboardData.canvasKey].forEach((element) => {
            if (typeof element == 'string') {
                widgetIds.push(element);
            }
            else if (Array.isArray(element)) {
                element.forEach((id) => {
                    widgetIds.push(id);
                });
            }
        });
        data[dashboardData.canvasKey] = widgetIds;
        data['_id'] = dashboardData['_id'];
        this.dataToBeUpdated['resource'] = data;
        const userCredentials = this.commonService.getUserCredentials();
        const viewMapData = {
            orgs_id: userCredentials.orgId,
            // departments_id: '00000001',
            users_id: userCredentials.userId,
            roles_id: userCredentials.roleId,
            data: [data],
            collection: 'dashboards',
            viewMapId: dashboardData.viewMapId,
            action: 1,
        };
        if (this.dialogData.addWidgetData.typeId !== undefined &&
            this.dialogData.addWidgetData.typeId !== '') {
            viewMapData['typeId'] = this.dialogData.addWidgetData.typeId;
        }
        this.backendService.updateAPI(viewMapData).subscribe((result) => {
            let apiResponse = returnAPIStatus(result.data);
            if (apiResponse.success) {
                this.callGetViewMaps(this.selectedWidgets);
            }
            else {
                this.showToaster({ isError: true }, result.data[apiResponse.failedIndex || 0].message);
            }
        }, (error) => {
            if (error.status == 401) {
                this.dialogRef.close();
            }
            this.showToaster({ isError: true }, 'Failed to add widget. Please try again.');
        });
    }
    callGetViewMaps(selectedWidgets) {
        let viewMaps = {};
        let fetchedViewMaps = -1;
        this.commonService.setGraphicData({ isLoading: true, data: null });
        const widgetField = this.commonService.getNavbarFields();
        const selectedModal = this.commonService.getClickedNavbarField();
        console.log('These are selected widgets', selectedWidgets, this.collection, selectedModal, widgetField);
        let source = '';
        for (const obj in widgetField) {
            if (obj == 'widgets') {
                source = widgetField[obj];
            }
        }
        this.dialogRef.close();
        selectedWidgets.forEach((widgetId, index) => {
            const userCredentials = this.commonService.getUserCredentials();
            const viewMapData = {
                orgs_id: userCredentials.orgId,
                // departments_id: '00000001',
                users_id: userCredentials.userId,
                roles_id: userCredentials.roleId,
                source: source,
                resourceId: widgetId,
                viewType: 4,
            };
            this.backendService.getViewMap(viewMapData).subscribe((result) => {
                fetchedViewMaps++;
                viewMaps[widgetId] = result.result.viewmaps[0];
                this.dataToBeUpdated['widgetViewMaps'].push(viewMaps[widgetId]);
                if (fetchedViewMaps == selectedWidgets.length - 1) {
                    this.createFields(viewMaps);
                }
            }, (err) => {
                this.isLoading = false;
                this.showToaster({ isError: true }, 'Failed to add widget. Please try again.');
            });
        });
    }
    createFields(viewMaps) {
        const userCredentials = this.commonService.getUserCredentials();
        let fieldData = {
            fType: 15,
            dbConfig: {
                source: 'dashboards',
                idex: false,
                dbType: 0,
                primaryKey: '_id',
            },
        };
        const data = {
            orgs_id: userCredentials.orgId,
            // departments_id: '00000001',
            users_id: userCredentials.userId,
            roles_id: userCredentials.roleId,
            data: [],
            collection: 'fields',
            action: 1,
        };
        let widgetKeys = Object.keys(viewMaps);
        widgetKeys.forEach((key) => {
            let fData = structuredClone(fieldData);
            fData['value'] = [key];
            data.data.push(fData);
        });
        let fieldToViewMapMapping = {};
        this.backendService.write(data).subscribe((result) => {
            let apiResponse = returnAPIStatus(result.data);
            if (apiResponse.success) {
                let isError = false;
                result.data.forEach((field) => {
                    if (viewMaps[field.data.value]) {
                        fieldToViewMapMapping[field.data._id] =
                            viewMaps[field.data.value];
                    }
                    this.dataToBeUpdated['fields'].push(field.data);
                });
                // if (isError) {
                //   this.showToaster(
                //     { isError: true },
                //     'Failed to add widget. Please try again.',
                //   );
                //   this.commonService.setGraphicData({
                //     isLoading: false,
                //     data: null,
                //   });
                // } else {
                this.createFieldViews(viewMaps, result.data, fieldToViewMapMapping);
                // }
            }
            else {
                this.showToaster({ isError: true }, result.data[0].message);
                this.commonService.setGraphicData({
                    isLoading: false,
                    data: null,
                });
            }
        }, (error) => {
            this.showToaster({ isError: true }, 'Failed to add widget. Please try again.');
            this.commonService.setGraphicData({
                isLoading: false,
                data: null,
            });
        });
    }
    createFieldViews(viewMaps, fields, fieldToViewMapMapping) {
        const userCredentials = this.commonService.getUserCredentials();
        let fieldViewData = {
            name: '',
            fields_id: '',
            view: {
                '1240': {
                    valRepresentation: 35,
                    layout: {
                        rows: 1,
                        cols: 1,
                        x: 0,
                        y: 0,
                    },
                    isVisible: true,
                },
            },
        };
        let data = {
            orgs_id: userCredentials.orgId,
            users_id: userCredentials.userId,
            roles_id: userCredentials.roleId,
            data: [],
            collection: 'fieldviews',
            action: 1,
        };
        let fieldViewsData = [];
        let objectKeys = Object.keys(viewMaps);
        let newWidgets = [];
        let viewMapObjects = {};
        let occupiedWidgets = this.dialogData.addWidgetData.existingWidgetDimension;
        objectKeys.forEach((key) => {
            let defaultDimensions = DEFAULT_WIDGET_DIMENSIONS['default'];
            newWidgets.push(defaultDimensions);
        });
        console.log('$newWIDGETS ', occupiedWidgets, newWidgets);
        let newPositions = insertRectangles(12, 100, occupiedWidgets, newWidgets);
        objectKeys.forEach((key, index) => {
            if (fields[index] && newPositions[index]) {
                let currentField = fields[index].data;
                let currentPosition = newPositions[index];
                let insertFieldView = structuredClone(fieldViewData);
                insertFieldView.name = currentField._id;
                insertFieldView.fields_id = currentField._id;
                insertFieldView.view['1240'].layout = currentPosition;
                fieldViewsData.push(insertFieldView);
                //construct the object to be inserted in viewMap
                viewMapObjects[currentField._id] = {
                    key: currentField.key,
                };
            }
        });
        data.data = fieldViewsData;
        this.backendService.write(data).subscribe((result) => {
            let apiResponse = returnAPIStatus(result.data);
            if (apiResponse.success) {
                result.data.forEach((fieldView) => {
                    this.dataToBeUpdated['fieldViews'].push(fieldView.data);
                    if (viewMapObjects[fieldView.data.fields_id]) {
                        viewMapObjects[fieldView.data.fields_id]['fieldviews_id'] =
                            fieldView.data._id;
                        if (fieldToViewMapMapping[fieldView.data.fields_id])
                            viewMapObjects[fieldView.data.fields_id]['viewMapId'] =
                                fieldToViewMapMapping[fieldView.data.fields_id]._id;
                    }
                });
                this.insertWidgetsIntoViewMap(viewMapObjects);
            }
            else {
                this.showToaster({ isError: true }, result.data[apiResponse.failedIndex || 0].message);
            }
        }, (error) => {
            this.showToaster({ isError: true }, 'Failed to add widget. Please try again.');
            this.commonService.setGraphicData({
                isLoading: false,
                data: null,
            });
            console.log('!! error from write', error);
        });
    }
    viewMapHelperFunction(viewMap, canvasKey, viewObj) {
        if (viewMap !== undefined) {
            for (let obj in viewMap) {
                if (viewMap[obj].key == canvasKey) {
                    if (!isNotPresent(viewMap[obj].childs) &&
                        viewMap[obj].childs !== undefined) {
                        let objKeys = Object.keys(viewObj);
                        objKeys.forEach((key) => {
                            viewMap[obj].childs[key] = viewObj[key];
                        });
                    }
                    else {
                        viewMap[obj]['childs'] = {};
                        let objKeys = Object.keys(viewObj);
                        objKeys.forEach((key) => {
                            viewMap[obj].childs[key] = viewObj[key];
                        });
                    }
                }
                if (!isNotPresent(viewMap[obj].childs) &&
                    viewMap[obj].childs !== undefined) {
                    this.viewMapHelperFunction(viewMap[obj].childs, canvasKey, viewObj);
                }
            }
        }
    }
    insertWidgetsIntoViewMap(viewMapObjects) {
        let viewMapUpdated = structuredClone(this.dialogData.addWidgetData.dashboard.viewMap.view);
        this.viewMapHelperFunction(viewMapUpdated.body, this.dialogData.addWidgetData.dashboard.canvasKey, viewMapObjects);
        const userCredentials = this.commonService.getUserCredentials();
        const viewMapData = {
            orgs_id: userCredentials.orgId,
            users_id: userCredentials.userId,
            roles_id: userCredentials.roleId,
            data: [
                {
                    view: viewMapUpdated,
                    _id: this.dialogData.addWidgetData.dashboard.viewMap['_id'],
                },
            ],
            collection: 'viewmaps',
            viewMapId: this.dialogData.addWidgetData.dashboard.viewMap['_id'],
            action: 1,
        };
        this.backendService.updateAPI(viewMapData).subscribe((result) => {
            // this.dialogRef.close();
            let apiResponse = returnAPIStatus(result.data);
            if (apiResponse.success) {
                this.dataToBeUpdated['resourceViewMapView'] = viewMapUpdated;
                this.commonService.setGraphicData({
                    isLoading: false,
                    data: this.dataToBeUpdated,
                });
                this.showToaster({ isSuccess: true }, 'Widget added successfully!');
            }
            else {
                this.showToaster({ isError: true }, result.data[apiResponse.failedIndex || 0].message);
            }
        }, (error) => {
            this.showToaster({ isError: true }, 'Failed to add widget. Please try again.');
        });
    }
    showToaster(toasterData, title) {
        this.snackBar.openFromComponent(ToasterComponent, {
            duration: 5000,
            horizontalPosition: 'start',
            verticalPosition: 'bottom',
            data: {
                title: title,
                ...toasterData,
            },
        });
    }
    getViewMap(type, isGeneric) {
        const userCredentials = this.commonService.getUserCredentials();
        let data = {
            orgs_id: userCredentials.orgId,
            // departments_id: '00000001',
            type: type,
            users_id: userCredentials.userId,
            roles_id: userCredentials.roleId,
            source: this.collectionId,
            viewType: 2,
        };
        // data['resourceId'] = this.resourceId;
        //this loader should only be there in user mode
        // if (this.timeOutId == undefined) this.loaderFallBackCondition();
        this.noViewMapFound = false;
        if (this.bodyContainer) {
            this.bodyContainer.nativeElement.style.display = 'none';
        }
        this.backendService.getViewMap(data).subscribe((result) => {
            if (isGeneric) {
                this.genericViewMap = result.result.viewmaps[0].view;
                this.entireCommonViewMap = result.result.viewmaps[0];
                this.genericViewMapId = result.result.viewmaps[0]._id;
                const [fieldKeys, fieldViewIDs, tableKeys, tableViewIDs, canvasKeys, tabKeys,] = getKeysFromViewMap(this.genericViewMap, {}, [], [], [], {}, [], {});
                let query = '';
                let projection = fieldKeys;
                let fieldviews_id = fieldViewIDs || [];
                this.getViewData(query, projection, fieldviews_id, true);
            }
            else {
                this.viewMap = result.result.viewmaps[0].view;
                this.entireTypeViewMap = result.result.viewmaps[0];
                this.viewMapId = result.result.viewmaps[0]._id;
                const [fieldKeys, fieldViewIDs, tableKeys, tableViewIDs, canvasKeys, tabKeys,] = getKeysFromViewMap(this.viewMap, {}, [], [], [], {}, [], {});
                let query = '';
                let projection = fieldKeys;
                let fieldviews_id = fieldViewIDs || [];
                this.getViewData(query, projection, fieldviews_id, false);
            }
        });
    }
    // getViewData() {}
    getViewData(query, projection, fieldviews_id, isGeneric, element, tabKeys) {
        let newFieldFormat = newGETFormat(projection, '', [], query, '', '', '');
        const userCredentials = this.commonService.getUserCredentials();
        const readSource = isNotPresent(element?.readSource)
            ? 0
            : element?.readSource;
        if (Object.keys(newFieldFormat).length > 1) {
            if (this.resourceId) {
                newFieldFormat = {
                    ...newFieldFormat,
                    query: `_id eq '${this.resourceId}' `,
                };
            }
            else {
                newFieldFormat = {
                    ...newFieldFormat,
                    query: `_id eq 'readResource' `,
                };
            }
            // const getSource =
            const data = {
                orgs_id: userCredentials.orgId,
                users_id: userCredentials.userId,
                roles_id: userCredentials.roleId,
                fields: newFieldFormat,
                fieldViews: fieldviews_id.filter((fv_id) => fv_id != null),
                conditionSource: 'getSource eq 0',
                collection: this.collection,
            };
            this.backendService.readv4(data).subscribe((result) => {
                // this.isLoading = false;
                // this.isBodyLoading = false;
                console.log('$MAKEPOLICY ', result.result);
                //
                const selectedElementData = this.commonService.getselectElementForAddResource();
                if (selectedElementData != null &&
                    result.result.data[`${this.collection.slice(0, -1)}types_id`] ==
                        null) {
                    result.result.data[`${this.collection.slice(0, -1)}types_id`] =
                        selectedElementData;
                }
                if (isGeneric) {
                    this.genericFields = result.result.fields;
                    this.genericFieldViews = result.result.fieldView;
                    this.genericdata = result.result.data || {};
                    this.genericGridsterPolicy = structuredClone(this.genericViewMap);
                    this.makePolicy(this.genericGridsterPolicy, this.genericFields, this.genericFieldViews, this.genericdata);
                    console.log('$POLICY G', this.genericGridsterPolicy);
                    this.restoreLayoutOfGenericPolicy();
                }
                else {
                    this.fields = result.result.fields;
                    this.fieldViews = result.result.fieldView;
                    this.data = result.result.data || {};
                    this.gridsterPolicy = structuredClone(this.viewMap);
                    this.makePolicy(this.gridsterPolicy, this.fields, this.fieldViews, this.data);
                    this.restoreLayoutOfTypePolicy();
                }
                addAffectee(this.commonService);
            }, (error) => {
                console.log('!! error from read');
                this.commonService.setMagicModeLoaderListener(false);
                this.isLoading = false;
            });
        }
        else {
            this.isLoading = false;
            if (isGeneric) {
                this.genericGridsterPolicy['header'] = {};
                this.genericGridsterPolicy['body'] = {};
            }
            else {
                this.gridsterPolicy['header'] = {};
                this.gridsterPolicy['body'] = {};
            }
        }
    }
    addBtnClicked(addBtn) {
        this.addRecord({});
    }
    makePolicy(policy, fields, fieldViews, data) {
        //  policy['header'] = structuredClone(this.viewMap.header) as any;
        makeGridsterPolicy(policy['header'], fields, fieldViews, data, 0, 0, 0, this.commonService);
        //  policy['body'] = structuredClone(this.viewMap.body) as any;
        makeGridsterPolicy(policy['body'], fields, fieldViews, data, 0, 0, 0, this.commonService, null, null, null, 'body');
        //
    }
    isPolicyPresent(policy) {
        const childKeys = Object.keys(policy || {});
        let length = childKeys.length;
        return length > 0;
    }
    restoreLayoutOfGenericPolicy() {
        const containerArray = findObjectWithValRepresentation(this.genericGridsterPolicy['body'], '1240', 26, []);
        const isMagicEnabled = this.isMagicModeEnabled;
        containerArray.forEach((containerObject) => {
            const output = fixLayoutWithScreenSize(containerObject['1240'].childs, rowsBasedOnValRepresentation, '1240', isMagicEnabled, this.commonService);
            const maxHeight = Math.max(output.maxHeight[0], output.maxHeight[1]);
            containerObject['1240'].layout.rows = Math.ceil(maxHeight * 1.5) + 3;
            this.genericContainerHeight = maxHeight * 1.5 * 16 + 48;
        });
    }
    restoreLayoutOfTypePolicy() {
        if (this.gridsterPolicy['body']) {
            const containerArray = findObjectWithValRepresentation(this.gridsterPolicy['body'], '1240', 26, []);
            const isMagicEnabled = this.isMagicModeEnabled;
            // containerKeys.forEach((key) => {
            containerArray.forEach((containerObject) => {
                const output = fixLayoutWithScreenSize(containerObject['1240'].childs, rowsBasedOnValRepresentation, '1240', isMagicEnabled, this.commonService);
                const maxHeight = Math.max(output.maxHeight[0], output.maxHeight[1]);
                containerObject['1240'].layout.rows = Math.ceil(maxHeight * 1.5) + 5;
            });
        }
    }
};
__decorate([
    ViewChild('bodyContainer')
], DetailViewModalComponent.prototype, "bodyContainer", void 0);
DetailViewModalComponent = __decorate([
    Component({
        selector: 'app-detail-view-modal',
        templateUrl: './detail-view-modal.component.html',
        styleUrls: ['./detail-view-modal.component.scss'],
    }),
    __param(4, Inject(MAT_DIALOG_DATA))
], DetailViewModalComponent);
export { DetailViewModalComponent };
//# sourceMappingURL=detail-view-modal.component.js.map