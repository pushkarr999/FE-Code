import { DOCUMENT } from '@angular/common';
import {
  Component,
  Inject,
  Input,
  Renderer2,
  SimpleChanges,
  ViewChild,
} from '@angular/core';
import { MatMenuTrigger } from '@angular/material/menu';
import { ActivatedRoute, Router } from '@angular/router';
import {
  GridItemHTMLElement,
  GridStack,
  GridStackNode,
  GridStackOptions,
} from 'gridstack';
import { GridstackComponent } from 'gridstack/dist/angular';
import { BehaviorSubject, Subject, Subscription, filter } from 'rxjs';
import { BackendService } from 'src/app/core/commonServices/backend.service';
import { CommonService } from 'src/app/core/commonServices/common.service';
import { VAL_REPRESENTATION } from 'src/app/utilities/constants/constants';
import { NOT_FOUND } from 'src/app/utilities/constants/statusCode';
import {
  getKeysFromViewMap,
  makeGridsterPolicy,
  newGETFormat,
} from 'src/app/utilities/helpers';
import {
  EnumInterface,
  IFilter,
} from 'src/app/utilities/interfaces/common.interface';
import FieldInterface from 'src/app/utilities/interfaces/field.interface';
import ViewMapInterface from 'src/app/utilities/interfaces/viewMap.interface';

