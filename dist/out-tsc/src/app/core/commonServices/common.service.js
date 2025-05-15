import { __decorate } from "tslib";
import { Injectable } from '@angular/core';
import { BehaviorSubject, Subject } from 'rxjs';
import { isNotPresent, isPresent, modifyBreadcrumb, } from 'src/app/utilities/helpers';
let CommonService = class CommonService {
    constructor() {
        this.viewMapId = '';
        this.breadcrumb = [];
        this.visibleCrumb = [];
        this.hiddenCrumb = [];
        this.poppedItem = [];
        this.wholeBreadcrumb = [];
        this.tabIndexes = {};
        this.deleteTableItems = [];
        this.fieldViewIds = [];
        this.fieldProjection = {};
        this.magicMode = false;
        this.editMode = false;
        this.globalSaveForms = {};
        this.globalFormValue = {
            oldValue: {},
            newValue: {},
        };
        this.selectedElement = {
            key: '',
            grid: '',
            gridKey: '',
        };
        this.widgetData = {};
        this.widgetPolicies = {};
        this.tempFieldsAndFieldViews = {
            fields: {},
            fieldViews: {},
        };
        this.modalFields = {};
        this.modalFieldsData = [];
        this.typesModalFields = [];
        this.canvasStates = {};
        this.genericViewInformation = {
            fields: [],
            fieldViews: [],
            data: {},
        };
        this.typeSpecificViewInformation = {
            fields: [],
            fieldViews: [],
            data: {},
        };
        this.widgetOptions = {};
        this.developerModeEnabled = false;
        this.viewMapModeEnabled = false;
        this.dashboardFieldviews = [];
        this.dashboardChanged = false;
        this.fullScreenEnabled = false;
        this.completeViewMap = new BehaviorSubject('');
        this.passwordError = new BehaviorSubject('');
        this.codeUpdateListener = new Subject();
        this.gridInit = new Subject();
        this.filterMenuListener = new Subject();
        this.magicModeLoaderListener = new Subject();
        this.widgetDataSubscriptionListener = new Subject();
        this.applyFilterListener = new Subject();
        this.deleteFilterListener = new Subject();
        this.updateDataInPolicy = new Subject();
        this.checkBoxListener = new Subject();
        this.ctaListener = new Subject();
        this.gridsterListener = new Subject();
        this.magicModeToggleListener = new Subject();
        this.magicModeAction = new Subject();
        this.setTabPolicyListener = new Subject();
        this.pageListener = new Subject();
        this.updateListener = new Subject();
        this.chipDataListener = new Subject();
        this.fieldViewValRep = new Subject();
        this.widgetDataListener = new BehaviorSubject(null);
        this.groupbyPaginationListener = new Subject();
        this.resourceModalSearchListener = new Subject();
        this.sessionInvalidSubscription = new Subject();
        this.tabChangeSubscription = new Subject();
        this.breadcrumbListener = new Subject();
        this.selectListener = new Subject();
        this.previewWidgetListener = new Subject();
        this.graphicViewData = new Subject();
        //this listener is used to re-init magic-accordions
        this.gridstackInit = new Subject();
        this.breadCrumbMargin = new Subject();
        this.autoResizeEmitter = new Subject();
        this.magicModeSelectedElement = new Subject();
        this.widgetCardIdListener = new BehaviorSubject('');
        this.containerDragOver = new Subject();
        this.widgetDeleteListener = new Subject();
        this.handleFormDrop = new Subject();
        this.handleFormDelete = new Subject();
        this.handleAccordionDrop = new Subject();
        this.handleAccordionDelete = new Subject();
        this.viewmapModeSubscription = new BehaviorSubject(false);
        this.developerModeSubscription = new Subject();
        this.widgetDragStart = new Subject();
        this.widgetDeleted = new Subject();
        this.widgetDropped = new Subject();
        this.widgetDragStop = new Subject();
        this.widgetResized = new Subject();
        this.showHiddenELementListener = new BehaviorSubject(undefined);
        this.getAccordionOpenEventListener = new Subject();
        this.addWidgetListener = new Subject();
        this.tableDataLoaderListener = new Subject();
        this.triggerFlowChange = new Subject();
        this.navigationKeyListener = new BehaviorSubject('');
        this.navbarViewMapListener = new BehaviorSubject('');
        this.toggledExpressionBuilderOperatorSubscription = new BehaviorSubject(false);
        this.navbarPolicyListener = new BehaviorSubject({});
        this.expansionOpenedGroupBy = new Subject();
        this.colorObjectChanged = new Subject();
        this.itemsPerPage = null;
        this.gridsterPolicy = null;
        this.genericGridsterPolicy = null;
        this.menuOpen = false;
        this.matMenuTrigger = null;
        this.changeTabHeight = new Subject();
        this.fullscreenChange = new Subject();
        this.selectElementForAddResource = null;
        this.userVerified = false;
        this.applyAffected = new Subject();
        this.tableCardValueChanges = new Subject();
        this.tableCardAffectedChanges = new BehaviorSubject({});
        this.reCalulateContainer = new Subject();
        this.reCalculateNavbar = new Subject();
        this.magicNavbarDataSubscription = new Subject();
        this.callViewMapList = new Subject();
        this.hardwareFormDisable = new Subject();
        this.hardcodeAffectedListener = new Subject();
        this.otherViewMapsHashmap = {};
        this.magicModalData = '';
        this.resourceType = '';
        this.triggerGetViewMap = new BehaviorSubject([]);
        this.setCommonViewMapSubscription = new BehaviorSubject([]);
        this.tableColumnsListener = new BehaviorSubject(this.tableColumns);
        this.setDatainMagicNavbarlistener = new BehaviorSubject({});
    }
    setmagicNavbarData(data, collection) {
        const subscriptionData = {
            data: data,
            collection: collection,
        };
        this.magicNavbarDataSubscription.next(subscriptionData);
    }
    getMagicNavbarDataSubscription() {
        return this.magicNavbarDataSubscription.asObservable();
    }
    setUpdateModalData(data) {
        this.modalUpdateData = data;
    }
    getModalUpdateData() {
        return this.modalUpdateData;
    }
    updateOrInsertById(targetArray, inputArray) {
        const updatedMap = new Map(targetArray.map((item) => [item._id, { ...item }]));
        inputArray.forEach((update) => {
            if (updatedMap.has(update._id)) {
                // Merge update into existing object
                updatedMap.set(update._id, {
                    ...updatedMap.get(update._id),
                    ...update,
                });
            }
            else {
                // Add new object
                updatedMap.set(update._id, { ...update });
            }
        });
        // Return as array
        return Array.from(updatedMap.values());
    }
    getDashboardChanged() {
        return this.dashboardChanged;
    }
    setDashboardChanged(value) {
        this.dashboardChanged = value;
    }
    setDashboardFieldviews(fieldviews) {
        this.setDashboardChanged(true);
        this.dashboardFieldviews = this.updateOrInsertById(this.dashboardFieldviews, fieldviews);
        console.log('$setDashboardFieldviews ', this.dashboardFieldviews, fieldviews);
    }
    removeDashboardFieldViews(fieldViewId) {
        const index = this.dashboardFieldviews.findIndex((field) => {
            console.log('$removing ', fieldViewId, field._id);
            return field._id == fieldViewId;
        });
        if (index != -1) {
            this.dashboardFieldviews = this.dashboardFieldviews.slice(index + 1);
            if (this.dashboardFieldviews.length == 0) {
                this.setDashboardChanged(false);
            }
        }
    }
    getDashboardFieldViews() {
        return this.dashboardFieldviews;
    }
    resetDashboardFieldviews() {
        this.dashboardFieldviews = [];
    }
    setFullScreenMode(value) {
        this.fullScreenEnabled = value;
        this.fullscreenChange.next(value);
    }
    getFullScreenMode() {
        return this.fullScreenEnabled;
    }
    getFullScreenSubscription() {
        return this.fullscreenChange;
    }
    setNavbarFields(fields) {
        this.modalFields = fields;
    }
    getNavbarFields() {
        return this.modalFields;
    }
    setNavbarFieldsData(fields) {
        this.modalFieldsData = fields;
    }
    getNavbarFieldsData() {
        return this.modalFieldsData;
    }
    setTypesNavbarFields(fieldKeys) {
        this.typesModalFields = fieldKeys;
    }
    getTypesNavbarFields() {
        return this.typesModalFields;
    }
    setMagicModalData(collection) {
        this.magicModalData = collection;
    }
    getMagicModalData() {
        return this.magicModalData;
    }
    setOtherViewMaps(viewMaps) {
        this.otherViewMapsHashmap = viewMaps;
    }
    getViewmapModeSubscription() {
        return this.viewmapModeSubscription;
    }
    setViewmapModeSubscription(event) {
        this.viewMapModeEnabled = event;
        this.viewmapModeSubscription.next(event);
    }
    getViewMapMode() {
        return this.viewMapModeEnabled;
    }
    getDeveloperModeSubscription() {
        return this.developerModeSubscription;
    }
    setDeveloperModeSubscription(event) {
        console.log('$settings.developerModeSubscription');
        this.developerModeEnabled = event;
        this.developerModeSubscription.next(event);
    }
    getTabChangeSubscription() {
        return this.tabChangeSubscription;
    }
    setTabChangeSubscription(parentKey) {
        this.tabChangeSubscription.next(parentKey);
    }
    getInvalidSessionSubscription() {
        return this.sessionInvalidSubscription;
    }
    setInvalidSessionSubscription(event) {
        console.log('$settings.InvalidSessionSubscription');
        this.sessionInvalidSubscription.next(event);
    }
    getDeveloperMode() {
        return this.developerModeEnabled;
    }
    getOtherViewMaps() {
        return this.otherViewMapsHashmap;
    }
    setWidgetInformation(widgetInformation) {
        this.widgetInformation = widgetInformation;
    }
    updateWidgetInformation(widget) {
        if (isPresent(this.widgetInformation))
            this.widgetInformation[widget._id] = {
                ...widget,
                ...(this.widgetInformation ? this.widgetInformation[widget._id] : {}),
            };
    }
    getWidgetInformation() {
        return this.widgetInformation;
    }
    setWidgetOptions(options, key) {
        this.widgetOptions[key] = options;
    }
    resetWidgetOptions() {
        this.widgetOptions = {};
    }
    getWidgetOptions(key) {
        return this.widgetOptions[key];
    }
    setWidgetPolicies(policies) {
        for (let obj in policies) {
            if (policies === undefined) {
                this.widgetPolicies[obj] = undefined;
                return;
            }
            if (this.widgetPolicies[obj] === undefined) {
                this.widgetPolicies[obj] = policies[obj];
            }
            else if (this.widgetPolicies[obj] != policies[obj]) {
                this.widgetPolicies[obj] = policies[obj];
            }
        }
    }
    getWidgetPolicies() {
        return this.widgetPolicies;
    }
    setViewInformation(fields, fieldView, data, isGeneric) {
        if (isGeneric) {
            this.genericViewInformation = {
                fields: fields,
                fieldViews: fieldView,
                data: data,
            };
        }
        else {
            this.typeSpecificViewInformation = {
                fields: fields,
                fieldViews: fieldView,
                data: data,
            };
        }
    }
    getAllViewInformation() {
        return {
            generic: this.genericViewInformation,
            typeSpecific: this.typeSpecificViewInformation,
        };
    }
    setCanvasState(key, value) {
        this.canvasStates[key] = value;
    }
    getCanvasState(key) {
        return this.canvasStates[key] || false;
    }
    resetCanvasState() {
        this.canvasStates = {};
    }
    resetWidgetData() {
        this.widgetData = {};
    }
    setWidgetData(data) {
        for (let obj in data) {
            if (this.widgetData[obj] == undefined) {
                this.widgetData[obj] = data[obj];
            }
        }
        // this.widgetData = data;
    }
    setWidgetDataSubscription(data) {
        this.widgetDataSubscriptionListener.next(data);
    }
    getWidgetDataSubscription() {
        return this.widgetDataSubscriptionListener.asObservable();
    }
    getWidgetData() {
        return this.widgetData;
    }
    setVerifyData(data, params) {
        this.verifyData = data;
        this.verifyParams = params;
    }
    getVerifyData() {
        return [this.verifyData, this.verifyParams];
    }
    triggerPreviewWidget(value) {
        this.previewWidgetListener.next(value);
    }
    getPreviewWidgetListener() {
        return this.previewWidgetListener.asObservable();
    }
    setDetailViewModal(value) {
        this.isDetailViewModal = value;
    }
    getDetailViewModal() {
        return this.isDetailViewModal;
    }
    setResourceID(value) {
        this.resourceId = value;
    }
    getResourceID() {
        return this.resourceId;
    }
    setSelectedGroupBy(value) {
        this.selectedGroupBy = value;
    }
    getGlobalFormValue() {
        return this.globalFormValue;
    }
    mergeNewValueIntoGlobalForm(elementKey, newValue) {
        let oldFormKeys = Object.keys(this.globalFormValue?.oldValue);
        for (let formKey of oldFormKeys) {
            if (this.globalFormValue?.oldValue[formKey].hasOwnProperty(elementKey)) {
                if (this.globalFormValue?.oldValue[formKey]) {
                    this.globalFormValue.oldValue[formKey][elementKey] =
                        structuredClone(newValue);
                }
            }
        }
    }
    setGlobalFormOldValue(formKey, value) {
        this.globalFormValue.oldValue[formKey] = structuredClone(value);
    }
    setGlobalFormNewValue(formKey, value) {
        // console.log('Setting new value for form', formKey, value);
        this.globalFormValue.newValue[formKey] = structuredClone(value);
    }
    resetGlobalFormValue() {
        this.globalFormValue = {
            oldValue: {},
            newValue: {},
        };
    }
    setGraphicData(value) {
        this.graphicViewData.next(value);
    }
    getGraphicData() {
        return this.graphicViewData.asObservable();
    }
    getTriggerFlowChange() {
        return this.triggerFlowChange.asObservable();
    }
    setTriggerFlowChange(id) {
        this.triggerFlowChange.next(id);
    }
    getWidgetResized() {
        return this.widgetResized.asObservable();
    }
    setWidgetResized(id) {
        this.widgetResized.next(id);
    }
    getSelectedGroupBy() {
        return this.selectedGroupBy;
    }
    setPreviousSelectedGroupBy(value) {
        this.previousSelectedGroupBy = value;
    }
    getPreviousSelectedGroupBy() {
        return this.previousSelectedGroupBy;
    }
    setGroupByArr(value) {
        this.groupByArr = value;
    }
    getGroupByArr() {
        return this.groupByArr;
    }
    setFilterMenuOpen() {
        this.filterMenuListener.next('');
    }
    getFilterMenuOpenListener() {
        return this.filterMenuListener.asObservable();
    }
    setMagicModeLoaderListener(value) {
        this.magicModeLoaderListener.next(value);
    }
    getMagicModeLoaderListener() {
        return this.magicModeLoaderListener.asObservable();
    }
    setAddWidgetListener(value) {
        this.addWidgetListener.next(value);
    }
    getAddWidgetListener() {
        return this.addWidgetListener.asObservable();
    }
    setFilterAndGroupByGridKey(value) {
        this.filterAndGroupByGridKey = value;
    }
    getFilterAndGroupByGridKey() {
        return this.filterAndGroupByGridKey;
    }
    setDatainMagicNavbar(key, value, type) {
        //Adding type for distinguishing betweem manual save in magic navbar and css editor save
        this.setDatainMagicNavbarlistener.next({ key, value, type });
    }
    getDatainMagicNavbar() {
        return this.setDatainMagicNavbarlistener;
    }
    setUserCredentials(userCredentials) {
        let rememberMe = this.getRememberMe();
        this.userCredentials = userCredentials;
        const orgId = userCredentials.orgId;
        const userId = userCredentials.userId;
        const roleId = userCredentials.roleId;
        const emailId = userCredentials.emailId;
        const orgName = userCredentials.orgName;
        const userName = userCredentials.userName;
        if (rememberMe) {
            localStorage.setItem('userId', userId);
            localStorage.setItem('orgId', orgId);
            localStorage.setItem('roleId', roleId);
            localStorage.setItem('emailId', emailId);
            localStorage.setItem('orgName', orgName);
            localStorage.setItem('userName', userName);
        }
        else {
            sessionStorage.setItem('userId', userId);
            sessionStorage.setItem('orgId', orgId);
            sessionStorage.setItem('roleId', roleId);
            sessionStorage.setItem('emailId', emailId);
            sessionStorage.setItem('orgName', orgName);
            sessionStorage.setItem('userName', userName);
        }
    }
    getUserCredentials() {
        let rememberMe = this.getRememberMe();
        let orgId;
        let userId;
        let roleId;
        let emailId;
        let orgName;
        let userName;
        if (rememberMe) {
            orgId = localStorage.getItem('orgId');
            userId = localStorage.getItem('userId');
            roleId = localStorage.getItem('roleId');
            emailId = localStorage.getItem('emailId');
            orgName = localStorage.getItem('orgName');
            userName = localStorage.getItem('userName');
        }
        else {
            orgId = sessionStorage.getItem('orgId');
            userId = sessionStorage.getItem('userId');
            roleId = sessionStorage.getItem('roleId');
            emailId = sessionStorage.getItem('emailId');
            orgName = sessionStorage.getItem('orgName');
            userName = sessionStorage.getItem('userName');
        }
        this.userCredentials = {
            orgId,
            userId,
            roleId,
            emailId,
            orgName,
            userName,
        };
        return this.userCredentials;
    }
    getTableColumnsListener() {
        return this.tableColumnsListener.asObservable();
    }
    setTableColums(columns) {
        this.tableColumns = columns;
        this.tableColumnsListener.next(columns);
    }
    setTempFieldsAndFieldViews(obj) {
        this.tempFieldsAndFieldViews = obj;
    }
    getTempFieldsAndFieldViews() {
        return this.tempFieldsAndFieldViews;
    }
    setWidgetDataListener(element) {
        this.widgetDataListener.next(element);
    }
    getWidgetDataListener() {
        return this.widgetDataListener.asObservable();
    }
    setDataForChip(data, pointer) {
        this.chipDataListener.next({ data, pointer });
    }
    getDataForChip() {
        return this.chipDataListener.asObservable();
    }
    setUpdate(element) {
        this.updateListener.next(element);
    }
    getUpdateListener() {
        return this.updateListener.asObservable();
    }
    updateCheckBoxListener(data) {
        this.checkBoxListener.next(data);
    }
    setFieldViewValRep(oldValue, newValue) {
        this.fieldViewValRep.next({ oldValue, newValue });
    }
    getFieldViewValRep() {
        return this.fieldViewValRep.asObservable();
    }
    getCheckBoxListener() {
        return this.checkBoxListener.asObservable();
    }
    setUpdateDataInPolicyListener(data) {
        this.updateDataInPolicy.next(data);
    }
    getUpdateDataInPolicyListener() {
        return this.updateDataInPolicy.asObservable();
    }
    updateDeleteFilterListener(data) {
        this.deleteFilterListener.next(data);
    }
    getDeleteFilterListener() {
        return this.deleteFilterListener.asObservable();
    }
    getTriggerGetViewMap() {
        return this.triggerGetViewMap.asObservable();
    }
    setTriggerGetViewMap(data) {
        this.triggerGetViewMap.next(data);
    }
    getApplyFilterListener() {
        return this.applyFilterListener.asObservable();
    }
    updateApplyFilterListener(value) {
        this.applyFilterListener.next(value);
    }
    getResourceModalSearchListener() {
        return this.resourceModalSearchListener.asObservable();
    }
    setResourceModalSearchListener(searchText) {
        this.resourceModalSearchListener.next(searchText);
    }
    getCommonViewMapSubscription() {
        return this.setCommonViewMapSubscription.asObservable();
    }
    setCommonViewMap(data, id) {
        this.setCommonViewMapSubscription.next({ isCommon: data, id: id });
    }
    getWidgetDropped() {
        return this.widgetDropped.asObservable();
    }
    getWidgetDeleted() {
        return this.widgetDeleted.asObservable();
    }
    getCompleteViewMap() {
        return this.completeViewMap.asObservable();
    }
    setWidgetDropped(element) {
        this.widgetDropped.next(element);
    }
    setWidgetDeleted(element) {
        this.widgetDeleted.next(element);
    }
    setHiddenElements(state) {
        this.showHiddenELementListener.next(state);
    }
    setNavigationKey(key) {
        this.navigationKey = key;
    }
    getNavigationKey() {
        return this.navigationKey;
    }
    getWidgetDragStop() {
        return this.widgetDragStop.asObservable();
    }
    getHiddenELementListener() {
        return this.showHiddenELementListener.asObservable();
    }
    getAccordionOpenEvent() {
        return this.getAccordionOpenEventListener.asObservable();
    }
    setAccordionOpenEvent(fieldId, action) {
        this.getAccordionOpenEventListener.next({ id: fieldId, action: action });
    }
    getTableDataLoader() {
        return this.tableDataLoaderListener.asObservable();
    }
    setTableDataLoader(loader) {
        this.tableDataLoaderListener.next(loader);
    }
    setWidgetDragStop(event, el) {
        this.widgetDragStop.next({ event: event, element: el });
    }
    setPassError(error) {
        this.passwordError.next(error);
    }
    getWidgetDragStart() {
        return this.widgetDragStart.asObservable();
    }
    getPassError() {
        return this.passwordError.asObservable();
    }
    setWidgetDragStart(event, el) {
        this.widgetDragStart.next({ event: event, element: el });
    }
    setLoginToken(token, type = 'emailLogin') {
        this.loginToken = token;
        this.loginTokenType = type;
    }
    setWidgetDeleteListener(policy) {
        this.widgetDeleteListener.next(policy);
    }
    getWidgetDeleteListener() {
        return this.widgetDeleteListener.asObservable();
    }
    getHandleFormDelete() {
        return this.handleFormDelete.asObservable();
    }
    getHandleFormDrop() {
        return this.handleFormDrop.asObservable();
    }
    getHandleAccordionDelete() {
        return this.handleAccordionDelete.asObservable();
    }
    getHandleAccordionDrop() {
        return this.handleAccordionDrop.asObservable();
    }
    getLoginToken() {
        return this.loginToken;
    }
    getLoginTokenType() {
        return this.loginTokenType;
    }
    setOrgList(orgList) {
        this.orgList = orgList;
    }
    setHandleFormDelete(formKey) {
        this.handleFormDelete.next(formKey);
    }
    setHandleFormDrop(formKey) {
        this.handleFormDrop.next(formKey);
    }
    setHandleAccordionDelete(accordionKey) {
        this.handleAccordionDelete.next(accordionKey);
    }
    setHandleAccordionDrop(accordionKey) {
        this.handleAccordionDrop.next(accordionKey);
    }
    getOrgList() {
        return this.orgList;
    }
    setRememberMe(rememberMe) {
        console.log('$setting.rememberMe ', rememberMe);
        this.rememberMe = rememberMe;
        if (rememberMe == true) {
            localStorage.setItem('rememberMe', rememberMe);
        }
        else {
            sessionStorage.setItem('rememberMe', rememberMe);
        }
    }
    getRememberMe() {
        // return this.rememberMe;
        let rememberMeInSessionStorage = sessionStorage.getItem('rememberMe');
        let rememberMeInLocalStorage = localStorage.getItem('rememberMe');
        let rememberMe = rememberMeInSessionStorage;
        if (rememberMe) {
            return rememberMe === 'true';
        }
        rememberMe = rememberMeInLocalStorage;
        return rememberMe === 'true';
    }
    setToken(accessToken, refreshToken) {
        let rememberMe = this.getRememberMe();
        console.log('SetToken Log', structuredClone(rememberMe), refreshToken);
        if (accessToken != undefined || accessToken != null) {
            this.accessToken = accessToken;
        }
        if (refreshToken != undefined || refreshToken != null) {
            this.refreshToken = refreshToken;
        }
        console.log('$rememberMe ', structuredClone(rememberMe));
        if (rememberMe) {
            console.log('$rememberMe is true');
            localStorage.setItem('accessToken', accessToken);
            // localStorage.setItem('rememberMe', rememberMe as any);
            if (refreshToken) {
                localStorage.setItem('refreshToken', refreshToken);
            }
        }
        else {
            // localStorage.setItem('rememberMe', rememberMe as any);
            sessionStorage.setItem('accessToken', accessToken);
            if (refreshToken) {
                sessionStorage.setItem('refreshToken', refreshToken);
            }
        }
        // localStorage.setItem('rememberMe', rememberMe as any);
    }
    setDeveloperAccess(developerAccess) {
        let rememberMe = this.getRememberMe();
        if (developerAccess != undefined || developerAccess != null) {
            this.developerAccess = developerAccess;
        }
        if (rememberMe) {
            localStorage.setItem('developerAccess', JSON.stringify(developerAccess)); //as any
        }
        else {
            sessionStorage.setItem('developerAccess', JSON.stringify(developerAccess));
        }
    }
    getDeveloperAccess() {
        const rememberMeData = this.getRememberMe();
        const rememberMe = rememberMeData;
        let developerAccess;
        if (rememberMe) {
            // Retrieve from localStorage and parse the value
            const storedValue = localStorage.getItem('developerAccess');
            developerAccess = storedValue !== null ? JSON.parse(storedValue) : false; // default to false if null
        }
        else {
            // Retrieve from sessionStorage and parse the value
            const storedValue = sessionStorage.getItem('developerAccess');
            developerAccess = storedValue !== null ? JSON.parse(storedValue) : false; // default to false if null
        }
        return developerAccess; // Returns a boolean value
    }
    setMagicModeAccess(magicModeAccess) {
        let rememberMe = this.getRememberMe();
        if (magicModeAccess != undefined || magicModeAccess != null) {
            this.magicModeAccess = magicModeAccess;
        }
        if (rememberMe) {
            localStorage.setItem('magicModeAccess', JSON.stringify(magicModeAccess));
        }
        else {
            sessionStorage.setItem('magicModeAccess', JSON.stringify(magicModeAccess));
        }
    }
    getMagicModeAccess() {
        const rememberMeData = this.getRememberMe();
        const rememberMe = rememberMeData;
        let magicModeAccess;
        if (rememberMe) {
            // Retrieve from localStorage and parse the value
            const storedValue = localStorage.getItem('magicModeAccess');
            magicModeAccess = storedValue !== null ? JSON.parse(storedValue) : false; // default to false if null
        }
        else {
            // Retrieve from sessionStorage and parse the value
            const storedValue = sessionStorage.getItem('magicModeAccess');
            magicModeAccess = storedValue !== null ? JSON.parse(storedValue) : false; // default to false if null
        }
        return magicModeAccess; // Returns a boolean value
    }
    setWorkflowAccess(workflowAccess) {
        let rememberMe = this.getRememberMe();
        if (workflowAccess != undefined || workflowAccess != null) {
            this.workflowAccess = workflowAccess;
        }
        if (rememberMe) {
            localStorage.setItem('workflowAccess', JSON.stringify(workflowAccess));
        }
        else {
            sessionStorage.setItem('workflowAccess', JSON.stringify(workflowAccess));
        }
    }
    getWorkflowAccess() {
        const rememberMeData = this.getRememberMe();
        const rememberMe = rememberMeData;
        let workflowAccess;
        if (rememberMe) {
            // Retrieve from localStorage and parse the value
            const storedValue = localStorage.getItem('workflowAccess');
            workflowAccess = storedValue !== null ? JSON.parse(storedValue) : false; // default to false if null
        }
        else {
            // Retrieve from sessionStorage and parse the value
            const storedValue = sessionStorage.getItem('workflowAccess');
            workflowAccess = storedValue !== null ? JSON.parse(storedValue) : false; // default to false if null
        }
        return workflowAccess; // Returns a boolean value
    }
    setRoleLevel(rolelevel) {
        let rememberMe = this.getRememberMe();
        if (rolelevel != undefined || rolelevel != null) {
            this.roleLevel = rolelevel;
        }
        if (rememberMe) {
            localStorage.setItem('roleLevel', JSON.stringify(rolelevel));
        }
        else {
            sessionStorage.setItem('roleLevel', JSON.stringify(rolelevel));
        }
    }
    getRoleLevel() {
        const rememberMeData = this.getRememberMe();
        const rememberMe = rememberMeData;
        let rolelevel;
        if (rememberMe) {
            // Retrieve from localStorage and parse the value
            const storedValue = localStorage.getItem('roleLevel');
            rolelevel = storedValue !== null ? JSON.parse(storedValue) : 10; // default to 10 if null
        }
        else {
            // Retrieve from sessionStorage and parse the value
            const storedValue = sessionStorage.getItem('roleLevel');
            rolelevel = storedValue !== null ? JSON.parse(storedValue) : 10; // default to 10 if null
        }
        return rolelevel; // Returns a boolean value
    }
    checkUserSession() {
        let sessionValid = true;
        let rememberMeInSessionStorage = sessionStorage.getItem('rememberMe');
        let rememberMeInLocalStorage = localStorage.getItem('rememberMe');
        let orgIdInSessionStorage = sessionStorage.getItem('orgId');
        let orgIdInLocalStorage = localStorage.getItem('orgId');
        if (rememberMeInLocalStorage &&
            rememberMeInSessionStorage &&
            rememberMeInLocalStorage != rememberMeInSessionStorage &&
            orgIdInSessionStorage &&
            orgIdInLocalStorage &&
            orgIdInLocalStorage != orgIdInSessionStorage) {
            //check why did we do this
            // sessionValid = false;
        }
        return sessionValid;
    }
    getToken() {
        // const rememberMe = localStorage.getItem('rememberMe');
        const rememberMeData = this.getRememberMe();
        const rememberMe = rememberMeData;
        let accessToken, refreshToken;
        if (rememberMe) {
            accessToken = localStorage.getItem('accessToken');
            refreshToken = localStorage.getItem('refreshToken');
        }
        else {
            accessToken = sessionStorage.getItem('accessToken');
            refreshToken = sessionStorage.getItem('refreshToken');
        }
        return { accessToken, refreshToken };
    }
    setWorkflowToken(workflowToken) {
        this.workflowToken = workflowToken;
        localStorage.setItem('workflowToken', workflowToken);
    }
    getWorkflowToken() {
        if (isNotPresent(this.workflowToken)) {
            this.workflowToken = localStorage.getItem('workflowToken');
        }
        return this.workflowToken;
    }
    getContainerDragOver() {
        return this.containerDragOver.asObservable();
    }
    setContainerDragOver(key) {
        this.containerDragOver.next(key);
    }
    setAuthDetail(Detail) {
        this.authDetail = Detail;
    }
    getAuthDetail() {
        return this.authDetail;
    }
    resetAuthDetail() {
        this.authDetail = null;
    }
    getAccessToken() {
        return this.accessToken;
    }
    getRefreshToken() {
        return this.refreshToken;
    }
    setNavbarViewMap(viewMap) {
        return this.navbarViewMapListener.next(viewMap);
    }
    getNavbarViewMapSubscription() {
        return this.navbarViewMapListener.asObservable();
    }
    setCompleteViewMap(completeViewMap) {
        this.viewMap = completeViewMap.view;
        this.viewMapId = completeViewMap._id;
        this.completeViewMap.next(completeViewMap);
    }
    setDbConfig(dbConfig) {
        this.dbConfig = dbConfig;
    }
    setClickedNavbarField(field) {
        this.clickedNavbarFields = field;
    }
    getClickedNavbarField() {
        return this.clickedNavbarFields;
    }
    getDbConfig() {
        return this.dbConfig;
    }
    setDbConfigDetails(configDetails) {
        this.dbConfigDetails = configDetails;
    }
    getDbConfigDetails() {
        return this.dbConfigDetails;
    }
    setNavbarPolicy(navbarPolicy) {
        this.navbarPolicy = navbarPolicy;
        this.navbarPolicyListener.next(navbarPolicy);
    }
    getNavbarPolicy() {
        return this.navbarPolicy;
    }
    getNavbarPolicyListener() {
        return this.navbarPolicyListener.asObservable();
    }
    getSelectedElement() {
        return this.magicModeSelectedElement.asObservable();
    }
    setSelectedElement(elementKey) {
        this.magicModeSelectedElement.next(elementKey);
    }
    getSelectedElementKey() {
        return this.selectedElement;
    }
    setSelectedElementKey(key) {
        this.selectedElement = key;
    }
    getGridInitialized() {
        return this.gridInit.asObservable();
    }
    setGridInitialized(gridKey) {
        this.gridInit.next(gridKey);
    }
    getCodeUpdate() {
        return this.codeUpdateListener.asObservable();
    }
    setCodeUpdate(newCode) {
        this.codeUpdateListener.next(newCode);
    }
    getDeleteTableItems() {
        return this.deleteTableItems;
    }
    setResourceType(resourceType) {
        this.resourceType = resourceType;
    }
    getResourceType() {
        return this.resourceType;
    }
    setDeleteTableItems(deleteTableItem) {
        this.deleteTableItems = deleteTableItem;
    }
    getFieldViewsId() {
        return this.fieldViewIds;
    }
    setFieldViewsId(fieldViewIds) {
        this.fieldViewIds = fieldViewIds;
    }
    getFieldProjection() {
        return this.fieldProjection;
    }
    setFieldProjection(projection) {
        this.fieldProjection = projection;
    }
    getTabIndexes() {
        return this.tabIndexes;
    }
    setTabIndexes(key, index) {
        this.tabIndexes[key] = index;
    }
    // setUserDetails(details: UserDetailInterface) {
    //   this.userDetails = details;
    // }
    // getUserDetails() {
    //   return this.userDetails;
    // }
    callCta(element) {
        this.ctaListener.next(element);
    }
    getBreadcrumbListener() {
        return this.breadcrumbListener.asObservable();
    }
    setBreadcrumb(breadcrumb, poppedItemArr) {
        // if(breadcrumb.length > 1 && breadcrumb[0].name === 'toBeRemoved'){
        //     this.breadcrumb = breadcrumb.slice(1);
        // }
        this.breadcrumb = breadcrumb;
        this.visibleCrumb = this.breadcrumb;
        if (poppedItemArr)
            this.poppedItem = poppedItemArr;
        if (breadcrumb.length > 8) {
            const someArray = modifyBreadcrumb(this.breadcrumb);
            this.visibleCrumb = someArray[0];
            this.hiddenCrumb = someArray[1];
        }
        // this.wholeBreadcrumb = [...this.wholeBreadcrumb, ...this.breadcrumb, ...this.poppedItem]
        for (let breadc of breadcrumb) {
            const isExists = this.wholeBreadcrumb.find((wBreadC) => wBreadC.url === breadc.url &&
                wBreadC.params.collectionId === breadc.params.collectionId);
            if (!isExists) {
                this.wholeBreadcrumb.push(breadc);
            }
        }
        for (let poppedI of this.poppedItem) {
            const isExists = this.wholeBreadcrumb.find((wBreadC) => wBreadC.url === poppedI.url &&
                wBreadC.params.collectionId === poppedI.params.collectionId);
            if (!isExists) {
                this.wholeBreadcrumb.push(poppedI);
            }
        }
        try {
            if (this.breadcrumb.length > 0) {
                sessionStorage.setItem('lastBreadcrumb', JSON.stringify(this.breadcrumb));
            }
            // if (this.poppedItem.length > 0) { //wrong logic
            sessionStorage.setItem('poppedItem', JSON.stringify(this.poppedItem));
        }
        catch (error) { }
        // const str = localStorage.getItem('lastElement');
        // console.log("get string from local", str);
        this.breadcrumbListener.next(this.breadcrumb);
    }
    getCtaListener() {
        return this.ctaListener.asObservable();
    }
    getBreadCrumbMarginListener() {
        return this.breadCrumbMargin.asObservable();
    }
    setBreadCrumbMargin(margin) {
        this.breadCrumbMargin.next(margin);
    }
    getAutoResizeTable() {
        return this.autoResizeEmitter.asObservable();
    }
    setAutoResizeTable(id) {
        this.autoResizeEmitter.next(id);
    }
    setMagicModeToggle(element) {
        this.magicMode = element['isMagicEnabled'];
        this.magicModeToggleListener.next(element);
    }
    getMagicModeToggle() {
        return this.magicModeToggleListener.asObservable();
    }
    setWidgetCardId(id) {
        this.widgetCardIdListener.next(id);
    }
    getWidgetCardId() {
        return this.widgetCardIdListener;
    }
    getMagicMode() {
        return this.magicMode;
    }
    setMagicModeAction(element) {
        this.magicModeAction.next(element);
    }
    getMagicModeAction() {
        return this.magicModeAction.asObservable();
    }
    setTabPolicy(element) {
        this.setTabPolicyListener.next(element);
    }
    getTabPolicy() {
        return this.setTabPolicyListener.asObservable();
    }
    emitGridster(gridsterPolicy) {
        this.gridsterPolicy = gridsterPolicy;
        this.gridsterListener.next(gridsterPolicy);
    }
    emitGenericGridster(gridsterPolicy) {
        this.genericGridsterPolicy = gridsterPolicy;
    }
    getGridsterListener() {
        return this.gridsterListener.asObservable();
    }
    getGenericGridsterPolicy() {
        return this.genericGridsterPolicy;
    }
    getGridsterPolicy() {
        return this.gridsterPolicy;
    }
    getPageListener() {
        return this.pageListener.asObservable();
    }
    changePage(page) {
        this.pageListener.next(page);
    }
    getGroupbyPagination() {
        return this.groupbyPaginationListener.asObservable();
    }
    setGroupbyPagination(data) {
        this.groupbyPaginationListener.next(data);
    }
    getSelectListener() {
        return this.selectListener.asObservable(); //
    }
    handleSelect(field) {
        this.selectListener.next(field);
    }
    getGridStackInitListener() {
        return this.gridstackInit.asObservable(); //
    }
    setGridStackInitListener(key) {
        this.gridstackInit.next(key);
    }
    setViewDetails(viewMap, viewMapId) {
        this.viewMap = viewMap;
        this.viewMapId = viewMapId;
    }
    getViewDetails() {
        let viewMapDetails = { viewMap: this.viewMap, viewMapId: this.viewMapId };
        return viewMapDetails;
    }
    pushGlobalSave(form, key) {
        this.globalSaveForms[key] = form;
    }
    getGlobalSave() {
        return this.globalSaveForms;
    }
    getGlobalSaveByKey(key) {
        if (this.globalSaveForms[key])
            return this.globalSaveForms[key];
    }
    deleteGlobalSave(key) {
        if (!isNotPresent(this.globalSaveForms[key]))
            delete this.globalSaveForms[key];
    }
    clearGlobalSave() {
        this.globalSaveForms = {};
    }
    setToggleinExpressionBuilder() {
        this.toggledExpressionBuilderOperatorSubscription.next(true);
    }
    getToggledExpressionBuilderOperatorSubscription() {
        return this.toggledExpressionBuilderOperatorSubscription.asObservable();
    }
    setExpansionOpenGroupBy(value) {
        this.expansionOpenedGroupBy.next(value);
    }
    getExpansionOpenGroupBy() {
        return this.expansionOpenedGroupBy.asObservable();
    }
    setFilter(filter) {
        this.filter = filter;
    }
    getFilter() {
        return this.filter;
    }
    setChipsForFilter(chips) {
        this.chipsArray = chips;
    }
    getChipsForFilter() {
        return this.chipsArray;
    }
    setItemsPerPage(itemsPerPage) {
        this.itemsPerPage = itemsPerPage;
    }
    getItemsPerPage() {
        return this.itemsPerPage;
    }
    setMenuOpen(open, matMenuTrigger) {
        this.menuOpen = open;
        this.matMenuTrigger = matMenuTrigger;
    }
    getMenuOpen() {
        return { open: this.menuOpen, matMenuTrigger: this.matMenuTrigger };
    }
    setChangetabHeight(element) {
        this.changeTabHeight.next(element);
    }
    getChangetabHeight() {
        return this.changeTabHeight.asObservable();
    }
    setselectElementForAddResource(element) {
        this.selectElementForAddResource = element;
    }
    getselectElementForAddResource() {
        return this.selectElementForAddResource;
    }
    setUserVerified(uVerfied) {
        this.userVerified = uVerfied;
    }
    getUserVerified() {
        return this.userVerified;
    }
    setApplyAffectee(field) {
        this.applyAffected.next({ field: field });
    }
    getApplyAffectee() {
        return this.applyAffected.asObservable();
    }
    setTableCardValueChanges(row) {
        this.tableCardValueChanges.next(row);
    }
    getTableCardValueChanges() {
        return this.tableCardValueChanges.asObservable();
    }
    setTableCardAffectedChanges(row) {
        this.tableCardAffectedChanges.next(row);
    }
    getTableCardAffectedChanges() {
        return this.tableCardAffectedChanges.asObservable();
    }
    setReCalculateContainer(trigger) {
        this.reCalulateContainer.next(trigger);
    }
    getReCalculateContainer() {
        return this.reCalulateContainer.asObservable();
    }
    setReCalculateNavbar(trigger) {
        this.reCalculateNavbar.next(trigger);
    }
    getReCalculateNavbar() {
        return this.reCalculateNavbar.asObservable();
    }
    setTableKeys(tableKeys) {
        this.tableKeys = tableKeys;
    }
    getTableKeys() {
        return this.tableKeys;
    }
    setLimitAndSort(limit, sort) {
        this.limitAndSort = { limit, sort };
    }
    getLimitAndSort() {
        return this.limitAndSort;
    }
    setUrl(url) {
        if (url) {
            const urlObj = new URL(url, window.location.href);
            const path = urlObj.pathname;
            // Convert query parameters into an object
            const queryParams = {};
            urlObj.searchParams.forEach((value, key) => {
                queryParams[key] = value;
            });
            this.url = url;
            this.currentView = path;
            this.queryParams = queryParams;
        }
        else {
            this.url = null;
            this.currentView = null;
            this.queryParams = null;
        }
    }
    getUrl() {
        return { view: this.currentView, queryParams: this.queryParams };
    }
    setCallViewMapList() {
        this.callViewMapList.next('');
    }
    getCallViewMapList() {
        this.callViewMapList.asObservable();
    }
    setLabelButtonValueType(valueType) {
        this.labelButtonValueType = valueType;
    }
    getLabelButtonValueType() {
        return this.labelButtonValueType;
    }
    setSocketConnected(socket) {
        this.socketConnected = socket;
    }
    getSocketConnected() {
        return this.socketConnected;
    }
    setPreviousUrl(url) {
        this.previousUrl = url;
    }
    getPreviousUrl() {
        return this.previousUrl;
    }
    setWholeUrl(url) {
        console.log('Set whole url ', url);
        this.wholeUrl = url;
    }
    getWholeUrl() {
        return this.wholeUrl;
    }
    setHardwareFormDisable(value) {
        this.hardwareFormDisable.next(value);
    }
    getHardwareFormDisable() {
        return this.hardwareFormDisable.asObservable();
    }
    setHardCodeAffected(value) {
        this.hardcodeAffectedListener.next(value);
    }
    getHardCodeAffected() {
        return this.hardcodeAffectedListener.asObservable();
    }
    setColorObject(color, opacity) {
        const colorObject = { color: color, opacity: opacity };
        this.colorObjectChanged.next(colorObject);
    }
    getColorObject() {
        return this.colorObjectChanged.asObservable();
    }
    //to remember the sturcture of clicked open groupBy items and store last selected group
    setGroupbySelected(groupBySelected, lastSelectedGroup = null) {
        this.groupBySelectedTree = {
            selectedTree: groupBySelected,
            lastGroup: lastSelectedGroup,
        };
    }
    getGroupbySelected() {
        return this.groupBySelectedTree;
    }
};
CommonService = __decorate([
    Injectable({
        providedIn: 'root',
    })
], CommonService);
export { CommonService };
//# sourceMappingURL=common.service.js.map