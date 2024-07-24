import { Component, OnDestroy, OnInit } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';
import { ActivatedRoute, NavigationEnd, Router } from '@angular/router';
import {
  CompactType,
  DisplayGrid,
  GridType,
  GridsterConfig,
} from 'angular-gridster2';
import { GridItemHTMLElement, GridStack } from 'gridstack';
import { Subscription } from 'rxjs';
import { BackendService } from 'src/app/core/commonServices/backend.service';
import { CommonService } from 'src/app/core/commonServices/common.service';
import { ToasterComponent } from 'src/app/shared/atomicComponents/toaster/toaster.component';
import {
  convertArrayToObject,
  flattenObj,
  getKeysFromViewMap,
  makeGridsterPolicy,
  newGETFormat,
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
  viewMapId: string = '00000002';
  genericViewMap!: ViewMapInterface;
  genericViewMapId: string = '00000002';

  isGenericSelected: boolean = true;
  resourceId!: string;
  viewMapKey!: string;
  collection!: string;
  isMagicModeEnabled: boolean = false;
  isBodyLoading!: boolean;
  noViewMapFound: boolean = false;
  fields!: FieldInterface[];
  fieldViews!: FieldInterface[];
  data: any;
  formPolicy: any = {
    '1240': {
      valRepresentation: 27,
      layout: {
        rows: 8,
        cols: 1,
        x: 0,
        y: 32,
      },
      canEdit: true,
      label: 'Test form',
      visible: {
        isVisible: true,
        condition: {
          dependentField: [],
          expr: '',
        },
      },
      visibility: 1,
      childs: {
        '00001058': {
          '1240': {
            valRepresentation: 11,
            visible: {
              isVisible: true,
              condition: {
                dependentField: [],
                expr: '',
              },
            },
            layout: {
              rows: 1,
              cols: 1,
              x: 0,
              y: 0,
            },
            canEdit: true,
            label: 'Test Form 1.1',
            visibility: 1,
            key: 'fields.uphbfcwmxf',
            _id: '00001058',
            fieldviews_id: '00001945',
          },
          key: 'fields.uphbfcwmxf',
          fieldviews_id: '00001945',
          isVisible: true,
          _id: '00001058',
          label: 'Test Form 1.1',
          valueType: 1,
          valueOptions: [],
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
            sendToDevice: false,
            condition: {
              dependentField: [],
              expr: '',
            },
          },
          onDelete: {
            type: 0,
          },
          parsing: {
            ui2db: {
              dependentField: [],
              parsing: null,
            },
            db2ui: {
              dependentField: [],
              parsing: null,
            },
            device2db: {
              dependentField: [],
              parsing: null,
            },
            db2device: {
              dependentField: [],
              parsing: null,
            },
          },
          validation: [],
          query: {
            userQuery: [],
            defaultQuery: [],
          },
          realTimeUpdate: true,
          getSource: 0,
          type: 1,
          copyValue: false,
          help: '',
          relation: {
            source: null,
            key: null,
            localKey: null,
          },
          dbConfig: {
            dbType: 0,
            source: 'devices',
            index: false,
          },
          orgs: [
            {
              orgs_id: '00000002',
              departments_id: '00000001',
            },
          ],
          group: [],
          systemField: false,
          placeHolder: null,
          logChanges: false,
          accessControl: false,
          access: {
            view: [],
            control: [],
          },
          parentId: [],
          state: 0,
          visibility: 1,
          createdAt: 'Wed Jul 17 2024 15:47:18 GMT+0530 (India Standard Time)',
          updatedAt: '2024-07-17T10:17:31.452Z',
          __v: 0,
          parsingDone: true,
          canEdit: true,
        },
        '00000108': {
          '1240': {
            valRepresentation: 0,
            layout: {
              x: 0,
              y: 1,
              cols: 1,
              rows: 1,
            },
            theme: {
              'font-size': '12px !important',
              'font-weight': '400',
            },
            canEdit: false,
            label: 'Device Type nAme',
            visible: {
              isVisible: true,
              condition: {
                dependentField: [],
                expr: '',
              },
            },
            visibility: 1,
            key: 'deviceTypeNameList',
            _id: '00000108',
            fieldviews_id: '00001947',
          },
          key: 'deviceTypeNameList',
          fieldviews_id: '00001947',
          valRepresentation: 0,
          label: 'Device Type nAme',
          _id: '00000108',
          valueType: 10,
          valueOptions: [{}],
          create: {
            canStore: true,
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
            updateSource: 1,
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
          validation: [
            {
              validationType: 'check',
              dependentField: [],
              function: '',
              query: '',
            },
          ],
          query: {
            userQuery: [],
            defaultQuery: [
              ['orgs.departments_id', 'eq', '$departments_id'],
              ['orgs.orgs_id', 'eq', '$orgs_id'],
            ],
          },
          realTimeUpdate: true,
          getSource: 0,
          type: 7,
          copyValue: true,
          help: 'Device Type Name for list and valOptions',
          relation: {
            source: 'devicetypes',
            key: 'name',
            localKey: 'dTypeId',
          },
          dbConfig: {
            dbType: 0,
            source: 'devices',
            index: true,
          },
          orgs: [
            {
              orgs_id: '00000002',
              departments_id: '00000001',
            },
          ],
          group: [],
          systemField: true,
          placeholder: 'Enter device type name',
          logChanges: true,
          createdBy: '00000001',
          createdAt: 123456789,
          modifiedBy: '00000002',
          modifiedAt: 123456789,
          state: 0,
          accessControl: true,
          access: {
            view: ['00000001', '00000002'],
            control: ['00000001'],
          },
          dependent: [],
          parentId: [],
          visibility: 1,
          updatedAt: '2024-06-14T06:18:53.738Z',
          parsingDone: true,
          canEdit: false,
          isVisible: true,
        },
      },
      key: 'fields.onkjrkmxkj',
      _id: '00001057',
      fieldviews_id: '00001944',
    },
    key: 'fields.onkjrkmxkj',
    fieldviews_id: '00001944',
    childs: {
      '00001058': {
        '1240': {
          valRepresentation: 11,
          visible: {
            isVisible: true,
            condition: {
              dependentField: [],
              expr: '',
            },
          },
          layout: {
            rows: 1,
            cols: 1,
            x: 0,
            y: 0,
          },
          canEdit: true,
          label: 'Test Form 1.1',
          visibility: 1,
          key: 'fields.uphbfcwmxf',
          _id: '00001058',
          fieldviews_id: '00001945',
        },
        key: 'fields.uphbfcwmxf',
        fieldviews_id: '00001945',
        isVisible: true,
        _id: '00001058',
        label: 'Test Form 1.1',
        valueType: 1,
        valueOptions: [],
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
          sendToDevice: false,
          condition: {
            dependentField: [],
            expr: '',
          },
        },
        onDelete: {
          type: 0,
        },
        parsing: {
          ui2db: {
            dependentField: [],
            parsing: null,
          },
          db2ui: {
            dependentField: [],
            parsing: null,
          },
          device2db: {
            dependentField: [],
            parsing: null,
          },
          db2device: {
            dependentField: [],
            parsing: null,
          },
        },
        validation: [],
        query: {
          userQuery: [],
          defaultQuery: [],
        },
        realTimeUpdate: true,
        getSource: 0,
        type: 1,
        copyValue: false,
        help: '',
        relation: {
          source: null,
          key: null,
          localKey: null,
        },
        dbConfig: {
          dbType: 0,
          source: 'devices',
          index: false,
        },
        orgs: [
          {
            orgs_id: '00000002',
            departments_id: '00000001',
          },
        ],
        group: [],
        systemField: false,
        placeHolder: null,
        logChanges: false,
        accessControl: false,
        access: {
          view: [],
          control: [],
        },
        parentId: [],
        state: 0,
        visibility: 1,
        createdAt: 'Wed Jul 17 2024 15:47:18 GMT+0530 (India Standard Time)',
        updatedAt: '2024-07-17T10:17:31.452Z',
        __v: 0,
        parsingDone: true,
        canEdit: true,
      },
      '00000108': {
        '1240': {
          valRepresentation: 0,
          layout: {
            x: 0,
            y: 1,
            cols: 1,
            rows: 1,
          },
          theme: {
            'font-size': '12px !important',
            'font-weight': '400',
          },
          canEdit: false,
          label: 'Device Type nAme',
          visible: {
            isVisible: true,
            condition: {
              dependentField: [],
              expr: '',
            },
          },
          visibility: 1,
          key: 'deviceTypeNameList',
          _id: '00000108',
          fieldviews_id: '00001947',
        },
        key: 'deviceTypeNameList',
        fieldviews_id: '00001947',
        valRepresentation: 0,
        label: 'Device Type nAme',
        _id: '00000108',
        valueType: 10,
        valueOptions: [{}],
        create: {
          canStore: true,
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
          updateSource: 1,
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
        validation: [
          {
            validationType: 'check',
            dependentField: [],
            function: '',
            query: '',
          },
        ],
        query: {
          userQuery: [],
          defaultQuery: [
            ['orgs.departments_id', 'eq', '$departments_id'],
            ['orgs.orgs_id', 'eq', '$orgs_id'],
          ],
        },
        realTimeUpdate: true,
        getSource: 0,
        type: 7,
        copyValue: true,
        help: 'Device Type Name for list and valOptions',
        relation: {
          source: 'devicetypes',
          key: 'name',
          localKey: 'dTypeId',
        },
        dbConfig: {
          dbType: 0,
          source: 'devices',
          index: true,
        },
        orgs: [
          {
            orgs_id: '00000002',
            departments_id: '00000001',
          },
        ],
        group: [],
        systemField: true,
        placeholder: 'Enter device type name',
        logChanges: true,
        createdBy: '00000001',
        createdAt: 123456789,
        modifiedBy: '00000002',
        modifiedAt: 123456789,
        state: 0,
        accessControl: true,
        access: {
          view: ['00000001', '00000002'],
          control: ['00000001'],
        },
        dependent: [],
        parentId: [],
        visibility: 1,
        updatedAt: '2024-06-14T06:18:53.738Z',
        parsingDone: true,
        canEdit: false,
        isVisible: true,
      },
    },
    _id: '00001057',
    label: 'Test form',
    valueType: 3,
    valueOptions: [],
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
      sendToDevice: false,
      condition: {
        dependentField: [],
        expr: '',
      },
    },
    onDelete: {
      type: 0,
    },
    parsing: {
      ui2db: {
        dependentField: [],
        parsing: null,
      },
      db2ui: {
        dependentField: [],
        parsing: null,
      },
      device2db: {
        dependentField: [],
        parsing: null,
      },
      db2device: {
        dependentField: [],
        parsing: null,
      },
    },
    validation: [],
    query: {
      userQuery: [],
      defaultQuery: [],
    },
    realTimeUpdate: true,
    getSource: 0,
    type: 3,
    copyValue: false,
    help: '',
    relation: {
      source: null,
      key: null,
      localKey: null,
    },
    dbConfig: {
      dbType: 0,
      source: 'devices',
      index: false,
    },
    orgs: [
      {
        orgs_id: '00000002',
        departments_id: '00000001',
      },
    ],
    group: [],
    systemField: false,
    placeHolder: null,
    logChanges: false,
    accessControl: false,
    access: {
      view: [],
      control: [],
    },
    parentId: [],
    state: 0,
    visibility: 1,
    createdAt: 'Wed Jul 17 2024 15:46:57 GMT+0530 (India Standard Time)',
    updatedAt: '2024-07-17T10:17:10.598Z',
    __v: 0,
    parsingDone: true,
    canEdit: true,
    isVisible: true,
  };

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
  isLoading: Boolean = true;
  subscription!: Subscription;
  pageListener!: Subscription;
  magicListener!: Subscription;
  viewMapType!: string;
  ngOnInit(): void {
    if (this.route.url.includes('magic=true')) {
      this.isMagicModeEnabled = true;
    }
    setTimeout(() => {
      if (!this.isMagicModeEnabled) {
        this.getViewMap();
      }
    }, 2000);

    this.pageListener = this.commonService
      .getPageListener()
      .subscribe((data) => {
        this.viewMap = this.commonService.getViewDetails().viewMap;
        this.viewMapId = this.commonService.getViewDetails().viewMapId;
        console.log('get page listener ', data, this.viewMapType);
        this.getViewMap(this.viewMapType);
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

    this.commonService.getCommonViewMapSubscription().subscribe((data: any) => {
      console.log('calling viewMapSubscription ', data);
      if (data.hasOwnProperty('isCommon')) {
        this.isGenericSelected = data.isCommon;
      }
      if (data.hasOwnProperty('id') && data.id != undefined) {
        this.viewMapType = data.id;
        this.getViewMap(data.id);
      }
    });

    // this.resourceId = this.route.url.split('/').at(-1) as string;
    this.activatedRoute.queryParams.subscribe((params) => {
      if (params['resourceId'] != undefined) {
        this.resourceId = params['resourceId'];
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
    this.commonService.getTriggerGetViewMap().subscribe((data: any) => {
      console.log('trgigger getViewMap', data);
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
  }

  ctaFunctionCaller(element: FieldInterface) {
    if (element.cta) {
      if (element.cta['click'].detail?.url) {
        const functionName: string = element.cta['click'].detail?.url;

        switch (functionName) {
          case 'updateAPI':
            this.updateAPI(element);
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

  getViewMap(type?: string, isGeneric?: boolean) {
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
    const data: any = {
      orgs_id: '00000002',
      users_id: '00000001',
      roles_id: '00000001',
      actionType: 2,
      source: this.collection,
      viewType: 2,
      resourceId: this.resourceId,
    };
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
        result.data.forEach((data: any) => {
          if (data.type !== '00000000') {
            completeViewMap = data;
            this.viewMapType = data.type;
          } else {
            // setTimeout(() => {
            // }, 10000);
            // completeViewMap = data;
            //   completeViewMap = data;
            // } else {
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

          this.getViewData(query, projection, fieldviews_id);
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
    const data: any = {
      orgs_id: '00000002',
      users_id: '00000001',
      roles_id: '00000001',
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
        this.genericViewMapId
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
    isGeneric?: boolean
  ) {
    console.log('$getting generic view map', isGeneric);
    let newFieldFormat = newGETFormat(projection, '', '', query, '', '');
    const data = {
      orgs_id: '00000002',
      // departments_id: '00000001',
      users_id: '00000001',
      roles_id: '00000001',
      // fields: {
      //   // projection: { ...projection, dTypeId: 1 },
      //   projection: projection,
      //   query: query,
      //   fieldViews: fieldviews_id,
      //   conditionSource: ['getSource', 'eq', 0],
      // },
      fields: { ...newFieldFormat, query: `_id eq '${this.resourceId}'` },
      fieldViews: fieldviews_id,

      collection: this.collection,
    };

    // const data = {
    //   orgs_id: '00000002',
    //   departments_id: '00000001',
    //   users_id: '00000001',
    //   roles_id: '00000001',
    //   fields: projection,
    //   fieldViews: fieldviews_id,
    //   conditionSource: ['getSource', 'eq', 0],
    //   collection: this.collection,
    // };

    // data['fields']['query'] = query;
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
            this.viewMap.body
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
        // console.log('New gridster', structuredClone(this.gridsterPolicy));
        this.gridsterPolicy['footer'] = structuredClone(this.viewMap['footer']);
        makeGridsterPolicy(
          this.gridsterPolicy['footer'],
          result.result.fields,
          result.result.fieldView,
          result.result.data
        );
        console.log(
          'New gridster after footer',
          structuredClone(this.gridsterPolicy)
        );
        if (isGeneric) {
          this.makeGenericPolicy();
        } else this.makePolicy();
      },
      (error) => {
        console.log('!! error from read', error);
        this.isBodyLoading = false;
        this.isLoading = true;
      }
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
    const updateData = {
      orgs_id: '00000002',
      departments_id: '00000001',
      users_id: '00000001',
      roles_id: '00000001',
      data: convertArrayToObject(item.fValue),
      source: this.collection,
      viewMapId: '00000002',
      query: [['_id', 'in', [this.resourceId]]],
    };
    this.isBodyLoading = true;
    this.backendService.updateAPI(updateData).subscribe(
      (result: any) => {
        console.log('UPDATE API RESULTS ', result);
        console.log('UPDATE API RESULTS ', result);
        const updatedData = flattenObj(result.data);
        this.data = { ...this.data, ...updatedData };
        this.makePolicy();
        this.snackBar.openFromComponent(ToasterComponent, {
          duration: 2000,
          horizontalPosition: 'start',
          verticalPosition: 'bottom',
          data: {
            isSuccess: true,
            title: result.message,
          },
        });
      },
      (error) => {
        console.log('!! error from updateAPI', error);
        this.isBodyLoading = false;
        this.snackBar.openFromComponent(ToasterComponent, {
          duration: 2000,
          horizontalPosition: 'start',
          verticalPosition: 'bottom',
          data: {
            isError: true,
            title: 'An error occurred',
          },
        });
      }
    );
  }

  globalSubmit(element: FieldInterface) {
    console.log(
      'Global Submit has been called',
      this.commonService.getGlobalSave(),
      this.resourceId
    );

    let updateFields = {};

    let formValues = this.commonService.getGlobalSave();
    let keys = Object.keys(formValues);

    if (keys.length > 0) {
      for (let key of keys) {
        updateFields = { ...updateFields, ...formValues[key] };
      }
    }

    const updateData = {
      orgs_id: '00000002',
      departments_id: '00000001',
      users_id: '00000001',
      roles_id: '00000001',
      data: updateFields,
      source: this.collection,
      viewMapId: '00000002',
      query: [['_id', 'in', [this.resourceId]]],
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
        this.snackBar.openFromComponent(ToasterComponent, {
          duration: 2000,
          horizontalPosition: 'start',
          verticalPosition: 'bottom',
          data: {
            isSuccess: true,
            title: result.message,
          },
        });
      },
      (error) => {
        console.log('!! error from updateAPI', error);
        this.snackBar.openFromComponent(ToasterComponent, {
          duration: 2000,
          horizontalPosition: 'start',
          verticalPosition: 'bottom',
          data: {
            isError: true,
            title: 'An error occurred',
          },
        });
      }
    );
  }
}