@Component({
  selector: 'app-filter',
  templateUrl: './filter.component.html',
  styleUrls: ['./filter.component.scss'],
})
export class FilterComponent {
  collection: any;
  collectionId!: string;
  tabId: any;
  constructor(
    private backendService: BackendService,
    private renderer: Renderer2,
    @Inject(DOCUMENT) private document: Document,
    private activatedRoute: ActivatedRoute,
    private route: Router,
    private commonService: CommonService,
  ) {}
  @ViewChild('filterIcon') filterIcon!: MatMenuTrigger;
  @ViewChild('menu') filterMenu!: MatMenuTrigger;
  @Input() element: FieldInterface & { page_type: string } = {
    valRepresentation: 10,
    page_type: '',
    isVisible: {
      '1400': true,
    },
    layout: {
      x: 41,
      y: 1,
      rows: 4,
      cols: 15,
    },
    name: 'Filter',
    key: 'FILTER123',
    fIcon: 'filter',
    canEdit: true,
    fValue: [
      {
        key: 'Filter',
        data: [],
      },
      {
        key: 'GroupBy',
        data: ['Group1', 'Group2'],
      },
      {
        key: 'Query',
        data: ['query1'],
      },
    ],
    childs: {
      Filter: {
        name: 'Filter',
        key: 'Filter',
        valRepresentation: 6,
        fValue: [],
        childs: {
          filter1: {
            key: 'filter1',
            name: 'Filter 1',
          },
          filter2: {
            key: 'filter2',
            name: 'Filter 2',
          },
          filter3: {
            key: 'filter3',
            name: 'Filter 3',
          },
          filter4: {
            key: 'filter4',
            name: 'Filter 1',
          },
          filter5: {
            key: 'filter5',
            name: 'Filter 2',
          },
        },
      },
      GroupBy: {
        name: 'Group By',
        key: 'GroupBy',
        valRepresentation: 6,
        fValue: [],
        childs: {
          Group1: {
            key: 'Group1',
            name: 'Group 1',
          },
          Group2: {
            key: 'Group2',
            name: 'Group 2',
          },
          Group3: {
            key: 'Group3',
            name: 'Group 3',
          },
          Group4: {
            key: 'Group4',
            name: 'Group 1',
          },
        },
      },
      Query: {
        name: 'Query',
        key: 'Query',
        valRepresentation: 13,
        fValue: ['query1'],
        childs: {
          query1: {
            name: 'Query 1',
            key: 'query1',
            data: [
              {
                key: 'Filter',
                data: [],
              },
              {
                key: 'GroupBy',
                data: [],
              },
              {
                key: 'Query',
                data: ['query1'],
              },
            ],
            fValue: false,
          },
          query2: {
            name: 'Query 2',
            data: [
              {
                key: 'Filter',
                data: [
                  {
                    key: 'filter1',
                    name: 'Filter 1',
                  },
                  {
                    key: 'toggleElement1234',
                    fValue: '&',
                    name: '&',
                    data: ['&', '||', '!'],
                  },
                  {
                    key: 'filter2',
                    name: 'Filter 2',
                  },
                  {
                    key: 'toggleElement2345',
                    fValue: '&',
                    name: '&',
                    data: ['&', '||', '!'],
                  },
                  {
                    key: 'filter3',
                    name: 'Filter 3',
                  },
                ],
              },
              {
                key: 'GroupBy',
                data: [
                  {
                    key: 'Group1',
                    name: 'Group 1',
                  },
                  {
                    key: 'Group2',
                    name: 'Group 2',
                  },
                ],
              },
              {
                key: 'Query',
                data: ['query2'],
              },
            ],
            key: 'query2',
            fValue: false,
          },
          query3: {
            name: 'Query 3',
            data: [
              {
                key: 'Filter',
                data: [],
              },
              {
                key: 'GroupBy',
                data: [
                  {
                    key: 'Group1',
                    name: 'Group 1',
                  },
                  {
                    key: 'Group2',
                    name: 'Group 2',
                  },
                ],
              },
              {
                key: 'Query',
                data: ['query3'],
              },
            ],
            key: 'query3',
            fValue: false,
          },
        },
      },
    },
    theme: {
      'background-color': 'blue',
    },
  };
  textBoxElement={
    "1240": {
        "valRepresentation": 11,
        "visibility": 2,
        "layout": {
            "x": 0,
            "y": 0,
            "cols": 1,
            "rows": 1
        },
        "theme": {
            "font-weight": "400"
        },
        "canEdit": true,
        "label": "sl_tm",
        "name": "Slave TimeOut",
        "visible": {
            "isVisible": true,
            "condition": {
                "dependentField": [],
                "expr": ""
            }
        },
        "placeHolder": "Slave Timeout",
        "fValue": 200,
        "fType": 1,
        "key": "sl_tm",
        "_id": "00005026",
        "fieldviews_id": "00005734",
        "parent": "Modbus Settings",
        "parentGridKey": "00005496",
        "tempfValue": 200,
        "edit": {
            "isEditable": true,
            "condition": {
                "dependentField": [],
                "expr": ""
            }
        },
        "affectee": {}
    },
    "key": "sl_tm",
    "fieldviews_id": "00005734",
    "label": "sl_tm",
    "_id": "00005026",
    "valueType": 1,
    "valueOptions": [],
    "create": {
        "canStore": true,
        "condition": {
            "dependentField": [],
            "expr": ""
        }
    },
    "edit": {
        "isEditable": true,
        "condition": {
            "dependentField": [],
            "expr": ""
        }
    },
    "visible": {
        "isVisible": true,
        "condition": {
            "dependentField": [],
            "expr": ""
        }
    },
    "onDelete": {
        "dType": 4
    },
    "parsing": {
        "ui2db": {
            "dependentField": [],
            "parsing": ""
        },
        "db2ui": {
            "dependentField": [],
            "parsing": ""
        },
        "device2db": {
            "dependentField": [],
            "parsing": ""
        },
        "db2device": {
            "dependentField": [],
            "parsing": ""
        }
    },
    "expr": {
        "user": "",
        "sys": ""
    },
    "realTimeUpdate": true,
    "read": {
        "getSource": 0,
        "condition": {
            "dependentField": [],
            "expr": ""
        }
    },
    "copyValue": false,
    "help": "Slave Timeout",
    "typeId": [
        "00000003"
    ],
    "relation": {
        "source": null,
        "localKey": "",
        "queryKey": null,
        "projectionKey": null
    },
    "dbConfig": {
        "collectionType": false,
        "primaryKey": "_id",
        "source": "devices",
        "dbType": 0,
        "idex": false
    },
    "orgs_id": [
        "00000001"
    ],
    "systemField": false,
    "placeHolder": "Slave Timeout",
    "logChanges": false,
    "createdBy": "00000001",
    "updatedBy": "00000001",
    "state": 0,
    "accessControl": false,
    "access": {
        "view": [],
        "control": []
    },
    "parentId": [
        0
    ],
    "value": [],
    "isDefault": false,
    "createdAt": "Tue Oct 15 2024 08:56:04 GMT+0000 (Coordinated Universal Time)",
    "updatedAt": "Thu Oct 17 2024 12:05:52 GMT+0000 (Coordinated Universal Time)",
    "chkv": {
        "isValueCheck": false
    },
    "defv": {
        "isDefault": false
    },
    "fType": 1,
    "groups": [],
    "name": "Slave TimeOut",
    "reqv": {
        "isRequired": false
    },
    "unqv": {
        "isUnique": false
    },
    "updt": {
        "updateSource": 1,
        "sendToDevice": true,
        "condition": {
            "dependentField": [],
            "expr": ""
        }
    },
    "parsingDone": true,
    "parent": "Modbus Settings",
    "parentGridKey": "00005496",
    "canEdit": true,
    "isVisible": true,
    "tempfValue": 200,
    "fValue": 200,
    "affectee": {}
}
  @Input() isMagicModeEnabled: boolean = false;
  @Input() isInsideTableCard: boolean = false;
  @Input() savedFilter!: {
    filterAndGroupBy: Array<string>;
    completeQuery: string;
    saved_section: string;
    searchText: string;
    query: string;
    groupBy: string;
  };
  searchText!: string;
  testFlag: boolean = false;

