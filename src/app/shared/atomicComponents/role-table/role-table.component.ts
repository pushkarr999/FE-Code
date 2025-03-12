import { UnaryOperator } from '@angular/compiler';
import { Component, Input, OnInit } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';
import { ActivatedRoute } from '@angular/router';
import { BackendService } from 'src/app/core/commonServices/backend.service';
import { CommonService } from 'src/app/core/commonServices/common.service';
import { ToasterComponent } from '../toaster/toaster.component';
import { showAPIStatus } from 'src/app/utilities/helpers';
import FieldInterface from 'src/app/utilities/interfaces/field.interface';
import { Subscription } from 'rxjs';
import GridTypeInterface from 'src/app/utilities/interfaces/gridType.interface';

@Component({
  selector: 'app-role-table',
  templateUrl: './role-table.component.html',
  styleUrls: ['./role-table.component.scss'],
})
export class RoleTableComponent implements OnInit {
  isButtonLoading: boolean = false;
  groupByPaginationSubscription!: Subscription;
  @Input() element!: FieldInterface;
  @Input() magicModeEnabled: boolean = false;
  isTableLoading: boolean = false;
  isElementSelectedInMagicMode: boolean = false;
  selectedSubscription!: Subscription;
  constructor(
    private commonService: CommonService,
    private backendService: BackendService,
    private snackbar: MatSnackBar,
    private activatedRoute: ActivatedRoute,
  ) {}
  displayedColumns: string[] = ['model', 'view', 'updt', 'crt', 'dlt'];
  itemsPerpage: number = 10;
  activepage: number = 1;
  skip: number = 0;

