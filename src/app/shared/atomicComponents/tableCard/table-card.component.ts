import { Component, Input } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { GridStackOptions } from 'gridstack';
import { Subscription } from 'rxjs';
import { BackendService } from 'src/app/core/commonServices/backend.service';
import { CommonService } from 'src/app/core/commonServices/common.service';
import {
  addAffectee,
  applyAffectedv2,
  getKeysFromViewMap,
  makeGridsterPolicy,
  newGETFormat,
  showAPIStatus,
} from 'src/app/utilities/helpers';
import FieldInterface from 'src/app/utilities/interfaces/field.interface';
import GridTypeInterface from 'src/app/utilities/interfaces/gridType.interface';
import ViewMapInterface from 'src/app/utilities/interfaces/viewMap.interface';
import { ToasterComponent } from '../toaster/toaster.component';
import { MatSnackBar } from '@angular/material/snack-bar';
import { DeleteFilterModalComponent } from '../deleteFilterModal/delete-filter-modal.component';
import { MatDialog } from '@angular/material/dialog';
import { AddRecourceModalComponent } from '../addResourceModal/add-resource-modal.component';

@Component({
  selector: 'app-table-card',
  templateUrl: './table-card.component.html',
  styleUrls: ['./table-card.component.scss'],
})
export class TableCardComponent {
  @Input() element!: FieldInterface;
  @Input() parentViewMapId!: string;
  isElementSelectedInMagicMode: boolean = false;
  isMagicModeEnabled: boolean = false;
  viewMap!: any;
  viewMapId:string = ''
  limitFromViewMap:number = 15;
  resourcePerPage:number = 15;
  sortInViewMap:string = '';
  activePage: number = 1;

  tableKeys: { key: string; elementType: number }[] = [];
  fieldViewIds: string[] = [];
  fieldProjection: any = {};

  gridstackPolicy: any;

  sfgData: any = {
    sfg_type: 'list', // 'list' 'group'
  };

  tableData: { [key: string]: any } = {};
  resourceId: string = '';
  viewMapSource: string = '';
  selectedSubscription: any;

  gridstackHeaderOptions: GridStackOptions = {
    column: 60,
    cellHeight: 24,
    acceptWidgets: false,
    float: true,
  };
  applyAffecteeSubscription!: Subscription;
  pageListenerSubscription!: Subscription;
  subscription!: Subscription;
  //stores read result
  fields: FieldInterface[] | undefined;
  fieldView: any;
  data: any;
  readAPIData: any = {};
  tablefValue:any;

  constructor(
    private commonService: CommonService,
    private backendService: BackendService,
    private activatedRoute: ActivatedRoute,
    public router: Router,
    private snackBar: MatSnackBar,
    private dialog: MatDialog,
  ) {
    this.applyAffecteeSubscription = this.commonService
      .getApplyAffectee()
      .subscribe((data) => {
        console.log('Data is here of affectee', data);

        if (data && data.field) {
          applyAffectedv2(data, this.gridstackPolicy);
        }
      });
  }

