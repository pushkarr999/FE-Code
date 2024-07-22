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
  resourceId!: string;
  collection!: string;
  isMagicModeEnabled: boolean = false;
  isBodyLoading!: boolean;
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

  gridsterPolicy: { [key: string]: { [key: string]: FieldInterface } } = {
    header: {},
    body: {},
    footer: {},
  };

  isLoading: Boolean = true;
  subscription!: Subscription;
  pageListener!: Subscription;
  magicListener!: Subscription;
  test1: any = [
    { x: 0, y: 0 },
    { x: 1, y: 0 },
    { x: 2, y: 0 },
  ];
  test2: any = [
    { x: 0, y: 1 },
    { x: 0, y: 2 },
    { x: 0, y: 3 },
  ];

  drop(event: any) {}

  runFunction() {
    let tableOne = document.getElementById('tableGridOne');
    let tableTwo = document.getElementById('tableGridTwo');

    if (tableOne) {
      let grid = GridStack.init(
        {
          float: true,
          cellHeight: 100,
          acceptWidgets: true, // fixed as default 'auto' (square) makes it hard to test 1-3 column in actual large windows tests
        },
        tableOne
      );
      // grid.compact();
    }

    if (tableTwo) {
      let grid = GridStack.init(
        {
          float: true,
          cellHeight: 100,
          maxRow: 1, // fixed as default 'auto' (square) makes it hard to test 1-3 column in actual large windows tests
        },
        tableTwo
      );
      // grid.compact('list');
    }
  }
  ngOnInit(): void {
    setTimeout(() => {
      this.getViewMap('00000002');
    }, 2000);

    if (this.route.url.includes('magic=true')) {
      this.isMagicModeEnabled = true;
    }

    this.pageListener = this.commonService
      .getPageListener()
      .subscribe((data) => {
        this.viewMap = this.commonService.getViewDetails().viewMap;
        this.viewMapId = this.commonService.getViewDetails().viewMapId;
        console.log('get page listener ', data);
        this.getViewMap('00000002');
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

    // this.resourceId = this.route.url.split('/').at(-1) as string;
    this.activatedRoute.queryParams.subscribe((params) => {
      if (params['resourceId'] != undefined) {
        this.resourceId = params['resourceId'];
      }
      if (params['collection'] != undefined) {
        this.collection = params['collection'];
      }
    });

    this.magicListener = this.commonService
      .getMagicModeToggle()
      .subscribe((element: { [key: string]: string | boolean }) => {
        console.log('Got to magic mode', element);
        if (typeof element['isMagicEnabled'] == 'boolean')
          this.isMagicModeEnabled = element['isMagicEnabled'];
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

  getViewMap(_id: string) {
    const data = {
      orgs_id: '00000002',
      departments_id: '00000001',
      users_id: '00000001',
      roles_id: '00000001',
      resource_id: [_id],
      fields: {
        projection: {},
        query: [],
        fieldViews: [],
      },
      collection: 'viewmaps',
    };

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

    this.isLoading = true;
    this.isBodyLoading = true;
    this.backendService.read(data).subscribe(
      (result: any) => {
        console.log('!! response from read', result);
        this.isLoading = false;

        // this.tableData = [];

        this.commonService.setCompleteViewMap(result.result.data);
        this.viewMap = structuredClone(result.result.data.view);
        this.commonService.setViewDetails(this.viewMap, this.viewMapId);

        const [
          fieldKeys,
          fieldViewIDs,
          tableKeys,
          tableViewIDs,
          tableProjection,
        ] = getKeysFromViewMap(this.viewMap, {}, [], [], [], {});
        let query: any = [['_id', 'eq', this.resourceId]];
        let projection = fieldKeys;
        let fieldviews_id: string[] = fieldViewIDs || [];

        this.getViewData(query, projection, fieldviews_id);
      },
      (error) => {
        console.log('!! error from read', error);
        this.isLoading = true;
        this.isBodyLoading = false;
      }
    );
  }
  getViewData(query: any, projection: any, fieldviews_id: string[]) {
    const data = {
      orgs_id: '00000002',
      departments_id: '00000001',
      users_id: '00000001',
      roles_id: '00000001',
      fields: {
        // projection: { ...projection, dTypeId: 1 },
        projection: projection,
        query: query,
        fieldViews: fieldviews_id,
        conditionSource: ['getSource', 'eq', 0],
      },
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
    this.backendService.read(data).subscribe(
      (result: any) => {
        this.isLoading = false;
        this.fields = result.result.fields;
        this.fieldViews = result.result.fieldView;
        this.data = result.result.data;
        console.log('search result: ', result);
        // makeGridsterPolicy()
        // ! softCode this later
        this.gridsterPolicy['header'] = structuredClone(
          this.viewMap.header
        ) as any;
        makeGridsterPolicy(
          this.gridsterPolicy['header'],
          result.result.fields,
          result.result.fieldView,
          result.result.data
        );

        this.gridsterPolicy['body'] = structuredClone(this.viewMap.body) as any;
        makeGridsterPolicy(
          this.gridsterPolicy['body'],
          result.result.fields,
          result.result.fieldView,
          result.result.data
        );

        console.log('New gridster', structuredClone(this.gridsterPolicy));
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
        this.makePolicy();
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
