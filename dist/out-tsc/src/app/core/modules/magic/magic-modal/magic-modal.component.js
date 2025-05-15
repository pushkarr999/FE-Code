import { __decorate, __param } from "tslib";
import { Component, Inject } from '@angular/core';
import { MAT_DIALOG_DATA } from '@angular/material/dialog';
import { ToasterComponent } from 'src/app/shared/atomicComponents/toaster/toaster.component';
import { FAILURE, SUCCESS, rowsBasedOnValRepresentation, } from 'src/app/utilities/constants/constants';
import { addAffectee, applyAffectedv2, fieldValidationAccordingToValueType, findMatchingFields, findObjectWithValRepresentation, findObjectByKey, fixLayoutWithScreenSize, flattenObj, getKeysFromViewMap, getNewValuesForDifferingKeys, isNotPresent, makeGridsterPolicy, newGETFormat, returnAPIStatus, showAPIStatus, } from 'src/app/utilities/helpers';
let MagicModalComponent = class MagicModalComponent {
    constructor(backendService, commonService, activatedRoute, snackbar, dialogRef, data, cdr) {
        this.backendService = backendService;
        this.commonService = commonService;
        this.activatedRoute = activatedRoute;
        this.snackbar = snackbar;
        this.dialogRef = dialogRef;
        this.data = data;
        this.cdr = cdr;
        this.modalTitle = '';
        this.isMagicModeEnabled = false;
        this.isBodyLoading = false;
        this.isLoading = true;
        this.noViewMapFound = false;
        this.viewMapId = '';
        this.genericViewMapId = '';
        this.genericGridsterPolicy = {
            header: {},
            body: {},
            footer: {},
        };
        this.genericContainerHeight = 0;
        this.gridstackOptions = {
            staticGrid: true,
            animate: false,
            handle: '.drag',
            disableDrag: false,
            disableResize: true,
            cellHeight: 16,
            margin: 0,
            float: false,
            minRow: 10,
            acceptWidgets: false,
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
        this.footerPolicy = {
            edit: { isEditable: false },
            key: 'saveMagicModalField',
            _id: '00000302',
            fieldviews_id: '00001302',
            name: 'Save',
            '1240': {
                layout: {
                    x: 0,
                    y: 4,
                    rows: 2,
                    cols: 1,
                },
                // theme: this.elementData.buttonStyle,
                theme: {
                    'margin-right': '1.5rem',
                    width: 'fit-content !important',
                    border: '1px solid  #326EE9 !important',
                    'border-radius': '4px !important',
                    color: '#326EE9',
                    fill: '#326EE9',
                    stroke: '#326EE9',
                },
                isVisible: true,
                valRepresentation: 2,
                fIcon: 'saveBlue',
                name: 'Save',
                cta: {
                    click: {
                        type: 0,
                        detail: {
                            url: '',
                            view: '',
                        },
                    },
                },
                visibility: 1,
                edit: { isEditable: false },
                key: 'saveMagicModalField',
                _id: '00000302',
                fieldviews_id: '00001302',
                stroke: false,
            },
        };
        this.closeButtonPolicy = {
            edit: { isEditable: false },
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
                stroke: false,
                white: true,
                elementType: 11,
            },
        };
        this.MAGIC_TAB = {
            VIEWMAPS: 2,
            FIELDVIEWS: 3,
            FIELDS: 4,
        };
    }
    ngOnInit() {
        if (this.data) {
            console.log('data for advanced properties', this.data);
            if (this.data && this.data.field && this.data.field.name) {
                this.modalTitle = this.data.field.name;
            }
            // this.resourceId = this.data.field._id;
            this.resourceId =
                this.data.currentTab === this.MAGIC_TAB['FIELDVIEWS']
                    ? this.data.field.fieldviews_id
                    : this.data.field._id;
        }
        this.commonService.getApplyAffectee().subscribe((data) => {
            if (data && data.field) {
                applyAffectedv2(data, this.genericGridsterPolicy, this.commonService, true);
            }
        });
        this.activatedRouteSubscription = this.activatedRoute.queryParams.subscribe((params) => {
            this.commonService.resetGlobalFormValue();
            // if (params['resourceType'] != undefined) {
            //   this.resourceType = params['resourceType'];
            // }
            // if (params['resourceId'] != undefined) {
            //   console.log(' $this.resourceId ', this.resourceId);
            //   this.resourceId = params['resourceId'];
            //   this.commonService.setResourceID(this.resourceId);
            // }
            if (params['collection'] != undefined) {
                this.collection = params['collection'];
            }
            if (params['collectionId'] != undefined) {
                this.collectionId = params['collectionId'];
            }
        });
        this.dialogRef.afterOpened().subscribe(() => {
            this.getViewMap();
        });
        // this.dialogRef.beforeClosed().subscribe(() => {
        //   const formValue = this.commonService.getGlobalFormValue();
        //   const differingValue = this.getValueFromForm(formValue.oldValue);
        //   console.log('This is the form Value on close', formValue.newValue);
        //   const differingKeys = Object.keys(differingValue || {});
        //   if (differingKeys.length > 0) {
        //     const collection = this.commonService.getMagicModalData().collection;
        //     this.commonService.setmagicNavbarData(differingValue, collection);
        //   }
        //   //removed change page from here
        //   // this.commonService.setMagicModeLoaderListener(true);
        //   // this.commonService.changePage(0);
        // });
    }
    ngOnDestroy() {
        this.activatedRouteSubscription?.unsubscribe();
    }
    getValueFromForm(data) {
        let values = {};
        const formKeys = Object.keys(data || {});
        formKeys.forEach((formKey) => {
            const fieldKeys = Object.keys(data[formKey] || {});
            fieldKeys.forEach((fieldKey) => {
                let newFieldKey = fieldKey.slice(10);
                values[newFieldKey] = data[formKey][fieldKey];
            });
        });
        return values;
    }
    areObjectsEqualIgnoringId(obj1, obj2) {
        // Remove _id from both objects
        const cleanObj1 = { ...obj1 };
        const cleanObj2 = { ...obj2 };
        delete cleanObj1._id;
        delete cleanObj2._id;
        // Convert to string and compare
        return JSON.stringify(cleanObj1) === JSON.stringify(cleanObj2);
    }
    onSave() {
        const formValue = this.commonService.getGlobalFormValue();
        const differingValue = getNewValuesForDifferingKeys(formValue.oldValue, formValue.newValue);
        console.log('Global Submit has been called', formValue, differingValue);
        const differValueKeys = Object.keys(differingValue || {});
        let matchingFields = findMatchingFields(this.genericGridsterPolicy['body'], differValueKeys);
        if (differValueKeys.length > 0) {
            matchingFields = matchingFields.concat(findMatchingFields(this.genericGridsterPolicy['body'], differValueKeys));
        }
        console.log('foundfields', matchingFields, differValueKeys, this.genericGridsterPolicy);
        let errorMsg = SUCCESS;
        const diffKeys = Object.keys(differingValue);
        for (let key of diffKeys) {
            const foundField = matchingFields.find((item) => item[key]);
            if (foundField) {
                let policyItem = foundField[key];
                errorMsg = fieldValidationAccordingToValueType(policyItem, differingValue, key, this.snackbar);
                if (errorMsg === FAILURE)
                    return;
            }
            console.log(key, differingValue[key]); // Outputs key and its corresponding value
        }
        if (Object.keys(differingValue).length == 0) {
            // this.snackbar.openFromComponent(ToasterComponent, {
            //   duration: 2000,
            //   horizontalPosition: 'start',
            //   verticalPosition: 'bottom',
            //   data: {
            //     isInfo: true,
            //     title: 'No changes to save',
            //   },
            // });
            this.dialogRef.close();
            return;
        }
        if (errorMsg === SUCCESS) {
            let valueWithoutMagicModal = {};
            let newDIfferKeys = Object.keys(differingValue);
            newDIfferKeys.forEach((key) => {
                if (key.includes('magicModal')) {
                    let newKey = key.slice(10);
                    valueWithoutMagicModal[newKey] = differingValue[key + ''];
                }
            });
            let updatedModalData = this.commonService.getModalUpdateData();
            if (this.areObjectsEqualIgnoringId(updatedModalData, valueWithoutMagicModal)) {
                valueWithoutMagicModal = {};
                this.commonService.setUpdateModalData({});
            }
            console.log('$global save Value ', structuredClone(valueWithoutMagicModal), structuredClone(updatedModalData));
            // return
            const userCredentials = this.commonService.getUserCredentials();
            const magicModalData = this.commonService.getMagicModalData();
            console.log('$magicModalData ', magicModalData);
            if (valueWithoutMagicModal &&
                Object.keys(valueWithoutMagicModal).length != 0)
                valueWithoutMagicModal['_id'] = magicModalData['resourceId'];
            let updateData = {
                orgs_id: userCredentials.orgId,
                users_id: userCredentials.userId,
                roles_id: userCredentials.roleId,
                data: [valueWithoutMagicModal],
                collection: magicModalData.collection,
                // typeId: this.viewMapType,
                viewMapId: [this.genericViewMapId],
                action: 1,
                // query: [['_id', 'in', [this.resourceId]]],
            };
            if (this.viewMapId)
                updateData.viewMapId.push(this.viewMapId);
            console.log('updated data in global save', updateData);
            if (valueWithoutMagicModal &&
                Object.keys(valueWithoutMagicModal).length != 0) {
                this.isBodyLoading = true;
                this.backendService.updateAPI(updateData).subscribe((result) => {
                    let apiResponse = returnAPIStatus(result.data);
                    if (apiResponse.success) {
                        console.log('UPDATE API RESULTS ', result);
                        // console.log('UPDATE API RESULTS ', result);
                        const updatedData = flattenObj(result.data[0].data);
                        this.data = { ...this.data, ...updatedData };
                        this.genericdata = { ...this.genericdata, ...updatedData };
                        console.log('$updated data ', this.data, updatedData);
                        this.commonService.setUpdateDataInPolicyListener({
                            type: 'form_global_' + magicModalData.collection,
                            data: valueWithoutMagicModal,
                        });
                        this.makeGenericPolicy();
                        // this.commonService.resetGlobalFormValue();
                        this.isBodyLoading = false;
                        this.snackbar.openFromComponent(ToasterComponent, showAPIStatus(result.data, result.message));
                        // this.commonService.changePage(0);
                        this.dialogRef.close();
                    }
                    else {
                        console.log('!! error from updateAPI', result);
                        this.isBodyLoading = false;
                        this.snackbar.openFromComponent(ToasterComponent, showAPIStatus([], result[apiResponse.failedIndex || 0].message));
                    }
                }, (error) => {
                    console.log('!! error from updateAPI', error);
                    this.isBodyLoading = false;
                    this.snackbar.openFromComponent(ToasterComponent, showAPIStatus([], ''));
                });
            }
            else {
                //! NEED TO DO THIS WHERE WE ARE CALLING THE UPDATE API
                // this.commonService.setUpdateDataInPolicyListener({
                //   type: 'form_global_' + magicModalData.collection,
                //   data: valueWithoutMagicModal,
                // });
                this.dialogRef.close();
            }
        }
    }
    ngAfterViewInit() {
        this.cdr.detectChanges();
        // setTimeout(() => {
        //   this.getViewMap();
        // }, 100);
    }
    getViewMap(type, isGeneric, getViewMapFromToggle, addResource) {
        const tabandModalMapping = {
            2: 'viewmaps',
            3: 'fieldviews',
            4: 'fields',
        };
        const tabAndTitleMapping = {
            2: 'Viewmap',
            3: 'Fieldview',
            4: 'Field',
        };
        if (!this.modalTitle) {
            // this.modalTitle = tabAndTitleMapping[this.data.currentTab];
        }
        const modalFields = this.commonService.getNavbarFields();
        const collection = tabandModalMapping[this.data.currentTab];
        const userCredentials = this.commonService.getUserCredentials();
        let data = {
            orgs_id: userCredentials.orgId,
            // departments_id: '00000001',
            users_id: userCredentials.userId,
            roles_id: userCredentials.roleId,
            source: modalFields[tabandModalMapping[this.data.currentTab]],
            viewType: 2,
        };
        if (getViewMapFromToggle == undefined)
            data['resourceId'] =
                this.data.currentTab === this.MAGIC_TAB['FIELDVIEWS']
                    ? this.data.field.fieldviews_id
                    : this.data.field._id;
        console.log('$magicModalData', this.data);
        this.commonService.setMagicModalData({
            collection: collection,
            resourceId: data['resourceId'],
        });
        if (type != undefined && type.length > 0) {
            data['type'] = type;
        }
        //this loader should only be there in user mode
        // if (!this.isMagicModeEnabled) {
        this.isLoading = true;
        this.isBodyLoading = true;
        // }
        this.noViewMapFound = false;
        this.backendService.getViewMap(data).subscribe((result) => {
            this.getViewMapResult = result;
            this.isBodyLoading = false;
            this.processViewMapResponse(result, addResource, isGeneric);
            this.noViewMapFound = false;
        }, (error) => {
            console.log('!! error from read', error);
            this.isLoading = false;
            this.isBodyLoading = false;
            this.noViewMapFound = true;
        });
    }
    processViewMapResponse(result, addResource, isGeneric, element) {
        this.isLoading = false;
        let completeViewMap;
        // = result.data[0];
        //this if handles no data condition where there is no type specific viewmap
        let numberOfDetailViewMaps = 0;
        let genericData = {};
        let fetchGenericViewMap = false;
        //!THIS WILL CHANGE FOR VIEW INHERITANCE
        result.result.viewmaps.forEach((data) => {
            if (data.viewType == 2) {
                numberOfDetailViewMaps += 1;
            }
        });
        //! commenting this for now need to come with better logic this is interfering in magic Mode.
        if (!this.isMagicModeEnabled &&
            this.collection != 'workflows' &&
            numberOfDetailViewMaps == 1 &&
            addResource == undefined) {
            this.noViewMapFound = true;
        }
        else {
            this.noViewMapFound = false;
        }
        result.result.viewmaps.forEach((data) => {
            //include only common viewMaps and in case of workflows include viewMap with resourceId 00000000
            // if (
            //   data.vType !== '00000000' &&
            //   data.viewType == 2 &&
            //   data.resourceId == undefined
            // ) {
            //   completeViewMap = data;
            //   this.viewMapId = data._id;
            //   this.viewMapType = data.vType;
            //   this.entireTypeViewMap = structuredClone(data);
            //   this.viewMapTypes[1] = { _id: data.vType };
            // } else if (
            //   data.vType == '00000000' &&
            //   data.viewType == 2 &&
            //   (data.resourceId == undefined ||
            //     (data.resourceId && data.resourceId == '00000000'))
            // ) {
            //   console.log('$complete VIewmap ', data);
            // completeViewMap = data;
            // this.viewMapTypes[0] = { _id: '00000000' };
            genericData = data;
            fetchGenericViewMap = true;
            // this.entireCommonViewMap = structuredClone(data);
            // } else if (data.viewType == 4) {
            //   this.widgetViewMaps.push(structuredClone(data));
            // } else if (
            //   data.viewType == 2 &&
            //   data.resourceId &&
            //   data.resourceId != '00000000'
            // ) {
            //   completeViewMap = data;
            //   this.viewMapId = data._id;
            //   this.entireTypeViewMap = structuredClone(data);
            //   this.viewMapType = data.resourceId;
            //   this.viewMapTypes[1] = {
            //     _id: data.resourceId,
            //   };
            // } else {
            //   this.otherViewMaps.push(data);
            // }
        });
        if (fetchGenericViewMap) {
            this.getGenericViewMap(genericData, element);
        }
    }
    getGenericViewMap(type, element) {
        const userCredentials = this.commonService.getUserCredentials();
        const data = {
            orgs_id: userCredentials.orgId,
            // departments_id: '00000001',
            users_id: userCredentials.userId,
            roles_id: userCredentials.roleId,
            source: this.collection,
            viewType: 2,
            resourceId: this.resourceId,
        };
        let completeViewMap = type;
        if (completeViewMap != undefined) {
            //process for canvas viewmaps
            // if (this.widgetViewMaps.length > 0) {
            //   let viewMapIds: any = [];
            //   findAndInsertWidgetViewMaps(
            //     this.widgetViewMaps,
            //     completeViewMap.view.body,
            //     viewMapIds,
            //   );
            //   findAndInsertWidgetViewMaps(
            //     this.widgetViewMaps,
            //     completeViewMap.view.header,
            //     viewMapIds,
            //   );
            //   viewMapIds.forEach((id: any) => {
            //     let matchingView = this.widgetViewMaps.find(
            //       (map: any) => map._id == id,
            //     );
            //     if (matchingView)
            //       this.widgetViewMapsInCommon.push(structuredClone(matchingView));
            //   });
            //   this.widgetViewMapsInCommon.forEach((viewMap: any) => {
            //     this.getFieldViewIds = [];
            //     if (canvasKeys !== undefined) {
            //       const [
            //         fieldKeys,
            //         fieldViewIDs,
            //         tableKeys,
            //         tableViewIDs,
            //         canvasKeys,
            //       ] = getKeysFromViewMap(viewMap.view, {}, [], [], [], {}, []);
            //       fieldviews_id.push(...fieldViewIDs);
            //     }
            //     projection = { ...projection, ...fieldKeys };
            //     this.canvasKeysInCommon = canvasKeys;
            //   });
            // }
            this.genericViewMapId = completeViewMap._id;
            // this.commonService.setCompleteViewMap(completeViewMap);
            this.genericViewMap = structuredClone(completeViewMap.view);
            this.commonService.setViewDetails(this.genericViewMap, this.genericViewMapId);
            const [fieldKeys, fieldViewIDs, tableKeys, tableViewIDs, canvasKeys] = getKeysFromViewMap(this.genericViewMap, {}, [], [], [], {}, []);
            let query = '';
            let projection = fieldKeys;
            let fieldviews_id = fieldViewIDs || [];
            // if (this.otherViewMaps.length > 0) {
            //   mapViewMaps(
            //     completeViewMap.view.body,
            //     this.otherViewMaps,
            //     this.otherViewMapsMappedAgainstFieldId,
            //   );
            //   this.commonService.setOtherViewMaps(
            //     this.otherViewMapsMappedAgainstFieldId,
            //   );
            // }
            this.getViewData(query, projection, fieldviews_id, true, element);
        }
    }
    getViewData(query, projection, fieldviews_id, isGeneric, element) {
        let newFieldFormat = newGETFormat(projection, '', [], query, '', '', '');
        const userCredentials = this.commonService.getUserCredentials();
        const readSource = isNotPresent(element?.readSource)
            ? 0
            : element?.readSource;
        const data = {
            orgs_id: userCredentials.orgId,
            users_id: userCredentials.userId,
            roles_id: userCredentials.roleId,
            fields: { ...newFieldFormat, query: `_id eq '${this.resourceId}' ` },
            fieldViews: fieldviews_id.filter((fv_id) => fv_id != null),
            conditionSource: `getSource eq ${readSource}`,
            collection: this.data.currentTab !== this.MAGIC_TAB['FIELDS']
                ? this.data.currentTab == this.MAGIC_TAB['FIELDVIEWS']
                    ? 'fieldviews'
                    : 'viewmaps'
                : 'fields',
        };
        //this loader should only come in user mode
        if (!this.isMagicModeEnabled) {
            this.isLoading = true;
            this.isBodyLoading = true;
        }
        this.backendService.readv4(data).subscribe((result) => {
            this.isLoading = false;
            // this.isBodyLoading = false;
            if (isGeneric) {
                this.genericFields = result.result.fields;
                this.genericFieldViews = result.result.fieldView;
                this.genericdata = result.result.data || {};
                this.commonService.setViewInformation(this.genericFields, this.genericFieldViews, this.genericdata, true);
            }
            // else {
            //   this.fields = result.result.fields;
            //   this.fieldViews = result.result.fieldView;
            //   this.data = result.result.data || {};
            //   this.commonService.setViewInformation(
            //     this.fields,
            //     this.fieldViews,
            //     this.data,
            //     false,
            //   );
            // }
            // makeGridsterPolicy()
            // ! softCode this later
            if (isGeneric) {
                this.genericGridsterPolicy['header'] = structuredClone(this.genericViewMap.header);
            }
            //  else {
            //   this.gridsterPolicy['header'] = structuredClone(
            //     this.viewMap.header,
            //   ) as any;
            // }
            // makeGridsterPolicy(
            //   isGeneric
            //     ? this.genericGridsterPolicy['header']
            //     : this.gridsterPolicy['header'],
            //   result.result.fields,
            //   result.result.fieldView,
            //   result.result.data
            // );
            if (isGeneric) {
                this.genericGridsterPolicy['body'] = structuredClone(this.genericViewMap.body);
            }
            // else {
            //   this.gridsterPolicy['body'] = structuredClone(
            //     this.viewMap.body,
            //   ) as any;
            // }
            // console.log(
            //   'Gridster policy ycilop get view data before ',
            //   structuredClone(this.gridsterPolicy),
            // );
            // makeGridsterPolicy(
            //   isGeneric
            //     ? this.genericGridsterPolicy['body']
            //     : this.gridsterPolicy['body'],
            //   result.result.fields,
            //   result.result.fieldView,
            //   result.result.data
            // );
            // console.log(
            //   'Gridster policy ycilop get view data after ',
            //   structuredClone(this.gridsterPolicy),
            // );
            //This calculates the height of common container
            // if (this.viewMap) {
            //   this.gridsterPolicy['footer'] = structuredClone(
            //     this.viewMap['footer'],
            //   );
            //   // makeGridsterPolicy(
            //   //   this.gridsterPolicy['footer'],
            //   //   result.result.fields,
            //   //   result.result.fieldView,
            //   //   result.result.data
            //   // );
            // }
            if (isGeneric) {
                // if (this.resourceId == 'addRecord') {
                //   const navbarPolicyBody =
                //     this.commonService.getNavbarPolicy()['body'];
                //   const field = findObjectByKey(navbarPolicyBody, this.navigationKey);
                //   // this.genericdata['name'] = 'Add ' + field.name;
                //   // this.genericdata['name'] = 'Add ' + field.name;
                //   // this.genericdata['name'] = 'Add Record';
                //   // this.genericdata['name'] = 'Add Record ';
                //   console.log(
                //     'NAVIGATION KEY: ',
                //     field,
                //     this.resourceId,
                //     this.genericdata,
                //   );
                // }
                this.makeGenericPolicy();
                this.commonService.emitGenericGridster(this.genericGridsterPolicy);
                // if (!this.viewMapType) {
                this.commonService.emitGridster(this.genericGridsterPolicy);
                this.isBodyLoading = false;
                this.commonService.setMagicModeLoaderListener(false);
                // }
            }
            // else {
            //   console.log('$IS GENERIC ', isGeneric, this.viewMap);
            //   this.makePolicy();
            //   this.commonService.emitGridster(this.gridsterPolicy);
            //   this.isBodyLoading = false;
            //   this.commonService.setMagicModeLoaderListener(false);
            // }
            this.changePolicyKey(this.genericGridsterPolicy);
            addAffectee(this.commonService);
            //storing valuetype info from read
            if (this.genericGridsterPolicy) {
                this.foundValueTypeField = findObjectByKey(this.genericGridsterPolicy['body'], 'magicModalvalueType');
                this.commonService.setLabelButtonValueType(this.foundValueTypeField?.fValue);
                console.log('foundValues', this.genericGridsterPolicy['body'], this.foundValueTypeField);
            }
            // console.log(
            //   'Detail view gridsterPolicy ',
            //   this.gridsterPolicy,
            //   ' generic policy ',
            //   this.genericGridsterPolicy,
            // );
        }, (error) => {
            console.log('!! error from read', error);
            this.commonService.setMagicModeLoaderListener(false);
            this.isBodyLoading = false;
            this.isLoading = false;
        });
    }
    makeGenericPolicy() {
        this.genericGridsterPolicy['header'] = structuredClone(this.genericViewMap.header);
        makeGridsterPolicy(this.genericGridsterPolicy['header'], this.genericFields, this.genericFieldViews, this.genericdata, 0, 0, 0, this.commonService);
        this.genericGridsterPolicy['body'] = structuredClone(this.genericViewMap.body);
        makeGridsterPolicy(this.genericGridsterPolicy['body'], this.genericFields, this.genericFieldViews, this.genericdata, 0, 0, 0, this.commonService);
        const containerArray = findObjectWithValRepresentation(this.genericGridsterPolicy['body'], '1240', 26, []);
        const isMagicEnabled = this.commonService.getMagicMode();
        containerArray.forEach((containerObject) => {
            const output = fixLayoutWithScreenSize(containerObject['1240'].childs, rowsBasedOnValRepresentation, '1240', false);
            const maxHeight = Math.max(output.maxHeight[0], output.maxHeight[1]);
            containerObject['1240'].layout.rows = Math.ceil(maxHeight * 1.5) + 3;
            this.genericContainerHeight = maxHeight * 1.5 * 16 + 48;
        });
    }
    changePolicyKey(policy) {
        function traverseOnField(onePolicy) {
            for (let oneP in onePolicy) {
                const field = onePolicy[oneP];
                field.key = `magicModal${field.key}`;
                if (!!field.childs) {
                    traverseOnField(field.childs);
                }
            }
        }
        if (policy['header'])
            traverseOnField(policy['header']);
        if (policy['body'])
            traverseOnField(policy['body']);
    }
    close() {
        this.dialogRef.close();
    }
};
MagicModalComponent = __decorate([
    Component({
        selector: 'app-magic-modal',
        templateUrl: './magic-modal.component.html',
        styleUrls: ['./magic-modal.component.scss'],
    }),
    __param(5, Inject(MAT_DIALOG_DATA))
], MagicModalComponent);
export { MagicModalComponent };
//# sourceMappingURL=magic-modal.component.js.map