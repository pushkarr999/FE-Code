import { Component, OnDestroy, OnInit, ElementRef } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';
import { ActivatedRoute, NavigationEnd, Router } from '@angular/router';
import {
  CompactType,
  DisplayGrid,
  GridType,
  GridsterConfig,
} from 'angular-gridster2';
import { GridItemHTMLElement, GridStack, GridStackOptions } from 'gridstack';
import { Subscription } from 'rxjs';
import { BackendService } from 'src/app/core/commonServices/backend.service';
import { CommonService } from 'src/app/core/commonServices/common.service';
import { ToasterComponent } from 'src/app/shared/atomicComponents/toaster/toaster.component';
import {
  convertArrayToObject,
  deepMerge,
  flattenObj,
  getKeysFromViewMap,
  makeGridsterPolicy,
  newGETFormat,
  showAPIStatus,
  unflattenObject,
} from 'src/app/utilities/helpers';
import FieldInterface from 'src/app/utilities/interfaces/field.interface';
import ViewMapInterface, {
  viewMapHelperInterface,
} from 'src/app/utilities/interfaces/viewMap.interface';

@Component({
  selector: 'app-detail-view',
  templateUrl: './detail-view.component.html',
  styleUrls: ['./detail-view.component.scss'],
})
export class DetailViewComponent implements OnInit, OnDestroy {
  viewMap!: ViewMapInterface;
  viewMapId: string = '';
  genericViewMap!: ViewMapInterface;
  genericViewMapId: string = '';
  viewMapTypes!: any;
  resourceType!: string;
  isGenericSelected: boolean = true;
  resourceId!: string;
  viewMapKey!: string;
  collection!: string;
  genericContainerHeight: number = 0;
  isMagicModeEnabled: boolean = false;
  isBodyLoading: boolean = true;
  noViewMapFound: boolean = false;
  fields!: FieldInterface[];
  fieldViews!: FieldInterface[];
  data: any;