  page_element: FieldInterface & { page_type: string } = {
    // fValue: 10,
    itemPerPage: this.itemsPerpage,
    pageNumber: this.activepage,
    page_type: 'modal',
  };
  dataSource: {
    model: string;
    view: boolean;
    updt: boolean;
    crt: boolean;
    dlt: boolean;
    id: any;
    key:string;
  }[] = [];
  arrayOfModel: any[] = [];
  parsedArrayOfModel: {}[] = [];
  resourceId: string = '';
  updatedArray: {}[] = [];
  findMatchingObjectById(
    array: any[],
    newObject: any,
  ): { index: number; exists: boolean } {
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
  updateAccessFromArrays(
    updatedArray: any[],
    dataSource: any[],
    resourceId: string,
  ) {
    return dataSource.map((dataSourceItem) => {
      // Find matching item in updatedArray using id and _id
      const updatedItem = updatedArray.find(
        (updated) => updated._id === dataSourceItem.id,
      );

      if (updatedItem) {
        // Update 'view' if resourceId is in access.view
        if (updatedItem['access.view']?.includes(resourceId)) {
          dataSourceItem.view = true;
        }
        else{
          dataSourceItem.view = false;
        }

        // Update 'control' if resourceId is in access.control
        if (updatedItem['access.updt']?.includes(resourceId)) {
          dataSourceItem.updt = true;
        }
        else{
          dataSourceItem.updt = false;
        }

        // Update 'Create' if resourceId is in access.control
        if (updatedItem['access.crt']?.includes(resourceId)) {
          dataSourceItem.crt = true;
        }
        else{
          dataSourceItem.crt = false;
        }

        // Update 'delete' if resourceId is in access.control
        if (updatedItem['access.dlt']?.includes(resourceId)) {
          dataSourceItem.dlt = true;
        }
        else{
          dataSourceItem.dlt = false;
        }
      }

      // Return the (possibly modified) dataSource item
      console.log(dataSourceItem,'dataaa',updatedItem,resourceId)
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
    console.log(
      'update called for role table',
      this.updatedArray,
      data,
      this.dataSource,
    );
    this.updatedArray.forEach((obj: any) => {
      Object.keys(obj).forEach((key) => {
        if (key.startsWith('access.') && obj[key] === null) {
          obj[key] = [];
        }
      });
    });
    this.dataSource = this.updateAccessFromArrays(
      this.updatedArray,
      this.dataSource,
      this.resourceId,
    );
    // console.log("Returning datasource",this.dataSource);

    if (this.updatedArray.length > 0) {
      this.backendService.updateAPI(data).subscribe(
        (result: any) => {
          // console.log('response from update', result);
          this.isButtonLoading = false;
          this.getTableData();
          this.snackbar.openFromComponent(
            ToasterComponent,
            showAPIStatus(result.data, result.message, 'Update'),
          );
        },
        (err: any) => {
          this.isButtonLoading = false;
          this.snackbar.openFromComponent(
            ToasterComponent,
            showAPIStatus([], err.error.message),
          );
        },
      );
    } else if (this.updatedArray.length == 0) {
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
  updateActionValue(updatedArray: any, changedData: any, action: string): any {
    // Check if the action exists in changedData
    if (changedData.hasOwnProperty(action)) {
      // Update the action value in updatedArray
      updatedArray[action] = changedData[action];
    }

    return updatedArray;
  }
  transformObjectValuesToArray(data: any[]) {
    return data.map((item) => {
      const transformedItem = { ...item };

      for (const key in transformedItem) {
        if (
          Array.isArray(transformedItem[key]) &&
          transformedItem[key].length > 0
        ) {
          if (
            transformedItem[key].every(
              (obj: any) => obj && typeof obj === 'object' && '_id' in obj,
            )
          ) {
            // Convert the array of objects to an array of their `_id` values
            transformedItem[key] = transformedItem[key].map(
              (obj: any) => obj._id,
            );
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
          key:1,
          query: 'fType in [12,21] and state eq 0',
          _id: 1,
          skip: `listTable skip ${this.skip}`,
          limit: `listTable limit ${this.itemsPerpage}`,
        },
        paginator: 1,
      },
    };

    if (this.element?.relation?.expr)
      data.fields.listTable.query += ' and ' + this.element.relation?.expr;

    this.backendService.readv4(data).subscribe(
      (result: any) => {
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
        console.log('Logging datasource', this.dataSource, this.updatedArray,this.resourceId);
        this.dataSource = this.updateAccessFromArrays(
          this.updatedArray,
          this.dataSource,
          this.resourceId,
        );
        this.isTableLoading = false;
      },
      (error: any) => {
        this.isTableLoading = false;
        this.snackbar.openFromComponent(
          ToasterComponent,
          showAPIStatus([], error.error.message, 'Fetch'),
        );
      },
    );
  }

  onChecked(element: any, action: string) {

    if (!this.magicModeEnabled) {
      let matchedObject = this.findObjectById(this.arrayOfModel, element.id);
      matchedObject = this.extractIdsFromObject(matchedObject);
      this.parsedArrayOfModel = this.transformObjectValuesToArray(
        this.arrayOfModel,
      );
      let parsedAction = action.replace('access.', '');
      // console.log(
      //   'Element parsed action: ',
      //   this.dataSource,
      //   element,
      //   this.arrayOfModel,

      // );


      if(matchedObject?.['accessControl'] == false){
        //updating access control from dataSource
        let indexFromDataSource = this.getIndexOfArray(this.arrayOfModel, matchedObject._id)
        console.log('accessControl is false', structuredClone(matchedObject),element,indexFromDataSource)
        this.arrayOfModel[indexFromDataSource]['accessControl']  = true;
        ['access.view','access.updt','access.crt','access.dlt'].forEach((item:any)=>(this.onChecked(element,item)))
      }

      let objectAlreadyExist = this.findMatchingObjectById(
        this.updatedArray,
        element,
      );

      if (element[parsedAction] == true) {
        // Handle true condition
        if (!Array.isArray(matchedObject[action])) {
          matchedObject[action] = [];
          matchedObject[action].push(this.resourceId);
          console.log('setting resource not array',matchedObject[action],matchedObject,);

        } else {
          //to not add duplicate
          if(!matchedObject[action].includes(this.resourceId))
            matchedObject[action].push(this.resourceId);
          console.log('setting resource',matchedObject[action],matchedObject,);
        }
        if (!objectAlreadyExist.exists) {
          
          this.updatedArray.push(matchedObject);
          console.log('testing object already exists true',objectAlreadyExist,structuredClone(this.updatedArray,matchedObject));
        } else if (objectAlreadyExist.exists) {
          // console.log(
          //   'objectAlreadyExist',
          //   this.updatedArray[objectAlreadyExfilterAndToggleChildArrayist.index],
          //   matchedObject,
          //   action
          // );
          this.updatedArray[objectAlreadyExist.index] = this.updateActionValue(
            this.updatedArray[objectAlreadyExist.index],
            matchedObject,
            action,
          );
        }
      } else if (element[parsedAction] == false) {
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
        } else if (objectAlreadyExist.exists) {
          // console.log(
          //   'Updating existing object on false condition',
          //   this.updatedArray[objectAlreadyExist.index],
          //   matchedObject,
          //   action
          // );
          this.updatedArray[objectAlreadyExist.index] = this.updateActionValue(
            this.updatedArray[objectAlreadyExist.index],
            matchedObject,
            action,
          );
        }
      }

      //to set all false if view is turned off
      if(action == 'access.view' && element[parsedAction]==false){
        element['updt'] = false;
        element['dlt'] = false;
        element['crt'] = false;

        this.onChecked(element,'access.updt');
        this.onChecked(element,'access.dlt');
        this.onChecked(element,'access.crt');

      }

      //to set view to true if any other type of access is enabled
      if(action != 'access.view' && element[parsedAction]==true){
        element['view'] = true;
        this.onChecked(element,'access.view')
      }

      if(action == 'access.view' && element[parsedAction]==true){
        //to turn on view of modal dependent modal field
        let navbarFields = this.commonService.getNavbarFieldsData()
        let currentCollection = navbarFields.find(field => field._id == element.id);
        let typeCollectionKey:any;
        if(currentCollection?.dbConfig?.collectionType == true){
          typeCollectionKey = currentCollection?.key
          if (typeCollectionKey?.endsWith('s')) {
            typeCollectionKey = typeCollectionKey.slice(0, -1) + 'types'; 
          }
          else{
            typeCollectionKey = typeCollectionKey + 'types';
          }
        }
  
        let typeRoleData; //object to update type collection role if not present in role table
  
        let matchedTypeCollection = navbarFields.find(field=> field.key == typeCollectionKey)
        let matchedTypeElement = this.dataSource.find(field => field.id == matchedTypeCollection?._id)
  
        if(matchedTypeCollection){
          if(matchedTypeElement){
            // matchedTypeObject.accessControl = true;
            matchedTypeElement['view'] = true
            this.onChecked(matchedTypeElement,'access.view')          
          }
          else{
            typeRoleData = 
            {
              '_id':matchedTypeCollection?._id,
              'name': matchedTypeCollection.name,
              'accessControl': true,
              // 'access.crt': matchedTypeCollection.access.crt,
              // 'access.dlt': matchedTypeCollection.access.dlt,
              // 'access.updt': matchedTypeCollection.access.updt,
              'access.view': [...matchedTypeCollection.access.view,this.resourceId],
            }
            this.updatedArray.push(typeRoleData)
          }
          console.log('UpdatedData', typeRoleData,matchedTypeElement )
        }

        //hardcoding access view true for Functional Dependent Field (dashboard)
        if(element.key == 'dashboards' && action == 'access.view' && element[parsedAction] == true){
          let widgetDataItem = this.dataSource.find(data => data.key == 'widgets' )
          let hardcodedData:any;

          if(widgetDataItem){
            widgetDataItem['view'] = true;
            this.onChecked(widgetDataItem,'access.view')
          }
          else{
            let widgetField = navbarFields.find(field=>field.key == 'widgets')
            if(widgetField){
              hardcodedData={
               'name':widgetField?.name,
               '_id':widgetField?._id,
               'accessControl':true,
               'access.view':[...widgetField.access.view,this.resourceId]
              }
            }
            this.updatedArray.push(hardcodedData)
          }
          // if(this.dataSource.some(data=> data.key == 'widgets')){
          //   this.dataSource.find
          // }
          // else{

          // }
        }

        // let navbarFieldsMap = this.commonService.getNavbarFields()
        // let dashboardId = navbarFieldsMap['dashboards']

        // if(this.dataSource.some(data=> data.id == dashboardId)){
        //  if(action == 'access.view' && element[parsedAction] == true) {

        //  }
        // }

        // if(dashboardId){
        //   // let dashboardField = navbarFields.find(field=> field._id == dashboardId)
        // }
        // if(navbar){

        // }

      }

      console.log('Checked', this.updatedArray,objectAlreadyExist);
    }
  }

  toggleHardcodedCollection(){}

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
  extractIdsFromObject(data: any): any {
    // Create a deep copy to avoid mutating the original object
    const result = JSON.parse(JSON.stringify(data));

    // Iterate over each key in the object
    for (const key in result) {
      if (
        Array.isArray(result[key]) && // Check if the value is an array
        result[key].every((item: any) => item && typeof item === 'object') // Check if array contains objects
      ) {
        // Replace array of objects with an array of their `_id` values
        result[key] = result[key].map((item: any) => item._id);
      }
    }

    return result;
  }

  findObjectById(apiResponse: any, id: any) {
    return apiResponse.find((item: any) => item._id === id);
  }

  getIndexOfArray(data:any,id: any) {
    //return the index of the array that matches the id
    return data.findIndex((item: any) => item._id === id);
  }

  createDataSource(apiData: any[]): any[] {
    // console.log('apiData for role table', apiData);
    return apiData.map((item) => {

      if(item?.['accessControl'] == true){

        return {
        model: item.name || '', // Set the name as `model`
        view:
          item['access.view']?.some(
            (viewItem: any) => viewItem._id == this.resourceId,
          ) || false, // Check for resourceId in access.view
        updt:
          item['access.updt']?.some(
            (controlItem: any) => controlItem._id == this.resourceId,
          ) || false, // Check for resourceId in access.control
        crt:
          item['access.crt']?.some(
            (createItem: any) => createItem._id == this.resourceId,
          ) || false, // Check for resourceId in access.control
        dlt:
          item['access.dlt']?.some(
            (deleteItem: any) => deleteItem._id == this.resourceId,
          ) || false, // Check for resourceId in access.control
        id: item._id, // Default value
        key: item.key
        }
      }
      else{
        return {
        model: item.name || '', // Set the name as `model`
        view: true, // Set default value to true
        updt: true, // Set default value to true
        crt: true, // Set default value to true
        dlt: true, // Set default value to true
        id: item._id, // Default value
        key: item.key
        }
      }

    });
  }
  ngOnInit() {
    // console.log('Initializing role table');
    this.commonService.setGridInitialized(this.element.parentGridKey);
    this.activatedRoute.queryParams.subscribe((params) => {
      if (params['resourceId'] != undefined) {
        this.resourceId = params['resourceId'];
      }
    });
    this.selectedSubscription = this.commonService
      .getSelectedElement()
      .subscribe((elementKey: GridTypeInterface) => {
        console.log('This is a table card', elementKey);

        if (elementKey.key == this.element._id) {
          this.isElementSelectedInMagicMode =
            !this.isElementSelectedInMagicMode;
        } else if (elementKey.key != 'addTab') {
          this.isElementSelectedInMagicMode = false;
        }
      });
    this.groupByPaginationSubscription = this.commonService
      .getGroupbyPagination()
      .subscribe((pdata: { page: number; group: any }) => {
        // this.dataSource = [];
        this.activepage = pdata.page;
        // this.getTableData();
        this.getTableData();
        // this.dataSource=this.updateAccessFromArrays(this.updatedArray,this.dataSource, this.resourceId)
      });
    this.getTableData();
  }
}