  ngOnInit() {
    //we need resource ID to fetch data of table
    this.activatedRoute.queryParams.subscribe((params) => {
      if (params['resourceId'] != undefined) {
        this.resourceId = params['resourceId'];
      }

      if (this.router.url.includes('magic=true')) {
        this.isMagicModeEnabled = true;
      }
    });

    //this is a typical cta listener
    this.subscription = this.commonService
      .getCtaListener()
      .subscribe((element: FieldInterface) => {
        if(element.fieldviews_id && this.isFieldviewsIdPresent(this.viewMap, element.fieldviews_id)){
          if (element.cta) {
            if (element.cta['click']?.type == 0 && !this.isMagicModeEnabled) {
              this.ctaFunctionCaller(element);
            }
          }
        }
      });

    //this is responsible for change page in table_card
    this.pageListenerSubscription = this.commonService
      .getPageListener()
      .subscribe((page: number) => {
        if (this.element.fType == 100) {
          this.activePage = page;
          this.gridstackPolicy['header'] = structuredClone(
            this.viewMap.header,
          ) as any;

          //set paginator manually for aoo
          let fValueLength = 0;
          if (this.element.fType == 100) {
            let paginatorKeys: any = [];

            if (!!this.element.fValue) {
              fValueLength = this.element.fValue.length;
            }

            this.fields?.forEach((field: FieldInterface) => {
              if (field.fType == 11) {
                paginatorKeys.push(field.key);
              }
            });

            for (let paginator of paginatorKeys) {
              if (!!this.data[paginator]) {
                this.data[paginator] = fValueLength;
              }
            }
          }

          makeGridsterPolicy(
            this.gridstackPolicy['header'],
            this.fields,
            this.fieldView,
            this.data,
            fValueLength, //pass deviceCount here
            this.resourcePerPage, //pass items per page hardcode 50
            this.activePage, //always first page is 1 while init
          );

          this.gridstackPolicy['body'] = structuredClone(
            this.viewMap.body,
          ) as any;
          console.log('list view data...', structuredClone(this.viewMap.body));

          let data: any = {};
          //the data for aoo will be the fValue of table card
          data[this.tableKeys[0].key] = this.evaluateFValueForAOO(fValueLength);

          makeGridsterPolicy(
            this.gridstackPolicy['body'],
            this.fields,
            this.fieldView,
            data,
            150, //pass deviceCount here
            this.resourcePerPage, //pass items per page hardcode 50
            this.activePage, //always first page is 1 while init
            this.commonService,
            'list',
            {},
          );

          addAffectee(this.commonService, this.gridstackPolicy);
        }
      });

    //this selects table card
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
  }

  ngAfterViewInit() {
    //this function calls read API
    if (this.element._id) {
      //fetch saved viewMap
      this.viewMap =
        this.commonService.getOtherViewMaps()[this.element._id].view;
      this.viewMapId =
        this.commonService.getOtherViewMaps()[this.element._id]._id;
      this.viewMapSource =
        this.commonService.getOtherViewMaps()[this.element._id].source;
      this.gridstackPolicy = structuredClone(this.viewMap);
      this.callReadApi();
    }
  }

  ngOnDestroy() {
    if (this.selectedSubscription) this.selectedSubscription.unsubscribe();
    if (this.applyAffecteeSubscription)
      this.applyAffecteeSubscription.unsubscribe();
    if (this.pageListenerSubscription)
      this.pageListenerSubscription.unsubscribe();
    if (this.subscription) this.subscription.unsubscribe();
  }
  callReadApi(){
    if(this.viewMap){
      this.limitFromViewMap = this.viewMap.lmt || 15;
      this.resourcePerPage = this.limitFromViewMap;
      let sortFromViewMap = this.viewMap.srt;
      this.sortInViewMap = sortFromViewMap;
      const [
        fieldKeys,
        fieldViewIDs,
        tableKeys,
        tableViewIDs,
        tableProjection,
      ] = getKeysFromViewMap(this.viewMap, {}, [], [], [], {});

      let query: any = [];
      let projection = fieldKeys;
      let fieldviews_id: string[] = fieldViewIDs || [];

      this.tableKeys = tableKeys || [];
      this.fieldViewIds = fieldViewIDs || [];
      this.fieldProjection = projection;
      let limit = '',
        skip = '',
        sort = '';

      if (tableKeys !== undefined && tableKeys.length > 0) {
        console.log('tableKeystableKeystableKeys ', tableKeys);
        let tablekey = tableKeys.find((tablekey: any) => {
          console.log('tableKeystableKeystableKeys  ', tablekey);
          return tablekey.elementType == 0;
        });
        console.log('tableKeystableKeystableKeys  ', tablekey);
        skip = `${tablekey.key} skip ${
          (this.activePage - 1) * this.limitFromViewMap
        }`;

        //> update here to get skip, limit and sort from result of getView
        if (this.limitFromViewMap != undefined) {
          limit = `${tablekey.key} limit ${this.limitFromViewMap}`;
        } else {
          limit = '';
        }
        //skip = `${tableKeys[0]} skip 0`;
        if (sortFromViewMap != undefined) {
          sort = sortFromViewMap;
        } else {
          sort = '';
        }

        console.log('This is the newFieldFormat', structuredClone(projection));

        this.readAPIData = {
          query,
          projection,
          fieldviews_id,
          skip,
          limit,
          sort,
        };
        this.getViewData(query, projection, fieldviews_id, skip, limit, sort);
      }
    }
  }