  genericFields!: FieldInterface[];
  genericFieldViews!: FieldInterface[];
  genericdata: any;
  gridsterPolicy: { [key: string]: { [key: string]: FieldInterface } } = {
    header: {},
    body: {},
    footer: {},
  };
  genericGridsterPolicy: { [key: string]: { [key: string]: FieldInterface } } =
    {
      header: {},
      body: {},
      footer: {},
    };
  gridstackHeaderOptions: any = {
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
  isLoading: Boolean = true;
  subscription!: Subscription;
  pageListener!: Subscription;
  magicListener!: Subscription;
  getTriggerGetViewMapSubscription!: Subscription;
  commonViewMapSubscription!: Subscription;
  gridstackOptions: GridStackOptions = {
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
  viewMapType!: string;
  ngOnInit(): void {
    console.log('Detail View is not init');

    if (this.route.url.includes('magic=true')) {
      this.isMagicModeEnabled = true;
    }
    setTimeout(() => {
      //! HARDCODE FOR ADD RECORD
      if (this.resourceId == 'addRecord') {
        this.getViewMap('00000000', true, false);
      } else if (this.resourceId == 'addResource') {
        this.getViewMap('00000000', true, false, true);
        this.getViewMap(this.resourceType, false, false, true);
      } else {
        this.getViewMap();
      }
    }, 2000);

    this.pageListener = this.commonService
      .getPageListener()
      .subscribe((data) => {
        this.viewMap = this.commonService.getViewDetails().viewMap;
        this.viewMapId = this.commonService.getViewDetails().viewMapId;
        console.log('get page listener ', data, this.viewMapTypes);
        // this.getViewMap(this.viewMapType);
        if (this.viewMapTypes.length > 0) {
          this.getViewMap(this.viewMapTypes[0]._id, true);
          if (this.viewMapTypes[1] !== undefined) {
            this.getViewMap(this.viewMapTypes[1]._id);
          }
        }
      });
    this.subscription = this.commonService
      .getCtaListener()
      .subscribe((element: FieldInterface) => {
        if (element.cta) {
          if (element.cta['click']?.type == 0) {
            this.ctaFunctionCaller(element);
          }
        }
      });

    this.commonViewMapSubscription = this.commonService
      .getCommonViewMapSubscription()
      .subscribe((data: any) => {
        console.log('calling viewMapSubscription ', data);
        if (data.hasOwnProperty('isCommon')) {
          if (this.viewMapTypes == undefined) {
            this.viewMapTypes.push([]);
            this.viewMapTypes.push([]);
          }
          this.viewMapTypes[0] = { _id: '00000000' };
          this.isGenericSelected = data.isCommon;
        }
        if (data.hasOwnProperty('id') && data.id != undefined) {
          if (this.viewMapTypes == undefined) {
            this.viewMapTypes.push([]);
            this.viewMapTypes.push([]);
          }
          this.viewMapTypes[1] = { _id: data.id };
          this.getViewMap(data.id, false, true);
        }
      });

    // this.resourceId = this.route.url.split('/').at(-1) as string;
    this.activatedRoute.queryParams.subscribe((params) => {
      if (params['resourceType'] != undefined) {
        this.resourceType = params['resourceType'];
      }
      if (params['resourceId'] != undefined) {
        this.resourceId = params['resourceId'];

        this.commonService.setResourceID(this.resourceId);
      } else if (params['magic'] != 'true') {
        console.log(
          'route parameter ',
          params,
          params['magic'],
          typeof params['magic'],
          this.route.url,
        );

        const url = this.route.url.replace('detail', 'list');
        this.route.navigateByUrl(url);
      }

      if (params['collection'] != undefined) {
        this.collection = params['collection'];
      }
      this.commonService.setNavigationKey(params['key']);
    });

    this.getTriggerGetViewMapSubscription = this.commonService
      .getTriggerGetViewMap()
      .subscribe((data: any) => {
        console.log('trgigger getViewMap', data, this.resourceId);
        this.viewMapTypes = data;
        if (data.length > 0 && this.resourceId == undefined) {
          this.getViewMap(data[0]._id, true);
          if (data[1] !== undefined) {
            this.getViewMap(data[1]._id);
          }
        }
      });

    this.magicListener = this.commonService
      .getMagicModeToggle()
      .subscribe((element: { [key: string]: string | boolean }) => {
        console.log('Got to magic mode', element);
        if (typeof element['isMagicEnabled'] == 'boolean') {
          this.isMagicModeEnabled = element['isMagicEnabled'];
        }
      });
  }

  ngOnDestroy() {
    if (this.subscription) this.subscription.unsubscribe();

    if (this.pageListener) this.pageListener.unsubscribe();

    if (this.magicListener) this.magicListener.unsubscribe();

    if (this.getTriggerGetViewMapSubscription)
      this.getTriggerGetViewMapSubscription.unsubscribe();

    if (this.commonViewMapSubscription)
      this.commonViewMapSubscription.unsubscribe();
  }

  ctaFunctionCaller(element: FieldInterface) {
    if (element.cta) {
      if (element.cta['click'].detail?.url) {
        const functionName: string = element.cta['click'].detail?.url;

        switch (functionName) {
          case 'updateAPI':
            this.updateAPI(element);
            break;
          case 'addResource':
            this.addResource(element);
            break;
          case 'addRecord':
            this.addRecord(element);
            break;
          case 'globalSubmit':
            this.globalSubmit(element);
            break;
        }
      }
    }
  }
  constructor(
    private backendService: BackendService,
    private commonService: CommonService,
    private route: Router,
    private activatedRoute: ActivatedRoute,
    private snackBar: MatSnackBar,
  ) {}

  getViewMap(
    type?: string,
    isGeneric?: boolean,
    getViewMapFromToggle?: boolean,
    addResource?: boolean,
  ) {
    const userCredentials = this.commonService.getUserCredentials();

    let data: any = {
      orgs_id: userCredentials.orgId,
      // departments_id: '00000001',
      users_id: userCredentials.userId,
      roles_id: userCredentials.roleId,
      actionType: 2,
      source: this.collection,
      viewType: 2,
    };

    if (getViewMapFromToggle == undefined) data['resourceId'] = this.resourceId;

    console.log('getVIEWMAP ', type, ' data ', data);
    if (type != undefined && type.length > 0) {
      data['actionType'] = 3;
      data['type'] = type;
    }
    console.log('isMagicModeEnabled ', this.isMagicModeEnabled);
    this.isLoading = true;
    this.isBodyLoading = true;
    this.noViewMapFound = false;

    this.backendService.getViewMap(data).subscribe(
      (result: any) => {
        console.log('!! response from getViewMap', result);
        this.isLoading = false;
        let completeViewMap!: any;
        // = result.data[0];
        if (this.viewMapTypes == undefined) {
          this.viewMapTypes.push([]);
          this.viewMapTypes.push([]);
        }

        //this if handles no data condition where there is no type specific viewmap
        if (result.result.viewmaps.length == 1 && addResource == undefined) {
          this.noViewMapFound = true;
        }

        result.result.viewmaps.forEach((data: any) => {
          if (data.type !== '00000000') {
            completeViewMap = data;
            this.viewMapId = data._id;
            this.viewMapType = data.type;

            this.viewMapTypes[1] = { _id: data.type };
          } else {
            // setTimeout(() => {
            // }, 10000);
            // completeViewMap = data;
            //   completeViewMap = data;
            // } else {
            this.viewMapTypes[0] = { _id: '00000000' };
            this.getGenericViewMap(data);
          }
        });
        // this.tableData = [];
        // // ! change because type specific viewMap will not be on first position always

        if (completeViewMap != undefined) {
          this.commonService.setCompleteViewMap(completeViewMap);
          this.viewMap = structuredClone(completeViewMap.view);
          this.commonService.setViewDetails(this.viewMap, this.viewMapId);

          const [
            fieldKeys,
            fieldViewIDs,
            tableKeys,
            tableViewIDs,
            tableProjection,
          ] = getKeysFromViewMap(this.viewMap, {}, [], [], [], {});
          let query: any = '';
          //  [['_id', 'eq', this.resourceId]];
          let projection = fieldKeys;
          let fieldviews_id: string[] = fieldViewIDs || [];

          this.getViewData(query, projection, fieldviews_id, isGeneric);
        }
      },
      (error) => {
        console.log('!! error from read', error);
        this.isLoading = false;
        this.isBodyLoading = false;
        this.noViewMapFound = true;
      },
    );
  }
  getGenericViewMap(type?: string) {
    console.log('$getting generic view map', type);
    // const data = {
    //   orgs_id: '00000002',
    //   departments_id: '00000001',
    //   users_id: '00000001',
    //   roles_id: '00000001',
    //   resource_id: [_id],
    //   fields: {
    //     projection: {},
    //     query: [],
    //     fieldViews: [],
    //   },
    //   collection: 'viewmaps',
    // };

    // const data = {
    //   orgs_id: '00000002',
    //   departments_id: '00000001',
    //   users_id: '00000001',
    //   roles_id: '00000001',
    //   resource_id: [_id],
    //   fields: {
    //     query: [[]],
    //   },
    //   fieldViews: [],
    //   collection: 'viewmaps',
    // };
    const userCredentials = this.commonService.getUserCredentials();
    const data = {
      orgs_id: userCredentials.orgId,
      // departments_id: '00000001',
      users_id: userCredentials.userId,
      roles_id: userCredentials.roleId,
      actionType: 2,
      source: this.collection,
      viewType: 2,
      resourceId: this.resourceId,
    };
    // if (type != undefined && type.length > 0) {
    //   data['actionType'] = 3;
    //   data['type'] = type;
    // }
    // console.log('isMagicModeEnabled ', this.isMagicModeEnabled);
    // this.isLoading = true;
    // this.isBodyLoading = true;

    let completeViewMap: any = type;
    // = result.data[0];

    // this.tableData = [];
    // // ! change because type specific viewMap will not be on first position always

    if (completeViewMap != undefined) {
      this.genericViewMapId = completeViewMap._id;
      this.commonService.setCompleteViewMap(completeViewMap);
      this.genericViewMap = structuredClone(completeViewMap.view);
      this.commonService.setViewDetails(
        this.genericViewMap,
        this.genericViewMapId,
      );

      const [
        fieldKeys,
        fieldViewIDs,
        tableKeys,
        tableViewIDs,
        tableProjection,
      ] = getKeysFromViewMap(this.genericViewMap, {}, [], [], [], {});
      let query: any = '';
      //  [['_id', 'eq', this.resourceId]];
      let projection = fieldKeys;
      let fieldviews_id: string[] = fieldViewIDs || [];

      this.getViewData(query, projection, fieldviews_id, true);
    }
  }
  getViewData(
    query: any,
    projection: any,
    fieldviews_id: string[],
    isGeneric?: boolean,
  ) {
    console.log('$getting generic view map', isGeneric);
    let newFieldFormat = newGETFormat(projection, '', [], query, '', '', '');
    const userCredentials = this.commonService.getUserCredentials();
    const data = {
      orgs_id: userCredentials.orgId,
      users_id: userCredentials.userId,
      roles_id: userCredentials.roleId,
      fields: { ...newFieldFormat, query: `_id eq '${this.resourceId}'` },
      fieldViews: fieldviews_id,

      collection: this.collection,
    };

    this.isLoading = true;
    this.backendService.readv4(data).subscribe(
      (result: any) => {
        console.log(
          '!! result of getViewData()',
          this.genericViewMap,
          this.viewMap,
          isGeneric,
          result,
          data,
        );
        this.isLoading = false;
        if (isGeneric) {
          this.genericFields = result.result.fields;
          this.genericFieldViews = result.result.fieldView;
          this.genericdata = result.result.data || {};
        } else {
          this.fields = result.result.fields;
          this.fieldViews = result.result.fieldView;
          this.data = result.result.data || {};
        }
        console.log('search result: ', result, 'viewMap ', this.viewMap);
        // makeGridsterPolicy()
        // ! softCode this later
        if (isGeneric) {
          this.genericGridsterPolicy['header'] = structuredClone(
            this.genericViewMap.header,
          ) as any;
        } else {
          this.gridsterPolicy['header'] = structuredClone(
            this.viewMap.header,
          ) as any;
        }
        makeGridsterPolicy(
          isGeneric
            ? this.genericGridsterPolicy['header']
            : this.gridsterPolicy['header'],
          result.result.fields,
          result.result.fieldView,
          result.result.data,
        );
        if (isGeneric) {
          this.genericGridsterPolicy['body'] = structuredClone(
            this.genericViewMap.body,
          ) as any;
        } else {
          this.gridsterPolicy['body'] = structuredClone(
            this.viewMap.body,
          ) as any;
        }
        makeGridsterPolicy(
          isGeneric
            ? this.genericGridsterPolicy['body']
            : this.gridsterPolicy['body'],
          result.result.fields,
          result.result.fieldView,
          result.result.data,
        );

        //This calculates the height of common container
        let policyKeys = Object.keys(this.genericGridsterPolicy['body']);
        this.genericContainerHeight = 0;
        if (policyKeys.length > 0) {
          console.log(
            'These are the childs now',
            this.genericGridsterPolicy['body'][policyKeys[0]].childs,
          );
          let commonContainer: any =
            this.genericGridsterPolicy['body'][policyKeys[0]];
          let h0 = 0;
          let h1 = 0;
          if (commonContainer) {
            let childKeys = Object.keys(commonContainer.childs);
            childKeys.forEach((key: string) => {
              if (
                commonContainer.childs[key] &&
                commonContainer &&
                commonContainer.childs[key]['1240'] &&
                commonContainer.childs[key]['1240'].layout
              ) {
                let layout = commonContainer.childs[key]['1240'].layout;
                if (layout.x == 0) {
                  h0 += layout.rows - 2;
                } else if (layout.x == 1) {
                  h1 += layout.rows - 2;
                }
                this.genericContainerHeight = Math.max(h0, h1) + 1;
              }
            });
          }
          this.genericContainerHeight = this.genericContainerHeight * 24;

          console.log('These are rows in common', this.genericContainerHeight);
        }
        if (this.viewMap) {
          this.gridsterPolicy['footer'] = structuredClone(
            this.viewMap['footer'],
          );
          makeGridsterPolicy(
            this.gridsterPolicy['footer'],
            result.result.fields,
            result.result.fieldView,
            result.result.data,
          );
        }
        console.log(
          'New gridster after footer',
          structuredClone(this.gridsterPolicy),
        );
        this.commonService.setMagicModeLoaderListener(false);
        if (isGeneric) {
          this.makeGenericPolicy();
        } else this.makePolicy();
      },
      (error) => {
        console.log('!! error from read', error);
        this.commonService.setMagicModeLoaderListener(false);
        this.isBodyLoading = false;
        this.isLoading = false;
      },
    );
  }

  makePolicy() {
    this.gridsterPolicy['header'] = structuredClone(this.viewMap.header) as any;
    makeGridsterPolicy(
      this.gridsterPolicy['header'],
      this.fields,
      this.fieldViews,
      this.data,
      0,
      0,
      0,
      this.commonService,
    );

    this.gridsterPolicy['body'] = structuredClone(this.viewMap.body) as any;
    console.log(
      '$making grdimensional policy ',
      this.gridsterPolicy['body'],
      this.fields,
      this.fieldViews,
    );
    if (this.gridsterPolicy['body'])
      makeGridsterPolicy(
        this.gridsterPolicy['body'],
        this.fields,
        this.fieldViews,
        this.data,
        0,
        0,
        0,
        this.commonService,
      );
    console.log('New gridster', structuredClone(this.gridsterPolicy));
    this.isBodyLoading = false;
  }
  makeGenericPolicy() {
    this.genericGridsterPolicy['header'] = structuredClone(
      this.genericViewMap.header,
    ) as any;
    makeGridsterPolicy(
      this.genericGridsterPolicy['header'],
      this.genericFields,
      this.genericFieldViews,
      this.genericdata,
      0,
      0,
      0,
      this.commonService,
    );

    this.genericGridsterPolicy['body'] = structuredClone(
      this.genericViewMap.body,
    ) as any;
    makeGridsterPolicy(
      this.genericGridsterPolicy['body'],
      this.genericFields,
      this.genericFieldViews,
      this.genericdata,
      0,
      0,
      0,
      this.commonService,
    );
    console.log('New gridster', structuredClone(this.genericGridsterPolicy));
    this.isBodyLoading = false;
  }

  updateAPI(item: FieldInterface) {
    console.log('commented because  deprecated');
    const userCredentials = this.commonService.getUserCredentials();
    let data = convertArrayToObject(item.fValue);
    data['_id'] = this.resourceId;
    const updateData = {
      orgs_id: userCredentials.orgId,
      // departments_id: '00000001',
      users_id: userCredentials.userId,
      roles_id: userCredentials.roleId,
      data: [data],
      collection: this.collection,
      // query: [['_id', 'in', [this.resourceId]]],
    };

    console.log('This is the payload', updateData);

    // this.isBodyLoading = true;
    // this.backendService.updateAPI(updateData).subscribe(
    //   (result: any) => {
    //     console.log('UPDATE API RESULTS ', result);
    //     console.log('UPDATE API RESULTS ', result);
    //     const updatedData = flattenObj(result.data);
    //     this.data = { ...this.data, ...updatedData };
    //     this.makePolicy();
    //     this.snackBar.openFromComponent(ToasterComponent, {
    //       duration: 2000,
    //       horizontalPosition: 'start',
    //       verticalPosition: 'bottom',
    //       data: {
    //         isSuccess: true,
    //         title: result.message,
    //       },
    //     });
    //   },
    //   (error) => {
    //     console.log('!! error from updateAPI', error);
    //     this.isBodyLoading = false;
    //     this.snackBar.openFromComponent(ToasterComponent, {
    //       duration: 2000,
    //       horizontalPosition: 'start',
    //       verticalPosition: 'bottom',
    //       data: {
    //         isError: true,
    //         title: 'An error occurred',
    //       },
    //     });
    //   }
    // );
  }

  addRecord(element: FieldInterface) {
    if (this.resourceId == 'addRecord') {
      let updateFields: any = {};

      let formValues = this.commonService.getGlobalSave();
      console.log('Form value global ', formValues);
      let keys = Object.keys(formValues);

      if (keys.length > 0) {
        for (let key of keys) {
          let unflattenObj = unflattenObject(formValues[key]);
          updateFields = deepMerge(unflattenObj, updateFields);
        }
      }

      const userCredentials = this.commonService.getUserCredentials();
      const updateData = {
        orgs_id: userCredentials.orgId,
        users_id: userCredentials.userId,
        roles_id: userCredentials.roleId,
        data: [updateFields],
        collection: this.collection,
        viewMapId: this.genericViewMapId,
        action: 1,
        // query: [['_id', 'in', [this.resourceId]]],
      };

      if (Object.keys(updateFields).length > 0) {
        console.log('updated data in global save', updateData);
        this.isBodyLoading = true;
        this.backendService.write(updateData).subscribe(
          (result: any) => {
            console.log('Result to add record ', result);
            let error = false;
            this.isBodyLoading = false;
            result.data.forEach((d: any) => {
              if (d.status === 401) {
                error = true;
                this.snackBar.openFromComponent(ToasterComponent, {
                  duration: 5000,
                  horizontalPosition: 'start',
                  verticalPosition: 'bottom',
                  data: { isError: true, title: d.message },
                });
              }
            });

            if (!error) {
              this.commonService.clearGlobalSave();
              const qParams = this.activatedRoute.snapshot.queryParams;
              this.route.navigate(['/list'], {
                queryParams: {
                  collection: qParams['collection'],
                  key: qParams['key'],
                },
              });
            }
          },
          (error) => {
            console.log('!! error from updateAPI', error);
            this.isBodyLoading = false;
            this.snackBar.openFromComponent(
              ToasterComponent,
              showAPIStatus([], ''),
            );
          },
        );
      }
      console.log('Add Record has been called', updateFields);
    } else {
      this.globalSubmit(element);
    }
  }

  addResource(element: FieldInterface) {
    if (this.resourceId == 'addResource') {
      let updateFields: any = {};

      let formValues = this.commonService.getGlobalSave();
      let keys = Object.keys(formValues);

      if (keys.length > 0) {
        for (let key of keys) {
          let unflattenObj = unflattenObject(formValues[key]);
          updateFields = deepMerge(unflattenObj, updateFields);
          console.log('Add resource has been called', unflattenObj);
        }
      }
      let typeCollection =
        this.collection.substring(0, this.collection.length - 1) + 'types_id';
      updateFields[typeCollection] = this.resourceType;
      console.log('Add resource has been called', updateFields);
      const userCredentials = this.commonService.getUserCredentials();
      const updateData = {
        orgs_id: userCredentials.orgId,
        users_id: userCredentials.userId,
        roles_id: userCredentials.roleId,
        data: [updateFields],
        collection: this.collection,
        viewMapId: this.genericViewMapId,
        action: 1,
        // query: [['_id', 'in', [this.resourceId]]],
      };

      if (Object.keys(updateFields).length > 0) {
        console.log('updated data in global save', updateData);
        this.isBodyLoading = true;
        this.backendService.write(updateData).subscribe(
          (result: any) => {
            console.log('Result of write ', result);
            this.isBodyLoading = false;
          },
          (error) => {
            console.log('!! error from updateAPI', error);
            this.isBodyLoading = false;
            this.snackBar.openFromComponent(
              ToasterComponent,
              showAPIStatus([], ''),
            );
          },
        );
      }
    } else {
      this.globalSubmit(element);
    }
  }

  globalSubmit(element: FieldInterface) {
    console.log(
      'Global Submit has been called',
      this.commonService.getGlobalSave(),
      this.resourceId,
    );

    let updateFields: any = {};

    let formValues = this.commonService.getGlobalSave();
    let keys = Object.keys(formValues);

    if (keys.length > 0) {
      for (let key of keys) {
        let unflattenObj = unflattenObject(formValues[key]);
        updateFields = deepMerge(unflattenObj, updateFields);
      }
    }

    const userCredentials = this.commonService.getUserCredentials();
    updateFields['_id'] = this.resourceId;
    const updateData = {
      orgs_id: userCredentials.orgId,
      users_id: userCredentials.userId,
      roles_id: userCredentials.roleId,
      data: [updateFields],
      collection: this.collection,
      typeId: this.viewMapType,
      viewMapId: this.viewMapId,
      action: 1,
      // query: [['_id', 'in', [this.resourceId]]],
    };

    console.log('updated data in global save', updateData);
    this.isBodyLoading = true;
    this.backendService.updateAPI(updateData).subscribe(
      (result: any) => {
        console.log('UPDATE API RESULTS ', result);
        console.log('UPDATE API RESULTS ', result);
        const updatedData = flattenObj(result.data);
        this.data = { ...this.data, ...updatedData };
        this.makePolicy();
        this.commonService.clearGlobalSave();
        this.snackBar.openFromComponent(
          ToasterComponent,
          showAPIStatus(result.data, result.message),
        );
      },
      (error) => {
        console.log('!! error from updateAPI', error);
        this.snackBar.openFromComponent(
          ToasterComponent,
          showAPIStatus([], ''),
        );
      },
    );
  }
}
