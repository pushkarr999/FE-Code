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
  getFieldViewsOfCanvas,
  getKeysFromViewMap,
  isNotPresent,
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
  getFieldViewIds: any;
  isMagicModeEnabled: boolean = false;
  isBodyLoading: boolean = true;
  noViewMapFound: boolean = false;
  fields!: FieldInterface[];
  fieldViews!: FieldInterface[];
  data: any;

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
  subscription!: Subscription;
  pageListener!: Subscription;
  magicListener!: Subscription;
  canvasKeysInCommon: any;
  widgetViewMapsInCommon: any = [];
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

  hardcodedWidgetsFields = [
    {
      _id: '00016910',
      label: 'Card Chart',
      key: 'cardChart',
      valueType: 3,
      valueOptions: [{}],
      create: {
        canStore: true,
        condition: {
          dependentField: [],
          expr: '',
        },
      },
      edit: {
        isEditable: true,
        condition: {
          dependentField: [],
          expr: '',
        },
      },
      visible: {
        isVisible: true,
        condition: {
          dependentField: [],
          expr: '',
        },
      },
      update: {
        updateSource: 1,
        sendToDevice: true,
        condition: {
          dependentField: [],
          expr: '',
        },
      },
      onDelete: {
        type: 0,
        value: null,
      },
      parsing: {
        ui2db: {
          dependentField: [],
          parsing: '',
        },
        db2ui: {
          dependentField: [],
          parsing: '',
        },
        device2db: {
          dependentField: [],
          parsing: '',
        },
        db2device: {
          dependentField: [],
          parsing: '',
        },
      },
      validation: [],
      query: {
        userQuery: [],
        defaultQuery: [],
      },
      expr: {
        user: '',
        default: '',
      },
      realTimeUpdate: true,
      read: {
        getSource: 0,
        condition: {
          dependentField: [],
          expr: '',
        },
      },
      type: 109,
      copyValue: true,
      help: 'Widget Title',
      typeId: ['00000000', '00000001'],
      relation: {
        source: '',
        localKey: '',
        queryKey: '',
        projectionKey: '',
      },
      dbConfig: {
        dbType: 0,
        source: 'widgets',
        index: true,
        primaryKey: '_id',
        collectionType: false,
      },
      orgs_id: ['00000002'],
      orgs: [],
      group: [],
      systemField: true,
      placeHolder: null,
      logChanges: true,
      createdAt: '123456789',
      createdBy: '00000001',
      state: 0,
      accessControl: false,
      access: {
        view: [],
        control: [],
      },
      parentId: [],
      value: '',
      isDefault: false,
      default: {
        isDefault: false,
        value: 0,
        condition: {
          dependentField: [],
          expr: '',
        },
      },
      required: {
        isRequired: false,
        condition: {
          dependentField: [],
          expr: '',
        },
      },
      check: {
        isValueCheck: false,
      },
      unique: {
        isUnique: false,
        condition: {
          dependentField: [],
          expr: '',
        },
      },
      updatedAt: '1970-01-02T10:17:36.789+0000',
      __v: 0,
    },
    ,
    {
      _id: '00015338',
      label: 'Widgets Name',
      key: 'name',
      valueType: 3,
      valueOptions: [{}],
      create: {
        canStore: true,
        condition: {
          dependentField: [],
          expr: '',
        },
      },
      edit: {
        isEditable: true,
        condition: {
          dependentField: [],
          expr: '',
        },
      },
      visible: {
        isVisible: true,
        condition: {
          dependentField: [],
          expr: '',
        },
      },
      update: {
        updateSource: 1,
        sendToDevice: true,
        condition: {
          dependentField: [],
          expr: '',
        },
      },
      onDelete: {
        type: 0,
        value: null,
      },
      parsing: {
        ui2db: {
          dependentField: [],
          parsing: '',
        },
        db2ui: {
          dependentField: [],
          parsing: '',
        },
        device2db: {
          dependentField: [],
          parsing: '',
        },
        db2device: {
          dependentField: [],
          parsing: '',
        },
      },
      validation: [],
      query: {
        userQuery: [],
        defaultQuery: [],
      },
      expr: {
        user: '',
        default: '',
      },
      realTimeUpdate: true,
      read: {
        getSource: 0,
        condition: {
          dependentField: [],
          expr: '',
        },
      },
      type: 3,
      copyValue: true,
      help: 'Id',
      typeId: ['00000000'],
      relation: {
        source: null,
        localKey: '',
        queryKey: null,
        projectionKey: null,
      },
      dbConfig: {
        dbType: 0,
        source: 'widgets',
        index: false,
        primaryKey: '_id',
        collectionType: false,
      },
      orgs_id: ['00000002'],
      orgs: [],
      group: [],
      systemField: false,
      placeHolder: null,
      logChanges: true,
      createdAt: '123456789',
      createdBy: '00000001',
      state: 0,
      accessControl: false,
      access: {
        view: [
          '00000001',
          '00000002',
          '00000003',
          '00000004',
          '00000005',
          '00000006',
          '00000007',
        ],
        control: [
          '00000001',
          '00000002',
          '00000003',
          '00000004',
          '00000005',
          '00000006',
          '00000007',
        ],
      },
      parentId: [],
      value: null,
      isDefault: false,
      default: {
        isDefault: false,
      },
      required: {
        isRequired: false,
      },
      check: {
        isValueCheck: false,
      },
      unique: {
        isUnique: false,
      },
      updatedAt: '1970-01-02T10:17:36.789+0000',
      __v: 0,
    },
    {
      _id: '00016293',
      label: 'Line Chart',
      key: 'lineChart',
      valueType: 3,
      valueOptions: [{}],
      create: {
        canStore: true,
        condition: {
          dependentField: [],
          expr: '',
        },
      },
      edit: {
        isEditable: true,
        condition: {
          dependentField: [],
          expr: '',
        },
      },
      visible: {
        isVisible: true,
        condition: {
          dependentField: [],
          expr: '',
        },
      },
      update: {
        updateSource: 1,
        sendToDevice: true,
        condition: {
          dependentField: [],
          expr: '',
        },
      },
      onDelete: {
        type: 0,
        value: null,
      },
      parsing: {
        ui2db: {
          dependentField: [],
          parsing: '',
        },
        db2ui: {
          dependentField: [],
          parsing: '',
        },
        device2db: {
          dependentField: [],
          parsing: '',
        },
        db2device: {
          dependentField: [],
          parsing: '',
        },
      },
      validation: [],
      query: {
        userQuery: [],
        defaultQuery: [],
      },
      expr: {
        user: '',
        default: '',
      },
      realTimeUpdate: true,
      read: {
        getSource: 0,
        condition: {
          dependentField: [],
          expr: '',
        },
      },
      type: 109,
      copyValue: true,
      help: 'Widget Title',
      typeId: ['00000000', '00000001'],
      relation: {
        source: '',
        localKey: '',
        queryKey: '',
        projectionKey: '',
      },
      dbConfig: {
        dbType: 0,
        source: 'widgets',
        index: true,
        primaryKey: '_id',
        collectionType: false,
      },
      orgs_id: ['00000002'],
      orgs: [],
      group: [],
      systemField: true,
      placeHolder: null,
      logChanges: true,
      createdAt: '123456789',
      createdBy: '00000001',
      state: 0,
      accessControl: false,
      access: {
        view: [],
        control: [],
      },
      parentId: [],
      value: '',
      isDefault: false,
      default: {
        isDefault: false,
        value: 0,
        condition: {
          dependentField: [],
          expr: '',
        },
      },
      required: {
        isRequired: false,
        condition: {
          dependentField: [],
          expr: '',
        },
      },
      check: {
        isValueCheck: false,
      },
      unique: {
        isUnique: false,
        condition: {
          dependentField: [],
          expr: '',
        },
      },
      updatedAt: '1970-01-02T10:17:36.789+0000',
      __v: 0,
    },
    {
      _id: '00016911',
      label: '',
      key: 'widgetKebab',
      placeholder: '',
      valueType: 0,
      valueOptions: [{}],
      create: {
        canStore: false,
        condition: {
          dependentField: [],
          expr: '',
        },
      },
      default: {
        isDefault: false,
        value: 0,
        condition: {
          dependentField: [],
          expr: '',
        },
      },
      required: {
        isRequired: false,
        condition: {
          dependentField: [],
          expr: '',
        },
      },
      check: {
        isValueCheck: false,
        condition: {
          dependentField: [],
          expr: '',
        },
      },
      unique: {
        isUnique: false,
        condition: {
          dependentField: [],
          expr: '',
        },
      },
      edit: {
        condition: {
          dependentField: [],
          expr: '',
        },
        isEditable: false,
      },
      visible: {
        isVisible: true,
        condition: {
          dependentField: [],
          expr: '',
        },
      },
      update: {
        updateSource: 0,
        sendToDevice: false,
        condition: {
          dependentField: [],
          expr: '',
        },
      },
      onDelete: {
        type: 0,
        value: null,
      },
      parsing: {
        db2ui: {
          dependentField: [],
          parsing: '',
        },
        ui2db: {
          dependentField: [],
          parsing: '',
        },
        device2db: {
          dependentField: [],
          parsing: '',
        },
        db2device: {
          dependentField: [],
          parsing: '',
        },
      },
      validation: [],
      query: {
        userQuery: [],
        defaultQuery: [],
      },
      realTimeUpdate: true,
      getSource: 0,
      type: 107,
      copyValue: true,
      help: 'This is settings',
      relation: {},
      dbConfig: {
        dbType: 0,
        source: 'widgets',
        index: false,
      },
      orgs: [
        {
          orgs_id: '00000002',
          departments_id: '00000001',
        },
      ],
      group: [],
      systemField: true,
      logChanges: true,
      createdBy: '00000001',
      modifiedBy: '00000002',
      state: 0,
      accessControl: true,
      access: {
        view: [
          '00000001',
          '00000002',
          '00000003',
          '00000004',
          '00000005',
          '00000006',
          '00000007',
        ],
        control: [
          '00000001',
          '00000002',
          '00000003',
          '00000004',
          '00000005',
          '00000006',
          '00000007',
        ],
      },
      dependent: [],
      parentId: [],
      visibility: 1,
      orgs_id: [
        '00000002',
        '00000001',
        '00000003',
        '00000004',
        '00000005',
        '00000006',
        '00000007',
      ],
      read: {
        getSource: 0.0,
        condition: {
          dependentField: [],
          expr: '',
        },
      },
    },
    {
      _id: '00016994',
      label: 'Detail',
      key: 'widgetDetail',
      placeholder: '',
      valueType: 0,
      valueOptions: [{}],
      create: {
        canStore: false,
        condition: {
          dependentField: [],
          expr: '',
        },
      },
      default: {
        isDefault: false,
        value: 0,
        condition: {
          dependentField: [],
          expr: '',
        },
      },
      required: {
        isRequired: false,
        condition: {
          dependentField: [],
          expr: '',
        },
      },
      check: {
        isValueCheck: false,
        condition: {
          dependentField: [],
          expr: '',
        },
      },
      unique: {
        isUnique: false,
        condition: {
          dependentField: [],
          expr: '',
        },
      },
      edit: {
        condition: {
          dependentField: [],
          expr: '',
        },
        isEditable: false,
      },
      visible: {
        isVisible: true,
        condition: {
          dependentField: [],
          expr: '',
        },
      },
      update: {
        updateSource: 0,
        sendToDevice: false,
        condition: {
          dependentField: [],
          expr: '',
        },
      },
      onDelete: {
        type: 0,
        value: null,
      },
      parsing: {
        db2ui: {
          dependentField: [],
          parsing: '',
        },
        ui2db: {
          dependentField: [],
          parsing: '',
        },
        device2db: {
          dependentField: [],
          parsing: '',
        },
        db2device: {
          dependentField: [],
          parsing: '',
        },
      },
      validation: [],
      query: {
        userQuery: [],
        defaultQuery: [],
      },
      realTimeUpdate: true,
      getSource: 0,
      type: 106,
      copyValue: true,
      help: 'This is magic mode',
      relation: {},
      dbConfig: {
        dbType: 0,
        source: 'widgets',
        index: false,
      },
      orgs: [
        {
          orgs_id: '00000002',
          departments_id: '00000001',
        },
      ],
      group: [],
      systemField: true,
      logChanges: true,
      createdBy: '00000001',
      modifiedBy: '00000002',
      state: 0,
      accessControl: true,
      access: {
        view: [
          '00000001',
          '00000002',
          '00000003',
          '00000004',
          '00000005',
          '00000006',
          '00000007',
        ],
        control: [
          '00000001',
          '00000002',
          '00000003',
          '00000004',
          '00000005',
          '00000006',
          '00000007',
        ],
      },
      dependent: [],
      parentId: [],
      visibility: 1,
      orgs_id: [
        '00000002',
        '00000001',
        '00000003',
        '00000004',
        '00000005',
        '00000006',
        '00000007',
      ],
      read: {
        getSource: 0.0,
        condition: {
          dependentField: [],
          expr: '',
        },
      },
    },
    {
      _id: '00016912',
      label: 'Remove',
      key: 'widgetRemove',
      placeholder: '',
      valueType: 0,
      valueOptions: [{}],
      create: {
        canStore: false,
        condition: {
          dependentField: [],
          expr: '',
        },
      },
      default: {
        isDefault: false,
        value: 0,
        condition: {
          dependentField: [],
          expr: '',
        },
      },
      required: {
        isRequired: false,
        condition: {
          dependentField: [],
          expr: '',
        },
      },
      check: {
        isValueCheck: false,
        condition: {
          dependentField: [],
          expr: '',
        },
      },
      unique: {
        isUnique: false,
        condition: {
          dependentField: [],
          expr: '',
        },
      },
      edit: {
        condition: {
          dependentField: [],
          expr: '',
        },
        isEditable: false,
      },
      visible: {
        isVisible: true,
        condition: {
          dependentField: [],
          expr: '',
        },
      },
      update: {
        updateSource: 0,
        sendToDevice: false,
        condition: {
          dependentField: [],
          expr: '',
        },
      },
      onDelete: {
        type: 0,
        value: null,
      },
      parsing: {
        db2ui: {
          dependentField: [],
          parsing: '',
        },
        ui2db: {
          dependentField: [],
          parsing: '',
        },
        device2db: {
          dependentField: [],
          parsing: '',
        },
        db2device: {
          dependentField: [],
          parsing: '',
        },
      },
      validation: [],
      query: {
        userQuery: [],
        defaultQuery: [],
      },
      realTimeUpdate: true,
      getSource: 0,
      type: 0,
      copyValue: true,
      help: 'This is magic mode',
      relation: {},
      dbConfig: {
        dbType: 0,
        source: 'widgets',
        index: false,
      },
      orgs: [
        {
          orgs_id: '00000002',
          departments_id: '00000001',
        },
      ],
      group: [],
      systemField: true,
      logChanges: true,
      createdBy: '00000001',
      modifiedBy: '00000002',
      state: 0,
      accessControl: true,
      access: {
        view: [
          '00000001',
          '00000002',
          '00000003',
          '00000004',
          '00000005',
          '00000006',
          '00000007',
        ],
        control: [
          '00000001',
          '00000002',
          '00000003',
          '00000004',
          '00000005',
          '00000006',
          '00000007',
        ],
      },
      dependent: [],
      parentId: [],
      visibility: 1,
      orgs_id: [
        '00000002',
        '00000001',
        '00000003',
        '00000004',
        '00000005',
        '00000006',
        '00000007',
      ],
      read: {
        getSource: 0.0,
        condition: {
          dependentField: [],
          expr: '',
        },
      },
    },
  ];
  widgetFieldsInCommon: any;
  widgetCardFieldsInCommon: any;
  widgetsViewMapPerCard: any;
  widgetDataPerId: any;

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
          this.route.url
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
    private snackBar: MatSnackBar
  ) {}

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
        if (numberOfDetailViewMaps == 1 && addResource == undefined) {
          this.noViewMapFound = true;
        }

        result.result.viewmaps.forEach((data: any) => {
          if (data.type !== '00000000' && data.viewType != 4) {
            completeViewMap = data;
            this.viewMapId = data._id;
            this.viewMapType = data.type;

            this.viewMapTypes[1] = { _id: data.type };
          } else if (data.type == '00000000' && data.viewType != 4) {
            this.viewMapTypes[0] = { _id: '00000000' };
            genericData = data;
            fetchGenericViewMap = true;
          } else if (data.viewType == 4) {
            this.widgetViewMapsInCommon.push(structuredClone(data));
          }
        });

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
        if (fetchGenericViewMap) {
          this.getGenericViewMap(genericData);
        }
      },
      (error) => {
        console.log('!! error from read', error);
        this.isLoading = false;
        this.isBodyLoading = false;
        this.noViewMapFound = true;
      }
    );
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

      console.log('These are canvas keys', this.genericViewMap, canvasKeys);

      this.widgetViewMapsInCommon.forEach((viewMap: any) => {
        this.getFieldViewIds = [];

        if (canvasKeys !== undefined) {
          canvasKeys.forEach((canvasKey: any) => {
            getFieldViewsOfCanvas(
              viewMap.view.body,
              canvasKey,
              this.getFieldViewIds
            );
          });
        }

        projection = { ...projection, ...fieldKeys };
        this.canvasKeysInCommon = canvasKeys;
        fieldviews_id.push(...fieldViewIDs);
        console.log(
          'These are canvas keys',
          fieldKeys,
          canvasKeys,
          viewMap.view
        );
      });
      this.getViewData(query, projection, fieldviews_id, true);
    }
  }

  getViewData(
    query: any,
    projection: any,
    fieldviews_id: string[],
    isGeneric?: boolean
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
          data
        );
        this.isLoading = false;
        if (isGeneric) {
          this.genericFields = result.result.fields;

          //!REMOVE THIS HARDCODE LATER
          this.genericFields = this.genericFields.concat(
            this.hardcodedWidgetsFields
          );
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
            this.genericViewMap.header
          ) as any;
        } else {
          this.gridsterPolicy['header'] = structuredClone(
            this.viewMap.header
          ) as any;
        }
        makeGridsterPolicy(
          isGeneric
            ? this.genericGridsterPolicy['header']
            : this.gridsterPolicy['header'],
          result.result.fields,
          result.result.fieldView,
          result.result.data
        );
        if (isGeneric) {
          this.genericGridsterPolicy['body'] = structuredClone(
            this.genericViewMap.body
          ) as any;
        } else {
          this.gridsterPolicy['body'] = structuredClone(
            this.viewMap.body
          ) as any;
        }
        makeGridsterPolicy(
          isGeneric
            ? this.genericGridsterPolicy['body']
            : this.gridsterPolicy['body'],
          result.result.fields,
          result.result.fieldView,
          result.result.data
        );

        //This calculates the height of common container
        let policyKeys = Object.keys(this.genericGridsterPolicy['body']);
        this.genericContainerHeight = 0;
        if (policyKeys.length > 0) {
          console.log(
            'These are the childs now',
            this.genericGridsterPolicy['body'][policyKeys[0]].childs
          );
          let commonContainer: any =
            this.genericGridsterPolicy['body'][policyKeys[0]];
          let h0 = 0;
          let h1 = 0;
          if (commonContainer) {
            let childKeys = Object.keys(commonContainer.childs);
            childKeys.forEach((key: string) => {
              let layout = commonContainer.childs[key]['1240'].layout;
              if (layout.x == 0) {
                if (
                  commonContainer.childs[key]['1240'].valRepresentation == 27
                ) {
                  h0 += layout.rows - 2;
                } else {
                  h0 += layout.rows;
                }
              } else if (layout.x == 1) {
                if (
                  commonContainer.childs[key]['1240'].valRepresentation == 27
                ) {
                  h1 += layout.rows - 2;
                } else {
                  h1 += layout.rows;
                }
              }
              this.genericContainerHeight = Math.max(h0, h1) + 1;
            });
          }
          this.genericContainerHeight = this.genericContainerHeight * 24;

          console.log('These are rows in common', this.genericContainerHeight);
        }
        if (this.viewMap) {
          this.gridsterPolicy['footer'] = structuredClone(
            this.viewMap['footer']
          );
          makeGridsterPolicy(
            this.gridsterPolicy['footer'],
            result.result.fields,
            result.result.fieldView,
            result.result.data
          );
        }
        console.log(
          'New gridster after footer',
          structuredClone(this.gridsterPolicy)
        );
        this.commonService.setMagicModeLoaderListener(false);
        if (isGeneric) {
          this.makeGenericPolicy();
        } else this.makePolicy();

        //!THIS IS NOW FOR WIDGETS AND CANVAS
        if (isGeneric) {
          console.log('This is the generic');

          //! ASSUMING WIDGET TYPE 109
          this.widgetFieldsInCommon = result.result.fields.filter(
            (obj: any) => obj.type == 109
          );

          this.widgetCardFieldsInCommon = result.result.fieldView.filter(
            (obj: any) => obj.type == 15
          );
          console.log(
            '$widget Fields ',
            this.widgetFieldsInCommon,
            this.widgetCardFieldsInCommon
          );

          //!THIS SHOULD BE OPTIMIZED LATER
          let canvasChilds = this.getCanvasChilds(
            this.genericGridsterPolicy['body'],
            this.canvasKeysInCommon[0]
          );

          //!THIS IS COMING UNDEFINED
          console.log(
            'These are canvas childs',
            canvasChilds,
            this.canvasKeysInCommon,
            this.genericGridsterPolicy
          );

          //get all widget cards and save their viewMap
          let canvasChildKeys = Object.keys(canvasChilds || {});
          canvasChildKeys.forEach((widgetCardKey: string) => {
            let widgetViewMapIds = Object.keys(this.widgetViewMapsInCommon);

            widgetViewMapIds.forEach((viewMapId: string) => {
              if (
                this.widgetViewMapsInCommon[viewMapId]._id ==
                canvasChilds[widgetCardKey].viewMapId
              ) {
                this.widgetsViewMapPerCard[widgetCardKey] = structuredClone(
                  this.widgetViewMapsInCommon[viewMapId]
                );
              }
            });
          });

          let viewMapIds = Object.keys(this.widgetsViewMapPerCard);
          let widgetInsideFields: any = [];
          result.result.fields.forEach((field: any) => {
            if (field.dbConfig.source == 'widgets') {
              widgetInsideFields.push(field);
            }
          });

          //construct viewMap of widgets according to data
          viewMapIds.forEach((widgetCardId: any, index: number) => {
            let widgetCardField = this.widgetCardFieldsInCommon.filter(
              (obj: any) => obj._id == widgetCardId
            )[0];

            let widgetCardWidgetId = widgetCardField.value;
            let widgetCardViewMap = this.widgetsViewMapPerCard[widgetCardId];
            let widgetData: any = result.result.data[
              this.canvasKeysInCommon[0]
            ].filter((obj: any) => obj._id == widgetCardWidgetId)[0];

            this.widgetDataPerId[widgetCardId] = widgetData;

            makeGridsterPolicy(
              widgetCardViewMap.view.header,
              structuredClone(widgetInsideFields),
              structuredClone(result.result.fieldViews),
              structuredClone(widgetData)
            );
            makeGridsterPolicy(
              widgetCardViewMap.view.body,
              widgetInsideFields,
              result.result.fieldViews,
              widgetData
            );
            console.log(
              'These are the viewmaps',
              this.widgetDataPerId,
              this.widgetsViewMapPerCard
            );
          });

          console.log(
            'These are the viewmaps',
            this.widgetDataPerId,
            this.widgetsViewMapPerCard
          );

          this.commonService.setWidgetData(this.widgetDataPerId);
          //You can now view at least the title and other things of widget card, everything apart from data(actual widget)
          this.commonService.setWidgetPolicies(this.widgetsViewMapPerCard);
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

  getCanvasChilds(viewMap: any, canvasKey: string) {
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
          this.getCanvasChilds(viewMap[obj].childs, canvasKey);
        }
      }
    }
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
    console.log(
      '$making grdimensional policy ',
      this.gridsterPolicy['body'],
      this.fields,
      this.fieldViews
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
        this.commonService
      );
    console.log('New gridster', structuredClone(this.gridsterPolicy));
    this.isBodyLoading = false;
  }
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
            this.isBodyLoading = false;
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
    } else {
      this.globalSubmit(element);
    }
  }

  globalSubmit(element: FieldInterface) {
    console.log(
      'Global Submit has been called',
      this.commonService.getGlobalSave(),
      this.resourceId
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
          showAPIStatus(result.data, result.message)
        );
      },
      (error) => {
        console.log('!! error from updateAPI', error);
        this.snackBar.openFromComponent(
          ToasterComponent,
          showAPIStatus([], '')
        );
      }
    );
  }
}
