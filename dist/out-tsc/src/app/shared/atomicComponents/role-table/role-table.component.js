import { __decorate } from "tslib";
import { Component, Input } from '@angular/core';
import { ToasterComponent } from '../toaster/toaster.component';
import { showAPIStatus } from 'src/app/utilities/helpers';
let RoleTableComponent = class RoleTableComponent {
    constructor(commonService, backendService, snackbar, activatedRoute) {
        this.commonService = commonService;
        this.backendService = backendService;
        this.snackbar = snackbar;
        this.activatedRoute = activatedRoute;
        this.isButtonLoading = false;
        this.magicModeEnabled = false;
        this.isTableLoading = false;
        this.isElementSelectedInMagicMode = false;
        this.displayedColumns = ['model', 'view', 'updt', 'crt', 'dlt'];
        this.itemsPerpage = 10;
        this.activepage = 1;
        this.skip = 0;
        this.page_element = {
            // fValue: 10,
            itemPerPage: this.itemsPerpage,
            pageNumber: this.activepage,
            page_type: 'modal',
        };
        this.dataSource = [];
        this.arrayOfModel = [];
        this.parsedArrayOfModel = [];
        this.resourceId = '';
        this.updatedArray = [];
    }
    findMatchingObjectById(array, newObject) {
        // Iterate over the array and check for a matching _id
        const index = array.findIndex((item) => item._id === newObject.id);
        // console.log('logging updatedarray and element', array, newObject);
        if (index !== -1) {
            // Match found, return the index and true
            return { index, exists: true };
        }
        // No match found, return -1 and false
        return { index: -1, exists: false };
    }
    ngOnDestroy() {
        this.selectedSubscription?.unsubscribe();
        this.groupByPaginationSubscription?.unsubscribe();
    }
    updateAccessFromArrays(updatedArray, dataSource, resourceId) {
        return dataSource.map((dataSourceItem) => {
            // Find matching item in updatedArray using id and _id
            const updatedItem = updatedArray.find((updated) => updated._id === dataSourceItem.id);
            if (updatedItem) {
                if (updatedItem.accessControl == true) {
                    const matchingModel = this.arrayOfModel.find((model) => model._id == updatedItem._id);
                    matchingModel.accessControl = true;
                }
                // Update 'view' if resourceId is in access.view
                if (updatedItem['access.view']?.includes(resourceId)) {
                    dataSourceItem.view = true;
                }
                else {
                    dataSourceItem.view = false;
                }
                // Update 'control' if resourceId is in access.control
                if (updatedItem['access.updt']?.includes(resourceId)) {
                    dataSourceItem.updt = true;
                }
                else {
                    dataSourceItem.updt = false;
                }
                // Update 'Create' if resourceId is in access.control
                if (updatedItem['access.crt']?.includes(resourceId)) {
                    dataSourceItem.crt = true;
                }
                else {
                    dataSourceItem.crt = false;
                }
                // Update 'delete' if resourceId is in access.control
                if (updatedItem['access.dlt']?.includes(resourceId)) {
                    dataSourceItem.dlt = true;
                }
                else {
                    dataSourceItem.dlt = false;
                }
            }
            // Return the (possibly modified) dataSource item
            console.log(dataSourceItem, 'dataaa', updatedItem, resourceId);
            return dataSourceItem;
        });
    }
    updateCalled() {
        this.isButtonLoading = true;
        let userCredentials = this.commonService.getUserCredentials();
        let data = {
            orgs_id: userCredentials.orgId,
            users_id: userCredentials.userId,
            roles_id: userCredentials.roleId,
            collection: 'fields',
            action: 1,
            data: this.updatedArray,
        };
        console.log('update called for role table', this.updatedArray, data, this.dataSource);
        this.updatedArray.forEach((obj) => {
            Object.keys(obj).forEach((key) => {
                if (key.startsWith('access.') && obj[key] === null) {
                    obj[key] = [];
                }
            });
        });
        this.dataSource = this.updateAccessFromArrays(this.updatedArray, this.dataSource, this.resourceId);
        // console.log("Returning datasource",this.dataSource);
        if (this.updatedArray.length > 0) {
            this.backendService.updateAPI(data).subscribe((result) => {
                // console.log('response from update', result);
                this.isButtonLoading = false;
                this.getTableData();
                this.snackbar.openFromComponent(ToasterComponent, showAPIStatus(result.data, result.message, 'Update'));
            }, (err) => {
                this.isButtonLoading = false;
                this.snackbar.openFromComponent(ToasterComponent, showAPIStatus([], err.error.message));
            });
        }
        else if (this.updatedArray.length == 0) {
            this.snackbar.openFromComponent(ToasterComponent, {
                duration: 2000,
                horizontalPosition: 'start',
                verticalPosition: 'bottom',
                data: {
                    isInfo: true,
                    title: 'No changes to save',
                },
            });
            this.isButtonLoading = false;
        }
    }
    updateActionValue(updatedArray, changedData, action) {
        // Check if the action exists in changedData
        if (changedData.hasOwnProperty(action)) {
            // Update the action value in updatedArray
            updatedArray[action] = changedData[action];
        }
        return updatedArray;
    }
    transformObjectValuesToArray(data) {
        return data.map((item) => {
            const transformedItem = { ...item };
            for (const key in transformedItem) {
                if (Array.isArray(transformedItem[key]) &&
                    transformedItem[key].length > 0) {
                    if (transformedItem[key].every((obj) => obj && typeof obj === 'object' && '_id' in obj)) {
                        // Convert the array of objects to an array of their `_id` values
                        transformedItem[key] = transformedItem[key].map((obj) => obj._id);
                    }
                }
            }
            return transformedItem;
        });
    }
    getTableData() {
        this.isTableLoading = true;
        const userCredentials = this.commonService.getUserCredentials();
        this.skip =
            (this.activepage > 0 ? this.activepage - 1 : this.activepage) *
                this.itemsPerpage;
        let data = {
            orgs_id: userCredentials.orgId,
            users_id: userCredentials.userId,
            roles_id: userCredentials.roleId,
            collection: 'fields',
            fields: {
                listTable: {
                    name: 1,
                    'access.view': 1,
                    'access.updt': 1,
                    'access.crt': 1,
                    'access.dlt': 1,
                    accessControl: 1,
                    key: 1,
                    query: 'fType in [12,21] and state eq 0',
                    _id: 1,
                    skip: `listTable skip ${this.skip}`,
                    limit: `listTable limit ${this.itemsPerpage}`,
                    // search: `key regex '^((?!types).)*$'`
                },
                paginator: 1,
            },
        };
        if (this.element?.relation?.expr)
            data.fields.listTable.query += ' and ' + this.element.relation?.expr;
        //to filter all types collection
        if (this.typeFieldKeys)
            data.fields.listTable.query += ` and key nin  [${this.typeFieldKeys.map((key) => {
                return `'${key}'`;
            })}]`;
        this.backendService.readv4(data).subscribe((result) => {
            // console.log('fields', result.result.data.paginator);
            this.arrayOfModel = result.result.data.listTable;
            this.page_element = {
                fValue: result.result.data.paginator,
                itemPerPage: this.itemsPerpage,
                pageNumber: this.activepage > 0 ? this.activepage : 1,
                page_type: 'modal',
            };
            // this.dataSource=result.data
            this.dataSource = this.createDataSource(result.result.data.listTable);
            console.log('Logging datasource', this.dataSource, this.updatedArray, this.resourceId);
            this.dataSource = this.updateAccessFromArrays(this.updatedArray, this.dataSource, this.resourceId);
            this.isTableLoading = false;
        }, (error) => {
            this.isTableLoading = false;
            this.snackbar.openFromComponent(ToasterComponent, showAPIStatus([], error.error.message, 'Fetch'));
        });
    }
    onChecked(element, action) {
        if (!this.magicModeEnabled) {
            let matchedObject = this.findObjectById(this.arrayOfModel, element.id);
            matchedObject = this.extractIdsFromObject(matchedObject);
            // this.parsedArrayOfModel = this.transformObjectValuesToArray(
            //   this.arrayOfModel,
            // );
            let parsedAction = action.replace('access.', '');
            // console.log(
            //   'Element parsed action: ',
            //   this.dataSource,
            //   element,
            //   this.arrayOfModel,
            // );
            if (matchedObject?.['accessControl'] == false) {
                //updating access control from dataSource
                let indexFromDataSource = this.getIndexOfArray(this.arrayOfModel, matchedObject._id);
                console.log('accessControl is false', structuredClone(matchedObject), element, indexFromDataSource);
                this.arrayOfModel[indexFromDataSource]['accessControl'] = true;
                ['access.view', 'access.updt', 'access.crt', 'access.dlt'].forEach((item) => this.onChecked(element, item));
            }
            let objectAlreadyExist = this.findMatchingObjectById(this.updatedArray, element);
            if (element[parsedAction] == true) {
                // Handle true condition
                if (!Array.isArray(matchedObject[action])) {
                    matchedObject[action] = [];
                    matchedObject[action].push(this.resourceId);
                    console.log('setting resource not array', matchedObject[action], matchedObject);
                }
                else {
                    //to not add duplicate
                    if (!matchedObject[action].includes(this.resourceId))
                        matchedObject[action].push(this.resourceId);
                    console.log('setting resource', matchedObject[action], matchedObject);
                }
                if (!objectAlreadyExist.exists) {
                    this.updatedArray.push(matchedObject);
                }
                else if (objectAlreadyExist.exists) {
                    // console.log(
                    //   'objectAlreadyExist',
                    //   this.updatedArray[objectAlreadyExfilterAndToggleChildArrayist.index],
                    //   matchedObject,
                    //   action
                    // );
                    this.updatedArray[objectAlreadyExist.index] = this.updateActionValue(this.updatedArray[objectAlreadyExist.index], matchedObject, action);
                }
            }
            else if (element[parsedAction] == false) {
                // Handle false condition
                // console.log('matchedObject', this.updatedArray);
                if (matchedObject[action] && Array.isArray(matchedObject[action])) {
                    let index = matchedObject[action].indexOf(this.resourceId);
                    if (index > -1) {
                        matchedObject[action].splice(index, 1);
                    }
                }
                if (!objectAlreadyExist.exists) {
                    this.updatedArray.push(matchedObject);
                }
                else if (objectAlreadyExist.exists) {
                    // console.log(
                    //   'Updating existing object on false condition',
                    //   this.updatedArray[objectAlreadyExist.index],
                    //   matchedObject,
                    //   action
                    // );
                    this.updatedArray[objectAlreadyExist.index] = this.updateActionValue(this.updatedArray[objectAlreadyExist.index], matchedObject, action);
                }
            }
            //to set view to true if any other type of access is enabled
            if (action != 'access.view' &&
                (element.crt == true || element.updt == true || element.dlt == true)) {
                element['view'] = true;
                console.log('access.viewsss FIRS', element, action);
                this.onChecked(element, 'access.view');
            }
            //to set all false if view is turned off
            if (action == 'access.view' && element[parsedAction] == false) {
                console.log('access.viewsss', element, action);
                element['updt'] = false;
                element['dlt'] = false;
                element['crt'] = false;
                this.onChecked(element, 'access.updt');
                this.onChecked(element, 'access.dlt');
                this.onChecked(element, 'access.crt');
            }
            let navbarFields = this.commonService.getNavbarFieldsData();
            //if type true collection, give same acces to its types collection
            if (1) {
                let currentCollection = navbarFields.find((field) => field._id == element.id);
                let typeCollectionKey;
                if (currentCollection?.dbConfig?.collectionType == true) {
                    typeCollectionKey = currentCollection?.key;
                    if (typeCollectionKey?.endsWith('s')) {
                        typeCollectionKey = typeCollectionKey.slice(0, -1) + 'types';
                    }
                    else {
                        typeCollectionKey = typeCollectionKey + 'types';
                    }
                    let typeRoleData; //object to update type collection role if not present in role table
                    let matchedTypeCollection = navbarFields.find((field) => field.key == typeCollectionKey);
                    let matchedTypeElement = this.dataSource.find((field) => field.id == matchedTypeCollection?._id);
                    if (1) {
                        if (matchedTypeElement) {
                            //if already present in role table, update with same element
                            console.log('give same access', matchedTypeElement, element);
                            matchedTypeElement.view = element.view;
                            matchedTypeElement.updt = element.updt;
                            matchedTypeElement.crt = element.crt;
                            matchedTypeElement.dlt = element.dlt;
                            this.onChecked(matchedTypeElement, 'access.view');
                            this.onChecked(matchedTypeElement, 'access.crt');
                            this.onChecked(matchedTypeElement, 'access.dlt');
                            this.onChecked(matchedTypeElement, 'access.updt');
                            console.log('give same access', matchedTypeElement, element);
                        }
                        else if (matchedTypeCollection) {
                            //if not present, make data to update
                            // typeRoleData =
                            // {
                            //   '_id':matchedTypeCollection?._id,
                            //   'name': matchedTypeCollection.name,
                            //   'accessControl': true,
                            // }
                            // // updating with same data as element
                            // const accessTypes = ['view', 'crt', 'updt', 'dlt'];
                            // accessTypes.forEach(type => {
                            //   const currentAccessArray = matchedTypeCollection.access[type] || [];
                            //   console.log('accessas',type,currentAccessArray,matchedTypeCollection,matchedTypeCollection.access[type])
                            //   if(element[type] == true){
                            //     if (!currentAccessArray.includes(this.resourceId))
                            //       typeRoleData[`access.${type}`] = [...currentAccessArray, this.resourceId];
                            //     else
                            //       typeRoleData[`access.${type}`] = [...currentAccessArray]
                            //   }
                            //   else{
                            //     if (currentAccessArray.includes(this.resourceId))
                            //       typeRoleData[`access.${type}`] = currentAccessArray.filter((access:any) => access != this.resourceId);
                            //     else
                            //       typeRoleData[`access.${type}`] = [...currentAccessArray]
                            //   }
                            // });
                            // // Check if typeRoleData._id exists in updatedArray
                            // const existingIndex = this.updatedArray.findIndex((item:any) => item._id == typeRoleData._id);
                            // if (existingIndex !== -1) {
                            //   // If it exists, update the item at that index
                            //   this.updatedArray[existingIndex] = { ...this.updatedArray[existingIndex], ...typeRoleData };
                            // } else {
                            //   // If it doesn't exist, push the new item
                            //   this.updatedArray.push(typeRoleData);
                            // }
                            this.updateSameAccessAsElement(element, matchedTypeCollection);
                        }
                        console.log('UpdatedData', typeRoleData, matchedTypeElement, matchedTypeCollection);
                    }
                }
            }
            //hardcoding access view true for Functional Dependent Field (dashboard)
            if (element.key == 'dashboards') {
                //&& action == 'access.view' && element[parsedAction] == true
                let widgetDataItem = this.dataSource.find((data) => data.key == 'widgets');
                let hardcodedData;
                if (widgetDataItem) {
                    widgetDataItem['view'] = element.view;
                    widgetDataItem['crt'] = element.crt;
                    widgetDataItem['dlt'] = element.dlt;
                    widgetDataItem['updt'] = element.updt;
                    this.onChecked(widgetDataItem, 'access.view');
                    this.onChecked(widgetDataItem, 'access.crt');
                    this.onChecked(widgetDataItem, 'access.dlt');
                    this.onChecked(widgetDataItem, 'access.updt');
                }
                else {
                    let widgetField = navbarFields.find((field) => field.key == 'widgets');
                    if (widgetField) {
                        // hardcodedData={
                        //  'name':widgetField?.name,
                        //  '_id':widgetField?._id,
                        //  'accessControl':true,
                        //  'access.view':[...widgetField.access.view,this.resourceId]
                        // }
                        this.updateSameAccessAsElement(element, widgetField);
                    }
                    let widgetTypeField = navbarFields.find((field) => field.key == 'widgettypes');
                    if (widgetTypeField) {
                        this.updateSameAccessAsElement(element, widgetTypeField);
                    }
                }
            }
            console.log('Checked', this.updatedArray, element);
        }
    }
    //function to push data in updatedArray to provide same access as the item which is clicked
    updateSameAccessAsElement(element, matchedTypeCollection) {
        let roleData = {
            _id: matchedTypeCollection?._id,
            name: matchedTypeCollection.name,
            accessControl: true,
        };
        // updating with same data as element
        const accessTypes = ['view', 'crt', 'updt', 'dlt'];
        accessTypes.forEach((type) => {
            const currentAccessArray = matchedTypeCollection.access[type] || [];
            // console.log('accessas',type,currentAccessArray,matchedTypeCollection,matchedTypeCollection.access[type])
            if (element[type] == true) {
                if (!currentAccessArray.includes(this.resourceId))
                    roleData[`access.${type}`] = [...currentAccessArray, this.resourceId];
                else
                    roleData[`access.${type}`] = [...currentAccessArray];
            }
            else {
                if (currentAccessArray.includes(this.resourceId))
                    roleData[`access.${type}`] = currentAccessArray.filter((access) => access != this.resourceId);
                else
                    roleData[`access.${type}`] = [...currentAccessArray];
            }
        });
        // Check if roleData._id exists in updatedArray
        const existingIndex = this.updatedArray.findIndex((item) => item._id == roleData._id);
        if (existingIndex !== -1) {
            // If it exists, update the item at that index
            this.updatedArray[existingIndex] = {
                ...this.updatedArray[existingIndex],
                ...roleData,
            };
        }
        else {
            // If it doesn't exist, push the new item
            this.updatedArray.push(roleData);
        }
    }
    toggleHardcodedCollection() { }
    // filterAndToggleChildArray(parentArray: any[], childArray: any[]): any[] {
    //   for (let i = childArray.length - 1; i >= 0; i--) {
    //     const childItem = childArray[i];
    //     // Check if either access.view or access.control contains a value
    //     if (
    //       (Array.isArray(childItem['access.view']) &&
    //         childItem['access.view'].length > 0) ||
    //       (Array.isArray(childItem['access.updt']) &&
    //         childItem['access.updt'].length > 0) ||
    //       (Array.isArray(childItem['access.crt']) &&
    //         childItem['access.crt'].length > 0) ||
    //       (Array.isArray(childItem['access.dlt']) &&
    //         childItem['access.dlt'].length > 0)
    //     ) {
    //       if (childItem['accessControl'] === false) {
    //         childItem['accessControl'] = true; // Toggle accessControl to true
    //       }
    //     } else if (
    //       childItem['access.view'] == null &&
    //       childItem['access.updt'] == null &&
    //       childItem['access.crt'] == null &&
    //       childItem['access.dlt'] == null
    //     ) {
    //       if (childItem['accessControl'] === true) {
    //         // childItem['accessControl'] = false; // Toggle accessControl to false
    //       }
    //     }
    //     // Find the matching item in the parent array by _id
    //     const parentItem = parentArray.find(
    //       (parent) => parent._id === childItem._id,
    //     );
    //     if (parentItem) {
    //       // Compare all keys in the child item with the corresponding parent item
    //       const isSame = Object.keys(childItem).every(
    //         (key) =>
    //           JSON.stringify(childItem[key]) === JSON.stringify(parentItem[key]),
    //       );
    //       // If all keys match, remove the item from the child array
    //       if (isSame) {
    //         childArray.splice(i, 1);
    //       }
    //     }
    //   }
    //   return childArray; // Return the filtered and modified child array
    // }
    extractIdsFromObject(data) {
        // Create a deep copy to avoid mutating the original object
        const result = JSON.parse(JSON.stringify(data));
        // Iterate over each key in the object
        for (const key in result) {
            if (Array.isArray(result[key]) && // Check if the value is an array
                result[key].every((item) => item && typeof item === 'object') // Check if array contains objects
            ) {
                // Replace array of objects with an array of their `_id` values
                result[key] = result[key].map((item) => item._id);
            }
        }
        return result;
    }
    findObjectById(apiResponse, id) {
        return apiResponse.find((item) => item._id === id);
    }
    getIndexOfArray(data, id) {
        //return the index of the array that matches the id
        return data.findIndex((item) => item._id === id);
    }
    createDataSource(apiData) {
        // console.log('apiData for role table', apiData);
        return apiData.map((item) => {
            if (item?.['accessControl'] == true) {
                return {
                    model: item.name || '', // Set the name as `model`
                    view: item['access.view']?.some((viewItem) => viewItem._id == this.resourceId) || false, // Check for resourceId in access.view
                    updt: item['access.updt']?.some((controlItem) => controlItem._id == this.resourceId) || false, // Check for resourceId in access.control
                    crt: item['access.crt']?.some((createItem) => createItem._id == this.resourceId) || false, // Check for resourceId in access.control
                    dlt: item['access.dlt']?.some((deleteItem) => deleteItem._id == this.resourceId) || false, // Check for resourceId in access.control
                    id: item._id, // Default value
                    key: item.key,
                };
            }
            else {
                return {
                    model: item.name || '', // Set the name as `model`
                    view: true, // Set default value to true
                    updt: true, // Set default value to true
                    crt: true, // Set default value to true
                    dlt: true, // Set default value to true
                    id: item._id, // Default value
                    key: item.key,
                };
            }
        });
    }
    ngOnInit() {
        //array of keys of types collection, to be used to filter in read api
        this.typeFieldKeys = this.commonService
            .getNavbarFieldsData()
            .filter((field) => field?.dbConfig?.collectionType === true)
            .map((field) => {
            let typeCollectionKey = field.key;
            if (typeCollectionKey?.endsWith('s')) {
                typeCollectionKey = typeCollectionKey.slice(0, -1) + 'types';
            }
            else {
                typeCollectionKey = typeCollectionKey + 'types';
            }
            return typeCollectionKey;
        });
        // console.log(this.typeFieldKeys,'navbarFields')
        // console.log('Initializing role table');
        this.commonService.setGridInitialized(this.element.parentGridKey);
        this.activatedRoute.queryParams.subscribe((params) => {
            if (params['resourceId'] != undefined) {
                this.resourceId = params['resourceId'];
            }
        });
        this.selectedSubscription = this.commonService
            .getSelectedElement()
            .subscribe((elementKey) => {
            console.log('This is a table card', elementKey);
            if (elementKey.key == this.element._id) {
                this.isElementSelectedInMagicMode =
                    !this.isElementSelectedInMagicMode;
            }
            else if (elementKey.key != 'addTab') {
                this.isElementSelectedInMagicMode = false;
            }
        });
        this.groupByPaginationSubscription = this.commonService
            .getGroupbyPagination()
            .subscribe((pdata) => {
            // this.dataSource = [];
            this.activepage = pdata.page;
            // this.getTableData();
            this.getTableData();
            // this.dataSource=this.updateAccessFromArrays(this.updatedArray,this.dataSource, this.resourceId)
        });
        this.getTableData();
    }
};
__decorate([
    Input()
], RoleTableComponent.prototype, "element", void 0);
__decorate([
    Input()
], RoleTableComponent.prototype, "magicModeEnabled", void 0);
RoleTableComponent = __decorate([
    Component({
        selector: 'app-role-table',
        templateUrl: './role-table.component.html',
        styleUrls: ['./role-table.component.scss'],
    })
], RoleTableComponent);
export { RoleTableComponent };
//# sourceMappingURL=role-table.component.js.map