  policyUpdate: BehaviorSubject<any> = new BehaviorSubject<any>('');

  viewMap!: ViewMapInterface;
  completeViewMap!: any;
  fieldViewIds: string[] = [];
  fieldProjection: any = {};
  dataPack: any = {
    completeViewMap: {},
    filterPolicy: {
      header: {},
      body: {},
      footer: {},
    },
  };
  VAL_REPRESENTATION: EnumInterface = VAL_REPRESENTATION;

  toggleElement = {
    key: 'toggleElement',
    fValue: '&',
    name: '&',
    data: ['&', '||', '!'],
  };

  filterPolicy: { [key: string]: { [key: string]: FieldInterface } } = {
    header: {},
    body: {},
    footer: {},
  };

  headerGrid!: GridStack;
  bodyGrid!: GridStack;
  footerGrid!: GridStack;

  headerOptions!: GridStackOptions;
  bodyOptions!: GridStackOptions;
  unitOptions!: GridStackOptions;
  footerOptions!: GridStackOptions;
  updateSubscription!: Subscription;

  activatedRouteSubscription!: Subscription;
  pageListenerSubscription!: Subscription;
  loading: boolean = false;
  filter!: IFilter;
  noDataFound = false;

  ngOnInit() {
    this.activatedRouteSubscription = this.activatedRoute.queryParams.subscribe(
      (params) => {
        if (params['collectionId'] != undefined) {
          this.collectionId = params['collectionId'];
        }
        if (params['tabId'] != undefined) {
          this.tabId = params['tabId'];
        }
        if (params['collection'] != undefined) {
          this.collection = params['collection'];
          this.tabId = params['tabId'];

          this.commonService.setNavigationKey(this.tabId);
          if (this.isMagicModeEnabled && this.route.url.includes('search'))
            this.getViewMap('');
        }

        if (params['tabId'] == undefined) {
          this.route.navigateByUrl('noPageFound');
        }
      },
    );

    console.log('on init', structuredClone(this.element));
    //! Do not remove this
    // this.getViewMap('00000009');
    this.pageListenerSubscription = this.commonService
      .getPageListener()
      .pipe(
        filter((element: any) => element == 0) // Filter only if filter page change is called
      )
      .subscribe((page: number) => {
        console.log('Change page has been called');

        this.getViewMap(this.completeViewMap?._id);
      });

    this.updateSubscription = this.commonService
      .getUpdateListener()
      .subscribe((data: any) => {
        console.log('updateListener', structuredClone(data));

        this.getViewMap(this.completeViewMap._id);
      });
    this.filter = this.commonService.getFilter();

    if (
      this.element.page_type != 'modal' &&
      !!this.filter &&
      this.filter['searchText'] != undefined
    ) {
      this.element.fValue = this.filter['searchText'];
    }
    this.savedFilter = this.filter;
    console.log('Filter value in component ', this.filter);
  }
  ngOnDestroy() {
    this.cleanUpSubscription();
  }

