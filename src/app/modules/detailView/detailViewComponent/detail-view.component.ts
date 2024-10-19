import { Component, OnDestroy, OnInit, ElementRef } from '@angular/core';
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
import { Subscription } from 'rxjs';
import { BackendService } from 'src/app/core/commonServices/backend.service';
import { CommonService } from 'src/app/core/commonServices/common.service';
import { AddWidgetModalComponent } from 'src/app/shared/atomicComponents/addWidgetModal/add-widget-modal.component';
import { ToasterComponent } from 'src/app/shared/atomicComponents/toaster/toaster.component';
import { rowsBasedOnValRepresentation } from 'src/app/utilities/constants/constants';
import {
  addAffectee,
  convertArrayToObject,
  deepMerge,
  findAndInsertWidgetViewMaps,
  findObjectByKey,
  findObjectWithValRepresentation,
  fixLayoutWithScreenSize,
  flattenObj,
  getKeysFromViewMap,
  getNewValuesForDifferingKeys,
  insertOptionsAndDataIntoWidget,
  isNotPresent,
  makeGridsterPolicy,
  newGETFormat,
  removeFromViewMap,
  returnFieldPresentInViewMap,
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
  viewMapTypes: any = [];
  resourceType!: string;
  navigationKey!: string;
  isGenericSelected: boolean = true;
  resourceId!: string;
  viewMapKey!: string;
  collection!: string;
  genericContainerHeight: number = 0;
  getFieldViewIds: any;
  isMagicModeEnabled: boolean = false;
  isBodyLoading: boolean = true;
  noViewMapFound: boolean = false;
  fields!: FieldInterface[];
  fieldViews!: FieldInterface[];
  data: any;
  entireCommonViewMap: any;
  entireTypeViewMap: any;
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

  ngOnInit(): void {
    console.log('Detail View is not init');

    if (this.route.url.includes('magic=true')) {
      this.isMagicModeEnabled = true;
    }
    setTimeout(() => {
      //! HARDCODE FOR ADD RECORD
      // if (this.resourceId == 'addRecord') {
      //   this.getViewMap('00000000', true, false);
      // } else if (this.resourceId == 'addResource') {
      //   this.getViewMap('00000000', true, false, true);
      //   this.getViewMap(this.resourceType, false, false, true);
      // } else {
      //   this.getViewMap();
      // }
    }, 2000);

    this.pageListener = this.commonService
      .getPageListener()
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
      if (params['resourceType'] != undefined) {
        this.resourceType = params['resourceType'];
      }
      if (params['resourceId'] != undefined) {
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

      //re-init flag when route params are changed
      if (params['magic'] != undefined) {
        this.isMagicModeEnabled = params['magic'];
      }
      if (params['key'] !== undefined) {
        this.navigationKey = params['key'];
        this.commonService.setNavigationKey(params['key']);
      }
      if (!this.isMagicModeEnabled || this.resourceId != undefined) {
        if (this.resourceId == 'addRecord') {
          this.getViewMap('00000000', true, false);
        } else if (this.resourceId == 'addResource') {
          this.getViewMap('00000000', true, false, true);
          this.getViewMap(this.resourceType, false, false, true);
        } else {
          this.getViewMap();
        }
      }
    });

    this.getTriggerGetViewMapSubscription = this.commonService
      .getTriggerGetViewMap()
      .subscribe((data: any) => {
        console.log('trgigger getViewMap', data, this.resourceId);
        this.viewMapTypes = data;
        if (data.length > 0 && this.resourceId == undefined) {
          this.getViewMap(data[0]._id, true);
          if (data[1] !== undefined) {
            this.getViewMap(data[1]._id, false);
          }
          if (data.length == 1 && this.collection != 'workflows') {
            // !DOING THIS FOR TIMEBEING
            this.noViewMapFound = true;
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
  }

  ctaFunctionCaller(element: FieldInterface) {
    if (element.cta) {
      if (element.cta['click'].detail?.url) {
        const functionName: string = element.cta['click'].detail?.url;

        switch (functionName) {
          case 'addWidgetModalInDetail':
            this.addWidgetModal(element);
            break;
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
        this.getViewMapResult = result;
        this.processViewMapResponse(result, addResource, isGeneric);
      },
      (error) => {
        console.log('!! error from read', error);
        this.isLoading = false;
        this.isBodyLoading = false;
        this.noViewMapFound = true;
      },
    );
  }

  processViewMapResponse(
    result: any,
    addResource?: boolean,
    isGeneric?: boolean,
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
    result.result.viewmaps.forEach((data: any) => {
      if (data.source != 'widgets') {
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
    }

    result.result.viewmaps.forEach((data: any) => {
      //include only common viewMaps and in case of workflows include viewMap with resourceId 00000000

      console.log('$complete VIewmap ', data);
      if (
        data.type !== '00000000' &&
        data.viewType != 4 &&
        data.resourceId == undefined
      ) {
        completeViewMap = data;
        this.viewMapId = data._id;
        this.viewMapType = data.type;
        this.entireTypeViewMap = structuredClone(data);
        this.viewMapTypes[1] = { _id: data.type };
      } else if (
        data.type == '00000000' &&
        data.viewType != 4 &&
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
      }
    });
    console.log('$complete VIewmap ', completeViewMap);

    if (completeViewMap != undefined) {
      let viewMapIds: any = [];
      findAndInsertWidgetViewMaps(
        this.widgetViewMaps,
        completeViewMap.view.body,
        viewMapIds,
      );
      findAndInsertWidgetViewMaps(
        this.widgetViewMaps,
        completeViewMap.view.header,
        viewMapIds,
      );

      viewMapIds.forEach((id: any) => {
        let matchingView = this.widgetViewMaps.find(
          (map: any) => map._id == id,
        );
        this.widgetViewMapsInType.push(structuredClone(matchingView));
      });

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

      this.widgetViewMapsInType.forEach((viewMap: any) => {
        if (canvasKeys !== undefined) {
          const [fieldKeys, fieldViewIDs, tableKeys, tableViewIDs, canvasKey] =
            getKeysFromViewMap(viewMap.view, {}, [], [], [], {}, []);
          fieldviews_id.push(...fieldViewIDs);
        }

        projection = { ...projection, ...fieldKeys };
        this.canvasKeysInType = canvasKeys;

        console.log(
          'These are canvas keys',
          fieldKeys,
          canvasKeys,
          viewMap.view,
        );
      });
      this.getViewData(query, projection, fieldviews_id, isGeneric);
    }
    if (fetchGenericViewMap) {
      this.getGenericViewMap(genericData);
    }
  }
  getGenericViewMap(type?: string) {
    console.log('$getting generic view map', type);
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

    let completeViewMap: any = type;

    if (completeViewMap != undefined) {
      let viewMapIds: any = [];
      findAndInsertWidgetViewMaps(
        this.widgetViewMaps,
        completeViewMap.view.body,
        viewMapIds,
      );
      findAndInsertWidgetViewMaps(
        this.widgetViewMaps,
        completeViewMap.view.header,
        viewMapIds,
      );

      viewMapIds.forEach((id: any) => {
        let matchingView = this.widgetViewMaps.find(
          (map: any) => map._id == id,
        );
        this.widgetViewMapsInCommon.push(structuredClone(matchingView));
      });

      this.genericViewMapId = completeViewMap._id;
      this.commonService.setCompleteViewMap(completeViewMap);
      this.genericViewMap = structuredClone(completeViewMap.view);
      this.commonService.setViewDetails(
        this.genericViewMap,
        this.genericViewMapId,
      );

      const [fieldKeys, fieldViewIDs, tableKeys, tableViewIDs, canvasKeys] =
        getKeysFromViewMap(this.genericViewMap, {}, [], [], [], {}, []);

      let query: any = '';
      let projection = fieldKeys;
      let fieldviews_id: string[] = fieldViewIDs || [];

      console.log('These are canvas keys', this.genericViewMap, canvasKeys);

      this.widgetViewMapsInCommon.forEach((viewMap: any) => {
        this.getFieldViewIds = [];

        if (canvasKeys !== undefined) {
          const [fieldKeys, fieldViewIDs, tableKeys, tableViewIDs, canvasKeys] =
            getKeysFromViewMap(viewMap.view, {}, [], [], [], {}, []);
          fieldviews_id.push(...fieldViewIDs);
        }

        projection = { ...projection, ...fieldKeys };
        this.canvasKeysInCommon = canvasKeys;

        console.log(
          'These are canvas keys',
          fieldKeys,
          canvasKeys,
          viewMap.view,
        );
      });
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
          if (this.resourceId == 'addRecord') {
            const navbarPolicyBody =
              this.commonService.getNavbarPolicy()['body'];
            const field = findObjectByKey(navbarPolicyBody, this.navigationKey);
            // this.genericdata['label'] = 'Add ' + field.label;
            // this.genericdata['name'] = 'Add ' + field.label;
            // this.genericdata['name'] = 'Add Record';
            // this.genericdata['label'] = 'Add Record ';

            console.log(
              'NAVIGATION KEY: ',
              field,
              this.resourceId,
              this.genericdata,
            );
          }
          this.makeGenericPolicy();
          addAffectee(this.genericGridsterPolicy);
          this.commonService.emitGridster(this.genericGridsterPolicy);
        } else {
          console.log('$IS GENERIC ', isGeneric, this.viewMap);

          this.makePolicy();
          addAffectee(this.gridsterPolicy);
          this.commonService.emitGridster(this.gridsterPolicy);
        }

        //!THIS IS NOW FOR WIDGETS AND CANVAS
        if (isGeneric) {
          console.log('This is the generic');

          //! ASSUMING WIDGET TYPE 109
          this.widgetFieldsInCommon = result.result.fields.filter(
            (obj: any) => obj.type == 109,
          );

          this.widgetCardFieldsInCommon = result.result.fields.filter(
            (obj: any) => obj.type == 15,
          );
          console.log(
            '$widget Fields ',
            this.widgetFieldsInCommon,
            this.widgetCardFieldsInCommon,
          );

          //!THIS SHOULD BE OPTIMIZED LATER

          if (
            this.canvasKeysInCommon !== undefined &&
            this.canvasKeysInCommon.length > 0
          ) {
            let canvasChilds = this.getCanvasChilds(
              this.genericGridsterPolicy['body'],
              this.canvasKeysInCommon[0],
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
              this.widgetCardFieldsInCommon,
            );

            let widgetCardField = this.widgetCardFieldsInCommon.filter(
              (obj: any) => obj._id == widgetCardId,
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
              widgetCardViewMap.view.header,
            );

            makeGridsterPolicy(
              widgetCardViewMap.view.header,
              structuredClone(widgetInsideFields),
              result.result.fieldView,
              structuredClone(widgetData),
            );
            makeGridsterPolicy(
              widgetCardViewMap.view.body,
              structuredClone(widgetInsideFields),
              result.result.fieldView,
              widgetData,
            );
          });

          console.log(
            'These are the viewmaps',
            this.widgetDataPerIdInCommon,
            this.widgetsViewMapPerCardInCommon,
          );

          this.commonService.setWidgetData(this.widgetDataPerIdInCommon);
          //You can now view at least the title and other things of widget card, everything apart from data(actual widget)
          this.commonService.setWidgetPolicies(
            this.widgetsViewMapPerCardInCommon,
          );
          this.widgetReadInCommon(result.result.data);
        } else {
          console.log('This is the generic');

          //! ASSUMING WIDGET TYPE 109
          this.widgetFieldsInType = result.result.fields.filter(
            (obj: any) => obj.type == 109,
          );

          this.widgetCardFieldsInType = result.result.fields.filter(
            (obj: any) => obj.type == 15,
          );
          console.log(
            '$widget Fields ',
            this.widgetFieldsInType,
            this.widgetCardFieldsInType,
          );

          //!THIS SHOULD BE OPTIMIZED LATER

          if (this.canvasKeysInType && this.canvasKeysInType.length > 0) {
            let canvasChilds: any = {};
            for (let key of this.canvasKeysInType) {
              console.log('These are the canvas keys in type', key);
              let individualCanvasChilds = this.getCanvasChilds(
                this.gridsterPolicy['body'],
                key,
              );
              canvasChilds = { ...canvasChilds, ...individualCanvasChilds };
            }

            console.log(
              'These are the canvas keys in type',
              canvasChilds,
              this.gridsterPolicy['body'],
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
              (obj: any) => obj._id == widgetCardId,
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
              widgetCardViewMap.view.header,
            );

            makeGridsterPolicy(
              widgetCardViewMap.view.header,
              structuredClone(widgetInsideFields),
              structuredClone(result.result.fieldView),
              structuredClone(widgetData),
            );
            makeGridsterPolicy(
              widgetCardViewMap.view.body,
              structuredClone(widgetInsideFields),
              structuredClone(result.result.fieldView),
              structuredClone(widgetData),
            );
          });

          console.log(
            'These are the viewmaps',
            this.widgetDataPerIdInType,
            this.widgetsViewMapPerCardInType,
          );

          this.commonService.setWidgetData(this.widgetDataPerIdInType);
          //You can now view at least the title and other things of widget card, everything apart from data(actual widget)
          this.commonService.setWidgetPolicies(
            this.widgetsViewMapPerCardInType,
          );
          this.widgetReadInType(result.result.data);
        }
      },
      (error) => {
        console.log('!! error from read', error);
        this.commonService.setMagicModeLoaderListener(false);
        this.isBodyLoading = false;
        this.isLoading = false;
      },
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
            matchingWidgetInData,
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
          readData.fields['query'] =
            `parameters in ${parameter} and timeRange eq ${matchingWidget?.timeRange} and resourceId in ${resourceId} and source eq '${matchingWidget?.source}' and mathOperation eq '${matchingWidget?.mathOperation}'`;
          console.log('Second Read Mock Payload', readData, matchingWidget);

          this.backendService.readWidget(readData).subscribe((read) => {
            let options = matchingWidget.options;
            options.series.data = read.body.result.data[field.key];
            insertOptionsAndDataIntoWidget(
              widgetCardViewMap.view.body,
              field.key,
              options,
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
      this.widgetFieldsInCommon,
    );

    this.widgetCardFieldsInCommon.forEach((widgetCard: any) => {
      //Get the keys of current viewMap and match the fields received in second API (can there be duplicate keys?)
      let widgetCardViewMap =
        this.widgetsViewMapPerCardInCommon[widgetCard._id];
      const [fieldKeys, fieldViewIDs, tableKeys, tableViewIDs, canvasKeys] =
        getKeysFromViewMap(widgetCardViewMap.view, {}, []);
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
              (obj: any) => obj._id == widgetValueInField,
            );
          });
          let matchingWidget = matchingWidgetInData[0];
          console.log(
            'This is the value',
            matchingWidget,
            widgetValueInField,
            matchingWidgetInData,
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
          readData.fields['query'] =
            `parameters in ${parameter} and timeRange eq ${matchingWidget?.timeRange} and resourceId in ${resourceId} and source eq '${matchingWidget?.source}' and mathOperation eq '${matchingWidget?.mathOperation}'`;
          console.log('Second Read Mock Payload', readData, matchingWidget);

          this.backendService.readWidget(readData).subscribe((read) => {
            let options = matchingWidget.options;
            options.series.data = read.body.result.data[field.key];
            insertOptionsAndDataIntoWidget(
              widgetCardViewMap.view.body,
              field.key,
              options,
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
    console.log(
      '$makePolicy ',
      structuredClone(this.gridsterPolicy),
      structuredClone(this.viewMap),
    );

    console.log('gridPolicy ', this.gridsterPolicy, this.viewMap);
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
        null,
        null,
        null,
        'body',
      );
    const containerArray = findObjectWithValRepresentation(
      this.gridsterPolicy['body'],
      '1240',
      26,
      [],
    );
    const isMagicEnabled = this.commonService.getMagicMode();

    // containerKeys.forEach((key) => {
    containerArray.forEach((containerObject: any) => {
      const output = fixLayoutWithScreenSize(
        containerObject['1240'].childs,
        rowsBasedOnValRepresentation,
        '1240',
        isMagicEnabled,
      );
      console.log(
        'findObjectWithValRepresentation ',

        structuredClone(containerObject),
        this.gridsterPolicy['body'],
        output,
      );
      const maxHeight = Math.max(output.maxHeight[0], output.maxHeight[1]);
      console.log('MAXHEIGHT: ', maxHeight);
      containerObject['1240'].layout.rows = Math.ceil(maxHeight * 1.5) + 5;
    });
    console.log(
      'New gridster!Policy',
      structuredClone(this.gridsterPolicy),
      structuredClone(this.genericGridsterPolicy),
    );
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

    const containerArray = findObjectWithValRepresentation(
      this.genericGridsterPolicy['body'],
      '1240',
      26,
      [],
    );
    const isMagicEnabled = this.commonService.getMagicMode();

    containerArray.forEach((containerObject: any) => {
      // console.log(
      //   'findObjectWithValRepresentation ',
      //   containerObject,
      //   this.genericGridsterPolicy['body']
      // );

      const output = fixLayoutWithScreenSize(
        this.genericGridsterPolicy['body'][containerObject._id]['1240'].childs,
        rowsBasedOnValRepresentation,
        '1240',
        isMagicEnabled,
      );
      console.log('MAKE_GRIDSTER_POLICY ', output, output.maxHeight);
      const maxHeight = Math.max(output.maxHeight[0], output.maxHeight[1]);
      containerObject['1240'].layout.rows = Math.ceil(maxHeight * 1.5) + 2;
      this.genericContainerHeight = maxHeight * 1.5 * 16 + 32;
    });

    let policyKeys = Object.keys(this.genericGridsterPolicy['body']);
    // if (policyKeys.length > 0) {
    //   console.log(
    //     'These are the childs now',
    //     this.genericGridsterPolicy['body'][policyKeys[0]].childs
    //   );
    //   let commonContainer: any =
    //     this.genericGridsterPolicy['body'][policyKeys[0]];
    //   let h0 = 0;
    //   let h1 = 0;
    //   if (commonContainer) {
    //     let childKeys = Object.keys(commonContainer.childs);
    //     childKeys.forEach((key: string) => {
    //       let layout = commonContainer.childs[key]['1240'].layout;
    //       if (layout.x == 0) {
    //         if (commonContainer.childs[key]['1240'].valRepresentation == 27) {
    //           h0 += layout.rows;
    //         } else {
    //           h0 += layout.rows;
    //         }

    //         if (layout.cols == 2) {
    //           h1 += layout.rows;
    //         }
    //       } else if (layout.x == 1) {
    //         if (commonContainer.childs[key]['1240'].valRepresentation == 27) {
    //           h1 += layout.rows;
    //         } else {
    //           h1 += layout.rows;
    //         }
    //       }
    //       this.genericContainerHeight = Math.max(h0, h1) + 2;
    //     });
    //   }
    //   this.genericContainerHeight = this.genericContainerHeight * 16;

    //   console.log('These are rows in common', this.genericContainerHeight);
    // }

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
            let error = false;
            this.isBodyLoading = false;
            result.data.forEach((d: any) => {
              if (d.status === 401) {
                error = true;
                this.snackBar.openFromComponent(
                  ToasterComponent,
                  showAPIStatus([], d.error.message, 'write'),
                );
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
            this.isBodyLoading = false;
            const qParams = this.activatedRoute.snapshot.queryParams;
            this.route.navigate(['/list'], {
              queryParams: {
                collection: qParams['collection'],
                key: qParams['key'],
              },
            });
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
          this.genericGridsterPolicy['body'],
        );
        if (foundInCommon !== undefined) {
          canvasFoundInCommon = foundInCommon;
        }
      }

      if (this.gridsterPolicy !== undefined && !this.noViewMapFound) {
        let foundInType = returnFieldPresentInViewMap(
          element.resourceId,
          this.gridsterPolicy['body'],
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
    this.processViewMapResponse(this.getViewMapResult, false, false);
  }
  globalSubmit(element: FieldInterface) {
    const formValue = this.commonService.getGlobalFormValue();
    const differingValue = getNewValuesForDifferingKeys(
      formValue.oldValue,
      formValue.newValue,
    );
    console.log(
      'Global Submit has been called',
      formValue,
      differingValue,
      this.resourceId,
    );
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
    const userCredentials = this.commonService.getUserCredentials();

    differingValue['_id'] = this.resourceId;
    const updateData = {
      orgs_id: userCredentials.orgId,
      users_id: userCredentials.userId,
      roles_id: userCredentials.roleId,
      data: [differingValue],
      collection: this.collection,
      typeId: this.viewMapType,
      viewMapId: this.viewMapId || this.genericViewMapId,
      action: 1,
      // query: [['_id', 'in', [this.resourceId]]],
    };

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
        this.commonService.clearGlobalSave();
        this.isBodyLoading = false;
        this.snackBar.openFromComponent(
          ToasterComponent,
          showAPIStatus(result.data, result.message),
        );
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
      },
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
      },
    );
  }

  removeWidgetFromViewMap(policy: FieldInterface) {
    let removedFieldViewId = false;
    let updatedViewMap: any = undefined;
    if (policy.fieldviews_id) {
      let presentInCommon = this.checkIfFieldViewIsPresentInViewMap(
        this.entireCommonViewMap.view.body,
        policy.fieldviews_id,
      );

      let presentInType = this.checkIfFieldViewIsPresentInViewMap(
        this.entireTypeViewMap.view.body,
        policy.fieldviews_id,
      );

      //field view could be present in either of the viewMaps
      if (presentInCommon && !presentInType) {
        removedFieldViewId = removeFromViewMap(
          this.entireCommonViewMap.view['body'],
          policy.fieldviews_id,
        );
        updatedViewMap = this.entireCommonViewMap;
      } else if (!presentInCommon && presentInType) {
        removedFieldViewId = removeFromViewMap(
          this.entireTypeViewMap.view['body'],
          policy.fieldviews_id,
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
              presentInType,
            );
          },
          (error: any) => {
            console.log('!! error from updateAPI', error);
          },
        );
      }
    }
  }

  updateResource(
    policy: any,
    viewMap: any,
    presentInCommon: boolean,
    presentInType: boolean,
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
      },
    );
  }

  checkIfFieldViewIsPresentInViewMap(
    viewMap: any,
    fieldviews_id: string,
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
            fieldviews_id,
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
}
