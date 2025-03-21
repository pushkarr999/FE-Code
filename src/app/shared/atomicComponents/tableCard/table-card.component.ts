import { Component, Input } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { GridStackOptions } from 'gridstack';
import { Subscription, filter } from 'rxjs';
import { BackendService } from 'src/app/core/commonServices/backend.service';
import { CommonService } from 'src/app/core/commonServices/common.service';
import {
  addAffectee,
  applyAffectedv2,
  findObjectByKey,
  getKeysFromViewMap,
  isPresent,
  localToUtc,
  makeGridsterPolicy,
  newGETFormat,
  returnAPIStatus,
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
import { Location } from '@angular/common';

@Component({
  selector: 'app-table-card',
  templateUrl: './table-card.component.html',
  styleUrls: ['./table-card.component.scss'],
})
export class TableCardComponent {
  @Input() element!: FieldInterface;
  @Input() parentViewMapId!: string;
  @Input() viewMapType!: string;
  isElementSelectedInMagicMode: boolean = false;
  tableCardLoading: boolean = false;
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

  gridstackBodyOptions: GridStackOptions = {
    cellHeight: 24,
  };

  gridstackHeaderOptions: GridStackOptions = {
    column: 60,
    cellHeight: 24,
    acceptWidgets: false,
    float: true,
  };
  applyAffecteeSubscription!: Subscription;
  pageListenerSubscription!: Subscription;
  subscription!: Subscription;
  activatedRouteSubscription!: Subscription;
  //stores read result
  fields: FieldInterface[] | undefined;
  fieldView: any;
  data: any;
  readAPIData: any = {};
  tablefValue: any;
  resourceType: string = '';
  collectionId: string = '';
  m2mRows: any = [];
  oldM2mRows: any = [];
  m2mIds: string[] = [];
  originalFValue: Array<any> = [];

  constructor(
    private commonService: CommonService,
    private backendService: BackendService,
    private activatedRoute: ActivatedRoute,
    public router: Router,
    private snackBar: MatSnackBar,
    private dialog: MatDialog,
    private location: Location,
  ) {
    this.applyAffecteeSubscription = this.commonService
      .getApplyAffectee()
      .subscribe((data) => {
        if (data && data.field && !this.isMagicModeEnabled) {
          console.log('Data is here of affectee', data);

          applyAffectedv2(
            data,
            this.gridstackPolicy,
            commonService,
            false,
            true,
          );
        }
      });
  }

  ngOnInit() {
    this.commonService.setGridInitialized(this.element.parentGridKey);
    //we need resource ID to fetch data of table
    this.activatedRouteSubscription = this.activatedRoute.queryParams.subscribe(
      (params) => {
        if (params['resourceId'] != undefined) {
          this.resourceId = params['resourceId'];
        }

        if (params['collectionId'] != undefined) {
          this.collectionId = params['collectionId'];
        }
        if (
          this.router.url.includes('magic=true') &&
          this.commonService.getMagicModeAccess() == true
        ) {
          this.isMagicModeEnabled = true;
        } else {
          this.isMagicModeEnabled = false;
        }
      },
    );

    //this is a typical cta listener
    this.subscription = this.commonService
      .getCtaListener()
      .subscribe((element: FieldInterface) => {
        if (
          element.fieldviews_id &&
          this.isFieldviewsIdPresent(this.viewMap.view, element.fieldviews_id)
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
      .pipe(
        filter((page: any) => typeof page !== 'object'), // Filter only if detail page change is called
      )
      .subscribe((page: any) => {
        this.activePage = page;
        this.callReadApi();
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
      console.log(
        'THIS IS THE OTHER VIEWMAP',
        this.commonService.getOtherViewMaps(),
        this.element,
      );

      this.viewMap = this.commonService.getOtherViewMaps()[this.element._id];
      this.viewMapId =
        this.commonService.getOtherViewMaps()[this.element._id]._id;
      this.viewMapSource =
        this.commonService.getOtherViewMaps()[this.element._id].source;
      this.gridstackPolicy = structuredClone(this.viewMap.view);
      this.originalFValue = structuredClone(this.element.fValue);
      this.callReadApi();
    }
  }

  ngOnDestroy() {
    if (this.activatedRouteSubscription)
      this.activatedRouteSubscription.unsubscribe();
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
      ] = getKeysFromViewMap(this.viewMap.view, {}, [], [], [], {});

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
        let tablekey = tableKeys.find((tablekey: any) => {
          return tablekey.elementType == 0;
        });

        let skipNum = (this.activePage - 1) * this.limitFromViewMap;
        if (skipNum < 0) {
          skipNum = 0;
        }
        skip = `${tablekey.key} skip ${skipNum}`;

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

  callFetchApi() {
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
      ] = getKeysFromViewMap(this.viewMap.view, {}, [], [], [], {});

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
        let tablekey = tableKeys.find((tablekey: any) => {
          return tablekey.elementType == 0;
        });

        let skipNum = (this.activePage - 1) * this.limitFromViewMap;
        if (skipNum < 0) {
          skipNum = 0;
        }
        skip = `${tablekey.key} skip ${skipNum}`;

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
        this.getViewData(
          query,
          projection,
          fieldviews_id,
          skip,
          limit,
          sort,
          true,
        );
      }
    }
  }

  fetchData() {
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
      ] = getKeysFromViewMap(this.viewMap.view, {}, [], [], [], {});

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
        let tablekey = tableKeys.find((tablekey: any) => {
          return tablekey.elementType == 0;
        });

        let skipNum = (this.activePage - 1) * this.limitFromViewMap;
        if (skipNum < 0) {
          skipNum = 0;
        }
        skip = `${tablekey.key} skip ${skipNum}`;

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
    conditionSource?: boolean,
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

      //for one to many
      if (this.resourceId != '' && this.element.fType == 6) {
        if (this.element.fValue == null) {
          this.element.fValue = [];
        }

        if (newFieldFormat[tableKey.key]['query'] == '') {
          newFieldFormat[tableKey.key]['query'] = `${this.element.relation?.localKey
            } in [${this.element.fValue.map((item: any) => {
              return `'${item?._id}'`;
            })}]`;
        } else if (newFieldFormat[tableKey.key]['query'] == undefined) {
          newFieldFormat[tableKey.key]['query'] = `${this.element.relation?.localKey
            } in [${this.element.fValue.map((item: any) => {
              return `'${item?._id}'`;
            })}]`;
        } else {
          newFieldFormat[tableKey.key]['query'] = ` and ${this.element.relation?.localKey
            } in [${this.element.fValue.map((item: any) => {
              return `'${item?._id}'`;
            })}]`;
        }
      }
      //for many to many
      else if (this.resourceId != '' && this.element.fType == 8) {
        if (this.element.fValue == null) {
          this.element.fValue = [];
        }

        if (newFieldFormat[tableKey.key]['query'] == '') {
          newFieldFormat[tableKey.key]['query'] = `${this.element.relation?.queryKey
            } in [${this.element.fValue.map((item: any) => {
              return `'${item?._id}'`;
            })}]`;
        } else if (newFieldFormat[tableKey.key]['query'] == undefined) {
          newFieldFormat[tableKey.key]['query'] = `${this.element.relation?.queryKey
            } in [${this.element.fValue.map((item: any) => {
              return `'${item?._id}'`;
            })}]`;
        } else {
          newFieldFormat[tableKey.key]['query'] = ` and ${this.element.relation?.queryKey
            } [${this.element.fValue.map((item: any) => {
              return `'${item?._id}'`;
            })}]`;
        }
      }
      //for aoo
      else if (this.resourceId != '' && this.element.fType == 19) {
        if (this.element.fValue == null) {
          this.element.fValue = [];
        }

        if (newFieldFormat[tableKey.key]['query'] == '') {
          newFieldFormat[tableKey.key]['query'] = `_id eq '${this.resourceId
            }' and ${this.element.key}.idx in [${this.element.fValue.map(
              (item: any) => {
                return `${item.idx}`;
              },
            )}]`;
        } else if (newFieldFormat[tableKey.key]['query'] == undefined) {
          newFieldFormat[tableKey.key]['query'] = `_id eq '${this.resourceId
            }' and ${this.element.key}.idx in [${this.element.fValue.map(
              (item: any) => {
                return `${item.idx}`;
              },
            )}]`;
        } else {
          newFieldFormat[tableKey.key]['query'] = ` and _id eq '${this.resourceId
            }' and ${this.element.key}.idx in [${this.element.fValue.map(
              (item: any) => {
                return `${item.idx}`;
              },
            )}]`;
        }
      }
    });

    if (this.tableKeys.length === 1) {
      const tableKey = this.tableKeys[0].key;
      //change key of table if array of object
      // if (this.element.fType == 19) {
      //   let query = structuredClone(newFieldFormat[tableKey]);
      //   if (this.element.key) {
      //     newFieldFormat[this.element.key] = query;
      //     newFieldFormat[tableKey] = 1;
      //   }
      // }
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

    let data: any = {
      orgs_id: userCredentials.orgId,
      users_id: userCredentials.userId,
      roles_id: userCredentials.roleId,
      fields: newFieldFormat,
      fieldViews: fieldviews_id,
      collection:
        this.element.relation?.source || this.element.dbConfig?.source,
      showHidden: false,
    };

    if (conditionSource == true) {
      let readSource = this.element.readSource;
      if (readSource == 0) {
        data['conditionSource'] = 'getSource eq 0';
      } else {
        data['conditionSource'] = 'getSource eq 1';
      }
    }
    if (this.element.fType == 8) {
      const modalFieldData = this.commonService.getNavbarFieldsData();
      const relatedModal = modalFieldData.find((field: FieldInterface) => {
        return field.key == this.element.relation?.source;
      });
      if (relatedModal && relatedModal.recordType == 1) {
        const tableKey = this.tableKeys[0].key;
        if (isPresent(this.resourceId) && this.resourceId == '') {
          newFieldFormat[tableKey].query = newFieldFormat[tableKey].query || ""
        }
        else if (newFieldFormat[tableKey].query) {
          newFieldFormat[tableKey].query = "id eq '" + this.resourceId + "'";
        } else newFieldFormat[tableKey].query = "id eq '" + this.resourceId + "'";
      }
    }

    console.log('This is the data API CALL', data);

    this.tableCardLoading = true;
    this.backendService.readv4(data).subscribe(
      (result: any) => {
        for (let field of result.result.fields) {
          if (field.key.includes('textTitle')) {
            field.name = this.element.name;
          }
        }
        //store data for pagination
        this.fields = structuredClone(result.result.fields);
        this.fieldView = structuredClone(result.result.fieldView);
        this.data = structuredClone(result.result.data);
        let editModeToggle = {};
        let headerKeys = Object.keys(this.gridstackPolicy['header']);
        let paginatorValue;
        headerKeys.forEach((headerKey: string) => {
          //add one to paginator
          console.log(
            'THIS IS THE KEYS',
            structuredClone(
              this.gridstackPolicy['header'][headerKey]['1240']
                ?.valRepresentation,
            ),
          );

          if (
            this.gridstackPolicy['header'][headerKey].key.includes('toggle') ||
            this.gridstackPolicy['header'][headerKey]['1240']
              ?.valRepresentation == 19
          ) {
            let fValue = structuredClone(
              this.gridstackPolicy['header'][headerKey]?.fValue,
            );
            console.log(
              'THIS IS THE KEYS IF',
              structuredClone(this.gridstackPolicy['header'][headerKey]),
            );
            if (fValue == undefined || fValue == null) {
              fValue = false;
            }
            editModeToggle = this.gridstackPolicy['header'][headerKey];
            this.data[this.gridstackPolicy['header'][headerKey].key] = fValue;
          }
        });
        //append data to table if aoo is present
        if (this.element.fType == 19) {
          if (this.element.key && this.tableKeys.length == 1 && this.data) {
            this.tablefValue = structuredClone(this.data[this.element.key]);
          }
        }
        console.log('this.data[this.element.key] ', this.data);
        if (
          this.tableKeys?.length == 1 &&
          this.data &&
          this.data[this.tableKeys[0].key]
        ) {
          this.m2mRows = this.data[this.tableKeys[0].key];
          this.m2mRows.forEach((row: any) => {
            this.m2mIds.push(row._id);
          });
          // this.oldM2mRows = structuredClone(this.m2mRows);
        }
        this.gridstackPolicy['header'] = structuredClone(
          this.viewMap.view.header,
        ) as any;

        //set paginator manually for aoo
        let fValueLength = 0;

        makeGridsterPolicy(
          this.gridstackPolicy['header'],
          result.result.fields,
          result.result.fieldView,
          this.data,
          fValueLength, //pass deviceCount here
          this.resourcePerPage, //pass items per page hardcode 50
          this.activePage, //always first page is 1 while init
        );

        this.gridstackPolicy['body'] = structuredClone(
          this.viewMap.view.body,
        ) as any;
        console.log(
          'list view data...',
          structuredClone(this.viewMap.view.body),
        );

        //for aoo we take the parent elements data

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

        addAffectee(this.commonService, this.gridstackPolicy);

        this.tableCardLoading = false;

        //this logic sets readVisulization as default valRepresentation on load
        let bodyKeys = Object.keys(this.gridstackPolicy['body']);
        if (bodyKeys.length > 0) {
          let bodyPolicy = this.gridstackPolicy['body'][bodyKeys[0]];
          let columnKeys = Object.keys(bodyPolicy.childs);
          columnKeys.forEach((columnKey: string) => {
            let columnPolicy = bodyPolicy.childs[columnKey];
            if (columnPolicy.edit.isEditable && columnPolicy.key != 'check') {
              let readRepresentation =
                columnPolicy['1240'].readRepresentation || 0;

              columnPolicy['1240'].valRepresentation = readRepresentation;
            }
          });
        }
        const tableField = findObjectByKey(
          this.gridstackPolicy['body'],
          this.tableKeys[0].key,
        );

        if (this.gridstackPolicy['body'][tableField._id])
          this.oldM2mRows = structuredClone(
            this.gridstackPolicy['body'][tableField._id]['1240']['fValue'],
          );

        if (Object.keys(editModeToggle).length > 0)
          this.editModeToggle(editModeToggle);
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
        this.tableCardLoading = false;
        console.log('!! error from read', error);
      },
    );
  }

  //calls cta function
  ctaFunctionCaller(element: FieldInterface) {
    console.log('This is the cta in tablecard', element);

    if (element.cta) {
      if (element.cta['click'].detail?.url) {
        const functionName: string = element.cta['click'].detail?.url;

        switch (functionName) {
          case 'editModeToggle':
            this.editModeToggle(element);
            break;
          case 'removeRelationOneToMany':
            this.removeRelationOneToMany();
            break;
          case 'removeRelationManyToMany':
            this.removeRelationManyToMany();
            break;
          case 'addRelationManyToMany':
            this.addRelationManyToMany(element);
            break;
          case 'addRelationManyToManyDeviceTypes':
            this.addRelationManyToManyDeviceTypes(element);
            break;
          case 'saveArrayOfObjects':
            this.saveArrayOfObjects(element);
            break;
          case 'addRowsArrayOfObjects':
            this.addRowsArrayOfObjects(element);
            break;
          case 'deleteRowsArrayOfObjects':
            this.deleteRowsArrayOfObjects();
            break;
          case 'saveM2M':
            this.saveM2M(element);
            break;
          case 'fetchData':
            this.callFetchApi();
            break;
          case 'refreshDataTable':
            this.callReadApi();
            break;
        }
      }
    }
  }

  updateResource() {
    const userCredentials = this.commonService.getUserCredentials();

    const resourceData = {
      _id: this.resourceId,
      [this.element.key + '']: this.originalFValue.map(
        (orgFValue) => orgFValue._id,
      ),
    };
    let updateData = {
      orgs_id: userCredentials.orgId,
      users_id: userCredentials.userId,
      roles_id: userCredentials.roleId,
      data: [resourceData],
      collection: 'devicetypes',
      viewMapId: [this.viewMapId.substring(0, 8), this.parentViewMapId],
      action: 1,
    };
    this.backendService.updateAPI(updateData).subscribe(
      (result) => {
        this.tableCardLoading = false;
        console.log('Update resource result ', result);
        if (result.data) {
          for (let d of result.data) {
            if (d && d['data'] && d['data']['dataPoints']) {
              this.originalFValue = d['data']['dataPoints'] as Array<any>;
              this.element.fValue = this.originalFValue;
            }
          }
        }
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
        this.tableCardLoading = false;
        this.snackBar.openFromComponent(
          ToasterComponent,
          showAPIStatus([], err.error.message, 'Update'),
        );
      },
    );
  }

  //this is used to add empty rows in array of objects
  addRowsArrayOfObjects(element: FieldInterface) {
    //call an update API here
    const userCredentials = this.commonService.getUserCredentials();
    let updateData: any = [];
    if (this.element.key) {
      updateData[0] = {};
      updateData[0][this.element.key] = [{}];
      updateData[0]['_id'] = this.resourceId;
    }

    //!CHANGE TO ALL TYPE 12 FIELDS
    let typeId = this.isCollectionOfType();

    const apiData: any = {
      orgs_id: userCredentials.orgId,
      viewMapId: [this.parentViewMapId, this.viewMapId],
      users_id: userCredentials.userId,
      roles_id: userCredentials.roleId,
      action: 1,
      operation: 2,
      data: updateData,
      collection: this.element.dbConfig?.source,
    };

    if (typeId.length > 0 && this.element.dbConfig?.source != 'workflows') {
      let resourceType = this.commonService.getResourceType();

      if (resourceType && resourceType.length > 0) {
        apiData['typeId'] = resourceType;
      }
    }

    this.backendService.updateAPI(apiData).subscribe(
      (result) => {
        let apiResponse = returnAPIStatus(result.data);
        if (apiResponse.success) {
          let data: any = [];
          let keys = Object.keys(this.gridstackPolicy['body']);
          let tableData = this.gridstackPolicy['body'][keys[0]].fValue;
          let insertObj: any = {};
          let columnKeys = Object.keys(
            this.gridstackPolicy['body'][keys[0]].childs,
          );

          columnKeys.forEach((fieldId: string) => {
            let valueType =
              this.gridstackPolicy['body'][keys[0]].childs[fieldId].valueType;
            let nullValue = EMPTY_VALUES_PER_VALUETYPE[valueType];
            insertObj[
              this.gridstackPolicy['body'][keys[0]].childs[fieldId].key
            ] = nullValue;
          });

          let resultData =
            result.data[0].data[this.gridstackPolicy['body'][keys[0]].key];

          const max = resultData.reduce(
            (prev: any, current: any) =>
              prev.idx > current.idx ? prev : current,
            0,
          );

          insertObj['idx'] = max.idx;

          if (tableData != null && tableData.length > 0) {
            tableData.splice(0, 0, insertObj);
          } else {
            tableData = [insertObj];
          }
          if (tableData.length > this.resourcePerPage) {
            tableData.pop();
          }

          //add 1 to paginator
          let headerKeys = Object.keys(this.gridstackPolicy['header']);
          let paginatorValue;
          let editModeToggleObject = {};
          headerKeys.forEach((headerKey: string) => {
            //add one to paginator
            if (this.gridstackPolicy['header'][headerKey].fType == 20) {
              if (
                this.gridstackPolicy['header'][headerKey].fValue != undefined
              ) {
                this.gridstackPolicy['header'][headerKey].fValue += 1;
                paginatorValue =
                  this.gridstackPolicy['header'][headerKey].fValue;
              } else {
                this.gridstackPolicy['header'][headerKey].fValue = 1;
                paginatorValue = 1;
              }
              data[this.gridstackPolicy['header'][headerKey].key] =
                paginatorValue;
            }

            if (
              this.gridstackPolicy['header'][headerKey].key.includes(
                'toggle',
              ) ||
              this.gridstackPolicy['header'][headerKey]['1240']
                ?.valRepresentation == 19
            ) {
              const fValue = structuredClone(
                this.gridstackPolicy['header'][headerKey].fValue,
              );
              data[this.gridstackPolicy['header'][headerKey].key] = fValue;
              editModeToggleObject = this.gridstackPolicy['header'][headerKey];
            }
          });

          data[this.gridstackPolicy['body'][keys[0]].key] = tableData;
          this.tablefValue = structuredClone(tableData);
          console.log('This is the data now', data);
          makeGridsterPolicy(
            this.gridstackPolicy['header'],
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

          if (Object.keys(editModeToggleObject).length > 0) {
            this.editModeToggle(editModeToggleObject);
          }
          this.snackBar.openFromComponent(
            ToasterComponent,
            showAPIStatus(
              result.data || [{ isSuccess: true }],
              result.message,
              'Update',
            ),
          );
        } else {
          this.snackBar.openFromComponent(
            ToasterComponent,
            showAPIStatus(
              [],
              result.data[apiResponse.failedIndex || 0].message,
            ),
          );
        }
      },
      (error: any) => {
        this.snackBar.openFromComponent(
          ToasterComponent,
          showAPIStatus([], error.error.message),
        );
      },
    );
  }

  saveM2M(element: FieldInterface): void {
    const tableField = findObjectByKey(
      this.gridstackPolicy['body'],
      this.tableKeys[0].key,
    );
    console.log('$tableField ', tableField);
    this.m2mRows =
      this.gridstackPolicy['body'][tableField._id]['1240']['fValue'];
    const newRows: any = [];
    const oldRows: any = [];
    let keys = Object.keys(this.gridstackPolicy['body']);
    let policy = this.gridstackPolicy['body'][keys[0]].childs;
    let errorMsg = '';

    for (let row of this.m2mRows) {
      console.log('This is the row', row);

      for (let item in row) {
        // console.log('This is the currKey', item);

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
                    // console.log('Now parsing to float');
                  }
                  if (Number.isInteger(parseFloat(inputValue))) {
                    //this was commented for some reason
                    row[item] = parseFloat(row[item]);
                    // console.log('converting to float', typeof row[item]);
                  } else if (
                    typeof inputValue == 'boolean' ||
                    typeof inputValue == 'string'
                  ) {
                    if (typeof inputValue == 'string') {
                      if (!isNaN(+inputValue)) {
                        row[item] = +inputValue;
                      } else {
                        if (!inputValue.includes('.')) {
                          // console.log('invalidfloat');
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
                  // console.log('in validation of string');
                  row[item] = inputValue;
                }
                // console.log('matching value type...', errorMsg);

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

    this.m2mRows.forEach((row: any, index: number) => {
      row.fType = row.valueType;
      // this.oldM2mRows[index].fType = row.valueType;
      console.log('$row ', row, row.key != '');
      if (
        (row._id == null ||
          row._id == undefined ||
          row._id == '' ||
          row._id == '--') &&
        row.key != ''
      ) {
        row = structuredClone(row);
        delete row._id;
        newRows.push(row);
      } else if (row.key != '') {
        oldRows.push(row);
      }
    });

    console.log('this.m2mRows ', this.m2mRows, newRows, oldRows);
    if (oldRows.length > 0) {
      // this.oldM2mRows = oldRows;
      this.updateM2M(oldRows);
    }
    if (newRows.length == 0) return;

    const userCredentials = this.commonService.getUserCredentials();
    const data = {
      orgs_id: userCredentials.orgId,
      users_id: userCredentials.userId,
      roles_id: userCredentials.roleId,
      data: newRows,
      // viewMapId: this.viewMapId.substring(0, 8),
      collection: 'fields',
      action: 1,
    };
    this.tableCardLoading = true;
    this.backendService.write(data).subscribe(
      (result) => {
        let apiResponse = returnAPIStatus(result.data);
        if (!apiResponse.success) {
          // } else {
          this.commonService.setMagicModeLoaderListener(false);
          this.snackBar.openFromComponent(
            ToasterComponent,
            showAPIStatus(
              [],
              result.data[apiResponse.failedIndex || 0].message,
              'Create',
            ),
          );
        }
        console.log('m2m ids ', result.data);
        result.data.forEach((eachField: any) => {
          this.m2mIds.push(eachField.data._id);
          this.originalFValue.push(eachField.data);
          const index = this.m2mRows.findIndex(
            (r: any) => r.key === eachField.data.key,
          );
          if (index != -1 && eachField.status < 400) {
            this.m2mRows[index]['_id'] = eachField.data._id;
          }
        });
        if (this.element.key == 'configs') {
          this.updateResource();
        } else {
          this.createRelationalFieldforM2M(result.data);
        }
      },
      (err) => {
        this.snackBar.openFromComponent(
          ToasterComponent,
          showAPIStatus([], err.error.message, 'Import'),
        );
      },
    );
  }
  updateM2M(rows: any) {
    let differingObjects: any = [];

    console.log(
      'rows ',
      structuredClone(rows),
      structuredClone(this.oldM2mRows),
    );
    rows.forEach((row:any)=>{

      this.parseValuesAsPerType(row);
    })
    this.oldM2mRows.forEach((row:any)=>{
      this.parseValuesAsPerType(row);
    })
    console.log('parseValuesAsPerType done')
    for (let key in rows) {
      // if (this.tablefValue.length >= key) {
      if (this.oldM2mRows[key]) {
        delete this.oldM2mRows[key]['check'];
      }
      delete rows[key]['check'];
      delete rows[key].fType;
      let unequalObjects = this.areObjectsEqual(
        rows[key],
        this.oldM2mRows[key] || [],
      );
      console.log(
        'These are unequal objects',
        unequalObjects,
        structuredClone(rows[key]),
        structuredClone(this.oldM2mRows[key]),
      );

      if (Object.keys(unequalObjects).length > 0) {
        unequalObjects['_id'] = rows[key]._id;
        differingObjects.push(unequalObjects);
      }
      // }
    }
    console.log('differingObjects ', differingObjects);
    if (differingObjects.length == 0) {
      return;
    }
    const userCredentials = this.commonService.getUserCredentials();
    const data = {
      orgs_id: userCredentials.orgId,
      users_id: userCredentials.userId,
      roles_id: userCredentials.roleId,
      data: differingObjects,
      // viewMapId: this.viewMapId.substring(0, 8),
      collection: 'fields',
      action: 1,
    };
    this.tableCardLoading = true;
    this.backendService.updateAPI(data).subscribe(
      (result) => {
        this.tableCardLoading = false;
        let apiResponse = returnAPIStatus(result.data);

        if (!apiResponse.success) {
          // } else {
          this.snackBar.openFromComponent(
            ToasterComponent,
            showAPIStatus(
              [],
              result.data[apiResponse.failedIndex || 0].message,
              'Create',
            ),
          );
        } else {
          this.snackBar.openFromComponent(
            ToasterComponent,
            showAPIStatus(
              [{ isSuccess: true }],
              result.data[apiResponse.failedIndex || 0].message,
              'Create',
            ),
          );
        }
        const tableField = findObjectByKey(
          this.gridstackPolicy['body'],
          this.tableKeys[0].key,
        );
        console.log('$tableField ', tableField);
        this.oldM2mRows = structuredClone(
          this.gridstackPolicy['body'][tableField._id]['1240'],
        );
      },
      (err) => {
        this.tableCardLoading = false;
        this.snackBar.openFromComponent(
          ToasterComponent,
          showAPIStatus([], err.error.message, 'Create'),
        );
      },
    );
  }
  createRelationalFieldforM2M(fields: any) {
    const userCredentials = this.commonService.getUserCredentials();
    const relationalField: any = [];
    fields.forEach((field: any) => {
      if (field.data['_id'] != undefined || field.data['_id'] != null) {
        const newField = {
          name: field.data.name,
          key: field.data.key + this.resourceId,
          valueType: field.data.valueType,
          realTimeUpdate: true,
          'dbConfig.source': 'devices',
          'dbConfig.primaryKey': '_id',
          fType: 7,
          typeId: [this.resourceId],
          expr: {
            user: `${field.data.key + this.resourceId} last ''`,
          },
          'dbConfig.dbType': 0,
          // 'ParentId': 'abcd',
          'edit.isEditable': false,
          'create.canStore': true,
          'relation.source': this.resourceId + '_pd',
          'relation.queryKey': 'id',
          'relation.localKey': '_id',
          'relation.projectionKey': field.data.key,
          'updt.sendToDevice': false,
          'updt.updateSource': 1,
          'read.getSource': 2,
        };
        relationalField.push(newField);
      }
    });
    if (relationalField.length == 0) {
      return;
    }
    const data = {
      orgs_id: userCredentials.orgId,
      users_id: userCredentials.userId,
      roles_id: userCredentials.roleId,
      data: relationalField,
      // viewMapId: this.viewMapId.substring(0, 8),
      collection: 'fields',
      action: 1,
    };
    this.backendService.write(data).subscribe(
      (result) => {
        this.updateResource();
      },
      (err) => {
        this.snackBar.openFromComponent(
          ToasterComponent,
          showAPIStatus([], err.error.message, 'Update'),
        );
      },
    );
  }
  //this is used to add relations in many to many
  addRelationManyToManyDeviceTypes(element: FieldInterface) {
    console.log('This is the element in tablecard', element, this.viewMap.view);

    // let data: any = {};
    // data['collection'] = this.element.relation?.source;
    // data['type'] = 'addRelation';
    // data['isFieldList'] = false;
    let keys = Object.keys(this.gridstackPolicy['body']);
    let fValueIds = this.gridstackPolicy['body'][keys[0]].fValue;
    this.tableCardLoading = true;

    // this.gridstackPolicy['body']['00026994']['fValue']=[{}]
    let newRow: any = {
      name: '',
      key: '',
      valueType: 2,
      realTimeUpdate: false,
      'dbConfig.source': this.resourceId + '_pd',
      'dbConfig.primaryKey': 'id',
      fType: 2,
      typeId: [this.resourceId],
      'dbConfig.dbType': 1,
      // 'ParentId': 'abcd',
      'edit.isEditable': true,
      'create.canStore': true,
    };
    if (this.element.key == 'configs') {
      newRow = {
        name: '',
        key: '',
        valueType: 3,
        realTimeUpdate: false,
        'dbConfig.source': 'devices',
        'dbConfig.primaryKey': '_id',
        fType: 3,
        typeId: [this.resourceId],
        'dbConfig.dbType': 0,
        // 'ParentId': 'abcd',
        'edit.isEditable': true,
        'create.canStore': true,
        'read.getSource': 2,
        'updt.sendToDevice': false,
        'updt.updateSource': 0,
      };
    }
    const tableField = findObjectByKey(
      this.gridstackPolicy['body'],
      this.tableKeys[0].key,
    );
    console.log('$tableField ', tableField);
    // this.gridstackPolicy['body'][tableField._id]['1240']['fValue'].push(newRow);
    this.gridstackPolicy['body'][tableField._id]['1240']['fValue'].splice(
      0,
      0,
      newRow,
    );
    let data: any = [];
    let headerKeys = Object.keys(this.gridstackPolicy['header']);
    let paginatorValue;
    headerKeys.forEach((headerKey: string) => {
      //add one to paginator
      if (this.gridstackPolicy['header'][headerKey].fType == 20) {
        if (this.gridstackPolicy['header'][headerKey].fValue != undefined) {
          this.gridstackPolicy['header'][headerKey].fValue += 1;
          paginatorValue = this.gridstackPolicy['header'][headerKey].fValue;
        } else {
          this.gridstackPolicy['header'][headerKey].fValue = 1;
          paginatorValue = 1;
        }
        data[this.gridstackPolicy['header'][headerKey].key] = paginatorValue;
      }

      if (
        this.gridstackPolicy['header'][headerKey].key.includes('toggle') ||
        this.gridstackPolicy['header'][headerKey]['1240']?.valRepresentation ==
        19
      ) {
        const fValue = structuredClone(
          this.gridstackPolicy['header'][headerKey].fValue,
        );
        data[this.gridstackPolicy['header'][headerKey].key] = fValue;
      }
    });
    this.gridstackPolicy['body'][tableField._id]['1240']['fValue'] =
      this.gridstackPolicy['body'][tableField._id]['1240']['fValue'].splice(
        0,
        this.resourcePerPage,
      );

    // this.gridstackPolicy['body'][tableField._id]['fValue'] =
    // this.gridstackPolicy['body'][tableField._id]['fValue']?.splice(
    //   0,
    //   this.resourcePerPage,
    // );
    makeGridsterPolicy(
      this.gridstackPolicy['header'],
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
    // this .m2mRows.push(newRo  w);

    setTimeout(() => {
      this.tableCardLoading = false;
    });
  }
  addRelationManyToMany(element: FieldInterface) {
    console.log('This is the element in tablecard', element, this.viewMap.view);

    let data: any = {};
    data['collection'] = this.element.relation?.source;
    data['type'] = 'addRelation';
    data['isFieldList'] = false;
    data['resourceId'] = this.resourceId;
    data['element'] = element;
    let keys = Object.keys(this.gridstackPolicy['body']);
    let fValueIds = this.gridstackPolicy['body'][keys[0]].fValue;

    console.log('This is the add relation many to many');

    data['selectedValues'] = this.originalFValue;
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
        let fValueManyToMany = this.originalFValue || this.element.fValue;
        let resultIds: any = [];
        let newIds = structuredClone(result);
        if (!fValueManyToMany) {
          fValueManyToMany = [];
        }

        for (let value of fValueManyToMany) {
          console.log('FValue M2m value ', value);
          if (value) resultIds.push(value['_id']);
        }

        resultIds = resultIds.concat(result);
        console.log('This is the selected elements resultIds ', resultIds);
        if (updateSource && updateKey && this.resourceId) {
          let obj: any = {
            _id: this.resourceId,
          };
          obj[updateKey] = resultIds;
          let updateData = [obj];

          //!CHANGE TO ALL TYPE 12 FIELDS
          // let navBarPolicy = this.commonService.getNavbarPolicy();
          let typeId = this.isCollectionOfType();
          // if (navBarPolicy) {
          //   let bodyKeys = Object.keys(navBarPolicy['body']);
          //   for (let key of bodyKeys) {
          //     if (navBarPolicy['body'][key]) {
          //       let dbConfig = navBarPolicy['body'][key].dbConfig;
          //       let collectionType = dbConfig?.collectionType;

          //       if (this.collectionId && this.collectionId === key && collectionType) {
          //         typeId = this.resourceId;
          //       }
          //     }
          //   }
          // }

          const userCredentials = this.commonService.getUserCredentials();
          const data: any = {
            orgs_id: userCredentials.orgId,
            viewMapId: this.parentViewMapId,
            users_id: userCredentials.userId,
            roles_id: userCredentials.roleId,
            action: 1,
            data: updateData,
            collection: updateSource,
          };
          if (typeId.length > 0 && updateSource != 'workflows') {
            let resourceType = this.commonService.getResourceType();
            if (resourceType && resourceType.length > 0) {
              data['typeId'] = resourceType;
            }
          }

          console.log('This is the payload', data);

          this.backendService.updateAPI(data).subscribe(
            (result: any) => {
              let apiResponse = returnAPIStatus(result.data);
              if (apiResponse.success) {
                // this.commonService.changePage(0);

                //give response to table again
                let data: any = [];
                let keys = Object.keys(this.gridstackPolicy['body']);
                let response = result.data[0].data[this.element.key || ''];
                let responseLength = structuredClone(response.length);
                let oldData = this.originalFValue;
                // this.gridstackPolicy['body'][keys[0]]['1240']?.fValue;
                let elementData = this.element.fValue;
                this.originalFValue = structuredClone(response);
                let newData = response.filter((item: any) =>
                  newIds.includes(item._id),
                );

                let finalData = newData.concat(oldData);

                console.log(
                  'THIS IS THE DATA',
                  oldData,
                  newData,
                  structuredClone(finalData),
                );

                this.element.fValue = structuredClone(finalData);

                if (finalData.length > this.resourcePerPage) {
                  while (finalData.length > this.resourcePerPage) {
                    finalData.pop();
                  }
                }

                data[this.gridstackPolicy['body'][keys[0]].key] = finalData;
                console.log('This is the data now', data);

                //add 1 to paginator
                let headerKeys = Object.keys(this.gridstackPolicy['header']);
                let paginatorValue;
                headerKeys.forEach((headerKey: string) => {
                  //add one to paginator
                  if (this.gridstackPolicy['header'][headerKey].fType == 20) {
                    if (
                      this.gridstackPolicy['header'][headerKey].fValue !=
                      undefined
                    ) {
                      paginatorValue = responseLength;
                    } else {
                      paginatorValue = responseLength;
                    }
                    data[this.gridstackPolicy['header'][headerKey].key] =
                      paginatorValue;
                  }

                  if (
                    this.gridstackPolicy['header'][headerKey].key.includes(
                      'toggle',
                    ) ||
                    this.gridstackPolicy['header'][headerKey]['1240']
                      ?.valRepresentation == 19
                  ) {
                    const fValue = structuredClone(
                      this.gridstackPolicy['header'][headerKey].fValue,
                    );
                    data[this.gridstackPolicy['header'][headerKey].key] =
                      fValue;
                  }
                });

                console.log('This is the data now', data);
                // makeGridsterPolicy(
                //   this.gridstackPolicy['header'],
                //   this.fields,
                //   this.fieldView,
                //   data,
                //   150, //pass deviceCount here
                //   this.resourcePerPage, //pass items per page hardcode 50
                //   this.activePage, //always first page is 1 while init
                //   this.commonService,
                //   'list',
                //   {},
                // );
                // // this.element.fValue = result.data[0].data[this.element.key || ''];
                // makeGridsterPolicy(
                //   this.gridstackPolicy['body'],
                //   this.fields,
                //   this.fieldView,
                //   data,
                //   150, //pass deviceCount here
                //   this.resourcePerPage, //pass items per page hardcode 50
                //   this.activePage, //always first page is 1 while init
                //   this.commonService,
                //   'list',
                //   {},
                // );
                // addAffectee(this.commonService, this.gridstackPolicy);

                this.getViewData(
                  this.readAPIData.query,
                  this.readAPIData.projection,
                  this.readAPIData.fieldviews_id,
                  this.readAPIData.skip,
                  this.readAPIData.limit,
                  this.readAPIData.sort,
                );

                this.snackBar.openFromComponent(
                  ToasterComponent,
                  showAPIStatus(
                    result.data || [{ isSuccess: true }],
                    result.message,
                    'Update',
                  ),
                );
              } else {
                this.snackBar.openFromComponent(
                  ToasterComponent,
                  showAPIStatus(
                    [],
                    result.data[apiResponse.failedIndex || 0].message,
                    'Error',
                  ),
                );
              }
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

  //this cta changes representation by edit mode toggle
  editModeToggle(element: FieldInterface) {
    // this.tableCardBodyLoading = true;
    let bodyKeys = Object.keys(this.gridstackPolicy['body']);
    console.log('EDIT MODE TOGGLE CALLED', structuredClone(element));

    if (bodyKeys.length > 0) {
      let bodyPolicy = this.gridstackPolicy['body'][bodyKeys[0]];
      let columnKeys = Object.keys(bodyPolicy.childs);
      bodyPolicy.editMode = element.fValue;
      bodyPolicy['1240'].editMode = element.fValue;
      columnKeys.forEach((columnKey: string) => {
        let columnPolicy = bodyPolicy.childs[columnKey];
        if (columnPolicy.edit.isEditable && columnPolicy.key != 'check') {
          let readRepresentation = columnPolicy['1240'].readRepresentation || 0;
          let editRepresentation = columnPolicy['1240'].editRepresentation || 0;
          if (element.fValue) {
            columnPolicy['1240'].valRepresentation = editRepresentation;
          } else {
            columnPolicy['1240'].valRepresentation = readRepresentation;
          }
        }
      });
    }
    // setTimeout(() => {
    //   this.tableCardBodyLoading = false;
    // }, 100);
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
            obj[updateKey] = null;
            updateData.push(obj);
          }

          console.log(
            'This is the navBarInfo',
            updateSource,
            this.commonService.getNavbarPolicy(),
            this.commonService.getClickedNavbarField(),
          );

          //!CHANGE TO ALL TYPE 12 FIELDS
          // let navBarPolicy = this.commonService.getNavbarPolicy();
          let typeId = this.isCollectionOfType();
          // if (navBarPolicy) {
          //   let bodyKeys = Object.keys(navBarPolicy['body']);
          //   for (let key of bodyKeys) {
          //     if (navBarPolicy['body'][key]) {
          //       let dbConfig = navBarPolicy['body'][key].dbConfig;
          //       let collectionType = dbConfig?.collectionType;

          //       if (this.collectionId && this.collectionId === key && collectionType) {
          //         typeId = this.resourceId;
          //       }
          //     }
          //   }
          // }

          const userCredentials = this.commonService.getUserCredentials();
          const data: any = {
            orgs_id: userCredentials.orgId,
            viewMapId: [this.viewMapId, this.parentViewMapId],
            users_id: userCredentials.userId,
            roles_id: userCredentials.roleId,
            action: 1,
            data: updateData,
            collection: updateSource,
          };

          if (typeId.length > 0 && updateSource != 'workflows') {
            data['typeId'] = typeId;
          }
          console.log('This is the payload', data);
          this.tableCardLoading = true;
          this.backendService.updateAPI(data).subscribe(
            (result: any) => {
              let apiResponse = returnAPIStatus(result.data);
              if (apiResponse.success) {
                //call READ api again
                let existingFValue = this.element.fValue;

                if (result.data && result.data.length > 0) {
                  for (let resultData of result.data) {
                    console.log('This is data', resultData);

                    const findIndex = existingFValue.findIndex(
                      (value: any) => value._id == resultData.data._id,
                    );

                    findIndex !== -1 && existingFValue.splice(findIndex, 1);
                  }
                }
                this.element.fValue = existingFValue;

                this.getViewData(
                  this.readAPIData.query,
                  this.readAPIData.projection,
                  this.readAPIData.fieldviews_id,
                  this.readAPIData.skip,
                  this.readAPIData.limit,
                  this.readAPIData.sort,
                );

                this.snackBar.openFromComponent(
                  ToasterComponent,
                  showAPIStatus(
                    result.data || [{ isSuccess: true }],
                    result.message,
                    'Update',
                  ),
                );
              } else {
                this.tableCardLoading = false;
                this.snackBar.openFromComponent(
                  ToasterComponent,
                  showAPIStatus(
                    [],
                    result.data[apiResponse.failedIndex || 0].message,
                  ),
                );
                // console.log('search error: ', err);
              }
            },
            (err) => {
              this.tableCardLoading = false;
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
        let fValueManyToMany = this.originalFValue || this.element.fValue;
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
          //!CHANGE TO ALL TYPE 12 FIELDS
          // let navBarPolicy = this.commonService.getNavbarPolicy();
          let typeId = this.isCollectionOfType();
          // if (navBarPolicy) {
          //   let bodyKeys = Object.keys(navBarPolicy['body']);
          //   for (let key of bodyKeys) {
          //     if (navBarPolicy['body'][key]) {
          //       let dbConfig = navBarPolicy['body'][key].dbConfig;
          //       let collectionType = dbConfig?.collectionType;

          //       if (this.collectionId && this.collectionId === key && collectionType) {
          //         typeId = this.resourceId;
          //       }
          //     }
          //   }
          // }

          const userCredentials = this.commonService.getUserCredentials();
          const data: any = {
            orgs_id: userCredentials.orgId,
            viewMapId: this.parentViewMapId,
            users_id: userCredentials.userId,
            roles_id: userCredentials.roleId,
            action: 1,
            data: updateData,
            collection: updateSource,
          };
          if (typeId.length > 0 && updateSource != 'workflows') {
            let resourceType = this.commonService.getResourceType();
            if (resourceType && resourceType.length > 0) {
              data['typeId'] = resourceType;
            }
          }

          console.log('This is the payload', data);
          this.tableCardLoading = true;
          this.backendService.updateAPI(data).subscribe(
            (result: any) => {
              let apiResponse = returnAPIStatus(result.data);
              if (apiResponse.success) {
                //call READ api again
                this.element.fValue =
                  result.data[0].data[this.element.key || ''];
                this.originalFValue = structuredClone(this.element.fValue);
                this.activePage = 1;
                this.callReadApi();
                // this.getViewData(
                //   this.readAPIData.query,
                //   this.readAPIData.projection,
                //   this.readAPIData.fieldviews_id,
                //   this.readAPIData.skip,
                //   this.readAPIData.limit,
                //   this.readAPIData.sort,
                // );
                this.snackBar.openFromComponent(
                  ToasterComponent,
                  showAPIStatus(
                    result.data || [{ isSuccess: true }],
                    result.message,
                    'Update',
                  ),
                );
              } else {
                this.snackBar.openFromComponent(
                  ToasterComponent,
                  showAPIStatus(
                    [],
                    result.data[apiResponse.failedIndex || 0].message,
                    'Update',
                  ),
                );
              }
            },
            (err) => {
              this.tableCardLoading = false;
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
    let keys1 = Object.keys(obj1);
    const keys2 = Object.keys(obj2);

    console.log('These are received objs', obj1, obj2);
    //remove undefined and empty values from obj1
    for (const key of keys1) {
      if (obj1[key] == '--' || obj1[key] == undefined || obj1[key] == null) {
        delete obj1[key];
      }
    }

    keys1 = Object.keys(obj1);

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
      if (
        !Array.isArray(obj1[key]) &&
        typeof obj1[key] != 'object' &&
        obj1[key] !== obj2[key] &&
        obj1[key] != '--'
      ) {
        differences[key] = obj1[key]; // Value is different, add to differences
      } else if (
        !Array.isArray(obj1[key]) &&
        typeof obj1[key] == 'object' &&
        obj1[key] != '--'
      ) {
        let id1 = '';
        let id2 = '';
        if (obj1[key]) {
          id1 = obj1[key];
        }
        if (obj2[key]) {
          id2 = obj2[key];
        }
        if (this.areObjectsEqual(id1, id2)) {
          differences[key] = obj1[key];
        }
        // if (id1 != id2) {
        //   differences[key] = obj1[key]; // Value is different, add to differences
        // }
      } else if (Array.isArray(obj1[key])) {
        if (obj2[key] == null) {
          obj2[key] = [];
        }
        if (obj1[key] == null) {
          obj1[key] = [];
        }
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

    if (this.tablefValue == null) {
      this.tablefValue = [];
    }

    this.parseValuesAsPerType(fValue);
    this.parseValuesAsPerType(this.tablefValue);

    console.log('This is the tableFValue', fValue, this.tablefValue);
    let partialEdit = this.element.partialEdit;
    if (partialEdit) {
      for (let key in fValue) {
        if (this.tablefValue.length >= key) {
          if (this.tablefValue[key]) {
            delete this.tablefValue[key]['check'];
          }
          delete fValue[key]['check'];
          let unequalObjects = this.areObjectsEqual(
            fValue[key],
            this.tablefValue[key] || [],
          );
          console.log(
            'These are unequal objects',
            unequalObjects,
            fValue[key],
            this.tablefValue[key],
          );

          if (Object.keys(unequalObjects).length > 0) {
            differingObjects.push(unequalObjects);
          }
        }
      }
    } else {
      for (let value of fValue) {
        let valueObj = Object.keys(value);
        let insertObj: any = {};
        for (let key of valueObj) {
          if (
            value[key] != '--' &&
            value[key] != undefined &&
            value[key] != null &&
            key != 'check'
          ) {
            insertObj[key] = value[key];
          }
        }
        differingObjects.push(insertObj);
      }
    }
    // let differingObject = this.findDifferingObjectsByValues(this.tablefValue,fValue)
    console.log('These are the fValues now', differingObjects);
    this.onSubmit(differingObjects);
  }

  //parses data as per type
  parseValuesAsPerType(data: any) {
    let keys = Object.keys(this.gridstackPolicy['body']);
    let childs = this.gridstackPolicy['body'][keys[0]].childs;
    let childKeys = Object.keys(this.gridstackPolicy['body'][keys[0]].childs);
    for (let key of childKeys) {
      let fType = childs[key]?.fType;
      let objKey = childs[key]?.key;
      if (fType == 7) {
        if ((data[key] && typeof data[key] == 'object') || (data[objKey] && typeof data[objKey] == 'object')) {
          console.log("parseValuesAsPerType ", data, fType, key,objKey)
          data[key || objKey] = data[key || objKey]._id;
        }
      }
    }
  }
 
  //this calls delete in aoo
  deleteRowsArrayOfObjects() {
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
        let removedIds = [];

        //find the removed IDs
        for (let key in this.gridstackPolicy['body']) {
          let element = this.gridstackPolicy['body'][key];
          if (element.elementType == 0) {
            let fValue = element.fValue;
            if (fValue && Array.isArray(fValue)) {
              for (let obj of fValue) {
                if (obj['check']) {
                  removedIds.push({ idx: obj['idx'] });
                }
              }
            }
          }
        }

        if (updateSource && updateKey && this.resourceId) {
          let obj: any = {
            _id: this.resourceId,
          };
          obj[updateKey] = removedIds;
          let updateData = [obj];

          //!CHANGE TO ALL TYPE 12 FIELDS
          // let navBarPolicy = this.commonService.getNavbarPolicy();
          let typeId = this.isCollectionOfType();
          // if (navBarPolicy) {
          //   let bodyKeys = Object.keys(navBarPolicy['body']);
          //   for (let key of bodyKeys) {
          //     if (navBarPolicy['body'][key]) {
          //       let dbConfig = navBarPolicy['body'][key].dbConfig;
          //       let collectionType = dbConfig?.collectionType;

          //       if (this.collectionId && this.collectionId === key && collectionType) {
          //         typeId = this.resourceId;
          //       }
          //     }
          //   }
          // }

          const userCredentials = this.commonService.getUserCredentials();
          const data: any = {
            orgs_id: userCredentials.orgId,
            viewMapId: [this.parentViewMapId, this.viewMapId],
            users_id: userCredentials.userId,
            roles_id: userCredentials.roleId,
            action: 1,
            data: updateData,
            operation: 0,
            collection: updateSource,
          };

          if (
            typeId.length > 0 &&
            this.element.dbConfig?.source != 'workflows'
          ) {
            let resourceType = this.commonService.getResourceType();

            if (resourceType && resourceType.length > 0) {
              data['typeId'] = resourceType;
            }
          }
          console.log('This is the payload', data);
          if (removedIds.length > 0) {
            this.tableCardLoading = true;
            this.backendService.updateAPI(data).subscribe(
              (result: any) => {
                let apiResponse = returnAPIStatus(result.data);
                if (apiResponse.success) {
                  //call READ api again
                  this.element.fValue =
                    result.data[0].data[this.element.key || ''];
                  this.getViewData(
                    this.readAPIData.query,
                    this.readAPIData.projection,
                    this.readAPIData.fieldviews_id,
                    this.readAPIData.skip,
                    this.readAPIData.limit,
                    this.readAPIData.sort,
                  );
                  this.snackBar.openFromComponent(
                    ToasterComponent,
                    showAPIStatus(
                      result.data || [{ isSuccess: true }],
                      result.message,
                      'Update',
                    ),
                  );
                } else {
                  this.tableCardLoading = false;
                  this.snackBar.openFromComponent(
                    ToasterComponent,
                    showAPIStatus(
                      [],
                      result.data[apiResponse.failedIndex || 0].message,
                      'Update',
                    ),
                  );
                }
              },
              (err) => {
                this.tableCardLoading = false;
                this.snackBar.openFromComponent(
                  ToasterComponent,
                  showAPIStatus([], err.error.message),
                );
                console.log('search error: ', err);
              },
            );
          } else {
            this.snackBar.openFromComponent(ToasterComponent, {
              duration: 2000,
              horizontalPosition: 'start',
              verticalPosition: 'bottom',
              data: {
                isInfo: true,
                title: 'No rows selected',
              },
            });
          }
        }
      }
    });
  }

  //handles validation and calls update API
  onSubmit(fValue: any) {
    let keys = Object.keys(this.gridstackPolicy['body']);
    let policy = this.gridstackPolicy['body'][keys[0]].childs;
    let errorMsg = '';

    for (let row of fValue) {
      // console.log('This is the row', row);

      for (let item in row) {
        // console.log('This is the currKey', item);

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
                    // console.log('Now parsing to float');
                  }
                  if (Number.isInteger(parseFloat(inputValue))) {
                    //this was commented for some reason
                    row[item] = parseFloat(row[item]);
                    // console.log('converting to float', typeof row[item]);
                  } else if (
                    typeof inputValue == 'boolean' ||
                    typeof inputValue == 'string'
                  ) {
                    if (typeof inputValue == 'string') {
                      if (!isNaN(+inputValue)) {
                        row[item] = +inputValue;
                      } else {
                        if (!inputValue.includes('.')) {
                          // console.log('invalidfloat');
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
                  // console.log('in validation of string');
                  row[item] = inputValue;
                }
                // console.log('matching value type...', errorMsg);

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
      this.callUpdateAPI(fValue);
    } else {
      // showAPIStatus()
      this.tableCardLoading = false;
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

  //calls update API given fValue
  callUpdateAPI(fValue: any) {
    const userCredentials = this.commonService.getUserCredentials();
    let updateData: any = [];
    if (this.element.key) {
      updateData[0] = {};
      updateData[0][this.element.key] = fValue;
      updateData[0]['_id'] = this.resourceId;
    }

    // !CHANGE TO ALL TYPE 12 FIELDS
    // let navBarPolicy = this.commonService.getNavbarPolicy();
    let typeId = this.isCollectionOfType();
    // if (navBarPolicy) {
    //   let bodyKeys = Object.keys(navBarPolicy['body']);
    //   for (let key of bodyKeys) {
    //     if (navBarPolicy['body'][key]) {
    //       let dbConfig = navBarPolicy['body'][key].dbConfig;
    //       let collectionType = dbConfig?.collectionType;
    //       if (this.collectionId && this.collectionId === key && collectionType) {
    //         typeId = this.resourceId;
    //       }
    //     }
    //   }
    // }

    const data: any = {
      orgs_id: userCredentials.orgId,
      viewMapId: [this.parentViewMapId, this.viewMapId],
      users_id: userCredentials.userId,
      roles_id: userCredentials.roleId,
      action: 1,
      operation: 1,
      data: updateData,
      collection: this.element.dbConfig?.source,
    };
    console.log(
      'Table card component typeId ',
      typeId,
      ' source ',
      this.element.dbConfig?.source,
    );
    if (typeId.length > 0 && this.element.dbConfig?.source != 'workflows') {
      let resourceType = this.commonService.getResourceType();
      if (resourceType && resourceType.length > 0) {
        data['typeId'] = resourceType;
      }
    }
    this.tableCardLoading = true;
    this.backendService.updateAPI(data).subscribe(
      (result) => {
        let apiResponse = returnAPIStatus(result.data);
        if (apiResponse.success) {
          let keys = Object.keys(this.gridstackPolicy['body']);

          //re-assign values to tables
          if (keys.length > 0) {
            let value = this.gridstackPolicy['body'][keys[0]].fValue;
            let resultData =
              result.data[0].data[this.gridstackPolicy['body'][keys[0]].key];

            // Convert array to map using idx as key
            const map: { [key: number]: any } = resultData.reduce(
              (acc: any, item: any) => {
                acc[item.idx] = item; // Using idx as the key
                return acc;
              },
              {},
            );

            value.forEach((val: any) => {
              if (map[val.idx]) {
                let valueKeys = Object.keys(map[val.idx]);
                valueKeys.forEach((key: string) => {
                  if (val[key] != undefined) {
                    val[key] = map[val.idx][key];
                  }
                });
              }
            });

            this.tablefValue = structuredClone(value);
          }

          this.tableCardLoading = false;

          this.snackBar.openFromComponent(
            ToasterComponent,
            showAPIStatus(
              result.data || [{ isSuccess: true }],
              result.message,
              'Update',
            ),
          );
        } else {
          this.tableCardLoading = false;
          this.snackBar.openFromComponent(
            ToasterComponent,
            showAPIStatus(
              [],
              result.data[apiResponse.failedIndex || 0].message,
            ),
          );
        }
      },
      (error: any) => {
        this.tableCardLoading = false;
        this.snackBar.openFromComponent(
          ToasterComponent,
          showAPIStatus([], error.error.message),
        );
      },
    );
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

    console.log(
      'setting urls',
      this.router.url,
      this.router,
      this.activatedRoute,
    );
    this.commonService.setUrl(this.router.url);
    console.log('setting urls2', this.commonService.getUrl());
    let developerMode = this.commonService.getDeveloperMode();
    let developerAccess = this.commonService.getDeveloperAccess();
    if (developerMode == true && developerAccess == false) {
      developerMode = false;
      this.commonService.setDeveloperModeSubscription(developerMode);
    }

    this.router.navigate(['list'], {
      queryParams: {
        collection:
          this.element.relation?.source || this.element.dbConfig?.source,
        tabId: this.element._id,
        collectionId: this.viewMapSource,
        magic: true,
        developer: developerMode,
      },
      state: {
        collection:
          this.element.relation?.source || this.element.dbConfig?.source,
        tabId: this.element._id,
        collectionId: this.viewMapSource,
        magic: true,
        developer: developerMode,
      },
      skipLocationChange: true,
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

  isCollectionOfType() {
    let navBarPolicy = this.commonService.getNavbarPolicy();
    let typeId = '';
    if (navBarPolicy) {
      let bodyKeys = Object.keys(navBarPolicy['body']);
      for (let key of bodyKeys) {
        if (navBarPolicy['body'][key]) {
          let dbConfig = navBarPolicy['body'][key].dbConfig;
          let collectionType = dbConfig?.collectionType;

          if (
            this.collectionId &&
            this.collectionId === key &&
            collectionType
          ) {
            typeId = this.resourceId;
          }
        }
      }
    }
    return typeId;
  }
}