  //calls the actual read API
  getViewData(
    query: any,
    projection: any,
    fieldviews_id: string[],
    skip: string,
    limit: string,
    sort: string,
  ) {
    let projectionTemp = projection;

    let newFieldFormat = newGETFormat(
      projectionTemp,
      query,
      this.tableKeys,
      '',
      skip,
      limit,
      sort,
    );

    const userCredentials = this.commonService.getUserCredentials();

    console.log('This is the newFieldFormat', structuredClone(newFieldFormat));

    this.tableKeys.forEach((tableKey) => {
      if (
        newFieldFormat[tableKey.key] &&
        newFieldFormat[tableKey.key]['query'].length <= 0
      ) {
        delete newFieldFormat[tableKey.key]['query'];
      }

      if (this.resourceId != '' && this.element.fType == 6) {
        if (newFieldFormat[tableKey.key]['query'] == '') {
          newFieldFormat[tableKey.key]['query'] =
            `${this.element.relation?.queryKey} eq '${this.resourceId}'`;
        } else if (newFieldFormat[tableKey.key]['query'] == undefined) {
          newFieldFormat[tableKey.key]['query'] =
            `${this.element.relation?.queryKey} eq '${this.resourceId}'`;
        } else {
          newFieldFormat[tableKey.key]['query'] =
            ` and ${this.element.relation?.queryKey} eq '${this.resourceId}'`;
        }
      } else if (this.resourceId != '' && this.element.fType == 8) {
        if (this.element.fValue == null) {
          this.element.fValue = [{ _id: '0' }];
        }

        if (newFieldFormat[tableKey.key]['query'] == '') {
          newFieldFormat[tableKey.key]['query'] =
            `${this.element.relation?.queryKey} in [${this.element.fValue.map(
              (item: any) => {
                return `'${item._id}'`;
              },
            )}]`;
        } else if (newFieldFormat[tableKey.key]['query'] == undefined) {
          newFieldFormat[tableKey.key]['query'] =
            `${this.element.relation?.queryKey} in [${this.element.fValue.map(
              (item: any) => {
                return `'${item._id}'`;
              },
            )}]`;
        } else {
          newFieldFormat[tableKey.key]['query'] =
            ` and ${this.element.relation?.queryKey} [${this.element.fValue.map(
              (item: any) => {
                return `'${item._id}'`;
              },
            )}]`;
        }
      }
    });

    if (this.tableKeys.length === 1) {
      const tableKey = this.tableKeys[0].key;
      if (!!newFieldFormat.paginator && !!newFieldFormat[tableKey]) {
        newFieldFormat.paginator = { _id: 1 };
        if (newFieldFormat[tableKey].query)
          newFieldFormat.paginator.query = newFieldFormat[tableKey].query;
        if (newFieldFormat[tableKey].search)
          newFieldFormat.paginator.search = newFieldFormat[tableKey].search;
        if (newFieldFormat[tableKey].groupBy)
          newFieldFormat.paginator.groupBy = newFieldFormat[tableKey].groupBy;
      }
    }

    const data = {
      orgs_id: userCredentials.orgId,
      users_id: userCredentials.userId,
      roles_id: userCredentials.roleId,
      fields: newFieldFormat,
      fieldViews: fieldviews_id,
      collection:
        this.element.relation?.source || this.element.dbConfig?.source,
      showHidden: false,
    };

    console.log('This is the data API CALL', data);

    this.backendService.readv4(data).subscribe(
      (result: any) => {
        //store data for pagination
        this.fields = structuredClone(result.result.fields);
        this.fieldView = structuredClone(result.result.fieldView);
        this.data = structuredClone(result.result.data);

        this.gridstackPolicy['header'] = structuredClone(
          this.viewMap.header,
        ) as any;

        //set paginator manually for aoo
        let fValueLength = 0;
        if (this.element.fType == 100) {
          let paginatorKeys: any = [];

          if (!!this.element.fValue) {
            fValueLength = this.element.fValue.length;
          }

          result.result.fields.forEach((field: FieldInterface) => {
            if (field.fType == 11) {
              paginatorKeys.push(field.key);
            }
          });

          for (let paginator of paginatorKeys) {
            if (!!result.result.data[paginator]) {
              result.result.data[paginator] = fValueLength;
            }
          }
        }

        makeGridsterPolicy(
          this.gridstackPolicy['header'],
          result.result.fields,
          result.result.fieldView,
          result.result.data,
          fValueLength, //pass deviceCount here
          this.resourcePerPage, //pass items per page hardcode 50
          this.activePage, //always first page is 1 while init
        );

        this.gridstackPolicy['body'] = structuredClone(
          this.viewMap.body,
        ) as any;
        console.log('list view data...', structuredClone(this.viewMap.body));

        //for aoo we take the parent elements data
        if (this.element.fType != 100) {
          makeGridsterPolicy(
            this.gridstackPolicy['body'],
            result.result.fields,
            result.result.fieldView,
            result.result.data,
            150, //pass deviceCount here
            this.resourcePerPage, //pass items per page hardcode 50
            this.activePage, //always first page is 1 while init
            this.commonService,
            'list',
            {},
          );
        } else {
          let data: any = {};
          //the data for aoo will be the fValue of table card
          data[this.tableKeys[0].key] = this.evaluateFValueForAOO(fValueLength);
          this.tablefValue = structuredClone(data[this.tableKeys[0].key])
          makeGridsterPolicy(
            this.gridstackPolicy['body'],
            result.result.fields,
            result.result.fieldView,
            data,
            150, //pass deviceCount here
            this.resourcePerPage, //pass items per page hardcode 50
            this.activePage, //always first page is 1 while init
            this.commonService,
            'list',
            {},
          );
          // this.populateArrayOfObjects();
        }

        addAffectee(this.commonService, this.gridstackPolicy);

        // console.log("to be added in groupby element", result);

        // this.tableKeys.forEach((tableKey) => {
        //   this.groupByElements = result.result?.data
        //     ? result.result?.data[tableKey.key]
        //     : [];
        // });
        // Object.keys(this.gridsterPolicy['body']).forEach((bd: any) => {
        //   if (!!this.gridsterPolicy['body'][bd].groupChild) {

        //     const updatedFValue = addDataToFvalue(
        //       this.gridsterPolicy['body'][bd].fValue,
        //       this.commonService,
        //       this.gridsterPolicy['body'][bd].groupChild,
        //       this.sfgData.sfg_type,
        //       this.filterObj,
        //       this.activeGroupbyPage,
        //       this.groupResourceCount,
        //     );
        //     console.log(
        //       'Updated fValue in getViewData ',
        //       updatedFValue,
        //       this.activeGroupbyPage,
        //       this.groupResourceCount,
        //     );
        //     this.gridsterPolicy['body'][bd].fValue = updatedFValue;
        //   }
        // });
      },
      (error: any) => {
        console.log('!! error from read', error);
      },
    );
  }

