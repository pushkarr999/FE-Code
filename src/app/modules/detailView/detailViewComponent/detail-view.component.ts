import {
  Component,
  OnDestroy,
  OnInit,
  ElementRef,
  ChangeDetectionStrategy,
  ChangeDetectorRef,
} from '@angular/core';
import { MatDialog, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { ActivatedRoute, NavigationEnd, Router } from '@angular/router';
import {
  CompactType,
  DisplayGrid,
  GridType,
  GridsterConfig,
} from 'angular-gridster2';
import { GridItemHTMLElement, GridStack, GridStackOptions } from 'gridstack';
import { Subscription, filter } from 'rxjs';
import { BackendService } from 'src/app/core/commonServices/backend.service';
import { CommonService } from 'src/app/core/commonServices/common.service';
import { SocketService } from 'src/app/core/realTimeService/socketService';
import { AddWidgetModalComponent } from 'src/app/shared/atomicComponents/addWidgetModal/add-widget-modal.component';
import { ToasterComponent } from 'src/app/shared/atomicComponents/toaster/toaster.component';
import {
  REV_TYPE_ENUM,
  REV_VAL_REPRESENTATION,
  VALUE_TYPE_ENUM,
  rowsBasedOnValRepresentation,
  SUCCESS,
  FAILURE,
  API_SUCCESS,
} from 'src/app/utilities/constants/constants';
import {
  addAffectee,
  convertArrayToObject,
  deepMerge,
  findAndInsertWidgetViewMaps,
  findFieldInPolicy,
  findObjectByKey,
  findObjectWithValRepresentation,
  fixLayoutWithScreenSize,
  flattenObj,
  getFieldViewsOfCanvas,
  getKeysFromViewMap,
  getNewValuesForDifferingKeys,
  insertOptionsAndDataIntoWidget,
  isNotPresent,
  localToUtc,
  makeGridsterPolicy,
  mergeOldandNewValue,
  newGETFormat,
  removeFromViewMap,
  returnFieldPresentInViewMap,
  showAPIStatus,
  unflattenObject,
  fieldValidationAccordingToValueType,
  mapViewMaps,
  applyAffectedv2,
} from 'src/app/utilities/helpers';
import FieldInterface from 'src/app/utilities/interfaces/field.interface';
import ViewMapInterface, {
  viewMapHelperInterface,
} from 'src/app/utilities/interfaces/viewMap.interface';

import { Socket } from 'socket.io-client';
import { UNAUTHORIZED } from 'src/app/utilities/constants/statusCode';

@Component({
  selector: 'app-detail-view',
  templateUrl: './detail-view.component.html',
  styleUrls: ['./detail-view.component.scss'],
})
export class DetailViewComponent implements OnInit, OnDestroy {
  tableData: { [key: string]: any } = {};
  sfgData: any = {
    sfg_type: 'list', // 'list' 'group'
  };

  viewMap!: ViewMapInterface;
  viewMapId: string = '';
  genericViewMap!: ViewMapInterface;
  genericViewMapId: string = '';
  viewMapTypes: any = [];
  collectionType: boolean = false;
  resourceType!: string;
  navigationKey!: string;
  isGenericSelected: boolean = true;
  resourceId!: string;
  viewMapKey!: string;
  collection!: string;
  collectionId!: string;
  genericContainerHeight: number = 0;
  getFieldViewIds: any;
  isMagicModeEnabled: boolean = false;
  isBodyLoading: boolean = false;
  noViewMapFound: boolean = false;
  fields!: FieldInterface[];
  fieldViews!: FieldInterface[];
  data: any;
  entireCommonViewMap: any;
  entireTypeViewMap: any;
  otherViewMaps: any = [];
  entireWorkFlowResourceViewMap: any;
  genericFields!: any[];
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
  isWorkflow: boolean = false;
  subscription!: Subscription;
  pageListener!: Subscription;
  magicListener!: Subscription;
  canvasKeysInCommon: any;
  widgetViewMapsInCommon: any = [];
  widgetDataPerCanvasKeyInCommon: any = {};
  widgetDataPerCanvasKeyInType: any = {};
  getTriggerGetViewMapSubscription!: Subscription;
  commonViewMapSubscription!: Subscription;
  gridstackOptions: GridStackOptions = {
    staticGrid: false,
    animate: false,
    handle: '.drag',
    disableDrag: false,
    disableResize: true,
    cellHeight: 16,
    margin: 0,
    float: false,
    minRow: 10,
    acceptWidgets: function (el) {
      let id = el.getAttribute('id') || '0';
      let contentElement = el.querySelector('.grid-stack-content');
      let gridId: string = contentElement ? contentElement.id : '';
      return id == 'components' && gridId == '1';
    },
    draggable: {
      handle: '.drag',
      scroll: true,
    },
  };
  gridstackBodyOptions: GridStackOptions = {
    staticGrid: false,
    animate: false,
    handle: '.drag',
    disableDrag: false,
    disableResize: true,
    cellHeight: 16,
    margin: 0,
    float: false,
    minRow: 10,
    acceptWidgets: function (el) {
      let id = el.getAttribute('id') || '0';
      let contentElement = el.querySelector('.grid-stack-content');
      let gridId: string = contentElement ? contentElement.id : '';
      return id == 'components' && gridId == '1';
    },
    draggable: {
      handle: '.drag',
      scroll: true,
    },
  };
  viewMapType!: string;

  //this variable stores other viewmaps that are present within current viewMap
  otherViewMapsMappedAgainstFieldId: any = {};

  widgetFieldsInCommon: any;
  widgetCardFieldsInCommon: any;
  widgetsViewMapPerCardInType: any = [];

  widgetDataPerIdInType: any = [];
  widgetDataPerIdInCommon: any = [];
  widgetCardFieldsInType: any = [];
  widgetsViewMapPerCardInCommon: any = [];
  widgetViewMapsInType: any = [];
  canvasKeysInType: any;
  widgetFieldsInType: any;
  widgetViewMaps: any = [];
  widgetDeleteSubscription!: Subscription;

  getViewMapResult!: any;
  socketConnected: any;
  viewMapDataArray: any = [];
  applyAffecteeSubscription!: Subscription;
  reCalculateContainerLayoutSubscription!: Subscription;
  sendMsg() {
    console.log('RECEIVED MSG send');

    this.socketService.sendMessage(
      this.resourceId,
      this.resourceId,
      this.socketConnected
    );
  }
  ngOnInit(): void {
    console.log('Detail View is not init ', this.commonService.getDbConfig());

    //clear viewmap hashmap
    this.otherViewMapsMappedAgainstFieldId = {};

    setTimeout(() => {
      if (this.commonService.getDbConfig())
        this.collectionType = this.commonService.getDbConfig().collectionType;

      if (this.collection == 'workflows' && this.resourceId != 'addRecord') {
        this.collectionType = true;
      }
    }, 500);

    if (this.route.url.includes('magic=true')) {
      this.isMagicModeEnabled = true;
    }

    this.pageListener = this.commonService
      .getPageListener()
      .pipe(
        filter((element: any) => element == 0) // Filter only if detail page change is called
      )
      .subscribe((data) => {
        this.viewMap = this.commonService.getViewDetails().viewMap;
        this.viewMapId = this.commonService.getViewDetails().viewMapId;
        console.log('get page listener ', data, this.viewMapTypes);
        // this.getViewMap(this.viewMapType);
        if (this.viewMapTypes.length > 0) {
          this.getViewMap(this.viewMapTypes[0]._id, true, false);
          if (this.viewMapTypes[1] !== undefined) {
            this.getViewMap(this.viewMapTypes[1]._id, false, false);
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
      this.commonService.resetGlobalFormValue();
      if (params['resourceType'] != undefined) {
        this.resourceType = params['resourceType'];
      }
      if (params['resourceId'] != undefined) {
        console.log(' $this.resourceId ', this.resourceId);
        if (this.resourceId) {
          this.socketService.leaveRoom(
            this.collection + this.resourceId,
            this.socketConnected
          );
        }
        this.resourceId = params['resourceId'];

        this.commonService.setResourceID(this.resourceId);
      } else if (params['magic'] != 'true') {
        const url = this.route.url.replace('detail', 'list');
        this.route.navigateByUrl(url);
      }

      if (params['collection'] != undefined) {
        this.collection = params['collection'];

        //!HARDCODE FOR WORKFLOW DETAIL VIEW
        if (this.collection == 'workflows') {
          this.isWorkflow = true;
        }
      }
      if (params['collectionId'] != undefined) {
        this.collectionId = params['collectionId'];
      }
      if (!this.isMagicModeEnabled) {
        this.socketConnected = this.socketService.connect(
          this.commonService,
          this.collection,
          this.resourceId
        );
      }

      //re-init flag when route params are changed
      if (params['magic'] != undefined) {
        this.isMagicModeEnabled = params['magic'];
      }
      // console.log("Params key in detail view while setting navigation key",params['key'])
      if (params['key'] !== undefined) {
        this.navigationKey = params['key'];
        this.commonService.setNavigationKey(params['key']);
      }
      if (!this.isMagicModeEnabled || this.resourceId != undefined) {
        if (this.resourceId == 'addRecord') {
          this.getViewMap('00000000', true, false);
        } else if (this.resourceId == 'addResource') {
          const selectedElementData =
            this.commonService.getselectElementForAddResource();
          if (selectedElementData != null) {
            this.getViewMap('00000000', true, false, true);
            this.getViewMap(this.resourceType, false, false, true);
          } else {
            const qParams = this.activatedRoute.snapshot.queryParams;

            this.route.navigate(['list'], {
              queryParams: {
                key: this.navigationKey,
                collection: qParams['collection'],

                collectionId: qParams['collectionId'],
                tabId: qParams['tabId'],
              },
            });
          }
        } else {
          this.getViewMap();
        }
      }
      const navbarPolicy = this.commonService.getNavbarPolicy();
      console.log('Nav bar policy in detail view', navbarPolicy);
      if (!!navbarPolicy && !!navbarPolicy['body']) {
        const navbarPolicyBody = navbarPolicy['body'];
        Object.keys(navbarPolicyBody).forEach((navPolicyBody) => {
          if (navbarPolicyBody[navPolicyBody].key == this.navigationKey) {
            this.collectionType = navbarPolicyBody[navPolicyBody].dbConfig
              ?.collectionType as boolean;
            if (
              this.collection == 'workflows' &&
              this.resourceId != 'addRecord'
            ) {
              this.collectionType = true;
            }
          }
        });
      }
    });

    this.getTriggerGetViewMapSubscription = this.commonService
      .getTriggerGetViewMap()
      .subscribe((data: any) => {
        if (data.length > 0) {
          this.viewMapTypes = data;
          let currentDataArray: any = [];
          //this extra logic is to avoid unnecessary API calls
          data.forEach((dataPoint: any) => {
            currentDataArray.push(dataPoint._id);
          });

          if (
            JSON.stringify(currentDataArray) !=
            JSON.stringify(this.viewMapDataArray)
          ) {
            console.log(
              'trgigger getViewMap',
              currentDataArray,
              this.viewMapDataArray
            );
            this.viewMapDataArray = currentDataArray;
            if (this.resourceId == undefined) {
              this.getViewMap(data[0]._id, true);
              if (data[1] !== undefined) {
                this.getViewMap(data[1]._id, false);
              }
              if (data.length == 1 && this.collection != 'workflows') {
                // !DOING THIS FOR TIMEBEING
                console.log('Setting noviewmapfound');

                this.noViewMapFound = true;
              }
            }
          } else {
            console.log(
              'trgigger getViewMap in else',
              currentDataArray,
              this.viewMapDataArray
            );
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
    console.log(
      'Widgets viewmap per card in common while destroying detail view',
      this.widgetsViewMapPerCardInCommon
    );

    this.commonService.setOtherViewMaps({});

    for (let obj in this.widgetsViewMapPerCardInCommon) {
      this.widgetsViewMapPerCardInCommon[obj] = undefined;
    }
    // this.commonService.setWidgetPolicies(this.widgetsViewMapPerCardInCommon)
    if (this.socketConnected)
      this.socketService.leaveRoom(
        this.collection + this.resourceId,
        this.socketConnected
      );

    if (this.subscription) this.subscription.unsubscribe();
    if (this.widgetDeleteSubscription)
      this.widgetDeleteSubscription.unsubscribe();

    if (this.pageListener) this.pageListener.unsubscribe();

    if (this.magicListener) this.magicListener.unsubscribe();
    console.log('trgigger getViewMap destory before');
    if (this.getTriggerGetViewMapSubscription) {
      console.log('trgigger getViewMap destory after');
      this.getTriggerGetViewMapSubscription.unsubscribe();
      this.commonService.setTriggerGetViewMap([]);
    }

    if (this.commonViewMapSubscription)
      this.commonViewMapSubscription.unsubscribe();
    this.commonService.resetGlobalFormValue();
    this.applyAffecteeSubscription &&
      this.applyAffecteeSubscription.unsubscribe();
  }

  ctaFunctionCaller(element: FieldInterface) {
    if (element.cta) {
      if (element.cta['click'].detail?.url) {
        const functionName: string = element.cta['click'].detail?.url;

        switch (functionName) {
          case 'addWidgetModalInDetail':
            this.addWidgetModal(element);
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
          case 'globalFetch':
            this.globalFetch(element);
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
    private dialog: MatDialog,
    private socketService: SocketService
  ) {
    this.applyAffecteeSubscription = this.commonService
      .getApplyAffectee()
      .subscribe((data) => {
        if (data && data.field) {
          applyAffectedv2(
            data,
            this.genericGridsterPolicy,
            true,
            this.commonService
          );
          if (Object.keys(this.gridsterPolicy).length != 0) {
            applyAffectedv2(
              data,
              this.gridsterPolicy,
              true,
              this.commonService
            );
          }
        }
      });
  }

  getViewMap(
    type?: string,
    isGeneric?: boolean,
    getViewMapFromToggle?: boolean,
    addResource?: boolean
  ) {
    const userCredentials = this.commonService.getUserCredentials();

    let data: any = {
      orgs_id: userCredentials.orgId,
      // departments_id: '00000001',
      users_id: userCredentials.userId,
      roles_id: userCredentials.roleId,
      source: this.collectionId,
      viewType: 2,
    };

    if (
      getViewMapFromToggle == undefined ||
      (this.collection == 'workflows' && this.resourceId != 'addRecord')
    )
      data['resourceId'] = this.resourceId;

    if (
      type != undefined &&
      type.length > 0 &&
      this.collection != 'workflows'
    ) {
      data['type'] = type;
    }
    console.log('isMagicModeEnabled ', this.isMagicModeEnabled);

    //this loader should only be there in user mode
    if (!this.isMagicModeEnabled) {
      this.isLoading = true;
      this.isBodyLoading = true;
    }
    this.noViewMapFound = false;

    this.backendService.getViewMap(data).subscribe(
      (result: any) => {
        this.getViewMapResult = result;
        this.isBodyLoading = false;
        this.processViewMapResponse(result, addResource, isGeneric);
        this.noViewMapFound = false;
      },
      (error) => {
        console.log('!! error from read', error);
        this.isLoading = false;
        this.isBodyLoading = false;
        this.noViewMapFound = true;
      }
    );
  }

  processViewMapResponse(
    result: any,
    addResource?: boolean,
    isGeneric?: boolean,
    element?: FieldInterface
  ): void {
    console.log('!! response from getViewMap', result);
    this.isLoading = false;
    let completeViewMap!: any;
    // = result.data[0];
    if (this.viewMapTypes == undefined) {
      this.viewMapTypes.push([]);
      this.viewMapTypes.push([]);
    }

    //this if handles no data condition where there is no type specific viewmap
    let numberOfDetailViewMaps = 0;
    let genericData: any = {};
    let fetchGenericViewMap = false;
    //!THIS WILL CHANGE FOR VIEW INHERITANCE
    result.result.viewmaps.forEach((data: any) => {
      if (data.viewType == 2) {
        numberOfDetailViewMaps += 1;
      }
    });

    //! commenting this for now need to come with better logic this is interfering in magic Mode.
    console.log('Number of detail view map ', numberOfDetailViewMaps);
    if (
      !this.isMagicModeEnabled &&
      this.collection != 'workflows' &&
      numberOfDetailViewMaps == 1 &&
      addResource == undefined
    ) {
      this.noViewMapFound = true;
    } else {
      this.noViewMapFound = false;
    }

    result.result.viewmaps.forEach((data: any) => {
      //include only common viewMaps and in case of workflows include viewMap with resourceId 00000000

      console.log('$complete VIewmap ', data);
      if (
        data.vType !== '00000000' &&
        data.viewType == 2 &&
        data.resourceId == undefined
      ) {
        completeViewMap = data;
        this.viewMapId = data._id;
        this.viewMapType = data.vType;
        this.entireTypeViewMap = structuredClone(data);
        this.viewMapTypes[1] = { _id: data.vType };
      } else if (
        data.vType == '00000000' &&
        data.viewType == 2 &&
        (data.resourceId == undefined ||
          (data.resourceId && data.resourceId == '00000000'))
      ) {
        console.log('$complete VIewmap ', data);
        // completeViewMap = data;

        this.viewMapTypes[0] = { _id: '00000000' };
        genericData = data;
        fetchGenericViewMap = true;
        this.entireCommonViewMap = structuredClone(data);
      } else if (data.viewType == 4) {
        this.widgetViewMaps.push(structuredClone(data));
      } else if (
        data.viewType == 2 &&
        data.resourceId &&
        data.resourceId != '00000000'
      ) {
        completeViewMap = data;
        this.viewMapId = data._id;
        this.entireTypeViewMap = structuredClone(data);
        this.viewMapType = data.resourceId;
        this.viewMapTypes[1] = {
          _id: data.resourceId,
        };
      } else {
        this.otherViewMaps.push(data);
      }
    });
    console.log('These are other viewMaps ', this.otherViewMaps);

    if (completeViewMap != undefined) {
      if (this.widgetViewMaps.length > 0) {
        let viewMapIds: any = [];
        findAndInsertWidgetViewMaps(
          this.widgetViewMaps,
          completeViewMap.view.body,
          viewMapIds
        );
        findAndInsertWidgetViewMaps(
          this.widgetViewMaps,
          completeViewMap.view.header,
          viewMapIds
        );
        viewMapIds.forEach((id: any) => {
          let matchingView = this.widgetViewMaps.find(
            (map: any) => map._id == id
          );
          this.widgetViewMapsInType.push(structuredClone(matchingView));
        });
        this.widgetViewMapsInType.forEach((viewMap: any) => {
          if (canvasKeys !== undefined) {
            const [
              fieldKeys,
              fieldViewIDs,
              tableKeys,
              tableViewIDs,
              canvasKey,
            ] = getKeysFromViewMap(viewMap.view, {}, [], [], [], {}, []);
            fieldviews_id.push(...fieldViewIDs);
          }

          projection = { ...projection, ...fieldKeys };
          this.canvasKeysInType = canvasKeys;
        });
      }

      console.log('$complete VIewmap ', completeViewMap);
      this.commonService.setCompleteViewMap(completeViewMap);
      this.viewMap = structuredClone(completeViewMap.view);
      this.commonService.setViewDetails(this.viewMap, this.viewMapId);

      const [fieldKeys, fieldViewIDs, tableKeys, tableViewIDs, canvasKeys] =
        getKeysFromViewMap(this.viewMap, {}, [], [], [], {}, []);
      let query: any = '';
      //  [['_id', 'eq', this.resourceId]];
      let projection = fieldKeys;
      let fieldviews_id: string[] = fieldViewIDs || [];

      if (this.otherViewMaps.length > 0) {
        mapViewMaps(
          completeViewMap.view.body,
          this.otherViewMaps,
          this.otherViewMapsMappedAgainstFieldId
        );
        this.commonService.setOtherViewMaps(
          this.otherViewMapsMappedAgainstFieldId
        );
      }

      this.getViewData(query, projection, fieldviews_id, isGeneric, element);
    }
    if (fetchGenericViewMap) {
      console.log('Fetching generic view map');
      this.getGenericViewMap(genericData, element);
    }
  }

  getGenericViewMap(type?: string, element?: FieldInterface) {
    console.log('$getting generic view map', type);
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

    let completeViewMap: any = type;

    if (completeViewMap != undefined) {
      //process for canvas viewmaps
      if (this.widgetViewMaps.length > 0) {
        let viewMapIds: any = [];
        findAndInsertWidgetViewMaps(
          this.widgetViewMaps,
          completeViewMap.view.body,
          viewMapIds
        );
        findAndInsertWidgetViewMaps(
          this.widgetViewMaps,
          completeViewMap.view.header,
          viewMapIds
        );

        viewMapIds.forEach((id: any) => {
          let matchingView = this.widgetViewMaps.find(
            (map: any) => map._id == id
          );

          if (matchingView)
            this.widgetViewMapsInCommon.push(structuredClone(matchingView));
        });

        this.widgetViewMapsInCommon.forEach((viewMap: any) => {
          this.getFieldViewIds = [];

          if (canvasKeys !== undefined) {
            const [
              fieldKeys,
              fieldViewIDs,
              tableKeys,
              tableViewIDs,
              canvasKeys,
            ] = getKeysFromViewMap(viewMap.view, {}, [], [], [], {}, []);
            fieldviews_id.push(...fieldViewIDs);
          }

          projection = { ...projection, ...fieldKeys };
          this.canvasKeysInCommon = canvasKeys;
        });
      }

      this.genericViewMapId = completeViewMap._id;
      this.commonService.setCompleteViewMap(completeViewMap);
      this.genericViewMap = structuredClone(completeViewMap.view);
      this.commonService.setViewDetails(
        this.genericViewMap,
        this.genericViewMapId
      );

      const [fieldKeys, fieldViewIDs, tableKeys, tableViewIDs, canvasKeys] =
        getKeysFromViewMap(this.genericViewMap, {}, [], [], [], {}, []);

      let query: any = '';
      let projection = fieldKeys;
      let fieldviews_id: string[] = fieldViewIDs || [];

      if (this.otherViewMaps.length > 0) {
        mapViewMaps(
          completeViewMap.view.body,
          this.otherViewMaps,
          this.otherViewMapsMappedAgainstFieldId
        );
        this.commonService.setOtherViewMaps(
          this.otherViewMapsMappedAgainstFieldId
        );
      }

      this.getViewData(query, projection, fieldviews_id, true, element);
    }
  }

  getViewData(
    query: any,
    projection: any,
    fieldviews_id: string[],
    isGeneric?: boolean,
    element?: FieldInterface
  ) {
    console.log(
      '$getting generic view map',
      isGeneric,
      structuredClone(element)
    );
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
      collection: this.collection,
    };

    //this loader should only come in user mode
    if (!this.isMagicModeEnabled) {
      this.isLoading = true;
      this.isBodyLoading = true;
    }
    this.backendService.readv4(data).subscribe(
      (result: any) => {
        console.log(
          '!! result of getViewData()',
          this.genericViewMap,
          this.viewMap,
          isGeneric,
          result,
          data
        );
        this.isLoading = false;
        if (this.resourceId === 'addResource') {
          const selectedElementData =
            this.commonService.getselectElementForAddResource();
          if (
            selectedElementData != null &&
            result.result.data[`${this.collection.slice(0, -1)}types_id`] ==
              null
          ) {
            result.result.data[`${this.collection.slice(0, -1)}types_id`] =
              selectedElementData;
          }
        }
        // this.isBodyLoading = false;
        if (isGeneric) {
          this.genericFields = result.result.fields;
          this.genericFieldViews = result.result.fieldView;
          this.genericdata = result.result.data || {};
          this.commonService.setViewInformation(
            this.genericFields,
            this.genericFieldViews,
            this.genericdata,
            true
          );
        } else {
          this.fields = result.result.fields;
          this.fieldViews = result.result.fieldView;
          this.data = result.result.data || {};
          this.commonService.setViewInformation(
            this.fields,
            this.fieldViews,
            this.data,
            false
          );
        }
        // makeGridsterPolicy()
        // ! softCode this later
        if (isGeneric) {
          this.genericGridsterPolicy['header'] = structuredClone(
            this.genericViewMap.header
          ) as any;
        } else {
          this.gridsterPolicy['header'] = structuredClone(
            this.viewMap.header
          ) as any;
        }
        // makeGridsterPolicy(
        //   isGeneric
        //     ? this.genericGridsterPolicy['header']
        //     : this.gridsterPolicy['header'],
        //   result.result.fields,
        //   result.result.fieldView,
        //   result.result.data
        // );
        if (isGeneric) {
          this.genericGridsterPolicy['body'] = structuredClone(
            this.genericViewMap.body
          ) as any;
        } else {
          this.gridsterPolicy['body'] = structuredClone(
            this.viewMap.body
          ) as any;
        }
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

        if (this.viewMap) {
          this.gridsterPolicy['footer'] = structuredClone(
            this.viewMap['footer']
          );
          // makeGridsterPolicy(
          //   this.gridsterPolicy['footer'],
          //   result.result.fields,
          //   result.result.fieldView,
          //   result.result.data
          // );
        }
        console.log(
          'New gridster after footer',
          structuredClone(this.gridsterPolicy)
        );
        if (isGeneric) {
          if (this.resourceId == 'addRecord') {
            const navbarPolicyBody =
              this.commonService.getNavbarPolicy()['body'];
            const field = findObjectByKey(navbarPolicyBody, this.navigationKey);
            // this.genericdata['name'] = 'Add ' + field.name;
            // this.genericdata['name'] = 'Add ' + field.name;
            // this.genericdata['name'] = 'Add Record';
            // this.genericdata['name'] = 'Add Record ';

            console.log(
              'NAVIGATION KEY: ',
              field,
              this.resourceId,
              this.genericdata
            );
          }
          this.makeGenericPolicy();
          this.commonService.emitGenericGridster(this.genericGridsterPolicy);

          if (!this.viewMapType) {
            this.commonService.emitGridster(this.genericGridsterPolicy);
            this.isBodyLoading = false;

            this.commonService.setMagicModeLoaderListener(false);
          }
        } else {
          console.log('$IS GENERIC ', isGeneric, this.viewMap);
          this.makePolicy();
          this.commonService.emitGridster(this.gridsterPolicy);
          this.isBodyLoading = false;

          this.commonService.setMagicModeLoaderListener(false);
        }
        console.log('ADDINGAFECTE');
        addAffectee(this.commonService);
        console.log(
          'Detail view gridsterPolicy ',
          this.gridsterPolicy,
          ' generic policy ',
          this.genericGridsterPolicy
        );
        //!THIS IS NOW FOR WIDGETS AND CANVAS
        if (isGeneric) {
          console.log('This is the generic');

          //! ASSUMING WIDGET TYPE 109
          this.widgetFieldsInCommon = result.result.fields.filter(
            (obj: any) => obj.fType == 109
          );

          this.widgetCardFieldsInCommon = result.result.fields.filter(
            (obj: any) => obj.fType == 15
          );
          console.log(
            '$widget Fields ',
            this.widgetFieldsInCommon,
            this.widgetCardFieldsInCommon
          );

          //!THIS SHOULD BE OPTIMIZED LATER

          if (
            this.canvasKeysInCommon !== undefined &&
            this.canvasKeysInCommon.length > 0
          ) {
            let canvasChilds = this.getCanvasChilds(
              this.genericGridsterPolicy['body'],
              this.canvasKeysInCommon[0]
            );

            //get all canvas keys and store their data
            this.canvasKeysInCommon.forEach((key: string) => {
              this.widgetDataPerCanvasKeyInCommon[key] = {};
              this.widgetDataPerCanvasKeyInCommon[key] =
                result.result.data[key];
            });
            //get all widget cards and save their viewMap
            let canvasChildKeys = Object.keys(canvasChilds || {});
            canvasChildKeys.forEach((widgetCardKey: string) => {
              let widgetViewMapIds = Object.keys(this.widgetViewMapsInCommon);

              widgetViewMapIds.forEach((viewMapId: string) => {
                if (
                  this.widgetViewMapsInCommon[viewMapId]._id ==
                  canvasChilds[widgetCardKey].viewMapId
                ) {
                  this.widgetsViewMapPerCardInCommon[widgetCardKey] =
                    structuredClone(this.widgetViewMapsInCommon[viewMapId]);
                }
              });
            });
          }

          let viewMapIds = Object.keys(this.widgetsViewMapPerCardInCommon);
          let widgetInsideFields: any = [];
          result.result.fields.forEach((field: any) => {
            if (field.dbConfig.source == 'widgets') {
              widgetInsideFields.push(field);
            }
          });

          //construct viewMap of widgets according to data
          viewMapIds.forEach((widgetCardId: any, index: number) => {
            console.log(
              'These are the widget card fields',
              widgetCardId,
              this.widgetCardFieldsInCommon
            );

            let widgetCardField = this.widgetCardFieldsInCommon.filter(
              (obj: any) => obj._id == widgetCardId
            )[0];

            let widgetCardWidgetId = widgetCardField.value;
            let widgetCardViewMap =
              this.widgetsViewMapPerCardInCommon[widgetCardId];
            let widgetData: any = result.result.data[
              this.canvasKeysInCommon[0]
            ].filter((obj: any) => obj._id == widgetCardWidgetId)[0];

            this.widgetDataPerIdInCommon[widgetCardId] = widgetData;

            console.log(
              'These are the viewmaps',
              result.result.fieldView,
              widgetInsideFields,
              widgetCardViewMap.view.header
            );

            makeGridsterPolicy(
              widgetCardViewMap.view.header,
              structuredClone(widgetInsideFields),
              result.result.fieldView,
              structuredClone(widgetData)
            );
            makeGridsterPolicy(
              widgetCardViewMap.view.body,
              structuredClone(widgetInsideFields),
              result.result.fieldView,
              widgetData
            );
          });

          console.log(
            'These are the viewmaps',
            this.widgetDataPerIdInCommon,
            this.widgetsViewMapPerCardInCommon
          );

          this.commonService.setWidgetData(this.widgetDataPerIdInCommon);
          //You can now view at least the title and other things of widget card, everything apart from data(actual widget)
          // this.commonService.setWidgetPolicies(
          //   this.widgetsViewMapPerCardInCommon
          // );
          this.widgetReadInCommon(result.result.data);
        } else {
          console.log('This is the generic');

          //! ASSUMING WIDGET TYPE 109
          this.widgetFieldsInType = result.result.fields.filter(
            (obj: any) => obj.fType == 109
          );

          this.widgetCardFieldsInType = result.result.fields.filter(
            (obj: any) => obj.fType == 15
          );
          console.log(
            '$widget Fields ',
            this.widgetFieldsInType,
            this.widgetCardFieldsInType
          );

          //!THIS SHOULD BE OPTIMIZED LATER

          if (this.canvasKeysInType && this.canvasKeysInType.length > 0) {
            let canvasChilds: any = {};
            for (let key of this.canvasKeysInType) {
              console.log('These are the canvas keys in type', key);
              let individualCanvasChilds = this.getCanvasChilds(
                this.gridsterPolicy['body'],
                key
              );
              canvasChilds = { ...canvasChilds, ...individualCanvasChilds };
            }

            console.log(
              'These are the canvas keys in type',
              canvasChilds,
              this.gridsterPolicy['body']
            );

            //get all widget cards and save their viewMap
            let canvasChildKeys = Object.keys(canvasChilds || {});
            canvasChildKeys.forEach((widgetCardKey: string) => {
              let widgetViewMapIds = Object.keys(this.widgetViewMapsInType);

              widgetViewMapIds.forEach((viewMapId: string) => {
                if (
                  this.widgetViewMapsInType[viewMapId]._id ==
                  canvasChilds[widgetCardKey].viewMapId
                ) {
                  this.widgetsViewMapPerCardInType[widgetCardKey] =
                    structuredClone(this.widgetViewMapsInType[viewMapId]);
                }
              });
            });

            //get all canvas keys and store their data
            this.canvasKeysInType.forEach((key: string) => {
              this.widgetDataPerCanvasKeyInType[key] = {};
              this.widgetDataPerCanvasKeyInType[key] = result.result.data[key];
            });
          }
          let viewMapIds = Object.keys(this.widgetsViewMapPerCardInType);
          let widgetInsideFields: any = [];
          result.result.fields.forEach((field: any) => {
            if (field.dbConfig.source == 'widgets') {
              widgetInsideFields.push(field);
            }
          });

          //construct viewMap of widgets according to data
          viewMapIds.forEach((widgetCardId: any, index: number) => {
            let widgetCardField = this.widgetCardFieldsInType.filter(
              (obj: any) => obj._id == widgetCardId
            )[0];

            let widgetCardWidgetId = widgetCardField.value;
            if (Array.isArray(widgetCardWidgetId)) {
              widgetCardWidgetId = widgetCardWidgetId[0];
            }
            let widgetCardViewMap =
              this.widgetsViewMapPerCardInType[widgetCardId];

            let widgetData = {};
            this.canvasKeysInType.forEach((canvasKey: string) => {
              let canvasData = result.result.data[canvasKey];
              canvasData.forEach((data: any) => {
                if (data._id == widgetCardWidgetId) {
                  widgetData = structuredClone(data);
                  console.log('These are the widget card fields', widgetData);
                }
              });
            });

            this.widgetDataPerIdInType[widgetCardId] =
              structuredClone(widgetData);

            console.log(
              'These are the viewmaps',
              result.result.fieldView,
              widgetInsideFields,
              widgetCardViewMap.view.header
            );

            makeGridsterPolicy(
              widgetCardViewMap.view.header,
              structuredClone(widgetInsideFields),
              structuredClone(result.result.fieldView),
              structuredClone(widgetData)
            );
            makeGridsterPolicy(
              widgetCardViewMap.view.body,
              structuredClone(widgetInsideFields),
              structuredClone(result.result.fieldView),
              structuredClone(widgetData)
            );
          });
          // this.isBodyLoading = false;
          console.log(
            'These are the viewmaps',
            this.widgetDataPerIdInType,
            this.widgetsViewMapPerCardInType
          );

          this.commonService.setWidgetData(this.widgetDataPerIdInType);
          //You can now view at least the title and other things of widget card, everything apart from data(actual widget)
          // this.commonService.setWidgetPolicies(
          //   this.widgetsViewMapPerCardInType
          // );
          this.widgetReadInType(result.result.data);
        }
      },
      (error) => {
        console.log('!! error from read', error);
        this.commonService.setMagicModeLoaderListener(false);
        this.isBodyLoading = false;
        this.isLoading = false;
      }
    );
  }

  widgetReadInType(data: any) {
    this.widgetCardFieldsInType.forEach((widgetCard: any) => {
      //Get the keys of current viewMap and match the fields received in second API (can there be duplicate keys?)
      let widgetCardViewMap = this.widgetsViewMapPerCardInType[widgetCard._id];
      const [fieldKeys, fieldViewIDs, tableKeys, tableViewIDs, canvasKeys] =
        getKeysFromViewMap(widgetCardViewMap.view, {}, []);
      let fieldKeyInCurrentViewMap = Object.keys(fieldKeys);
      console.log('This is widget read in type');

      this.widgetFieldsInType.forEach((field: any) => {
        if (fieldKeyInCurrentViewMap.includes(field.key)) {
          console.log('This is the viewMap', field);
          let widgetValueInField = widgetCard.value;
          if (Array.isArray(widgetValueInField)) {
            widgetValueInField = widgetValueInField[0];
          }
          //we will now find widget data received in API 2 corresponding to the widget with given key/id and present in current viewMap
          let matchingWidgetInData: any = [];
          this.canvasKeysInType.forEach((key: string) => {
            let matchingCanvas = data[key];
            matchingCanvas.forEach((widgetData: any) => {
              if (widgetData._id == widgetValueInField) {
                matchingWidgetInData = widgetData;
              }
            });
          });

          let matchingWidget = matchingWidgetInData;
          console.log(
            'This is the value',
            matchingWidget,
            widgetValueInField,
            matchingWidgetInData
          );
          const userCredentials = this.commonService.getUserCredentials();
          const readData: any = {
            orgs_id: userCredentials.orgId,
            users_id: userCredentials.userId,
            roles_id: userCredentials.roleId,
            resourceId: matchingWidget?._id,
            fields: {},
          };

          readData.fields[field.key] = 1;

          let parameter = `[${matchingWidget?.parameters
            ?.map((item: any) => `'${item}'`)
            .join(',')}]`;
          let resourceId = `[${matchingWidget?.resourceId
            .map((item: any) => `'${item}'`)
            .join(',')}]`;
          //!THESE KEYS ARE SUPPOSEDLY HARDCODED IN BACKEND AS WELL THAT IS WHY HARDCODING ON FRONTEND TOO
          readData.fields[
            'query'
          ] = `parameters in ${parameter} and timeRange eq ${matchingWidget?.timeRange} and resourceId in ${resourceId} and source eq '${matchingWidget?.source}' and mathOperation eq '${matchingWidget?.mathOperation}'`;
          console.log('Second Read Mock Payload', readData, matchingWidget);

          this.backendService.readWidget(readData).subscribe((read) => {
            let options = matchingWidget.options;
            options.series.data = read.body.result.data[field.key];
            insertOptionsAndDataIntoWidget(
              widgetCardViewMap.view.body,
              field.key,
              options
            );
            this.isBodyLoading = false;
            this.commonService.setWidgetDataListener(widgetCard._id);
            console.log('This is output of mock second read', read, options);
          });
        }
      });
    });
  }

  widgetReadInCommon(data: any) {
    console.log(
      'These are the viewMap ID',
      data,
      this.widgetCardFieldsInCommon,
      this.widgetFieldsInCommon
    );

    this.widgetCardFieldsInCommon.forEach((widgetCard: any) => {
      //Get the keys of current viewMap and match the fields received in second API (can there be duplicate keys?)
      let widgetCardViewMap =
        this.widgetsViewMapPerCardInCommon[widgetCard._id];
      const [fieldKeys, fieldViewIDs, tableKeys, tableViewIDs, canvasKeys] =
        getKeysFromViewMap(widgetCardViewMap?.view, {}, []);
      let fieldKeyInCurrentViewMap = Object.keys(fieldKeys);
      // console.log(
      //   'Mocking Second Read',
      //   this.widgetFields,
      //   fieldKeyInCurrentViewMap
      // );
      this.widgetFieldsInCommon.forEach((field: any) => {
        if (fieldKeyInCurrentViewMap.includes(field.key)) {
          console.log('This is the viewMap', field);
          let widgetValueInField = widgetCard.value;
          //we will now find widget data received in API 2 corresponding to the widget with given key/id and present in current viewMap
          let matchingWidgetInData: any = [];
          this.canvasKeysInCommon.forEach((key: string) => {
            matchingWidgetInData = data[key].filter(
              (obj: any) => obj._id == widgetValueInField
            );
          });
          let matchingWidget = matchingWidgetInData[0];
          console.log(
            'This is the value',
            matchingWidget,
            widgetValueInField,
            matchingWidgetInData
          );
          const userCredentials = this.commonService.getUserCredentials();
          const readData: any = {
            orgs_id: userCredentials.orgId,
            users_id: userCredentials.userId,
            roles_id: userCredentials.roleId,
            resourceId: matchingWidget?._id,
            fields: {},
          };

          readData.fields[field.key] = 1;

          let parameter = `[${matchingWidget?.parameters
            ?.map((item: any) => `'${item}'`)
            .join(',')}]`;
          let resourceId = `[${matchingWidget?.resourceId
            .map((item: any) => `'${item}'`)
            .join(',')}]`;
          //!THESE KEYS ARE SUPPOSEDLY HARDCODED IN BACKEND AS WELL THAT IS WHY HARDCODING ON FRONTEND TOO
          readData.fields[
            'query'
          ] = `parameters in ${parameter} and timeRange eq ${matchingWidget?.timeRange} and resourceId in ${resourceId} and source eq '${matchingWidget?.source}' and mathOperation eq '${matchingWidget?.mathOperation}'`;
          console.log('Second Read Mock Payload', readData, matchingWidget);

          this.backendService.readWidget(readData).subscribe((read) => {
            let options = matchingWidget.options;
            options.series.data = read.body.result.data[field.key];
            insertOptionsAndDataIntoWidget(
              widgetCardViewMap.view.body,
              field.key,
              options
            );
            this.isBodyLoading = false;
            this.commonService.setWidgetDataListener(widgetCard._id);
            console.log('This is output of mock second read', read, options);
          });
        }
      });
    });
  }

  getCanvasChilds(viewMap: any, canvasKey: string): any {
    if (viewMap !== undefined) {
      for (let obj in viewMap) {
        if (viewMap[obj].key == canvasKey) {
          if (
            !isNotPresent(viewMap[obj].childs) &&
            viewMap[obj].childs !== undefined
          ) {
            return viewMap[obj].childs;
          }
        }
        if (
          !isNotPresent(viewMap[obj].childs) &&
          viewMap[obj].childs !== undefined
        ) {
          let result = this.getCanvasChilds(viewMap[obj].childs, canvasKey);
          if (result) {
            return result;
          }
        }
      }
    }
    return undefined; // explicit return if nothing is found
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
      this.commonService
    );

    this.gridsterPolicy['body'] = structuredClone(this.viewMap.body) as any;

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
        null,
        null,
        null,
        'body'
      );
    const containerArray = findObjectWithValRepresentation(
      this.gridsterPolicy['body'],
      '1240',
      26,
      []
    );
    const isMagicEnabled = this.commonService.getMagicMode();

    // containerKeys.forEach((key) => {
    containerArray.forEach((containerObject: any) => {
      const output = fixLayoutWithScreenSize(
        containerObject['1240'].childs,
        rowsBasedOnValRepresentation,
        '1240',
        isMagicEnabled
      );
      const maxHeight = Math.max(output.maxHeight[0], output.maxHeight[1]);
      containerObject['1240'].layout.rows = Math.ceil(maxHeight * 1.5) + 5;

      console.log('This is the container object', containerObject);
    });

    // this.isBodyLoading = false;
  }

  returnChilds(elemet: any) {
    return Object.keys(elemet || {});
  }
  hardocdeLoader: boolean = true;

  makeGenericPolicy() {
    this.genericGridsterPolicy['header'] = structuredClone(
      this.genericViewMap.header
    ) as any;
    makeGridsterPolicy(
      this.genericGridsterPolicy['header'],
      this.genericFields,
      this.genericFieldViews,
      this.genericdata,
      0,
      0,
      0,
      this.commonService
    );

    /**
     * While adding record or resource we are adding title and hiding fetch button
     */
    if (this.resourceId === 'addRecord' || this.resourceId === 'addResource') {
      Object.keys(this.genericGridsterPolicy['header']).forEach((gheader) => {
        if (
          this.genericGridsterPolicy['header'][gheader] &&
          this.genericGridsterPolicy['header'][gheader].key === 'name'
        ) {
          if (this.resourceId === 'addRecord') {
            this.genericGridsterPolicy['header'][gheader].fValue = 'Add Record';
            this.genericGridsterPolicy['header'][gheader]['1240'].fValue =
              'Add Record';
          } else {
            const selectTypeElement =
              this.commonService.getselectElementForAddResource();
            if (this.genericGridsterPolicy['header'][gheader]) {
              this.genericGridsterPolicy['header'][
                gheader
              ].fValue = `Add ${selectTypeElement?.name}`;
            }

            if (this.genericGridsterPolicy['header'][gheader]['1240']) {
              this.genericGridsterPolicy['header'][gheader][
                '1240'
              ].fValue = `Add ${selectTypeElement?.name}`;
            }
          }
        } else if (
          this.genericGridsterPolicy['header'][gheader] &&
          this.genericGridsterPolicy['header'][gheader].key === 'fetch' &&
          (this.resourceId === 'addRecord' || this.resourceId === 'addResource')
        ) {
          if (this.genericGridsterPolicy['header'][gheader]['1240']) {
            this.genericGridsterPolicy['header'][gheader][
              '1240'
            ].visible.isVisible = false;
            this.genericGridsterPolicy['header'][gheader]['1240'].isVisible =
              false;
          }
          if (this.genericGridsterPolicy['header'][gheader]) {
            this.genericGridsterPolicy['header'][gheader].visible.isVisible =
              false;
            this.genericGridsterPolicy['header'][gheader].isVisible = false;
          }
        }
      });
    }

    this.genericGridsterPolicy['body'] = structuredClone(
      this.genericViewMap.body
    ) as any;
    makeGridsterPolicy(
      this.genericGridsterPolicy['body'],
      this.genericFields,
      this.genericFieldViews,
      this.genericdata,
      0,
      0,
      0,
      this.commonService
    );

    const containerArray = findObjectWithValRepresentation(
      this.genericGridsterPolicy['body'],
      '1240',
      26,
      []
    );
    const isMagicEnabled = this.commonService.getMagicMode();

    containerArray.forEach((containerObject: any) => {
      const output = fixLayoutWithScreenSize(
        containerObject['1240'].childs,
        rowsBasedOnValRepresentation,
        '1240',
        isMagicEnabled
      );
      const maxHeight = Math.max(output.maxHeight[0], output.maxHeight[1]);
      containerObject['1240'].layout.rows = Math.ceil(maxHeight * 1.5) + 3;

      console.log('This is the container object', containerObject);

      this.genericContainerHeight = maxHeight * 1.5 * 16 + 48;
    });
  }

  addRecord(element: FieldInterface) {
    if (this.resourceId == 'addRecord') {
      let updateFields: any = {};

      let formValues = this.commonService.getGlobalFormValue();
      console.log('Form value global add record ', structuredClone(formValues));
      const differingValue = getNewValuesForDifferingKeys(
        formValues.oldValue,
        formValues.newValue,
        false
      );
      console.log(
        'Form value global add record differing value ',
        structuredClone(differingValue)
      );
      let keys = Object.keys(differingValue);
      let matchingFields = this.findMatchingFields(
        this.genericGridsterPolicy['body'],
        keys
      );
      if (keys.length > 0) {
        matchingFields = matchingFields.concat(
          this.findMatchingFields(this.gridsterPolicy['body'], keys)
        );
      }
      let errorMsg = FAILURE;
      console.log('Keys length ', keys, 'match fields ', matchingFields);
      const diffKeys = Object.keys(differingValue);
      // if (keys.length > 0) {
      for (let key of diffKeys) {
        console.log('Keys length in loop ', key);
        // let unflattenObj = unflattenObject(differingValue[key]);
        // console.log
        // updateFields = deepMerge(unflattenObj, updateFields);
        const foundField = matchingFields.find((item: any) => item[key]);
        console.log('Keys length Found field ', foundField);
        if (foundField) {
          let policyItem = foundField[key];
          errorMsg = fieldValidationAccordingToValueType(
            policyItem,
            differingValue,
            key,
            this.snackBar
          );
          if (errorMsg === FAILURE) return;
        }
      }
      // }
      if (errorMsg === SUCCESS) {
        const userCredentials = this.commonService.getUserCredentials();
        const updateData = {
          orgs_id: userCredentials.orgId,
          users_id: userCredentials.userId,
          roles_id: userCredentials.roleId,
          data: [differingValue],
          collection: this.collection,
          viewMapId: this.genericViewMapId,
          action: 1,
          // query: [['_id', 'in', [this.resourceId]]],
        };

        if (Object.keys(differingValue).length > 0) {
          console.log('updated data in global save', updateData);
          this.isBodyLoading = true;
          this.backendService.write(updateData).subscribe(
            (result: any) => {
              let error = false;
              this.isBodyLoading = false;
              result.data.forEach((d: any) => {
                if (d.status === UNAUTHORIZED) {
                  error = true;
                  this.snackBar.openFromComponent(
                    ToasterComponent,
                    showAPIStatus([], d.message, 'write')
                  );
                }
              });

              if (!error) {
                this.commonService.resetGlobalFormValue();
                const qParams = this.activatedRoute.snapshot.queryParams;
                this.route.navigate(['/list'], {
                  queryParams: {
                    collection: qParams['collection'],
                    collectionId: qParams['collectionId'],
                    tabId: qParams['tabId'],
                    // key: qParams['key'],
                  },
                });
              }
            },
            (error) => {
              console.log('!! error from updateAPI', error);
              this.isBodyLoading = false;
              this.snackBar.openFromComponent(
                ToasterComponent,
                showAPIStatus([], error.error.message)
              );
            }
          );
        }
        console.log('Add Record has been called', updateFields);
      } else {
        this.snackBar.openFromComponent(
          ToasterComponent,
          showAPIStatus([], 'No data to save', 'write')
        );
      }
    } else {
      this.globalSubmit(element);
    }
  }

  addResource(element: FieldInterface) {
    if (this.resourceId == 'addResource') {
      let updateFields: any = {};

      let formValues = this.commonService.getGlobalFormValue();
      console.log('Differing value is here form values ', formValues);
      const differingValue = getNewValuesForDifferingKeys(
        formValues.oldValue,
        formValues.newValue,
        false
      );
      let keys = Object.keys(differingValue);
      let matchingFields = this.findMatchingFields(
        this.genericGridsterPolicy['body'],
        keys
      );
      if (keys.length > 0) {
        matchingFields = matchingFields.concat(
          this.findMatchingFields(this.gridsterPolicy['body'], keys)
        );
      }
      let errorMsg = FAILURE;
      const diffKeys = Object.keys(differingValue);
      for (let key of diffKeys) {
        // let unflattenObj = unflattenObject(formValues[key]);
        // updateFields = deepMerge(unflattenObj, updateFields);
        // console.log('Add resource has been called', unflattenObj);
        const foundField = matchingFields.find((item: any) => item[key]);
        console.log('Keys length Found field ', foundField);
        if (foundField) {
          let policyItem = foundField[key];
          errorMsg = fieldValidationAccordingToValueType(
            policyItem,
            differingValue,
            key,
            this.snackBar
          );
          if (errorMsg === FAILURE) return;
        }
      }
      if (errorMsg === SUCCESS) {
        let typeCollection =
          this.collection.substring(0, this.collection.length - 1) + 'types_id';
        differingValue[typeCollection] = this.resourceType;
        console.log('Differing value is here ', differingValue);
        const userCredentials = this.commonService.getUserCredentials();
        const updateData = {
          orgs_id: userCredentials.orgId,
          users_id: userCredentials.userId,
          roles_id: userCredentials.roleId,
          data: [differingValue],
          collection: this.collection,
          viewMapId: [this.genericViewMapId],
          action: 1,
          typeId: this.resourceType,
          // query: [['_id', 'in', [this.resourceId]]],
        };
        if (this.viewMapId) updateData.viewMapId.push(this.viewMapId);

        if (Object.keys(differingValue).length > 0) {
          console.log('updated data in global save', updateData);
          this.isBodyLoading = true;
          this.backendService.write(updateData).subscribe(
            (result: any) => {
              let error = false;
              this.isBodyLoading = false;
              result.data.forEach((d: any) => {
                if (!API_SUCCESS.includes(d.status)) {
                  error = true;
                  this.snackBar.openFromComponent(
                    ToasterComponent,
                    showAPIStatus([], d.message, 'write')
                  );
                }
              });
              if (!error) {
                const qParams = this.activatedRoute.snapshot.queryParams;
                this.route.navigate(['/list'], {
                  queryParams: {
                    collection: qParams['collection'],
                    collectionId: qParams['collectionId'],
                    tabId: qParams['tabId'],
                  },
                });
              }
            },
            (error) => {
              console.log('!! error from updateAPI', error);
              this.isBodyLoading = false;
              this.snackBar.openFromComponent(
                ToasterComponent,
                showAPIStatus([], error.error.message)
              );
            }
          );
        }
      } else {
        this.snackBar.openFromComponent(
          ToasterComponent,
          showAPIStatus([], 'No data to save', 'write')
        );
      }
    } else {
      this.globalSubmit(element);
    }
  }

  addWidgetModal(element: any) {
    if (!this.isMagicModeEnabled) {
      let canvasFoundInCommon: any = undefined;
      let canvasFoundInType: any = undefined;

      let modalData = {};
      //Check where the clicked canvas is present-------------
      if (this.genericGridsterPolicy !== undefined) {
        //This function checks if that canvas is present in given viewMap
        let foundInCommon = returnFieldPresentInViewMap(
          element.resourceId,
          this.genericGridsterPolicy['body']
        );
        if (foundInCommon !== undefined) {
          canvasFoundInCommon = foundInCommon;
        }
      }

      if (this.gridsterPolicy !== undefined && !this.noViewMapFound) {
        let foundInType = returnFieldPresentInViewMap(
          element.resourceId,
          this.gridsterPolicy['body']
        );
        if (foundInType !== undefined) {
          canvasFoundInType = foundInType;
        }
      }

      if (canvasFoundInCommon !== undefined && canvasFoundInType == undefined) {
        let widgetDimensions: any = [];

        let canvasChilds = Object.keys(canvasFoundInCommon.childs);
        canvasChilds.forEach((key: string) => {
          widgetDimensions.push(canvasFoundInCommon.childs[key]['1240'].layout);
        });
        modalData = {
          widgets: structuredClone(Object.values(canvasFoundInCommon.childs)),
          dashboard: {
            _id: this.resourceId,
            canvasKey: canvasFoundInCommon.key,
            viewMapId: this.entireCommonViewMap['_id'],
            viewMap: this.entireCommonViewMap,
          },
          collection: this.collection,
          typeId: this.viewMapType,
          existingWidgetDimension: widgetDimensions,
        };
      } else if (
        canvasFoundInCommon == undefined &&
        canvasFoundInType !== undefined
      ) {
        let widgetDimensions: any = [];

        let canvasChilds = Object.keys(canvasFoundInType.childs);
        canvasChilds.forEach((key: string) => {
          widgetDimensions.push(canvasFoundInType.childs[key]['1240'].layout);
        });

        modalData = {
          widgets: structuredClone(Object.values(canvasFoundInType.childs)),
          dashboard: {
            _id: this.resourceId,
            canvasKey: canvasFoundInType.key,
            viewMapId: this.entireTypeViewMap['_id'],
            viewMap: this.entireTypeViewMap,
          },
          collection: this.collection,
          typeId: this.viewMapType,
          existingWidgetDimension: widgetDimensions,
        };
      } else {
        console.error('No Canvas Found');
      }
      //-------------------------------------------------------

      const addWidgetDialog = this.dialog.open(AddWidgetModalComponent, {
        height: '75vh',
        width: '60vw',
        data: modalData,
      });
    }
  }

  globalFetch(element: FieldInterface) {
    // this.getViewMap();
    this.isBodyLoading = true;
    this.processViewMapResponse(this.getViewMapResult, false, false, element);
  }
  globalSubmit(element: FieldInterface) {
    const formValue = this.commonService.getGlobalFormValue();
    const differingValue = getNewValuesForDifferingKeys(
      formValue.oldValue,
      formValue.newValue
    );
    console.log(
      'Global Submit has been called',
      element,
      formValue,
      differingValue,
      this.resourceId
    );

    //make array of keys to match
    let keysArray = Object.keys(differingValue);
    //make an array of objects that will store the object matchedof matching keys
    //traverse through generic gridster policy first and then type specific policy if keysArray is empty
    //pop the item in keys array if matched and store in saveObjects
    //now we have a savObjects array that contains the key as well as the valueType
    //do validations and only then update
    let matchingFields = this.findMatchingFields(
      this.genericGridsterPolicy['body'],
      keysArray
    );
    if (keysArray.length > 0) {
      matchingFields = matchingFields.concat(
        this.findMatchingFields(this.gridsterPolicy['body'], keysArray)
      );
    }
    console.log(
      'foundfields',
      matchingFields,
      keysArray,
      this.genericGridsterPolicy
    );
    let errorMsg = SUCCESS;
    if (!this.isMagicModeEnabled) {
      // item = structuredClone(item);

      const diffKeys = Object.keys(differingValue);
      for (let key of diffKeys) {
        const foundField = matchingFields.find((item: any) => item[key]);
        if (foundField) {
          let policyItem = foundField[key];
          errorMsg = fieldValidationAccordingToValueType(
            policyItem,
            differingValue,
            key,
            this.snackBar
          );
          if (errorMsg === FAILURE) return;
          //! Temporary code for validation is commented
          // if (policyItem.valueType != undefined) {
          //   let inputValue = differingValue[key];

          //   if (
          //     VALUE_TYPE_ENUM[policyItem.valueType] == 'integer' &&
          //     inputValue.length > 0
          //   ) {
          //     console.log('in validation of integer', inputValue.includes('.'));
          //     if (policyItem.type == REV_TYPE_ENUM['DATETIME']) {
          //       //checking datetime format
          //       if (
          //         policyItem[1240].valRepresentation ==
          //         REV_VAL_REPRESENTATION['DATE_TIME_PICKER']
          //       ) {
          //         console.log(
          //           'in validation of DateTime',
          //           policyItem[1240].valRepresentation,
          //         );

          //         // const dateTimeRegex =
          //         //   /^\d{2}\/\d{2}\/\d{4}, \d{2}:\d{2}:\d{2} (AM|PM)$/;
          //         const dateTimeRegex =
          //           /^(0[1-9]|[12]\d|3[01])\/(0[1-9]|1[0-2])\/\d{4}, (0[1-9]|1[0-2]):[0-5]\d:[0-5]\d ([Aa][Mm]|[Pp][Mm])$/;

          //         // Validate the format first using regex
          //         // &&
          //         //   inputValue.length !== 23  //! reverify
          //         if (!dateTimeRegex.test(inputValue)) {
          //           // console.error('Invalid format: should be DD/MM/YYYY, HH:MM:SS AM/PM');
          //           errorMsg = `${policyItem.label}: Invalid format`;
          //         } else {
          //           // Ensure the input has both date and time parts
          //           const [datePart, timePartWithPeriod] =
          //             inputValue.split(', '); // Split by comma and space
          //           if (!datePart || !timePartWithPeriod) {
          //             // console.error('Invalid input format: missing date or time part');
          //             errorMsg = `${policyItem.label}: Invalid format`;
          //           }

          //           const [day, month, year] = datePart.split('/'); // Keep these as strings for now
          //           const [timePart, period] = timePartWithPeriod.split(' '); // Split time and period (AM/PM)
          //           const [hours, minutes, seconds] = timePart.split(':'); // Keep these as strings for now

          //           // Ensure all parts are present
          //           if (
          //             !day ||
          //             !month ||
          //             !year ||
          //             !hours ||
          //             !minutes ||
          //             !seconds ||
          //             !period
          //           ) {
          //             // console.error('Incomplete date or time values');
          //             errorMsg = `${policyItem.label}: Incomplete/Invalid date or time values`;
          //           }

          //           // Convert day, month, year, hours, minutes, and seconds to numbers
          //           const dayNum = parseInt(day, 10);
          //           const monthNum = parseInt(month, 10);
          //           const yearNum = parseInt(year, 10);
          //           const hoursNum = parseInt(hours, 10);
          //           const minutesNum = parseInt(minutes, 10);
          //           const secondsNum = parseInt(seconds, 10);

          //           // Validate month range
          //           if (monthNum < 1 || monthNum > 12) {
          //             // console.error('Invalid month: must be between 1 and 12');
          //             errorMsg = `${policyItem.label}: Invalid Date and Time`;
          //           }

          //           // Validate day range (considering leap years)
          //           const isLeapYear = (year: number) =>
          //             (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
          //           const daysInMonth = [
          //             31,
          //             isLeapYear(yearNum) ? 29 : 28,
          //             31,
          //             30,
          //             31,
          //             30,
          //             31,
          //             31,
          //             30,
          //             31,
          //             30,
          //             31,
          //           ];

          //           if (dayNum < 1 || dayNum > daysInMonth[monthNum - 1]) {
          //             // console.error(
          //             //   `Day must be between 1 and ${
          //             //     daysInMonth[monthNum - 1]
          //             //   } for month ${monthNum}`
          //             // );
          //             errorMsg = `${policyItem.label}: Invalid Date and Time`;
          //           }

          //           // Validate year range (optional, modify as per your requirement)
          //           if (yearNum < 1000 || yearNum > 3500) {
          //             // console.error('Invalid year');
          //             errorMsg = `${policyItem.label}: Invalid Date`;
          //           }

          //           // Validate hours, minutes, and seconds range
          //           if (hoursNum < 1 || hoursNum > 12) {
          //             // console.error('Invalid hours: must be between 1 and 12');
          //             errorMsg = `${policyItem.label}: Invalid Time`;
          //           }
          //           if (minutesNum < 0 || minutesNum >= 60) {
          //             // console.error('Invalid minutes: must be between 0 and 59');
          //             errorMsg = `${policyItem.label}: Invalid Time`;
          //           }
          //           if (secondsNum < 0 || secondsNum >= 60) {
          //             // console.error('Invalid seconds: must be between 0 and 59');
          //             errorMsg = `${policyItem.label}: Invalid Time`;
          //           }

          //           // Validate AM/PM
          //           if (
          //             period.toLowerCase() !== 'am' &&
          //             period.toLowerCase() !== 'pm'
          //           ) {
          //             // console.error('Invalid period: must be AM or PM');
          //             errorMsg = `${policyItem.label}: Invalid Time`;
          //           }

          //           // Convert to 24-hour format based on AM/PM
          //           let hours24 = hoursNum;
          //           if (period.toLowerCase() === 'pm' && hoursNum < 12) {
          //             hours24 += 12;
          //           } else if (
          //             period.toLowerCase() === 'am' &&
          //             hoursNum === 12
          //           ) {
          //             hours24 = 0; // Midnight case
          //           }

          //           // If all validations pass, create the Date object
          //           let newDate = new Date(
          //             yearNum,
          //             monthNum - 1,
          //             dayNum,
          //             hours24,
          //             minutesNum,
          //             secondsNum,
          //           );

          //           // Convert the date to UTC or use as needed
          //           inputValue = localToUtc(newDate);
          //         }
          //         if (inputValue === undefined || inputValue === null)
          //           errorMsg = `${policyItem.label}: Invalid Date and Time`;
          //         // this.valueChanged(this.element.fValue);
          //         console.log(inputValue, 'successfully changed and saved');

          //         // const dateTimeRegex =
          //         //   /^(0[1-9]|[12][0-9]|3[01])\/(0[1-9]|1[0-2])\/\d{4}, (0[1-9]|1[0-2]):([0-5][0-9]):([0-5][0-9]) (AM|PM)$/;
          //         // const dateTimeRegex =
          //         //   /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), \d{1,2} (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \d{4} \d{2}:\d{2}:\d{2} GMT$/;

          //         // if (1) {
          //         //   if (errorMsg.length > 0) {
          //         //     errorMsg += `, ${policyItem.label} : invalid Format `;
          //         //   } else {
          //         //     errorMsg += `${policyItem.label}: invalid Format`;
          //         //   }
          //         // }
          //       } else if (
          //         policyItem[1240].valRepresentation ==
          //         REV_VAL_REPRESENTATION['DATE_PICKER']
          //       ) {
          //         console.log(
          //           'in validation of Date',
          //           policyItem[1240].valRepresentation,
          //         );
          //         const dateRegex =
          //           /^(0[1-9]|[12]\d|3[01])\/(0[1-9]|1[0-2])\/\d{4}$/;
          //         // && inputValue.length !== 10) //! reverify
          //         if (!dateRegex.test(inputValue)) {
          //           errorMsg = `${policyItem.label}: Invalid format`;
          //         } else {
          //           // Split the date part
          //           const [day, month, year] = inputValue.split('/'); // Keep these as strings for now

          //           // Ensure all parts are present
          //           if (!day || !month || !year) {
          //             errorMsg = `${policyItem.label}: Incomplete/Invalid Date`;
          //           }

          //           // Convert day, month, and year to numbers
          //           const dayNum = parseInt(day, 10);
          //           const monthNum = parseInt(month, 10);
          //           const yearNum = parseInt(year, 10);

          //           // Validate month range
          //           if (monthNum < 1 || monthNum > 12) {
          //             errorMsg = `${policyItem.label}: Invalid Date`;
          //           }

          //           // Validate day range (considering leap years)
          //           const isLeapYear = (year: number) =>
          //             (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
          //           const daysInMonth = [
          //             31,
          //             isLeapYear(yearNum) ? 29 : 28,
          //             31,
          //             30,
          //             31,
          //             30,
          //             31,
          //             31,
          //             30,
          //             31,
          //             30,
          //             31,
          //           ];

          //           if (dayNum < 1 || dayNum > daysInMonth[monthNum - 1]) {
          //             errorMsg = `${policyItem.label}: Invalid Date`;
          //           }

          //           // Validate year range (optional, modify as per your requirement)
          //           if (yearNum < 1000 || yearNum > 3500) {
          //             errorMsg = `${policyItem.label}: Invalid year`;
          //           }

          //           // If all validations pass, create the Date object
          //           let newDate = new Date(yearNum, monthNum - 1, dayNum);

          //           // Convert the date to UTC or use as needed
          //           inputValue = localToUtc(newDate);
          //         }
          //         if (inputValue === undefined || inputValue === null)
          //           errorMsg = `${policyItem.label}: Invalid Date`;
          //         // this.valueChanged(this.element.fValue);
          //         console.log(
          //           inputValue,
          //           this.utcToEpoch(inputValue),
          //           'successfully changed and saved',
          //         );
          //       } else if (
          //         policyItem[1240].valRepresentation ==
          //         REV_VAL_REPRESENTATION['TIME_PICKER']
          //       ) {
          //         console.log(
          //           'in validation of Time',
          //           policyItem[1240].valRepresentation,
          //         );

          //         const timeRegex =
          //           /^(0[0-9]|1[0-2]):([0-5][0-9]):([0-5][0-9]) ([Aa][Mm]|[Pp][Mm])$/;

          //         if (!timeRegex.test(inputValue)) {
          //           errorMsg = `${policyItem.label}: Invalid format`;
          //         }

          //         // Split the time into parts
          //         const [time, period] = inputValue.split(' ');
          //         const [hours, minutes, seconds] = time.split(':');

          //         // Ensure all parts are present
          //         if (!hours || !minutes || !seconds || !period) {
          //           errorMsg = `${policyItem.label}: Incomplete/Invalid Time`;
          //         }

          //         // Convert hours, minutes, and seconds to numbers
          //         const hoursNum = parseInt(hours, 10);
          //         const minutesNum = parseInt(minutes, 10);
          //         const secondsNum = parseInt(seconds, 10);

          //         // Validate hour range (01-12 for 12-hour format)
          //         if (hoursNum < 1 || hoursNum > 12) {
          //           errorMsg = `${policyItem.label}: Invalid Time`;
          //         }

          //         // Validate minute and second range (0-59)
          //         if (minutesNum < 0 || minutesNum > 59) {
          //           errorMsg = `${policyItem.label}: Invalid Time`;
          //         }

          //         if (secondsNum < 0 || secondsNum > 59) {
          //           errorMsg = `${policyItem.label}: Invalid Time`;
          //         }

          //         // Additional check for invalid characters like alphanumerics
          //         if (
          //           isNaN(hoursNum) ||
          //           isNaN(minutesNum) ||
          //           isNaN(secondsNum)
          //         ) {
          //           errorMsg = `${policyItem.label}: Invalid Time`;
          //         }

          //         // Apply AM/PM conversion to 24-hour format
          //         let adjustedHours = hoursNum;

          //         if (period.toUpperCase() === 'PM' && hoursNum !== 12) {
          //           adjustedHours = hoursNum + 12; // Convert PM hours to 24-hour format
          //         } else if (period.toUpperCase() === 'AM' && hoursNum === 12) {
          //           adjustedHours = 0; // Midnight case (12 AM)
          //         }

          //         // If all validations pass, convert the time into seconds
          //         if (!errorMsg) {
          //           inputValue =
          //             adjustedHours * 3600 + minutesNum * 60 + secondsNum;

          //           // Use the validated time as needed
          //           console.log(inputValue, 'successfully changed and saved');
          //         } else {
          //           console.error(errorMsg);
          //         }
          //       }
          //       if (
          //         policyItem[1240].valRepresentation ==
          //           REV_VAL_REPRESENTATION['DATE_PICKER'] ||
          //         policyItem[1240].valRepresentation ==
          //           REV_VAL_REPRESENTATION['DATE_TIME_PICKER']
          //       ) {
          //         inputValue = this.utcToEpoch(inputValue);
          //       }
          //       differingValue[key] = inputValue;
          //       console.log(
          //         'inside epoch conversion',
          //         typeof inputValue,
          //         inputValue,
          //         differingValue[key],
          //       );
          //     }
          //     if (!this.isNumeric(inputValue)) {
          //       if (!Number.isNaN(inputValue))
          //         if (policyItem.type != 5)
          //           if (inputValue.includes('.') || !this.isNumeric(inputValue)) {
          //             if (errorMsg.length > 0) {
          //               errorMsg += `, ${policyItem.label} , should be an integer`;
          //             } else {
          //               errorMsg += `${policyItem.label} should be an integer`;
          //             }
          //           }
          //       // this.throwError(`not a number ${policyItem.label}`);
          //     } else {
          //       differingValue[key] = parseInt(differingValue[key]);
          //       console.log(
          //         'epoch valid integer ',
          //         inputValue,
          //         differingValue[key],
          //       );
          //     }
          //   } else if (
          //     VALUE_TYPE_ENUM[policyItem.valueType] == 'float' &&
          //     inputValue !== null &&
          //     inputValue?.length > 0
          //   ) {
          //     console.log('floasr');

          //     if (this.isNumeric(inputValue)) {
          //       differingValue[key] = parseFloat(inputValue);
          //     }
          //     if (Number.isInteger(parseFloat(inputValue))) {
          //       differingValue[key] = parseFloat(differingValue[key]);
          //       console.log(
          //         'converting to float',
          //         typeof differingValue[key],
          //         differingValue[key],
          //       );
          //     } else if (
          //       typeof inputValue == 'boolean' ||
          //       typeof inputValue == 'string'
          //     ) {
          //       console.log(
          //         'entered value is a string/boolean',
          //         typeof +inputValue,
          //       );
          //       if (typeof inputValue == 'string') {
          //         if (!isNaN(+inputValue)) {
          //           differingValue[key] = +inputValue;
          //         } else {
          //           if (errorMsg.length > 0) {
          //             errorMsg += `, ${policyItem.label} should be a float`;
          //           } else {
          //             errorMsg += `${policyItem.label} should be a float`;
          //           }
          //         }
          //       } else {
          //         if (errorMsg.length > 0) {
          //           errorMsg += `, ${policyItem.label} should be a float`;
          //         } else {
          //           errorMsg += `${policyItem.label} should be a float`;
          //         }
          //       }
          //     }
          //     // if (!this.isFloat(inputValue)) {
          //     //   if (errorMsg.length > 0) {
          //     //     errorMsg += `, ${policyItem.label} should be a float`;
          //     //   } else {
          //     //     errorMsg += `${policyItem.label} should be a float`;
          //     //   }
          //     //   // this.throwError(`not a  ${policyItem.label}`);
          //     // } else {
          //     //   differingValue[key] = parseFloat(differingValue[key]);
          //     // }
          //   } else if (
          //     VALUE_TYPE_ENUM[policyItem.valueType] == 'boolean' &&
          //     inputValue !== null &&
          //     inputValue.length > 0
          //   ) {
          //     console.log('in validation of boolean', typeof inputValue);
          //     if (inputValue !== 'true' && inputValue !== 'false') {
          //       if (errorMsg.length > 0) {
          //         errorMsg += `, ${policyItem.label} should be a boolean`;
          //       } else {
          //         errorMsg += `${policyItem.label} should be a boolean`;
          //       }
          //     }
          //   } else if (
          //     VALUE_TYPE_ENUM[policyItem.valueType] == 'string' &&
          //     inputValue?.length > 0
          //   ) {
          //     console.log('in validation of string', typeof inputValue);
          //     differingValue[key] = inputValue;
          //   }

          //   if (errorMsg && errorMsg.length > 0) {
          //     this.throwError(errorMsg);
          //     return;
          //   }
          //   console.log(
          //     'matching value type...',
          //     typeof inputValue,
          //     differingValue[key],
          //   );
          // }
        }
        console.log(key, differingValue[key]); // Outputs key and its corresponding value
      }
    }

    // return;
    if (Object.keys(differingValue).length == 0) {
      this.snackBar.openFromComponent(ToasterComponent, {
        duration: 2000,
        horizontalPosition: 'start',
        verticalPosition: 'bottom',
        data: {
          isInfo: true,
          title: 'No changes to save',
        },
      });
      return;
    }
    let value = {};
    if (isNotPresent(element.partialEdit) || element.partialEdit) {
      value = differingValue;
    } else {
      console.log('$partialEdit ', formValue, element.partialEdit);
      value = mergeOldandNewValue(formValue.oldValue, formValue.newValue);
    }

    if (errorMsg === SUCCESS) {
      const userCredentials = this.commonService.getUserCredentials();

      differingValue['_id'] = this.resourceId;
      let updateData = {
        orgs_id: userCredentials.orgId,
        users_id: userCredentials.userId,
        roles_id: userCredentials.roleId,
        data: [value],
        collection: this.collection,
        typeId: this.viewMapType,
        viewMapId: [this.genericViewMapId],
        action: 1,
        // query: [['_id', 'in', [this.resourceId]]],
      };
      if (this.viewMapId) updateData.viewMapId.push(this.viewMapId);

      console.log('updated data in global save', updateData);
      this.isBodyLoading = true;
      this.backendService.updateAPI(updateData).subscribe(
        (result: any) => {
          console.log('UPDATE API RESULTS ', result);
          // console.log('UPDATE API RESULTS ', result);
          const updatedData = flattenObj(result.data[0].data);
          this.data = { ...this.data, ...updatedData };
          this.genericdata = { ...this.genericdata, ...updatedData };
          console.log('$updated data ', this.data, updatedData);
          if (this.viewMap) {
            this.makePolicy(); //!Need to check
          }
          this.makeGenericPolicy();
          this.commonService.resetGlobalFormValue();
          this.isBodyLoading = false;
          this.snackBar.openFromComponent(
            ToasterComponent,
            showAPIStatus(result.data, result.message)
          );
        },
        (error) => {
          console.log('!! error from updateAPI', error);
          this.isBodyLoading = false;
          this.snackBar.openFromComponent(
            ToasterComponent,
            showAPIStatus([], '')
          );
        }
      );
    }
    return;
    // let updateFields: any = {};

    // let formValues = this.commonService.getGlobalSave();
    // let keys = Object.keys(formValues);

    // if (keys.length > 0) {
    //   for (let key of keys) {
    //     let unflattenObj = unflattenObject(formValues[key]);
    //     updateFields = deepMerge(unflattenObj, updateFields);
    //   }
    // }

    // const userCredentials = this.commonService.getUserCredentials();
    // updateFields['_id'] = this.resourceId;
    // const updateData = {
    //   orgs_id: userCredentials.orgId,
    //   users_id: userCredentials.userId,
    //   roles_id: userCredentials.roleId,
    //   data: [updateFields],
    //   collection: this.collection,
    //   typeId: this.viewMapType,
    //   viewMapId: this.viewMapId || this.genericViewMapId,
    //   action: 1,
    //   // query: [['_id', 'in', [this.resourceId]]],
    // };

    // console.log('updated data in global save', updateData);
    // this.isBodyLoading = true;
    // this.backendService.updateAPI(updateData).subscribe(
    //   (result: any) => {
    //     console.log('UPDATE API RESULTS ', result);
    //     console.log('UPDATE API RESULTS ', result);
    //     const updatedData = flattenObj(result.data);
    //     this.data = { ...this.data, ...updatedData };
    //     this.makePolicy();
    //     this.commonService.clearGlobalSave();
    //     this.isBodyLoading = false;
    //     this.snackBar.openFromComponent(
    //       ToasterComponent,
    //       showAPIStatus(result.data, result.message)
    //     );
    //   },
    //   (error) => {
    //     console.log('!! error from updateAPI', error);
    //     this.isBodyLoading = false;
    //     this.snackBar.openFromComponent(
    //       ToasterComponent,
    //       showAPIStatus([], '')
    //     );
    //   }
    // );
  }

  findMatchingFields(
    policy: { [key: string]: FieldInterface },
    keys: string[]
  ): { [key: string]: FieldInterface }[] {
    let result: { [key: string]: FieldInterface }[] = []; // Result is now an array of objects

    for (const fieldid in policy) {
      const currentField = policy[fieldid];
      let keyIndex;
      // Check if the key matches
      console.log('currentfield', currentField, fieldid);

      if (currentField.key) {
        keyIndex = keys.indexOf(currentField.key);
        if (keyIndex !== -1) {
          // Push the entire fieldid element (as an object) into the result array
          result.push({ [currentField.key]: currentField });

          // Pop the matched key from the keys array
          keys.splice(keyIndex, 1);
        }
      }

      // Recursively check childs if they exist
      if (currentField.childs) {
        const childResult = this.findMatchingFields(currentField.childs, keys);
        // Concatenate the child results into the main result array
        result = result.concat(childResult);
      }

      // Stop traversing if no keys are left to match
      if (keys.length === 0) {
        break;
      }
    }

    return result;
  }

  deleteWidgetField(policy: FieldInterface) {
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
    this.backendService.delete(data).subscribe(
      (result) => {
        console.log('!! response from delete', result);
        this.deleteWidgetFieldView(policy);
      },
      (error: any) => {
        console.log('!! error from delete', error);
      }
    );
  }

  deleteWidgetFieldView(policy: FieldInterface) {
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

    this.backendService.delete(data).subscribe(
      (result) => {
        console.log('!! response from delete', result);
        this.removeWidgetFromViewMap(policy);
      },
      (error: any) => {
        console.log('!! error from delete', error);
      }
    );
  }

  removeWidgetFromViewMap(policy: FieldInterface) {
    let removedFieldViewId = false;
    let updatedViewMap: any = undefined;
    if (policy.fieldviews_id) {
      let presentInCommon = this.checkIfFieldViewIsPresentInViewMap(
        this.entireCommonViewMap.view.body,
        policy.fieldviews_id
      );

      let presentInType = this.checkIfFieldViewIsPresentInViewMap(
        this.entireTypeViewMap.view.body,
        policy.fieldviews_id
      );

      //field view could be present in either of the viewMaps
      if (presentInCommon && !presentInType) {
        removedFieldViewId = removeFromViewMap(
          this.entireCommonViewMap.view['body'],
          policy.fieldviews_id
        );
        updatedViewMap = this.entireCommonViewMap;
      } else if (!presentInCommon && presentInType) {
        removedFieldViewId = removeFromViewMap(
          this.entireTypeViewMap.view['body'],
          policy.fieldviews_id
        );
        updatedViewMap = this.entireTypeViewMap;
      }

      if (removedFieldViewId) {
        const userCredentials = this.commonService.getUserCredentials();
        let data = {
          _id: updatedViewMap._id,
          view: updatedViewMap.view,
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
        this.backendService.updateAPI(viewMapToBeUpdated).subscribe(
          (result) => {
            console.log('!! response from updateAPI', result);
            this.updateResource(
              policy,
              updatedViewMap,
              presentInCommon,
              presentInType
            );
          },
          (error: any) => {
            console.log('!! error from updateAPI', error);
          }
        );
      }
    }
  }

  updateResource(
    policy: any,
    viewMap: any,
    presentInCommon: boolean,
    presentInType: boolean
  ) {
    let widgetIds: any = [];
    let widgetCardFields: any = [];
    let widgetData: any;
    if (presentInCommon && !presentInType) {
      widgetCardFields = structuredClone(this.widgetCardFieldsInCommon);
      widgetData = this.widgetDataPerCanvasKeyInCommon;
    } else if (!presentInCommon && presentInType) {
      widgetCardFields = structuredClone(this.widgetCardFieldsInType);
      widgetData = this.widgetDataPerCanvasKeyInType;
    }

    let data: any = {};

    if (widgetData[policy.canvasId] !== undefined) {
      widgetData[policy.canvasId].forEach((widgets: any) => {
        if (widgets._id !== policy.resourceId) {
          widgetIds.push(widgets._id);
        }
      });
    }

    data['_id'] = this.resourceId;
    data[policy.canvasId] = widgetIds;
    const userCredentials = this.commonService.getUserCredentials();
    const updateData: any = {
      orgs_id: userCredentials.orgId,
      users_id: userCredentials.userId,
      roles_id: userCredentials.roleId,
      data: [data],
      collection: this.collection,
      viewMapId: viewMap._id,
      action: 1,
    };

    if (this.viewMapType !== undefined) {
      updateData['typeId'] = this.viewMapType;
    }
    this.backendService.updateAPI(updateData).subscribe(
      (result) => {
        console.log('!! response from updateAPI', result);
        // this.mockGetViewMap();
        this.isBodyLoading = false;
      },
      (error) => {
        console.log('!! error from updateAPI', error);
      }
    );
  }

  checkIfFieldViewIsPresentInViewMap(
    viewMap: any,
    fieldviews_id: string
  ): boolean {
    for (let key in viewMap) {
      if (viewMap.hasOwnProperty(key)) {
        // Check if the object has the 'fieldviews_id'
        if (viewMap[key].fieldviews_id === fieldviews_id) {
          return true;
        }

        // Recursively search in 'childs' if it exists
        if (viewMap[key].childs) {
          const result = this.checkIfFieldViewIsPresentInViewMap(
            viewMap[key].childs,
            fieldviews_id
          );
          if (result) {
            return true; // Return true if found in recursion
          }
        }
      }
    }

    // Return false if no match is found at any level
    return false;
  }

  utcToEpoch(datestring: Date) {
    const date = new Date(datestring);
    return Math.floor(date.getTime() / 1000);
  }
  throwError(message: string) {
    this.snackBar.openFromComponent(
      ToasterComponent,
      showAPIStatus([], message)
    );
  }
  isNumeric(str: string) {
    // Regular expression to check if the string contains only digits
    const regex = /^\d+$/;
    return regex.test(str);
  }
}