  cleanUpSubscription() {
    this.activatedRouteSubscription &&
      this.activatedRouteSubscription.unsubscribe();
    this.updateSubscription && this.updateSubscription.unsubscribe();
    this.pageListenerSubscription &&
      this.pageListenerSubscription.unsubscribe();
  }
  ngOnChanges(changes: SimpleChanges) {
    console.log(
      'on changes',
      structuredClone(this.filterPolicy),
      structuredClone(this.viewMap),
    );
    if (this.filterIcon) this.filterIcon.closeMenu();
  }
  ngAfterViewInit() {
    console.log('after view init', this.element);
  }

  setGridStackOptions() {
    this.headerOptions = {
      animate: false,
      handle: '.drag',
      disableDrag: true,
      disableResize: true,
      cellHeight: 40,
      margin: 0,
      float: true,
      minRow: 1,
      maxRow: 0,
      acceptWidgets: false,
      draggable: {
        handle: '.drag',
        scroll: true,
      },
    };

    this.bodyOptions = {
      animate: true,
      handle: '.drag',
      disableDrag: false,
      disableResize: true,
      cellHeight: 286,
      margin: 0,
      float: true,
      minRow: 1,
      maxRow: 1,
      acceptWidgets: true,
      draggable: {
        handle: '.drag',
        scroll: true,
      },
    };
    this.unitOptions = {
      animate: true,
      handle: '.drag',
      disableDrag: false,
      disableResize: true,
      cellHeight: 32,
      margin: 0,
      float: true,
      minRow: 9,
      maxRow: 1000,
      acceptWidgets: true,
      draggable: {
        handle: '.drag',
        scroll: true,
      },
    };
    this.footerOptions = {
      animate: false,
      handle: '.drag',
      disableDrag: false,
      disableResize: true,
      cellHeight: 4,
      margin: 0,
      float: true,
      minRow: 49,
      maxRow: 49,
      acceptWidgets: false,
      draggable: {
        handle: '.drag',
        scroll: true,
      },
    };
  }
  private updateOverlayZIndex() {
    const overlayContainer = this.document.querySelector(
      '.cdk-overlay-container',
    );
    if (overlayContainer) {
      const zIndex = this.isMagicModeEnabled ? '0' : '1000000'; // Change '1000' to the desired z-index
      this.renderer.setStyle(overlayContainer, 'z-index', zIndex);
    }
  }
  private initializeGridStack(): void {
    console.log('initializing in filter component..');

    //> header
    const header = document.getElementById('headerGrid');
    if (header) {
      if (this.headerGrid) {
        this.headerGrid.destroy();
      }
      // this.setGridStackOptions();

      this.headerGrid = GridStack.init(this.headerOptions, header);

      this.headerGrid.column(12, 'none');
    }
    //> body
    const body = document.getElementById('bodyGrid');
    if (body) {
      if (this.bodyGrid) {
        this.bodyGrid.destroy();
      }

      // this.setGridStackOptions();
      this.bodyGrid = GridStack.init(this.bodyOptions, body);

      this.bodyGrid.column(3, 'none');

      const filterBody = this.filterPolicy['body'];
      const sections = Object.keys(filterBody);
      console.log(
        'grid init in body..',
        structuredClone(this.filterPolicy),
        sections,
      );

      console.log(
        '...check',
        structuredClone(sections),
        structuredClone(filterBody),
      );
      sections.forEach((section: any, i: any) => {
        let currentGrid!: GridStack;
        const unitSection = document.getElementById(section);
        if (unitSection) {
          if (currentGrid) {
            currentGrid.destroy();
          }
          currentGrid = GridStack.init(this.unitOptions, unitSection);
          currentGrid.column(12, 'none');
        }
      });
    }

    //> footer
    const footer = document.getElementById('footerGrid');
    if (footer) {
      if (this.footerGrid) {
        this.footerGrid.destroy();
      }
      // this.setGridStackOptions();
      this.footerGrid = GridStack.init(this.footerOptions, footer);

      this.footerGrid.column(12, 'none');
    }
    console.log('initialized..', this.bodyGrid);
  }