  //from elements fValue and activePageNumber and resourcePerPage, this function assigns fValue to Table
  evaluateFValueForAOO(fValueLength: number) {
    let startNumber = this.resourcePerPage * (this.activePage - 1) + 1;
    let endNumber = this.resourcePerPage * this.activePage;

    if (endNumber > fValueLength) {
      endNumber = fValueLength;
    }

    let returnData = [];
    for (let i = startNumber - 1; i < endNumber; i++) {
      returnData.push(this.element.fValue[i]);
    }

    return returnData;
  }

  //calls cta function
  ctaFunctionCaller(element: FieldInterface) {
    console.log("This is the cta in tablecard");
    
    if (element.cta) {
      if (element.cta['click'].detail?.url) {
        const functionName: string = element.cta['click'].detail?.url;

        switch (functionName) {
          case 'removeRelationOneToMany':
            this.removeRelationOneToMany();
            break;
          case 'removeRelationManyToMany':
            this.removeRelationManyToMany();
            break;
          case 'addRelationManyToMany':
            this.addRelationManyToMany(element);
            break;
          case 'saveArrayOfObjects':
            this.saveArrayOfObjects(element);
            break;
        }
      }
    }
  }

  //this is used to add relations in many to many
  addRelationManyToMany(element:FieldInterface){
    console.log("This is the element in tablecard",element, this.viewMap);
    
    let data:any = {};
    data['collection'] = this.element.relation?.source;
    data['type'] = 'addRelation';
    data['isFieldList'] = false;
    let keys = Object.keys(this.gridstackPolicy['body'])
    let fValueIds = this.gridstackPolicy['body'][keys[0]].fValue;

    console.log("This is the add relation many to many");
    
    data['selectedValues'] = fValueIds;
    const openDialog = this.dialog.open(AddRecourceModalComponent, {
      height: '75vh',
      width: '60vw',
      data: data,
    });

    openDialog.afterClosed().subscribe((result: any) => {
      console.log("This is the selected elements",result);
      if(result && result.length > 0){
        let updateSource = this.element.dbConfig?.source;
        let updateKey = this.element.key;
        let fValueManyToMany = this.element.fValue;
        let resultIds = [];
   
        if(!fValueManyToMany){
          fValueManyToMany = []
        }    

        for(let value of fValueManyToMany){
          resultIds.push(value['_id'])
        }

        resultIds = resultIds.concat(result)
        if(updateSource && updateKey && this.resourceId){
    
          let obj:any = {
            _id: this.resourceId
          }
          obj[updateKey] = resultIds;      
          let updateData = [obj]
    
          const userCredentials = this.commonService.getUserCredentials();
          const data = {
            orgs_id: userCredentials.orgId,
            viewMapId: this.parentViewMapId,
            users_id: userCredentials.userId,
            roles_id: userCredentials.roleId,
            action: 1,
            data: updateData,
            collection: updateSource,
          };
    
          console.log("This is the payload",data);
          
          this.backendService.updateAPI(data).subscribe(
            (result: any) => {
              // this.commonService.changePage(0);

              //give response to table again
              let data:any = []
              let keys = Object.keys(this.gridstackPolicy['body'])
              data[this.gridstackPolicy['body'][keys[0]].key] = result.data[0].data[this.element.key || '']
              console.log("This is the data now",data);
              
              // this.element.fValue = result.data[0].data[this.element.key || ''];
              makeGridsterPolicy(
                this.gridstackPolicy['body'],
                this.fields,
                this.fieldView,
                data,
                150, //pass deviceCount here
                this.resourcePerPage, //pass items per page hardcode 50
                this.activePage, //always first page is 1 while init
                this.commonService,
                'list',
                {},
              );
              addAffectee(this.commonService, this.gridstackPolicy);
              // this.getViewData(this.readAPIData.query, this.readAPIData.projection,
              //     this.readAPIData.fieldviews_id, this.readAPIData.skip, this.readAPIData.limit, 
              //     this.readAPIData.sort);

              this.snackBar.openFromComponent(
                ToasterComponent,
                showAPIStatus(
                  result.data || [{ isSuccess: true }],
                  result.message,
                  'Update',
                ),
              );
            },
            (err) => {
              this.snackBar.openFromComponent(
                ToasterComponent,
                showAPIStatus([], err.error.message),
              );
              console.log('search error: ', err);
            },
          );
        }

      }   
        
    })
  }
  
