import { UnaryOperator } from '@angular/compiler';
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { BackendService } from 'src/app/core/commonServices/backend.service';
import { CommonService } from 'src/app/core/commonServices/common.service';

@Component({
  selector: 'app-role-table',
  templateUrl: './role-table.component.html',
  styleUrls: ['./role-table.component.scss'],
})
export class RoleTableComponent implements OnInit {
  constructor(
    private commonService: CommonService,
    private backendService: BackendService,
    private activatedRoute: ActivatedRoute
  ) {}
  displayedColumns: string[] = ['model', 'view', 'control', 'create', 'delete'];
  dataSource: {
    model: string;
    view: boolean;
    control: boolean;
    create: boolean;
    delete: boolean;
    id: any;
  }[] = [];
  arrayOfModel: {}[] = [];
  resourceId: string = '';
  updatedArray: {}[] = [];
  onChecked(element: any, action: string) {
    let matchedObject = this.findObjectById(this.arrayOfModel, element.id);
    let parsedAction = action.replace('access.', '');
    console.log(
      'lement parsed action: ' + parsedAction,
      structuredClone(element),
      structuredClone(element[parsedAction])
    );
    if (element[parsedAction] == true) {
      if (!Array.isArray(matchedObject[action])) {
        matchedObject[action] = [];
        matchedObject[action].push(this.resourceId);
        console.log('The most imp log', matchedObject);
      } else {
        matchedObject[action].push(this.resourceId);
        // console.log("The most imp log",matchedObject)
      }
      this.updatedArray.push(matchedObject);
    } else if (element[parsedAction] == false) {
      let index = matchedObject[action].indexOf(this.resourceId);
      if (index > -1) {
        matchedObject[action].splice(index, 1);
      }
      console.log('The most imp log', matchedObject);
      this.updatedArray.push(matchedObject);
    }
    //   if (matchedObject && matchedObject[action]) {
    //     // Get the key (array) based on the action (like "access.view" or "access.control")
    //     const keyArray = matchedObject[action];

    //     // Get the resourceId, which should be passed or accessed locally
    //     const resourceId = this.resourceId;  // Assuming `resourceId` is stored in the element

    //     // Convert the keyArray into an array of string IDs
    //     const idArray = keyArray.map((item:any) => item._id);
    //     // Filter the keyArray to remove the resourceId if it exists, otherwise add it
    //     // Check if the resourceId exists in the idArray
    //     const index = idArray.indexOf(resourceId);

    //     if (index > -1) {
    //       // If it exists, remove it
    //       idArray.splice(index, 1);
    //     } else {
    //       console.log("idArray: " + idArray,resourceId,keyArray)
    //         // If it does not exist, add the resourceId
    //         idArray.push(resourceId);
    //     }

    //     // Update the matchedObject with the new idArray
    //     matchedObject[action] = keyArray.filter((item:any) => idArray.includes(item._id));

    //     // Optionally, return or update the matched object or the new updated object
    //     console.log("matchedObject: ",matchedObject,idArray);
    // }
    // console.log("changedProperty: ",changedProperty)
    //   let changedProperty
    // for(let key in element){
    //   if(element.hasOwnProperty(key)){
    //     console.log("keyyy",key)
    //     if('access.'+key== action){
    //       changedProperty={key:key,value: element[key],id:element.id};
    //     }
    //   }
    // }
    // console.log("Changed property: ",changedProperty);
    // if(changedProperty){
    //   if(changedProperty.value==true){
    //     this.updatedArray.push({_id:changedProperty.id,action:[...matchedObject[action],this.resourceId]})
    //   }else if(changedProperty.value==false){
    //     matchedObject[action]
    //   }
    // }
    //   this.updatedArray.push(matchedObject)

    console.log('checked', this.updatedArray);
  }
  findObjectById(apiResponse: any, id: any) {
    return apiResponse.find((item: any) => item._id === id);
  }
  createDataSource(apiData: any[]): any[] {
    console.log('apiData for role table', apiData);
    return apiData.map((item) => ({
      model: item.name || '', // Set the name as `model`
      view:
        item['access.view']?.some(
          (viewItem: any) => viewItem._id == this.resourceId
        ) || false, // Check for resourceId in access.view
      control:
        item['access.control']?.some(
          (controlItem: any) => controlItem._id == this.resourceId
        ) || false, // Check for resourceId in access.control
      create: false, // Default value
      delete: false,
      id: item._id, // Default value
    }));
  }
  ngOnInit() {
    console.log('Initializing role table');
    this.activatedRoute.queryParams.subscribe((params) => {
      if (params['resourceId'] != undefined) {
        this.resourceId = params['resourceId'];
      }
    });
    const userCredentials = this.commonService.getUserCredentials();
    let data = {
      orgs_id: userCredentials.orgId,
      users_id: userCredentials.userId,
      roles_id: userCredentials.roleId,
      collection: 'fields',
      fields: {
        listTable: {
          name: 1,
          'access.view': 1,
          'access.control': 1,
          accessControl: 1,
          query: 'fType eq 12 and state eq 0',
          _id: 1,
          skip: 'listTable skip 0',
          limit: 'listTable limit 10',
        },
      },
    };
    this.backendService.readv4(data).subscribe((result: any) => {
      console.log('fields', result);
      this.arrayOfModel = result.result.data.listTable;
      // this.dataSource=result.data
      this.dataSource = this.createDataSource(result.result.data.listTable);
    });
  }
}