  search(searchElement: any) {
    console.log(
      'searching...',
      structuredClone(searchElement),
      structuredClone(this.savedFilter),
    );
    this.searchText = searchElement.fValue;
    console.log('Type of page of element', this.element.page_type);
    if (this.element.page_type == 'modal') {
      this.commonService.setResourceModalSearchListener(this.searchText);
    } else {
      this.commonService.updateApplyFilterListener({
        filterAndGroupBy: this.savedFilter?.filterAndGroupBy || [],
        completeQuery: this.savedFilter?.completeQuery || '',
        saved_section: this.savedFilter?.saved_section || '',
        searchText: this.searchText,
        query: this.savedFilter?.query || '',
        groupBy: this.savedFilter?.groupBy || '',
      });
    }
  }
  getViewMap(_id: string) {
    // const data = {
    //   orgs_id: '00000002',
    //   // departments_id: '00000001',
    //   users_id: '00000001',
    //   roles_id: '00000001',
    //   resource_id: [_id],
    //   fields: {
    //     // projection: {},
    //     query: '',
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
      tabId: this.tabId,
      source: this.collectionId,
      viewType: 3,
    };
    this.loading = true;

    // if (this.isMagicModeEnabled)
    //   this.commonService.setMagicModeLoaderListener(true);
    this.backendService.getViewMap(data).subscribe(
      (result: any) => {
        console.log('...getViewMap result');

        console.log('!! response from read', result);

        this.completeViewMap = result.result.viewmaps[0];
        this.viewMap = result.result.viewmaps[0].view;
        // this.sourceCollection = result.result.data.source;

        const [
          fieldKeys,
          fieldViewIDs,
          tableKeys,
          tableViewIDs,
          tableProjection,
        ] = getKeysFromViewMap(this.viewMap, {}, [], [], [], {});

        let query: any = '';
        let projection = fieldKeys;
        let fieldviews_id: string[] = fieldViewIDs || [];

        this.fieldViewIds = fieldViewIDs || [];
        this.fieldProjection = projection;

        // setTimeout(() => {
        this.commonService.setCompleteViewMap(this.completeViewMap);
        this.noDataFound = false;
        this.getViewData(query, projection, fieldviews_id);
        // }, 2000);
      },
      (error) => {
        console.log('Error status ', error.s);
        this.commonService.setMagicModeLoaderListener(false);
        this.loading = false;
        if (error.status === NOT_FOUND) {
          this.noDataFound = true;
        }
        console.log('!! error from read', error);
      },
    );
  }
  getViewData(query: any, projection: any, fieldviews_id: string[]) {
    console.log(
      'getviewdata...',
      structuredClone(projection),
      fieldviews_id,
      query,
    );

    let newFieldFormat = newGETFormat(projection, '', [], query, '', '', '');

    // const data = {
    //   orgs_id: '00000002',
    //   departments_id: '00000001',
    //   users_id: '00000001',
    //   roles_id: '00000001',
    //   fields: {
    //     projection: projection,
    //     query: query,
    //     fieldViews: fieldviews_id,
    //   },
    //   collection: 'devices',
    // };

    const userCredentials = this.commonService.getUserCredentials();
    const data = {
      orgs_id: userCredentials.orgId,
      // departments_id: '00000001',
      users_id: userCredentials.userId,
      roles_id: userCredentials.roleId,
      fields: newFieldFormat,
      fieldViews: fieldviews_id,
      collection: this.collection,
    };

    this.backendService.readv4(data).subscribe(
      (result: any) => {
        console.log('...getViewData result');
        console.log('!! response from read', result);
        // ! softCode this later
        this.filterPolicy['header'] = structuredClone(
          this.viewMap.header,
        ) as any;
        result.result.fields.forEach((field: FieldInterface) => {
          if (field.edit) field.edit.isEditable = true;
        });

        makeGridsterPolicy(
          this.filterPolicy['header'],
          result.result.fields,
          result.result.fieldView,
          {},
        );

        this.filterPolicy['body'] = structuredClone(this.viewMap.body) as any;
        makeGridsterPolicy(
          this.filterPolicy['body'],
          result.result.fields,
          result.result.fieldView,
          {},
        );

        this.filterPolicy['footer'] = structuredClone(
          this.viewMap.footer,
        ) as any;
        makeGridsterPolicy(
          this.filterPolicy['footer'],
          result.result.fields,
          result.result.fieldView,
          {},
        );

        // this.dataPack.completeViewMap = this.completeViewMap;
        // this.dataPack.filterPolicy = this.filterPolicy;
        // this.policyUpdate.next(this.dataPack);

        this.filterPolicy = { ...this.filterPolicy };
        this.completeViewMap = { ...this.completeViewMap };

        setTimeout(() => {
          this.loading = false;
          this.commonService.setMagicModeLoaderListener(false);
        }, 200);
        // <<<<<<<<<<<<<<
        // this.commonService.setNavbarPolicy(this.filterPolicy);
        // this.route.queryParams.subscribe((params) => {
        //   if (params['magic'] != undefined) {
        //     this.magicModeEnabled = params['magic'];
        //     if (this.magicModeEnabled) {
        //       setTimeout(() => {
        //         this.openMagicMode();
        //       }, 200);
        //     }
        //   }
        // });
        this.noDataFound = false;
      },
      (error) => {
        setTimeout(() => {
          this.commonService.setMagicModeLoaderListener(false);
          this.loading = false;
        }, 200);
        if (error.status === NOT_FOUND) {
          this.noDataFound = true;
        }
        console.log('!! error from read', error);
      },
    );
  }
  // showFilterMenu() {
  //   console.log('...showFilterMenu');

  //   this.getViewMap('00000009');
  // }
  menuOpened() {
    this.testFlag = true;
    console.log('... menu opened');
    const overlayPane = document.querySelector(
      '.cdk-overlay-pane .mat-mdc-menu-panel',
    );
    if (overlayPane) {
      (overlayPane as HTMLElement).style.marginTop = '20px';
    }
    // this.commonService.setFilterMenuOpen();
    if (!this.isMagicModeEnabled) this.getViewMap('');
    // this.filterIcon.openMenu();
    // this.filterMenu.openMenu();
    // this.commonService
    // this.setGridStackOptions();
    // this.initializeGridStack();
  }
  menuClosed() {
    console.log('menu closed');
    this.testFlag = false;
  }
  stopPropagation(event: Event) {
    event.stopPropagation();
  }

  selectedElement(parent: FieldInterface, child: FieldInterface) {
    //this if works for checkbox and adds the clicked checkbox to fValue array of parent or else removes if un-ticked
    if (
      parent.valRepresentation !== undefined &&
      VAL_REPRESENTATION[parent.valRepresentation] === 'CHECKBOX'
    ) {
      child.fValue = !child.fValue;

      if (child.fValue) {
        // checked an unchecked checkbox
        if (
          (parent.key == 'Filter' || parent.key == 'GroupBy') &&
          parent.fValue.length > 0
        ) {
          this.toggleElement['key'] =
            'toggleChip' + Math.floor(1000 + Math.random() * 9000);
          parent.fValue.push(structuredClone(this.toggleElement));
        }
        parent.fValue.push(child);
      } else {
        const index = parent.fValue.findIndex(
          (obj: any) => obj.key === child.key,
        );

        if ((parent.key == 'Filter' || parent.key == 'GroupBy') && index != 0) {
          parent.fValue.splice(index - 1, 2);
        } else if (
          (parent.key == 'Filter' || parent.key == 'GroupBy') &&
          index == 0
        ) {
          parent.fValue.splice(index, 2);
        } else {
          parent.fValue.splice(index, 1);
        }
        // parent.fValue.splice(index-1, 1);
      }
    }
    //this works for radio and also maintains fValue
    else if (
      parent.valRepresentation !== undefined &&
      VAL_REPRESENTATION[parent.valRepresentation] === 'RADIO'
    ) {
      child.fValue = true;
      let childs: any = parent.childs;
      let childKeys = Object.keys(childs);
      parent.fValue = [child.key];
      childKeys.forEach((key: string) => {
        if (childs[key].key !== child.key) {
          childs[key].fValue = false;
        }
      });
    }

    //if you have clicked on query then update the fValues of all childs and main filter
    if (parent.key === 'Query') {
      this.element.fValue = structuredClone(child.data);
      this.element.fValue.forEach((section: any) => {
        if (this.element.childs !== undefined) {
          let currentSection = this.element.childs[section.key];
          currentSection.fValue = section.data;

          //tick the checkboxes and other elements
          let childs: any = currentSection.childs;
          const childKeys = Object.keys(childs);
          childKeys.forEach((field: any) => {
            let includesArray: any = [];
            currentSection.fValue.forEach((val: any) => {
              if (val.key !== undefined) {
                includesArray.push(val.key);
              }
            });
            if (includesArray.includes(childs[field].key)) {
              childs[field].fValue = true;
            } else {
              childs[field].fValue = false;
            }
          });
        }
      });
    }

    this.element.fValue.forEach((key: any) => {
      if (key.key == parent.key) {
        key.data = parent.fValue;
      }
    });
  }

  removeChip(filter: any, section: any, index: number) {
    console.log('remove chip..', filter, section.fValue, index);

    const ind = section.fValue.findIndex((obj: any) => obj.key === filter.key);
    if (ind != 0) {
      section.fValue.splice(index - 1, 2);
    } else if (ind == 0) {
      section.fValue.splice(index, 2);
    }
    // fValue = fValue.filter((obj:string)  => obj !== filter);
    if (this.element.childs !== undefined) {
      this.element.childs['Filter'].fValue = section.fValue;

      //remove the check from filter section
      if (this.element.childs['Filter'].childs !== undefined) {
        for (let child in this.element.childs['Filter'].childs) {
          if (this.element.childs['Filter'].childs[child].key == filter.key) {
            this.element.childs['Filter'].childs[child].fValue = false;
          }
        }
      }
      this.element.fValue[0].data = section.fValue;
    }
  }

  toggleChip(element: FieldInterface) {
    element.fValue = structuredClone(element.data.pop());
    element.name = element.fValue;
    element.data.unshift(structuredClone(element.fValue));
  }

  showFilterDot() {
    return (
      !!this.filter &&
      this.filter['filterAndGroupBy'] &&
      this.filter['filterAndGroupBy'].length != 0
    );
  }
}