  //this calls update API in case of one to many
  removeRelationOneToMany(){

    const deleteDialog = this.dialog.open(DeleteFilterModalComponent, {
      height: '10rem',
      width: '25rem',
      data: {
        field:'removeRelation'
      },
    });


      deleteDialog.afterClosed().subscribe((result: any) => {     
        if(!!result){
          let updateSource = this.element.relation?.source;
          let updateKey = this.element.relation?.queryKey;
          let removedIds = [];

    
          //find the removed IDs
          for(let key in this.gridstackPolicy['body']){
            let element = this.gridstackPolicy['body'][key];
            if(element.elementType == 0){
              let fValue = element.fValue;
              if(fValue && Array.isArray(fValue)){
                for(let obj of fValue){
                  if(obj['check']){
                    removedIds.push(obj['_id'])
                  }
                }
              }
            }            
          }

          if(updateSource && updateKey && this.resourceId){
      
            let updateData:any = []
            for(let id of removedIds){
              let obj:any = {
                _id: id
              }
              //!HAVE TO SEND NULL HERE
              obj[updateKey] = "";
              updateData.push(obj)      
            }
      
            const userCredentials = this.commonService.getUserCredentials();
            const data = {
              orgs_id: userCredentials.orgId,
              viewMapId: "00000093",
              users_id: userCredentials.userId,
              roles_id: userCredentials.roleId,
              action: 1,
              data: updateData,
              collection: updateSource,
            };
      
            console.log("This is the payload",data);
            
            this.backendService.updateAPI(data).subscribe(
              (result: any) => {

                //call READ api again
                // this.getViewData(this.readAPIData.query, this.readAPIData.projection,
                //     this.readAPIData.fieldviews_id, this.readAPIData.skip, this.readAPIData.limit, 
                //     this.readAPIData.sort);

                //give response to table again
                let data:any = []
                let keys = Object.keys(this.gridstackPolicy['body'])
                let existingfValue = this.gridstackPolicy['body'][keys[0]].fValue;

                console.log("This is existing fValue",existingfValue);
                
                if(result.data && result.data.length > 0){
                  for(let resultData of result.data){
                    console.log("This is data",resultData);
                    
                    const findIndex = existingfValue.findIndex((value:any) => (value._id) == resultData.data._id)

                    findIndex !== -1 && existingfValue.splice(findIndex , 1)
                  }
                }
                data[this.gridstackPolicy['body'][keys[0]].key] = existingfValue;
                console.log("this is the data now",data);
                
                makeGridsterPolicy(
                  this.gridstackPolicy['body'],
                  this.fields,
                  this.fieldView,
                  data,
                  150, //pass deviceCount here
                  this.resourcePerPage, //pass items per page hardcode 50
                  this.activePage, //always first page is 1 while init
                  this.commonService,
                  'list',
                  {},
                );
                addAffectee(this.commonService, this.gridstackPolicy);

                this.snackBar.openFromComponent(
                  ToasterComponent,
                  showAPIStatus(
                    result.data || [{ isSuccess: true }],
                    result.message,
                    'Update',
                  ),
                );
              },
              (err) => {
                this.snackBar.openFromComponent(
                  ToasterComponent,
                  showAPIStatus([], err.error.message),
                );
                console.log('search error: ', err);
              },
            );
          }
        } 
      });

    
  }

