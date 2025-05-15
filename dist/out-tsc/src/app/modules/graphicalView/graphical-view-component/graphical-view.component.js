import { __decorate } from "tslib";
import { compareUrlAndObject, removeFromViewMap, returnAPIStatus, showAPIStatus, } from './../../../utilities/helpers';
import { Component, HostListener, ViewChild, } from '@angular/core';
import { Subject, filter } from 'rxjs';
import { AddWidgetModalComponent } from 'src/app/shared/atomicComponents/addWidgetModal/add-widget-modal.component';
import { ToasterComponent } from 'src/app/shared/atomicComponents/toaster/toaster.component';
import { LOADER_FALLBACK_TIMEOUT, REV_TYPE_ENUM, } from 'src/app/utilities/constants/constants';
import { getFieldViewsOfCanvas, getKeysFromViewMap, insertOptionsAndDataIntoWidget, isNotPresent, makeGridsterPolicy, } from 'src/app/utilities/helpers';
let GraphicalViewComponent = class GraphicalViewComponent {
    constructor(commonService, _backendService, activatedRoute, dialog, snackBar, router) {
        this.commonService = commonService;
        this._backendService = _backendService;
        this.activatedRoute = activatedRoute;
        this.dialog = dialog;
        this.snackBar = snackBar;
        this.router = router;
        this.collection = '';
        this.collectionId = '';
        this.resourceId = '';
        this.isFullScreen = false;
        this.readWidgetCount = 0;
        this.isHeaderLoading = true;
        this.isBodyLoading = true;
        this.isMagicModeEnabled = false;
        this.getWidgetDimensions = [];
        this.widgetsViewMap = {};
        this.widgetsViewMapPerCard = {};
        this.widgetValuesAgainstCard = {};
        this.widgetDataPerId = {};
        this.canvasKeys = [];
        this.gridOptions = {
            animate: true,
            handle: '.drag',
            disableDrag: true,
            disableResize: true,
            staicGrid: false,
            cellHeight: 16,
            margin: 0,
            float: true,
            minRow: 1,
            maxRow: 1000,
            acceptWidgets: false,
            draggable: {
                handle: '.drag',
                scroll: true,
            },
        };
        this.gridHeaderOptions = {
            animate: true,
            handle: '.drag',
            disableDrag: true,
            disableResize: true,
            staicGrid: false,
            cellHeight: 16,
            margin: 0,
            float: true,
            minRow: 1,
            maxRow: 1000,
            acceptWidgets: false,
            draggable: {
                handle: '.drag',
                scroll: true,
            },
        };
        this.gridstackPolicy = {};
        this.allViewmaps = [];
        this.widgetDataFetched = [];
        this.widgetData = {};
        this.viewMapListener = new Subject();
        this.isEmpty = false;
        this.nameField = null;
        // @HostListener('document:keydown.escape', ['$event']) onKeydownHandler(
        //   event: KeyboardEvent
        // ) {
        //   console.log('keydown.escape ', event);
        //   this.isFullScreen = false;
        // }
        this.preventReload = (event) => {
            const dashboardChanged = this.commonService.getDashboardChanged();
            if (dashboardChanged) {
                this.commonService.setDashboardChanged(false);
                event.preventDefault();
                this.snackBar.openFromComponent(ToasterComponent, {
                    duration: 2000,
                    horizontalPosition: 'start',
                    verticalPosition: 'bottom',
                    data: {
                        isInfo: true,
                        title: 'Unsaved Changes on Page',
                        message: 'There are few unsaved changes on the page. The changes will be lost if you proceed without saving',
                    },
                });
                event.returnValue = 'Unsaved Changes on Page'; // Needed for some browsers to show a confirmation dialog
            }
        };
        this.fullScreenCallback = () => {
            this.toggleFullScreen();
        };
    }
    ngOnInit() {
        this.commonService.resetDashboardFieldviews();
        this._backendService.resetPeriodicCalls();
        this.gridInitSubscription = this.commonService
            .getGridInitialized()
            .pipe(filter((element) => {
            return element == 'canvas-ui';
        }))
            .subscribe((element) => {
            if (element == 'canvas-ui') {
                if (this.bodyContainer) {
                    console.log('Canvas initialized in view', element);
                    //had to put timeout to handle delete condition
                    setTimeout(() => {
                        this.bodyContainer.nativeElement.style.opacity = '0';
                        this.bodyContainer.nativeElement.style.display = 'block';
                        setTimeout(() => {
                            this.bodyContainer.nativeElement.style.transition =
                                'opacity 0.3s ease-in-out';
                            this.bodyContainer.nativeElement.style.opacity = '1';
                        }, 10); // Small delay to ensure transition works
                        this.isBodyLoading = false;
                        clearTimeout(this.timeOutId);
                    }, 150);
                }
                else {
                    this.isBodyLoading = false;
                    clearTimeout(this.timeOutId);
                    setTimeout(() => {
                        let container = document.getElementById('bodyGraphicalView');
                        if (container) {
                            container.style.display = 'block';
                        }
                    }, 200);
                }
            }
        });
        this.fullscreenListener = document.addEventListener('fullscreenchange', this.fullScreenCallback);
        this.widgetDeleteSubscription = this.commonService
            .getWidgetDeleteListener()
            .subscribe((policy) => {
            this.deleteWidgetField(policy);
        });
        this.ctaListener = this.commonService
            .getCtaListener()
            .subscribe((ctaData) => {
            if (ctaData.cta) {
                if (ctaData.cta['click']?.type == 0) {
                    this.ctaFunctionCaller(ctaData);
                }
            }
        });
        this.graphicDataListener = this.commonService
            .getGraphicData()
            .subscribe((data) => {
            if (data.data) {
                this.widgetsViewMapPerCard = {};
                // let isNewWidgetViewMapLenght = this.allViewmaps.length;
                this.allViewmaps.forEach((view) => {
                    if (isNotPresent(view.resourceId)) {
                    }
                    else {
                        view.view.body = data.data.resourceViewMapView.body;
                    }
                });
                this.allViewmaps.push(...data.data['widgetViewMaps']);
                // this.isHeaderLoading = true;
                this.isBodyLoading = true;
                this.processViewmaps(this.allViewmaps, 'add');
                // this.mockFirstRead(readData);
            }
            else {
                this.isBodyLoading = data.isLoading;
                if (this.bodyContainer) {
                    if (data.isLoading) {
                        this.bodyContainer.nativeElement.style.display = 'none';
                        if (this.timeOutId == undefined)
                            this.loaderFallBackCondition();
                    }
                    else {
                        clearTimeout(this.timeOutId);
                        this.bodyContainer.nativeElement.style.opacity = '0';
                        this.bodyContainer.nativeElement.style.display = 'block';
                        setTimeout(() => {
                            this.bodyContainer.nativeElement.style.transition =
                                'opacity 0.3s ease-in-out';
                            this.bodyContainer.nativeElement.style.opacity = '1';
                        }, 10); // Small delay to ensure transition works
                    }
                }
            }
        });
        this.activatedRouteSubscription = this.activatedRoute.queryParams.subscribe((params) => {
            if (params['collection'] != undefined) {
                this.collection = params['collection'];
                this.resourceId = params['resourceId'];
            }
            if (params['collectionId'] != undefined) {
                this.collectionId = params['collectionId'];
            }
            //re-init flag when route params are changed
            if (params['magic'] == 'true' &&
                this.commonService.getMagicModeAccess() == true) {
                this.isMagicModeEnabled = true;
            }
            else {
                this.isMagicModeEnabled = false;
            }
        });
        this.mockGetViewMap();
    }
    ngOnDestroy() {
        // console.log("Widgets viewmap per card in common while destroying graphical view",this.widgetsViewMapPerCard )
        // for(let obj in this.widgetsViewMapPerCard){
        //   this.widgetsViewMapPerCard[obj]=undefined;
        // }
        // this.commonService.setWidgetPolicies(this.widgetsViewMapPerCard)
        this._backendService.stopallPeriodicCalls();
        this.commonService?.resetCanvasState();
        this.ctaListener?.unsubscribe();
        this.widgetDeleteSubscription?.unsubscribe();
        this.activatedRouteSubscription?.unsubscribe();
        this.graphicDataListener?.unsubscribe();
        this.gridInitSubscription?.unsubscribe();
        this.commonService.resetWidgetData();
        this.commonService.setWidgetInformation([]);
        this.commonService.resetWidgetOptions();
        clearTimeout(this.timeOutId);
        this.commonService.setDashboardChanged(false);
        document.removeEventListener('fullscreenchange', this.fullScreenCallback);
    }
    ctaFunctionCaller(element) {
        if (element.cta) {
            if (element.cta['click'].detail?.url) {
                const functionName = element.cta['click'].detail?.url;
                switch (functionName) {
                    case 'addWidgetModal':
                        this.addWidgetModal(element);
                        break;
                    case 'fetchWidgets':
                        this.fetchWidget();
                        break;
                    case 'fullScreen':
                        this.openFullScreenModal();
                        break;
                    case 'saveDashboard':
                        this.saveDashboard();
                        break;
                }
            }
        }
    }
    saveDashboard() {
        const fieldViews = this.commonService.getDashboardFieldViews();
        if (fieldViews.length > 0) {
            const userCredentials = this.commonService.getUserCredentials();
            const fieldViewData = {
                orgs_id: userCredentials.orgId,
                users_id: userCredentials.userId,
                action: 1,
                roles_id: userCredentials.roleId,
                data: fieldViews,
                collection: 'fieldviews',
            };
            this.commonService.setGraphicData({ isLoading: true, data: null });
            this._backendService.updateAPI(fieldViewData).subscribe((fieldViewResult) => {
                let apiResponse = returnAPIStatus(fieldViewResult.data);
                this.commonService.resetDashboardFieldviews();
                this.commonService.setDashboardChanged(false);
                if (apiResponse.success) {
                    this.snackBar.openFromComponent(ToasterComponent, showAPIStatus(fieldViewResult.data || [{ isSuccess: true }], 'Dashboard saved successfully', 'Update'));
                    this.commonService.setGraphicData({ isLoading: false, data: null });
                    // this.onAddContainerItems(mainChangedItem)
                }
                else {
                    this.commonService.setMagicModeLoaderListener(false);
                    this.snackBar.openFromComponent(ToasterComponent, showAPIStatus([], fieldViewResult.data[apiResponse.failedIndex || 0].message, 'Update'));
                }
            }, (error) => {
                this.commonService.setMagicModeLoaderListener(false);
                this.snackBar.openFromComponent(ToasterComponent, showAPIStatus([], 'Failed to add widget. Please try again.', 'Update'));
            });
        }
        else {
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
    }
    fetchWidget() {
        const userCredentials = this.commonService.getUserCredentials();
        const readData = {
            orgs_id: userCredentials.orgId,
            users_id: userCredentials.userId,
            roles_id: userCredentials.roleId,
            collection: this.collection,
            fieldViews: this.firstReadFieldViews,
            fields: {
                ...this.firstReadProjection,
                query: `_id eq '${this.resourceId}'`,
            },
        };
        this.isBodyLoading = true;
        this.widgetDataFetched = [];
        this.mockFirstRead(readData, 'add');
    }
    deleteWidgetField(policy) {
        const userCredentials = this.commonService.getUserCredentials();
        const data = {
            orgs_id: userCredentials.orgId,
            users_id: userCredentials.userId,
            roles_id: userCredentials.roleId,
            collection: 'fields',
            // query: [
            //   ['_id', 'in', [policy._id]],
            //   // more array can be added
            // ],
            resourceIds: [policy._id],
        };
        this.isBodyLoading = true;
        if (this.bodyContainer) {
            this.bodyContainer.nativeElement.style.display = 'none';
        }
        if (this.timeOutId == undefined)
            this.loaderFallBackCondition();
        this._backendService.delete(data).subscribe((result) => {
            this.deleteWidgetFieldView(policy);
        }, (error) => {
            this.showToaster({ isError: true }, 'Failed to remove widget. Please try again.');
        });
    }
    deleteWidgetFieldView(policy) {
        const userCredentials = this.commonService.getUserCredentials();
        const data = {
            orgs_id: userCredentials.orgId,
            users_id: userCredentials.userId,
            roles_id: userCredentials.roleId,
            collection: 'fieldviews',
            // query: [
            //   ['_id', 'in', [policy.fieldviews_id]],
            //   // more array can be added
            // ],
            resourceIds: [policy.fieldviews_id],
        };
        this._backendService.delete(data).subscribe((result) => {
            this.commonService.removeDashboardFieldViews(policy.fieldviews_id);
            this.removeWidgetFromViewMap(policy);
        }, (error) => {
            this.showToaster({ isError: true }, 'Failed to remove widget. Please try again.');
        });
    }
    removeWidgetFromViewMap(policy) {
        let removedFieldViewId = false;
        if (this.viewMap != undefined) {
            removedFieldViewId = removeFromViewMap(this.viewMap.view['body'], policy.fieldviews_id);
        }
        if (removedFieldViewId) {
            const userCredentials = this.commonService.getUserCredentials();
            let data = {
                _id: this.viewMap._id,
                view: this.viewMap.view,
            };
            const viewMapToBeUpdated = {
                orgs_id: userCredentials.orgId,
                users_id: userCredentials.userId,
                roles_id: userCredentials.roleId,
                data: [data],
                action: 1,
                collection: 'viewmaps',
            };
            // update viewMap
            this._backendService.updateAPI(viewMapToBeUpdated).subscribe((result) => {
                this.updateDashboard(policy);
            }, (error) => {
                this.showToaster({ isError: true }, 'Failed to remove widget. Please try again.');
            });
        }
    }
    updateDashboard(policy) {
        let widgetIds = [];
        this.widgetCardFields.forEach((widgets) => {
            widgets.value.forEach((widgetId) => {
                this._backendService.stopOnePeriodicCall(widgetId);
            });
            if (widgets.value !== policy.value) {
                if (Array.isArray(widgets.value)) {
                    widgets.value.forEach((id) => {
                        if (id)
                            widgetIds.push(id);
                    });
                }
                else {
                    if (widgets.value)
                        widgetIds.push(widgets.value);
                }
            }
        });
        let data = {};
        data[this.canvasKeys[0]] = widgetIds;
        console.log('Widgets Deleting', data, widgetIds);
        data['_id'] = this.resourceId;
        const userCredentials = this.commonService.getUserCredentials();
        const updateData = {
            orgs_id: userCredentials.orgId,
            users_id: userCredentials.userId,
            roles_id: userCredentials.roleId,
            data: [data],
            collection: 'dashboards',
            viewMapId: this.dashBoardViewMap['_id'],
            action: 1,
        };
        this.widgetsViewMapPerCard = {};
        this._backendService.updateAPI(updateData).subscribe((result) => {
            // this.mockGetViewMap();
            this.widgetCardFields = this.widgetCardFields.filter((card) => {
                return card._id != policy._id;
            });
            let dashboardsFields = [];
            this.allFields.forEach((field) => {
                if (field.dbConfig.source != 'widgets') {
                    dashboardsFields.push(field);
                }
            });
            if (this.widgetCardFields.length == 0) {
                if (this.bodyContainer) {
                    this.isBodyLoading = false;
                    clearTimeout(this.timeOutId);
                }
            }
            console.log('Widget Card Fields', this.widgetCardFields, this.allFields);
            this.dashBoardViewMap = structuredClone(this.viewMap);
            makeGridsterPolicy(this.dashBoardViewMap.view.header, dashboardsFields, this.allFieldViews, this.graphicData, 0, 0, 0, this.commonService);
            makeGridsterPolicy(this.dashBoardViewMap.view.body, dashboardsFields, this.allFieldViews, this.graphicData, 0, 0, 0, this.commonService, null, null, null, 'canvasBody');
            this.showToaster({ isSuccess: true }, 'Widget removed successfully.');
            //
        }, (error) => {
            this.showToaster({ isError: true }, 'Failed to remove widget. Please try again.');
        });
    }
    showToaster(toasterData, title) {
        if (toasterData.isSuccess) {
            this.snackBar.openFromComponent(ToasterComponent, showAPIStatus([toasterData], title));
        }
        else if (toasterData.isError) {
            this.snackBar.openFromComponent(ToasterComponent, showAPIStatus([], title));
        }
        else {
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
    }
    addWidgetModal(element) {
        if (!this.isMagicModeEnabled) {
            let modalData = {
                widgets: this.widgetCardFields,
                dashboard: {
                    _id: this.resourceId,
                    canvasKey: this.canvasKeys[0],
                    viewMapId: this.dashBoardViewMap['_id'],
                    viewMap: this.viewMap,
                },
                collection: this.collection,
                existingWidgetDimension: this.getWidgetDimensions,
            };
            const addWidgetDialog = this.dialog.open(AddWidgetModalComponent, {
                height: '75vh',
                width: '60vw',
                data: modalData,
            });
        }
    }
    mockGetViewMap() {
        const userCredentials = this.commonService.getUserCredentials();
        let data = {
            orgs_id: userCredentials.orgId,
            users_id: userCredentials.userId,
            roles_id: userCredentials.roleId,
            source: this.collectionId,
            resourceId: this.resourceId,
            viewType: 4,
        };
        this.isHeaderLoading = true;
        this.isBodyLoading = true;
        if (this.bodyContainer) {
            this.bodyContainer.nativeElement.style.display = 'none';
        }
        if (this.timeOutId == undefined)
            this.loaderFallBackCondition();
        this._backendService.getViewMap(data).subscribe((getView) => {
            this.allViewmaps = getView.result.viewmaps;
            this.processViewmaps(getView.result.viewmaps, 'load');
        });
    }
    processViewmaps(viewMap, type) {
        let fieldViews = [];
        let projection = {};
        viewMap.forEach((viewMap) => {
            if (isNotPresent(viewMap.resourceId)) {
                //remember all viewmaps that we received
                this.widgetsViewMap[viewMap._id] = viewMap;
                const [fieldKeys, fieldViewIDs] = getKeysFromViewMap(viewMap.view, {}, [], [], [], {}, []);
                fieldViews.push(...fieldViewIDs);
            }
            else {
                const [fieldKeys, fieldViewIDs, tableKeys, tableViewIDs, canvasKeys] = getKeysFromViewMap(viewMap.view, {}, [], [], [], {}, []);
                this.getFieldViewIds = [];
                getFieldViewsOfCanvas(viewMap.view.body, canvasKeys[0], this.getFieldViewIds);
                projection = fieldKeys;
                projection = { ...projection, _id: 1 };
                this.canvasKeys = canvasKeys;
                fieldViews.push(...fieldViewIDs);
                console.log('These are the canvas keys', canvasKeys);
                if (this.widgetDataFetched.length == 0) {
                    if (type != 'add')
                        this.dashBoardViewMap = structuredClone(viewMap);
                    else {
                        this.dashBoardViewMap.view.body = structuredClone(viewMap.view.body);
                    }
                }
                else {
                    this.dashBoardViewMap.view.body = structuredClone(viewMap.view.body);
                }
                this.viewMap = structuredClone(viewMap);
            }
            // this.getViewData(query, projection, fieldviews_id, isGeneric);
        });
        const userCredentials = this.commonService.getUserCredentials();
        const readData = {
            orgs_id: userCredentials.orgId,
            users_id: userCredentials.userId,
            roles_id: userCredentials.roleId,
            collection: this.collection,
            fieldViews: fieldViews,
            fields: { ...projection, query: `_id eq '${this.resourceId}'` },
        };
        this.firstReadFieldViews = fieldViews;
        this.firstReadProjection = projection;
        this.mockFirstRead(readData, type);
    }
    mockFirstRead(apiData, type) {
        this._backendService.readv4(apiData).subscribe((read) => {
            console.log('$graphicalRead ', read);
            this.allFields = read.result.fields;
            this.allFieldViews = read.result.fieldView;
            this.graphicData = read.result.data;
            let data = read.result.data;
            let fields = read.result.fields;
            // fields = fields.concat(this.hardcodedWidgetsFields);
            let fieldViews = read.result.fieldView;
            //!GET DIMENSIONS OF CURRENT WIDGETS
            this.getFieldViewIds.forEach((id) => {
                let fieldView = fieldViews.filter((obj) => obj._id == id)[0];
                if (fieldView)
                    this.getWidgetDimensions.push(fieldView?.view['1240']?.layout);
            });
            //! ASSUMING WIDGET TYPE 109
            this.widgetFields = fields.filter((obj) => obj.fType == 109 || obj.fType == REV_TYPE_ENUM['COUNT']);
            //!THIS SHOULD BE OPTIMIZED LATER
            let canvasChilds = this.getCanvasChilds(this.dashBoardViewMap.view.body, this.canvasKeys[0]);
            //get all widget cards and save their viewMap
            let canvasChildKeys = Object.keys(canvasChilds || {});
            this.widgetCardFields = fields.filter((obj) => obj.fType == 15 && canvasChildKeys.includes(obj._id));
            this.canvasChildsCount = this.widgetCardFields.length;
            this.isEmpty = false;
            if (canvasChildKeys.length == 0) {
                this.widgetCardFields = [];
            }
            canvasChildKeys.forEach((widgetCardKey) => {
                let widgetViewMapIds = Object.keys(this.widgetsViewMap);
                widgetViewMapIds.forEach((viewMapId) => {
                    if (this.widgetsViewMap[viewMapId]._id ==
                        canvasChilds[widgetCardKey].viewMapId) {
                        this.widgetsViewMapPerCard[widgetCardKey] = structuredClone(this.widgetsViewMap[viewMapId]);
                    }
                });
            });
            let dashboardsFields = [];
            fields.forEach((field) => {
                if (field.dbConfig.source != 'widgets') {
                    dashboardsFields.push(field);
                }
            });
            makeGridsterPolicy(this.dashBoardViewMap.view.header, dashboardsFields, fieldViews, data, 0, 0, 0, this.commonService);
            Object.keys(this.dashBoardViewMap.view.header).forEach((headerKey) => {
                console.log('Graphical component.ts dashboardViewMap ', this.dashBoardViewMap.view.header, ' headerKey ', this.dashBoardViewMap.view.header[headerKey]);
                if (this.dashBoardViewMap.view.header[headerKey].key === 'name') {
                    this.nameField = this.dashBoardViewMap.view.header[headerKey];
                    if (this.nameField != null && !this.isMagicModeEnabled) {
                        this.setBreadCrumb({ name: this.nameField.fValue }, 'graphical', this.activatedRoute.snapshot.queryParams);
                    }
                }
            });
            makeGridsterPolicy(this.dashBoardViewMap.view.body, dashboardsFields, fieldViews, data, 0, 0, 0, this.commonService, null, null, null, 'canvasBody');
            this.isHeaderLoading = false;
            let viewMapIds = Object.keys(this.widgetsViewMapPerCard);
            let widgetInsideFields = [];
            fields.forEach((field) => {
                if (field.dbConfig.source == 'widgets') {
                    widgetInsideFields.push(field);
                }
            });
            //construct viewMap of widgets according to data
            viewMapIds.forEach((widgetCardId, index) => {
                let widgetCardField = this.widgetCardFields.filter((obj) => obj._id == widgetCardId)[0];
                let widgetCardWidgetId = widgetCardField.value;
                let widgetCardViewMap = this.widgetsViewMapPerCard[widgetCardId];
                let widgetData = data[this.canvasKeys[0]].filter((obj) => obj._id == widgetCardWidgetId)[0];
                const allWIdgetInfo = this.commonService.getWidgetInformation();
                this.widgetDataPerId[widgetCardId] = {
                    ...(allWIdgetInfo ? allWIdgetInfo[widgetCardId] : {}),
                    ...widgetData,
                    fieldViews: fieldViews,
                };
                console.log('widgetDatawidgetData ', this.widgetDataPerId[widgetCardId]);
                this.commonService.setWidgetInformation(this.widgetDataPerId);
                makeGridsterPolicy(widgetCardViewMap.view.header, structuredClone(widgetInsideFields), structuredClone(fieldViews), widgetData, 0, 0, 0, this.commonService, null, null, null, 'widgetHeader');
                makeGridsterPolicy(widgetCardViewMap.view.body, widgetInsideFields, fieldViews, widgetData, 0, 0, 0, this.commonService);
            });
            // this.commonService.setWidgetData(this.widgetDataPerId);
            //You can now view at least the title and other things of widget card, everything apart from data(actual widget)
            if (this.widgetCardFields.length == 0) {
                if (this.bodyContainer) {
                    this.isBodyLoading = false;
                    clearTimeout(this.timeOutId);
                }
            }
            this.commonService.setWidgetPolicies(this.widgetsViewMapPerCard);
            // this.mockSecondRead(data);
        });
    }
    mockSecondRead(data) {
        this.widgetCardFields.forEach((widgetCard) => {
            //Get the keys of current viewMap and match the fields received in second API (can there be duplicate keys?)
            let widgetCardViewMap = this.widgetsViewMapPerCard[widgetCard._id];
            if (widgetCardViewMap) {
                const [fieldKeys, fieldViewIDs, tableKeys, tableViewIDs, canvasKeys] = getKeysFromViewMap(widgetCardViewMap.view, {}, []);
                let fieldKeyInCurrentViewMap = Object.keys(fieldKeys);
                this.widgetFields.forEach((field) => {
                    if (fieldKeyInCurrentViewMap.includes(field.key) &&
                        !this.widgetDataFetched.includes(widgetCard._id)) {
                        let widgetValueInField = widgetCard.value;
                        //we will now find widget data received in API 2 corresponding to the widget with given key/id and present in current viewMap
                        let matchingWidgetInData = [];
                        this.canvasKeys.forEach((key) => {
                            data[key].forEach((widget) => {
                                console.log('Projection for $canvasjet ', widget._id, widgetValueInField, field);
                                if (widget._id == widgetValueInField) {
                                    widget['widgetCardId'] = widgetCard._id;
                                    if (field.fType == 109) {
                                        widget['widgetField'] = field;
                                    }
                                    else if (field.fType == REV_TYPE_ENUM['COUNT']) {
                                        widget['widgetPaginatorField'] = field;
                                    }
                                }
                            });
                            this.commonService.setWidgetInformation(data[key]);
                            matchingWidgetInData = data[key].filter((obj) => obj._id == widgetValueInField);
                        });
                        let matchingWidget = matchingWidgetInData[0];
                        return;
                    }
                    else if (this.widgetData[widgetCard._id]) {
                        insertOptionsAndDataIntoWidget(widgetCardViewMap.view.body, field.key, this.widgetData[widgetCard._id]);
                    }
                });
            }
        });
        // this.isBodyLoading=false;
    }
    getCanvasChilds(viewMap, canvasKey) {
        if (viewMap !== undefined) {
            for (let obj in viewMap) {
                if (viewMap[obj].key == canvasKey) {
                    if (!isNotPresent(viewMap[obj].childs) &&
                        viewMap[obj].childs !== undefined) {
                        return viewMap[obj].childs;
                    }
                }
                if (!isNotPresent(viewMap[obj].childs) &&
                    viewMap[obj].childs !== undefined) {
                    this.getCanvasChilds(viewMap[obj].childs, canvasKey);
                }
            }
        }
    }
    setBreadCrumb(element, url, queryParams, popped) {
        const crumb = { name: element.name, url: url, params: queryParams };
        this.breadcrumb = this.commonService.breadcrumb;
        if (compareUrlAndObject(this.router.url, this.breadcrumb[this.breadcrumb.length - 2])) {
            popped = JSON.parse(sessionStorage.getItem('poppedItem')) || [];
            popped?.push(this.breadcrumb[this.breadcrumb.length - 1]);
            this.breadcrumb = this.breadcrumb.splice(0, this.breadcrumb.length - 1);
        }
        else {
            const lastCrumb = this.breadcrumb[this.breadcrumb.length - 1];
            console.log('Main component.ts common setBreadCrumb ', this.breadcrumb, ' last breadcrumb ', lastCrumb);
            // let poppedItems : BreadcrumbInterface [] = []
            if (!this.breadcrumb.length || crumb.url != lastCrumb.url) {
                console.log('Main component.ts common condition satisfied');
                this.breadcrumb.push(crumb);
            }
        }
        this.commonService.setBreadcrumb(this.breadcrumb, popped);
    }
    loaderFallBackCondition() {
        //fallback condition if loading not stopped
        this.timeOutId = setTimeout(() => {
            if (this.isBodyLoading) {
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
    closeFullScreen() {
        if (document.exitFullscreen) {
            document.exitFullscreen();
        }
        else if (document.webkitExitFullscreen) {
            document.webkitExitFullscreen(); // Safari
        }
        else if (document.mozCancelFullScreen) {
            document.mozCancelFullScreen(); // Firefox
        }
        else if (document.msExitFullscreen) {
            document.msExitFullscreen(); // IE/Edge
        }
        else {
            console.warn('Fullscreen API is not supported.');
        }
    }
    openFullScreenModal() {
        console.log('Opening full screen modal ', this.widgetsViewMap);
        if (!this.isMagicModeEnabled) {
            // const data = {
            //   dashboardViewMap: structuredClone(this.dashBoardViewMap),
            //   widgetCardFields: structuredClone(this.widgetCardFields),
            //   isEmpty: this.isEmpty,
            //   gridOptions: structuredClone(this.gridOptions),
            //   viewMap: structuredClone(this.viewMap),
            // };
            // const fullScreenModal = this.dialog.open(FullScreenComponent, {
            //   width: '100vw',
            //   h      eight: '100vh',
            //   maxWidth: '100vw',
            //   disableClose: true,
            //   data: data,
            // });
            this.elem = document.documentElement;
            if (this.elem.requestFullscreen) {
                this.elem
                    .requestFullscreen()
                    .then(() => console.log('Entered fullscreen'))
                    .catch((err) => console.warn('Failed to enter fullscreen', err));
            }
            else if (this.elem.mozRequestFullScreen) {
                /* Firefox */
                this.elem.mozRequestFullScreen();
            }
            else if (this.elem.webkitRequestFullscreen) {
                /* Chrome, Safari and Opera */
                this.elem
                    .webkitRequestFullscreen()
                    .then(() => console.log('Entered fullscreen'))
                    .catch((err) => console.warn('Failed to enter fullscreen', err));
            }
            else if (this.elem.msRequestFullscreen) {
                /* IE/Edge */
                this.elem.msRequestFullscreen();
            }
            // document
        }
    }
    toggleFullScreen() {
        console.log('toggleFullScreen');
        if (this.isFullScreen) {
            this.isFullScreen = false;
        }
        else
            this.isFullScreen = true;
        this.commonService.setFullScreenMode(this.isFullScreen);
    }
};
__decorate([
    ViewChild('bodyGraphicalView')
], GraphicalViewComponent.prototype, "bodyContainer", void 0);
__decorate([
    HostListener('window:beforeunload', ['$event'])
], GraphicalViewComponent.prototype, "preventReload", void 0);
GraphicalViewComponent = __decorate([
    Component({
        selector: 'app-graphical-view-component',
        templateUrl: './graphical-view.component.html',
        styleUrls: ['./graphical-view.component.scss'],
    })
], GraphicalViewComponent);
export { GraphicalViewComponent };
//# sourceMappingURL=graphical-view.component.js.map