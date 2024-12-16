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
  localToUtc,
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
import {
  EMPTY_VALUES_PER_VALUETYPE,
  REV_TYPE_ENUM,
  REV_VAL_REPRESENTATION,
  VALUE_TYPE_ENUM,
} from 'src/app/utilities/constants/constants';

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
  viewMapId: string = '';
  limitFromViewMap: number = 15;
  resourcePerPage: number = 15;
  sortInViewMap: string = '';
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
  tablefValue: any;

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

        if (data && data.field && !this.isMagicModeEnabled) {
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
        if (
          element.fieldviews_id &&
          this.isFieldviewsIdPresent(this.viewMap, element.fieldviews_id)
        ) {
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
  callReadApi() {
    if (this.viewMap) {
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
          this.tablefValue = structuredClone(data[this.tableKeys[0].key]);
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
    console.log('This is the cta in tablecard');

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
          case 'addRowsArrayOfObjects':
            this.addRowsArrayOfObjects(element);
            break;
        }
      }
    }
  }

  //this is used to add empty rows in array of objects
  addRowsArrayOfObjects(element: FieldInterface) {
    //call an update API here
    let data: any = [];
    let keys = Object.keys(this.gridstackPolicy['body']);
    let tableData = this.gridstackPolicy['body'][keys[0]].fValue;

    let insertObj: any = {};
    let columnKeys = Object.keys(this.gridstackPolicy['body'][keys[0]].childs);
    columnKeys.forEach((fieldId: string) => {
      console.log('This is the column key', fieldId);

      let valueType =
        this.gridstackPolicy['body'][keys[0]].childs[fieldId].valueType;
      let nullValue = EMPTY_VALUES_PER_VALUETYPE[valueType];
      insertObj[this.gridstackPolicy['body'][keys[0]].childs[fieldId].key] =
        nullValue;
    });

    tableData.splice(0, 0, insertObj);
    tableData.pop();
    data[this.gridstackPolicy['body'][keys[0]].key] = tableData;
    console.log('This is the data now', data);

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
  }
  //this is used to add relations in many to many
  addRelationManyToMany(element: FieldInterface) {
    console.log('This is the element in tablecard', element, this.viewMap);

    let data: any = {};
    data['collection'] = this.element.relation?.source;
    data['type'] = 'addRelation';
    data['isFieldList'] = false;
    let keys = Object.keys(this.gridstackPolicy['body']);
    let fValueIds = this.gridstackPolicy['body'][keys[0]].fValue;

    console.log('This is the add relation many to many');

    data['selectedValues'] = fValueIds;
    const openDialog = this.dialog.open(AddRecourceModalComponent, {
      height: '75vh',
      width: '60vw',
      data: data,
    });

    openDialog.afterClosed().subscribe((result: any) => {
      console.log('This is the selected elements', result);
      if (result && result.length > 0) {
        let updateSource = this.element.dbConfig?.source;
        let updateKey = this.element.key;
        let fValueManyToMany = this.element.fValue;
        let resultIds = [];

        if (!fValueManyToMany) {
          fValueManyToMany = [];
        }

        for (let value of fValueManyToMany) {
          resultIds.push(value['_id']);
        }

        resultIds = resultIds.concat(result);
        if (updateSource && updateKey && this.resourceId) {
          let obj: any = {
            _id: this.resourceId,
          };
          obj[updateKey] = resultIds;
          let updateData = [obj];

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

          console.log('This is the payload', data);

          this.backendService.updateAPI(data).subscribe(
            (result: any) => {
              // this.commonService.changePage(0);

              //give response to table again
              let data: any = [];
              let keys = Object.keys(this.gridstackPolicy['body']);
              data[this.gridstackPolicy['body'][keys[0]].key] =
                result.data[0].data[this.element.key || ''];
              console.log('This is the data now', data);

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
    });
  }

  //this calls update API in case of one to many
  removeRelationOneToMany() {
    const deleteDialog = this.dialog.open(DeleteFilterModalComponent, {
      height: '10rem',
      width: '25rem',
      data: {
        field: 'removeRelation',
      },
    });

    deleteDialog.afterClosed().subscribe((result: any) => {
      if (!!result) {
        let updateSource = this.element.relation?.source;
        let updateKey = this.element.relation?.queryKey;
        let removedIds = [];

        //find the removed IDs
        for (let key in this.gridstackPolicy['body']) {
          let element = this.gridstackPolicy['body'][key];
          if (element.elementType == 0) {
            let fValue = element.fValue;
            if (fValue && Array.isArray(fValue)) {
              for (let obj of fValue) {
                if (obj['check']) {
                  removedIds.push(obj['_id']);
                }
              }
            }
          }
        }

        if (updateSource && updateKey && this.resourceId) {
          let updateData: any = [];
          for (let id of removedIds) {
            let obj: any = {
              _id: id,
            };
            //!HAVE TO SEND NULL HERE
            obj[updateKey] = '';
            updateData.push(obj);
          }

          const userCredentials = this.commonService.getUserCredentials();
          const data = {
            orgs_id: userCredentials.orgId,
            viewMapId: '00000093',
            users_id: userCredentials.userId,
            roles_id: userCredentials.roleId,
            action: 1,
            data: updateData,
            collection: updateSource,
          };

          console.log('This is the payload', data);

          this.backendService.updateAPI(data).subscribe(
            (result: any) => {
              //call READ api again
              // this.getViewData(this.readAPIData.query, this.readAPIData.projection,
              //     this.readAPIData.fieldviews_id, this.readAPIData.skip, this.readAPIData.limit,
              //     this.readAPIData.sort);

              //give response to table again
              let data: any = [];
              let keys = Object.keys(this.gridstackPolicy['body']);
              let existingfValue = this.gridstackPolicy['body'][keys[0]].fValue;

              console.log('This is existing fValue', existingfValue);

              if (result.data && result.data.length > 0) {
                for (let resultData of result.data) {
                  console.log('This is data', resultData);

                  const findIndex = existingfValue.findIndex(
                    (value: any) => value._id == resultData.data._id,
                  );

                  findIndex !== -1 && existingfValue.splice(findIndex, 1);
                }
              }
              data[this.gridstackPolicy['body'][keys[0]].key] = existingfValue;
              console.log('this is the data now', data);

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
      if (!!result) {
        let updateSource = this.element.dbConfig?.source;
        let updateKey = this.element.key;
        let fValueManyToMany = this.element.fValue;
        let resultIds = [];
        let removedIds = [];
        if (!fValueManyToMany) {
          fValueManyToMany = [];
        }

        //find the removed IDs
        for (let key in this.gridstackPolicy['body']) {
          let element = this.gridstackPolicy['body'][key];
          if (element.elementType == 0) {
            let fValue = element.fValue;
            if (fValue && Array.isArray(fValue)) {
              for (let obj of fValue) {
                if (obj['check']) {
                  removedIds.push(obj['_id']);
                }
              }
            }
          }
        }

        for (let value of fValueManyToMany) {
          if (!removedIds.includes(value['_id'])) {
            resultIds.push(value['_id']);
          }
        }

        if (updateSource && updateKey && this.resourceId) {
          let obj: any = {
            _id: this.resourceId,
          };
          obj[updateKey] = resultIds;
          let updateData = [obj];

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

          console.log('This is the payload', data);

          this.backendService.updateAPI(data).subscribe(
            (result: any) => {
              // this.commonService.changePage(0);
              //call READ api again
              //give response to table again
              let data: any = [];
              let keys = Object.keys(this.gridstackPolicy['body']);
              data[this.gridstackPolicy['body'][keys[0]].key] =
                result.data[0].data[this.element.key || ''];
              console.log('This is the data now', data);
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

  areObjectsEqual(obj1: any, obj2: any) {
    const keys1 = Object.keys(obj1);
    const keys2 = Object.keys(obj2);
    let differences: any = {};
    // Check if the keys are the same
    if (keys1.length !== keys2.length) {
      // Add all obj1 keys and values to differences
      for (const key of keys1) {
        differences[key] = obj1[key];
      }
    }

    // Compare keys and values between obj1 and obj2
    for (const key of keys1) {
      if (!Array.isArray(obj1[key]) && obj1[key] !== obj2[key]) {
        differences[key] = obj1[key]; // Value is different, add to differences
      } else if (Array.isArray(obj1[key])) {
        if (
          obj1[key].length !== obj2[key].length ||
          obj1[key].sort().toString() !== obj2[key].sort().toString()
        ) {
          differences[key] = obj1[key]; // Arrays are different, add to differences
        }
      }
    }

    if (Object.keys(differences).length > 0) {
      differences['idx'] = obj1['idx'];
    }

    return differences;
  }

  //this calls update API for array of objects
  saveArrayOfObjects(element: FieldInterface) {
    let keys = Object.keys(this.gridstackPolicy['body']);
    let fValue = this.gridstackPolicy['body'][keys[0]].fValue;

    let differingObjects: any = [];

    for (let key in fValue) {
      if (this.tablefValue.length >= key) {
        delete fValue[key]['check'];
        let unequalObjects = this.areObjectsEqual(
          fValue[key],
          this.tablefValue[key],
        );
        if (Object.keys(unequalObjects).length > 0) {
          differingObjects.push(unequalObjects);
        }
      }
    }
    // let differingObject = this.findDifferingObjectsByValues(this.tablefValue,fValue)
    console.log('These are the fValues now', differingObjects);
    this.onSubmit(differingObjects);
  }

  //handles validation and calls update API
  onSubmit(fValue: any) {
    let keys = Object.keys(this.gridstackPolicy['body']);
    let policy = this.gridstackPolicy['body'][keys[0]].childs;
    let errorMsg = '';

    for (let row of fValue) {
      console.log('This is the row', row);

      for (let item in row) {
        console.log('This is the currKey', item);

        if (row[item] != undefined) {
          for (const policyKey in policy) {
            if (policy[policyKey].key === item) {
              const policyItem = policy[policyKey];
              if (policyItem.valueType != undefined) {
                let inputValue = row[item];
                if (
                  (VALUE_TYPE_ENUM[policyItem.valueType] == 'integer' ||
                    VALUE_TYPE_ENUM[policyItem.valueType] == 'float') &&
                  inputValue.length == 0
                ) {
                  // console.log('Inside int null case');
                  // item[currKey] = null;
                  this.snackBar.openFromComponent(
                    ToasterComponent,
                    showAPIStatus(
                      [],
                      `${policyItem?.name} cannot be empty`,
                      'Update',
                    ),
                  );
                  return;
                }
                if (
                  VALUE_TYPE_ENUM[policyItem.valueType] == 'integer' &&
                  inputValue.length > 0
                ) {
                  if (
                    policyItem.fType == REV_TYPE_ENUM['DATETIME'] ||
                    policyItem.fType == REV_TYPE_ENUM['DATE'] ||
                    policyItem.fType == REV_TYPE_ENUM['TIME']
                  ) {
                    //checking datetime format
                    if (
                      policyItem[1240].valRepresentation ==
                      REV_VAL_REPRESENTATION['DATE_TIME_PICKER']
                    ) {
                      const dateTimeRegex =
                        /^(0[1-9]|[12]\d|3[01])\/(0[1-9]|1[0-2])\/\d{4}, (0[1-9]|1[0-2]):[0-5]\d:[0-5]\d ([Aa][Mm]|[Pp][Mm])$/;

                      // Validate the format first using regex
                      //&& inputValue.length !== 23  //! condition not met yet so keeping
                      if (!dateTimeRegex.test(inputValue)) {
                        console.log('not passed regex');
                        // console.error('Invalid format: should be DD/MM/YYYY, HH:MM:SS AM/PM');
                        errorMsg = `${policyItem.name}: Invalid format`;
                      } else {
                        // Ensure the input has both date and time parts
                        const [datePart, timePartWithPeriod] =
                          inputValue.split(', '); // Split by comma and space
                        if (!datePart || !timePartWithPeriod) {
                          // console.error('Invalid input format: missing date or time part');
                          errorMsg = `${policyItem.name}: Invalid format`;
                        }

                        const [day, month, year] = datePart.split('/'); // Keep these as strings for now
                        const [timePart, period] =
                          timePartWithPeriod.split(' '); // Split time and period (AM/PM)
                        const [hours, minutes, seconds] = timePart.split(':'); // Keep these as strings for now

                        // Ensure all parts are present
                        if (
                          !day ||
                          !month ||
                          !year ||
                          !hours ||
                          !minutes ||
                          !seconds ||
                          !period
                        ) {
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
                        const isLeapYear = (year: number) =>
                          (year % 4 === 0 && year % 100 !== 0) ||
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
                        if (
                          period.toLowerCase() !== 'am' &&
                          period.toLowerCase() !== 'pm'
                        ) {
                          // console.error('Invalid period: must be AM or PM');
                          errorMsg = `${policyItem.name}: Invalid Time`;
                        }

                        // Convert to 24-hour format based on AM/PM
                        let hours24 = hoursNum;
                        if (period.toLowerCase() === 'pm' && hoursNum < 12) {
                          hours24 += 12;
                        } else if (
                          period.toLowerCase() === 'am' &&
                          hoursNum === 12
                        ) {
                          hours24 = 0; // Midnight case
                        }

                        // If all validations pass, create the Date object
                        let newDate = new Date(
                          yearNum,
                          monthNum - 1,
                          dayNum,
                          hours24,
                          minutesNum,
                          secondsNum,
                        );

                        // Convert the date to UTC or use as needed
                        inputValue = localToUtc(newDate);
                      }
                      if (inputValue === undefined || inputValue === null)
                        errorMsg = `${policyItem.name}: Invalid Date and Time`;
                    } else if (
                      policyItem[1240].valRepresentation ==
                      REV_VAL_REPRESENTATION['DATE_PICKER']
                    ) {
                      // //console.log(
                      //   'in validation of Date',
                      //   policyItem[1240].valRepresentation,
                      // );
                      const dateRegex =
                        /^(0[1-9]|[12]\d|3[01])\/(0[1-9]|1[0-2])\/\d{4}$/;
                      // &&
                      // inputValue.length !== 10  //! reverify
                      if (!dateRegex.test(inputValue)) {
                        errorMsg = `${policyItem.name}: Invalid format`;
                      } else {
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
                        const isLeapYear = (year: number) =>
                          (year % 4 === 0 && year % 100 !== 0) ||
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
                    } else if (
                      policyItem[1240].valRepresentation ==
                      REV_VAL_REPRESENTATION['TIME_PICKER']
                    ) {
                      console.log(
                        'in validation of Time',
                        policyItem[1240].valRepresentation,
                      );

                      const timeRegex =
                        /^(0[0-9]|1[0-2]):([0-5][0-9]):([0-5][0-9]) ([Aa][Mm]|[Pp][Mm])$/;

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
                      if (
                        isNaN(hoursNum) ||
                        isNaN(minutesNum) ||
                        isNaN(secondsNum)
                      ) {
                        errorMsg = `${policyItem.name}: Invalid Time`;
                      }

                      // Apply AM/PM conversion to 24-hour format
                      let adjustedHours = hoursNum;

                      if (period.toUpperCase() === 'PM' && hoursNum !== 12) {
                        adjustedHours = hoursNum + 12; // Convert PM hours to 24-hour format
                      } else if (
                        period.toUpperCase() == 'AM' &&
                        hoursNum === 12
                      ) {
                        adjustedHours = 0; // Midnight case (12 AM)
                      }

                      // If all validations pass, convert the time into seconds
                      if (!errorMsg) {
                        inputValue =
                          adjustedHours * 3600 + minutesNum * 60 + secondsNum;

                        // Use the validated time as needed
                        console.log(
                          inputValue,
                          'successfully changed and saved',
                        );
                      } else {
                        console.error(errorMsg);
                      }
                    }
                    if (
                      policyItem[1240].valRepresentation ==
                        REV_VAL_REPRESENTATION['DATE_TIME_PICKER'] ||
                      policyItem[1240].valRepresentation ==
                        REV_VAL_REPRESENTATION['DATE_PICKER']
                    ) {
                      inputValue = this.utcToEpoch(inputValue);
                    }
                    if (!(errorMsg.length > 0)) {
                      row[item] = inputValue;
                    }
                  }
                  if (!this.isNumeric(inputValue)) {
                    if (!Number.isNaN(inputValue))
                      if (policyItem.fType != 5)
                        if (
                          inputValue.includes('.') ||
                          !this.isNumeric(inputValue)
                        ) {
                          console.log('enetered interror', inputValue);
                          if (errorMsg.length > 0) {
                            errorMsg += `, ${policyItem.name} , should be an integer`;
                          } else {
                            errorMsg += `${policyItem.name} should be an integer`;
                          }
                        }
                    // this.throwError(`not a number ${policyItem.label}`);
                  } else {
                    row[item] = parseInt(row[item]);
                  }
                } else if (
                  VALUE_TYPE_ENUM[policyItem.valueType] == 'float' &&
                  inputValue !== null &&
                  inputValue?.length > 0
                ) {
                  console.log('Float value is detected');
                  if (this.isNumeric(inputValue)) {
                    row[item] = parseFloat(inputValue);
                    console.log('Now parsing to float');
                  }
                  if (Number.isInteger(parseFloat(inputValue))) {
                    //this was commented for some reason
                    row[item] = parseFloat(row[item]);
                    console.log('converting to float', typeof row[item]);
                  } else if (
                    typeof inputValue == 'boolean' ||
                    typeof inputValue == 'string'
                  ) {
                    console.log(
                      'entered value is a string/boolean',
                      typeof +inputValue,
                    );
                    if (typeof inputValue == 'string') {
                      if (!isNaN(+inputValue)) {
                        row[item] = +inputValue;
                      } else {
                        if (!inputValue.includes('.')) {
                          console.log('invalidfloat');
                        }
                        if (errorMsg.length > 0) {
                          errorMsg += `, ${policyItem.name} should be a float`;
                        } else {
                          errorMsg += `${policyItem.name} should be a float`;
                        }
                      }
                    } else {
                      if (errorMsg.length > 0) {
                        errorMsg += `, ${policyItem.name} should be a float`;
                      } else {
                        errorMsg += `${policyItem.name} should be a float`;
                      }
                    }
                  }
                } else if (
                  VALUE_TYPE_ENUM[policyItem.valueType] == 'boolean' &&
                  inputValue !== null &&
                  inputValue.length > 0
                ) {
                  //console.log('in validation of boolean', typeof inputValue);
                  if (inputValue !== 'true' && inputValue !== 'false') {
                    if (errorMsg.length > 0) {
                      errorMsg += `, ${policyItem.name} should be a boolean`;
                    } else {
                      errorMsg += `${policyItem.name} should be a boolean`;
                    }
                  }
                } else if (
                  VALUE_TYPE_ENUM[policyItem.valueType] == 'string' &&
                  inputValue?.length > 0
                ) {
                  console.log('in validation of string');
                  row[item] = inputValue;
                }
                console.log('matching value type...', errorMsg);

                if (errorMsg && errorMsg.length > 0) {
                  this.throwError(errorMsg);
                  return;
                }
              }
            }
          }
        }
      }
    }

    if (fValue.length > 0 && !this.isMagicModeEnabled && !errorMsg) {
      console.log('Call update API', fValue);
    } else {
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
  }

  throwError(message: string) {
    this.snackBar.openFromComponent(
      ToasterComponent,
      showAPIStatus([], message),
    );
  }

  utcToEpoch(datestring: Date) {
    const date = new Date(datestring);
    return Math.floor(date.getTime() / 1000);
  }

  isNumeric(str: string) {
    // Regular expression to check if the string contains only digits
    const regex = /^\d+$/;
    return regex.test(str);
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

  isFieldviewsIdPresent(obj: any, targetId: string) {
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