  //this calls update API in case of many to many
  removeRelationManyToMany() {
    const deleteDialog = this.dialog.open(DeleteFilterModalComponent, {
      height: '10rem',
      width: '25rem',
      data: {
        field: 'removeRelation',
      },
    });
    
    deleteDialog.afterClosed().subscribe((result: any) => {     
      if(!!result){
        let updateSource = this.element.dbConfig?.source;
        let updateKey = this.element.key;
        let fValueManyToMany = this.element.fValue;
        let resultIds = [];
        let removedIds = [];
        if(!fValueManyToMany){
          fValueManyToMany = []
        }
    
        //find the removed IDs
        for(let key in this.gridstackPolicy['body']){
          let element = this.gridstackPolicy['body'][key];
          if(element.elementType == 0){
            let fValue = element.fValue;
            if(fValue && Array.isArray(fValue)){
              for(let obj of fValue){
                if(obj['check']){
                  removedIds.push(obj['_id'])
                }
              }
            }
          }            
        }
    
        for(let value of fValueManyToMany){
          if(!removedIds.includes(value['_id'])){
            resultIds.push(value['_id'])
          }
        }
    
        
        if(updateSource && updateKey && this.resourceId){
    
          let obj:any = {
            _id: this.resourceId
          }
          obj[updateKey] = resultIds;      
          let updateData = [obj]
    
          const userCredentials = this.commonService.getUserCredentials();
          const data = {
            orgs_id: userCredentials.orgId,
            viewMapId: this.parentViewMapId,
            users_id: userCredentials.userId,
            roles_id: userCredentials.roleId,
            action: 1,
            data: updateData,
            collection: updateSource,
          };
    
          console.log("This is the payload",data);
          
          this.backendService.updateAPI(data).subscribe(
            (result: any) => {
              // this.commonService.changePage(0);
              //call READ api again
              //give response to table again
              let data:any = []
              let keys = Object.keys(this.gridstackPolicy['body'])
              data[this.gridstackPolicy['body'][keys[0]].key] = result.data[0].data[this.element.key || '']
              console.log("This is the data now",data);
              // this.element.fValue = result.data[0].data[this.element.key || ''];
              makeGridsterPolicy(
                this.gridstackPolicy['body'],
                this.fields,
                this.fieldView,
                data,
                150, //pass deviceCount here
                this.resourcePerPage, //pass items per page hardcode 50
                this.activePage, //always first page is 1 while init
                this.commonService,
                'list',
                {},
              );
              addAffectee(this.commonService, this.gridstackPolicy);
              // this.getViewData(this.readAPIData.query, this.readAPIData.projection,
              //    this.readAPIData.fieldviews_id, this.readAPIData.skip, this.readAPIData.limit, 
              //    this.readAPIData.sort);
              this.snackBar.openFromComponent(
                ToasterComponent,
                showAPIStatus(
                  result.data || [{ isSuccess: true }],
                  result.message,
                  'Update',
                ),
              );
            },
            (err) => {
              this.snackBar.openFromComponent(
                ToasterComponent,
                showAPIStatus([], err.error.message),
              );
              console.log('search error: ', err);
            },
          );
        }
      } 
    });
  }


  areObjectsEqual(obj1:any, obj2:any) {
    const keys1 = Object.keys(obj1);
    const keys2 = Object.keys(obj2);
  
    // Check if the keys are the same
    if (keys1.length !== keys2.length) return false;
    for (const key of keys2) {
      if (obj1[key] != obj2[key]) return false;
    }
    return true;
  }

  //this calls update API for array of objects
  saveArrayOfObjects(element: FieldInterface){
    let keys = Object.keys(this.gridstackPolicy['body'])
    let fValue = this.gridstackPolicy['body'][keys[0]].fValue;

    let differingObjects:any = [];

    for(let key in fValue){
      if(this.tablefValue.length >= key){
        delete fValue[key]['check']
        if(!this.areObjectsEqual(fValue[key],this.tablefValue[key])){
          differingObjects.push(fValue[key])
        }
      }
    }
    // let differingObject = this.findDifferingObjectsByValues(this.tablefValue,fValue)
    console.log("These are the fValues now",differingObjects);
    
  }

  //used to navigate to the magic mode of the embedded viewMap
  openEditMode(event: any) {
    event.stopPropagation();
    this.router.navigate(['list'], {
      queryParams: {
        collection:
          this.element.relation?.source || this.element.dbConfig?.source,
        tabId: this.element._id,
        collectionId: this.viewMapSource,
        magic: true,
      },
    });
  }

  isFieldviewsIdPresent(obj:any, targetId: string) {
    // Base case: Check if the current object contains the fieldviews_id and matches the targetId
    if (obj.fieldviews_id === targetId) {
      return true;
    }
  
    // Recursive case: Iterate over the keys in the object
    for (const key in obj) {
      if (typeof obj[key] === 'object' && obj[key] !== null) {
        // Recursively check nested objects
        if (this.isFieldviewsIdPresent(obj[key], targetId)) {
          return true;
        }
      }
    }
  
    // If no match is found
    return false;
  }
}
