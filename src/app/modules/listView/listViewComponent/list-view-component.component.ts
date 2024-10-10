import {
  ChangeDetectionStrategy,
  Component,
  Input,
  OnInit,
  SimpleChange,
} from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { CommonService } from 'src/app/core/commonServices/common.service';
import BreadcrumbInterface from 'src/app/utilities/interfaces/breadcrumb.interface';
import FieldInterface from 'src/app/utilities/interfaces/field.interface';

import {
  CompactType,
  DisplayGrid,
  GridType,
  GridsterConfig,
} from 'angular-gridster2';
import { BackendService } from 'src/app/core/commonServices/backend.service';

import {
  addDataToFvalue,
  addAffectee,
  getKeysFromViewMap,
  getProjectionFromKeys,
  makeGridsterPolicy,
  newGETFormat,
} from 'src/app/utilities/helpers';
import ViewMapInterface from 'src/app/utilities/interfaces/viewMap.interface';
import { MatSnackBar } from '@angular/material/snack-bar';
import { ToasterComponent } from 'src/app/shared/atomicComponents/toaster/toaster.component';
import { Subscription } from 'rxjs';
import { MatTableDataSource } from '@angular/material/table';
import { MatDialog } from '@angular/material/dialog';
import { AddRecourceModalComponent } from 'src/app/shared/atomicComponents/addResourceModal/add-recource-modal.component';
import { InviteModalComponent } from 'src/app/shared/atomicComponents/invite-modal/invite-modal.component';
import { PopupComponent } from 'src/app/shared/atomicComponents/popup/popup.component';
import { DeleteFilterModalComponent } from 'src/app/shared/atomicComponents/deleteFilterModal/delete-filter-modal.component';
import { API_SUCCESS } from 'src/app/utilities/constants/constants';
import { IToaster } from 'src/app/utilities/interfaces/common.interface';

@Component({
  selector: 'app-list-view-component',
  templateUrl: './list-view-component.component.html',
  styleUrls: ['./list-view-component.component.scss'],
})
export class ListViewComponent implements OnInit {
  tableData: { [key: string]: any } = {};
  resourceCount: number = 150;
  resourcePerPage: number = 50;
  activePage: number = 1;
  activeGroupbyPage: number = 1;
  isMagicModeEnabled: boolean = false;
  sourceCollection: string = '';
  isLoading: Boolean = true;
  limitFromViewMap: number = 10;
  isListViewLoading: boolean = true;
  isGroupPage: boolean = false;
  viewApiSuccess: boolean = true;

  showHiddenElement: boolean = false;
  tableKeys: { key: string; elementType: number }[] = [];
  fieldViewIds: string[] = [];
  fieldProjection: any = {};

  groupByElements: any = [];
  filterObject: any = {};
  activatedRouteSubscription!: Subscription;
  magicModeToggleSubscription!: Subscription;
  paginatorSubscription!: Subscription;
  ctaSubscription!: Subscription;
  applyFilterSubscription!: Subscription;
  groupByExpansionSubscription!: Subscription;
  groupByPaginationSubscription!: Subscription;

  listViewData: { [key: string]: any } = {
    type: 'list',
    data: [{ sId: '001', name: 'DEVICE 1' }],
  };

  groupByData: { [key: string]: any } = {
    type: 'group',
    groupId: 0,
    data: [
      {
        key: 'Fruit',
        value: 'Apple',
        label: 'Apple',
        childs: {
          type: 'group',
          groupId: 1,
          data: [
            {
              key: 'Location',
              value: 'Mumbai',
              label: 'Mumbai',
              childs: {
                type: 'list',
                data: [
                  {
                    Fruit: 'Apple',
                    Location: 'Mumbai',
                    COLUMN3: 'R1C3',
                    COLUMN4: 'R1C4',
                  },
                  {
                    Fruit: 'Apple',
                    Location: 'Mumbai',
                    COLUMN3: 'R2C3',
                    COLUMN4: 'R2C4',
                  },
                ],
              },
            },
            {
              key: 'Location',
              value: 'Delhi',
              label: 'Delhi',
              childs: {
                type: 'list',
                data: [
                  {
                    Fruit: 'Apple',
                    Location: 'Delhi',
                    COLUMN3: 'R3C3',
                    COLUMN4: 'R3C4',
                  },
                  {
                    Fruit: 'Apple',
                    Location: 'Delhi',
                    COLUMN3: 'R4C3',
                    COLUMN4: 'R4C4',
                  },
                ],
              },
            },
            {
              key: 'Others',
              value: 'Others',
              label: 'Others',
              childs: {
                type: 'list',
                data: [
                  {
                    Fruit: 'Apple',
                    Location: '',
                    COLUMN3: 'R5C3',
                    COLUMN4: 'R5C4',
                  },
                ],
              },
            },
          ],
        },
      },
      {
        key: 'Fruit',
        value: 'Mango',
        label: 'Mango',
        childs: {
          type: 'group',
          groupId: 1,
          data: [
            {
              key: 'Location',
              value: 'Mumbai',
              label: 'Mumbai',
              childs: {
                type: 'list',
                data: [
                  {
                    Fruit: 'Mango',
                    Location: 'Mumbai',
                    COLUMN3: 'R6C3',
                    COLUMN4: 'R6C4',
                  },
                ],
              },
            },
            {
              key: 'Location',
              value: 'Delhi',
              label: 'Delhi',
              childs: {
                type: 'list',
                data: [
                  {
                    Fruit: 'Mango',
                    Location: 'Delhi',
                    COLUMN3: 'R7C3',
                    COLUMN4: 'R7C4',
                  },
                  {
                    Fruit: 'Mango',
                    Location: 'Delhi',
                    COLUMN3: 'R8C3',
                    COLUMN4: 'R8C4',
                  },
                ],
              },
            },
            {
              key: 'Others',
              value: 'Others',
              label: 'Others',
              childs: {
                type: 'list',
                data: [
                  {
                    Fruit: 'Mango',
                    Location: '',
                    COLUMN3: 'R9C3',
                    COLUMN4: 'R9C4',
                  },
                  {
                    Fruit: 'Mango',
                    Location: '',
                    COLUMN3: 'R10C3',
                    COLUMN4: 'R10C4',
                  },
                ],
              },
            },
          ],
        },
      },
      // {
      //   key: 'Fruit',
      //   value: 'Banana',
      //   label: 'Banana',
      //   type: 'group',
      //   childs:[
      //     {
      //       key: 'Location',
      //       value: 'Mumbai',
      //       label: 'Mumbai',
      //       type: 'group',
      //       childs: [
      //         { "Fruit": "Banana", "Location": "Mumbai", "COLUMN3": "R11C3", "COLUMN4": "R11C4" },
      //         { "Fruit": "Banana", "Location": "Mumbai", "COLUMN3": "R12C3", "COLUMN4": "R12C4" },
      //         { "Fruit": "Banana", "Location": "Mumbai", "COLUMN3": "R13C3", "COLUMN4": "R13C4" },
      //       ]
      //     },
      //     {
      //       key: 'Location',
      //       value: 'Delhi',
      //       label: 'Delhi',
      //       type: 'group',
      //       childs: [
      //         { "Fruit": "Banana", "Location": "Delhi", "COLUMN3": "R14C3", "COLUMN4": "R14C4" },
      //         { "Fruit": "Banana", "Location": "Delhi", "COLUMN3": "R15C3", "COLUMN4": "R15C4" },
      //       ]
      //     },

      //   ]
      // },
      // {
      //   key: 'Fruit',
      //   value: 'Orange',
      //   label: 'Orange',
      //   type: 'group',
      //   childs:[
      //     {
      //       key: 'Location',
      //       value: 'Mumbai',
      //       label: 'Mumbai',
      //       type: 'group',
      //       childs: [
      //         { "Fruit": "Orange", "Location": "Mumbai", "COLUMN3": "R16C3", "COLUMN4": "R16C4" },
      //         { "Fruit": "Orange", "Location": "Mumbai", "COLUMN3": "R17C3", "COLUMN4": "R17C4" },
      //       ]
      //     },
      //     {
      //       key: 'Location',
      //       value: 'Delhi',
      //       label: 'Delhi',
      //       type: 'group',
      //       childs: [
      //         { "Fruit": "Orange", "Location": "Delhi", "COLUMN3": "R18C3", "COLUMN4": "R18C4" },
      //       ]
      //     },
      //     {
      //       key: 'Others',
      //       value: 'Others',
      //       label: 'Others',
      //       type: 'group',
      //       childs: [
      //         { "Fruit": "Orange", "Location": "", "COLUMN3": "R19C3", "COLUMN4": "R19C4" },
      //         { "Fruit": "Orange", "Location": "", "COLUMN3": "R20C3", "COLUMN4": "R20C4" },
      //       ]
      //     },
      //   ]
      // },
      // {
      //   key: 'Fruit',
      //   value: 'Grapes',
      //   label: 'Grapes',
      //   type: 'group',
      //   childs:[
      //     {
      //       key: 'Location',
      //       value: 'Mumbai',
      //       label: 'Mumbai',
      //       type: 'group',
      //       childs: [
      //         { "Fruit": "Grapes", "Location": "Mumbai", "COLUMN3": "R21C3", "COLUMN4": "R21C4" },
      //         { "Fruit": "Grapes", "Location": "Mumbai", "COLUMN3": "R22C3", "COLUMN4": "R22C4" },
      //         { "Fruit": "Grapes", "Location": "Mumbai", "COLUMN3": "R23C3", "COLUMN4": "R23C4" },
      //         { "Fruit": "Grapes", "Location": "Mumbai", "COLUMN3": "R24C3", "COLUMN4": "R24C4" },
      //       ]
      //     },
      //     {
      //       key: 'Others',
      //       value: 'Others',
      //       label: 'Others',
      //       type: 'group',
      //       childs: [
      //         { "Fruit": "Grapes", "Location": "", "COLUMN3": "R25C3", "COLUMN4": "R25C4" }
      //       ]
      //     },
      //   ]
      // },
    ],
  };

  sfgData: any = {
    sfg_type: 'list', // 'list' 'group'
  };

  groupBy: Array<FieldInterface> = [];

  gridsterPolicy: { [key: string]: { [key: string]: FieldInterface } } = {
    header: {},
    body: {},
  };
  gridstackHeaderOptions: any = {
    float: true,
    cellHeight: 16,
    acceptWidgets: false,
  };
  gridsterOptions: GridsterConfig = {
    gridType: GridType.VerticalFixed,
    compactType: CompactType.None,
    margin: 0,
    outerMargin: true,
    outerMarginTop: null,
    outerMarginRight: null,
    outerMarginBottom: null,
    outerMarginLeft: null,
    useTransformPositioning: true,
    mobileBreakpoint: 2,
    minCols: 60,
    maxCols: 60,
    minRows: 1,
    maxRows: 100,
    maxItemCols: 60,
    minItemCols: 1,
    maxItemRows: 100,
    minItemRows: 1,
    maxItemArea: 50000,
    minItemArea: 1,
    defaultItemCols: 1,
    defaultItemRows: 1,
    fixedRowHeight: 16,
    keepFixedHeightInMobile: false,
    keepFixedWidthInMobile: false,
    scrollSensitivity: 10,
    scrollSpeed: 20,
    enableEmptyCellClick: false,
    enableOccupiedCellDrop: false,
    enableEmptyCellContextMenu: true,
    enableEmptyCellDrop: false,
    enableEmptyCellDrag: false,
    emptyCellDragMaxCols: 50,
    emptyCellDragMaxRows: 50,
    ignoreMarginInRow: false,
    draggable: {
      enabled: false,
    },
    resizable: {
      enabled: false,
    },
    swap: true,
    pushItems: true,
    disablePushOnDrag: false,
    disablePushOnResize: false,
    pushDirections: { north: true, east: true, south: true, west: true },
    pushResizeItems: false,
    displayGrid: DisplayGrid.OnDragAndResize,
    disableWindowResize: false,
    disableWarnings: false,
    scrollToNewItems: false,
  };

  isPageChange = false;
  groupResourceCount: any;
  tableLoading = false;

  constructor(
    private commonService: CommonService,
    private backendService: BackendService,
    private snackBar: MatSnackBar,
    private activatedRoute: ActivatedRoute,
    private route: Router,
    private dialog: MatDialog
  ) {}
  collection!: string;
  viewMapKey!: string;
  viewMap!: ViewMapInterface;
  viewMapId: string = '';
  limit: string = '';
  // sort:

  fields: FieldInterface[] = [
    //   {
    //     key: 'Text123',
    //     isVisible: {
    //       '1400': true,
    //     },
    //     label: 'Device',
    //   },
    //   {
    //     isVisible: {
    //       '1400': true,
    //     },
    //     visibility: 1,
    //     fValue: '',
    //     label: 'Textbox',
    //     key: 'TEXTBOX123',
    //   },
    //   {
    //     isVisible: {
    //       '1400': true,
    //     },
    //     fValue: 'devices',
    //     key: 'ICON1',
    //   },
    //   {
    //     isVisible: {
    //       '1400': true,
    //     },
    //     fValue: 'dashboard',
    //     key: 'ICON2',
    //   },
    //   {
    //     isVisible: {
    //       '1400': true,
    //     },
    //     itemCount: this.resourceCount,
    //     itemPerPage: this.resourcePerPage,
    //     pageNumber: this.activePage,
    //     key: 'page',
    //   },
    //   {
    //     isVisible: {
    //       '1400': true,
    //     },
    //     label: 'Hii',
    //     key: 'TABLE123',
    //   },
    //   {
    //     label: 'DEVICE ID',
    //     key: 'sId',
    //   },
    //   {
    //     key: 'name',
    //     label: 'DEVICE NAME',
    //   },
  ];
  fieldViews: FieldInterface[] = [];
  filterObj = {
    search: '',
    query: '',
    groupBy: '',
  };
  groupByApplied: boolean = false;
  applyFilterObj!: any;
  grpArr: string[] = [];
  currGrp: string | undefined = '';
  isFilterApply = false;
  sortInViewMap!: string;
  // dataSource!: any;

  dataSource = new MatTableDataSource<any>([
    {
      label: 'Group 1',
      childs: {
        type: 'list',
        data: [
          { name: 'Item 1.1', value: 'Value 1.1' },
          { name: 'Item 1.2', value: 'Value 1.2' },
        ],
      },
    },
    {
      label: 'Group 2',
      childs: {
        type: 'list',
        data: [
          { name: 'Item 2.1', value: 'Value 2.1' },
          { name: 'Item 2.2', value: 'Value 2.2' },
        ],
      },
    },
  ]);

  columnWidth = 100;
  groupId = 1;
  element = this.gridsterPolicy['body']['childs'];
  navigation!: any;
  ngOnInit() {
    if (this.route.url.includes('magic=true')) {
      this.isMagicModeEnabled = true;
    } else {
      this.isMagicModeEnabled = false;
    }
    this.commonService.setFilter({
      filterAndGroupBy: [],
      completeQuery: '',
      saved_section: '',
      searchText: '',
      query: '',
      groupBy: '',
    });
    this.commonService.setDeleteTableItems([]);
    this.activatedRouteSubscription = this.activatedRoute.queryParams.subscribe(
      (params) => {
        if (params['collection'] != undefined) {
          this.collection = params['collection'];
          this.viewMapKey = params['key'];
          this.commonService.setNavigationKey(this.viewMapKey);
        }
        if (params['key'] == undefined) {
          this.route.navigateByUrl('noPageFound');
        }

        //re-init flag when route params are changed
        if (params['magic'] != undefined) {
          this.isMagicModeEnabled = params['magic'];
        }
      }
    );
    // this.resourceId = this.route.url.split('/').at(-1) as string;

    this.applyFilterSubscription = this.commonService
      .getApplyFilterListener()
      .subscribe((obj) => {
        obj.groupBy.length > 0
          ? (this.sfgData.sfg_type = 'group')
          : (this.sfgData.sfg_type = 'list');
        this.isListViewLoading = true;
        console.log('groupby check....', structuredClone(obj));
        this.commonService.setFilter(obj);
        this.filterObject = obj;
        this.activePage = 1;
        this.resourcePerPage = this.limitFromViewMap;
        this.isFilterApply = true;
        this.applyFilter(obj);
      });

    // this.commonService
    //   .getHiddenELementListener()
    //   .subscribe((hidden: boolean | unknown) => {
    //     console.log('showHiddenElement ', hidden);
    //     if (hidden != undefined) {
    //       this.showHiddenElement = hidden as boolean;
    //       this.getViewMap('000');
    //     }
    //   });

    this.magicModeToggleSubscription = this.commonService
      .getMagicModeToggle()
      .subscribe((element: { [key: string]: string | boolean }) => {
        if (typeof element['isMagicEnabled'] == 'boolean')
          this.isMagicModeEnabled = element['isMagicEnabled'];
      });

    // this.setGridsterPolicy();

    this.groupByPaginationSubscription = this.commonService
      .getGroupbyPagination()
      .subscribe((data: { page: number; group: any }) => {
        if (data.group != null) {
          console.log('asdasd', data);
          this.groupResourceCount = data.group.fValue;
          console.log('updated fvalue', this.groupResourceCount);

          this.activeGroupbyPage = data.page;
          this.isGroupPage = true;
          let filteredObject: any = {
            count: data.group.count,
            value: data.group.value,
            label: data.group.label,
            groupby: data.group.groupby,
            check: data.group.check,
            paginator: data.group.paginator,
          };
          if (data.group.parent) {
            filteredObject['parent'] = data.group.parent;
          }

          console.log(
            this.activeGroupbyPage,
            'fvalueee asdasd from getgroupby',
            filteredObject
          );
          // if (groupp.length != 0) this.currGrp = groupp[0];
          this.commonService.setSelectedGroupBy(filteredObject);
          this.commonService.setExpansionOpenGroupBy(filteredObject);
          // this.filterObj = filteredObject;
          // this.applyFilter(this.filterObj)
          console.log('applying filter ffilterobj', this.filterObject);
        }

        // console.log(
        //   this.activeGroupbyPage,
        //   'fvalueee asdasd from getgroupby',
        //   filteredObject,
        // );
        // // if (groupp.length != 0) this.currGrp = groupp[0];
        // this.commonService.setSelectedGroupBy(filteredObject);
        // this.commonService.setExpansionOpenGroupBy(filteredObject);
        // // this.filterObj = filteredObject;
        // // this.applyFilter(this.filterObj)
        // console.log('applying filter ffilterobj', this.filterObject);
      });

    //! WRITE LOGIC TO CHANGE PAGE
    this.paginatorSubscription = this.commonService
      .getPageListener()
      .subscribe((page: number) => {
        console.log('....inside page listener', this.filterObject);
        this.activePage = page;
        this.isGroupPage = false;
        this.isPageChange = true;
        this.applyFilter(this.filterObject);
        console.log('applying filter pagelistener');

        // this.getViewMap('0');
        return;
        // this.viewMap = this.commonService.getViewDetails().viewMap;
        // this.viewMapId = this.commonService.getViewDetails().viewMapId;
        // const [
        //   fieldKeys,
        //   fieldViewID,
        //   tableKeys,
        //   tableViewIDs,
        //   tableProjection,
        // ] = getKeysFromViewMap(this.viewMap, {}, [], [], [], {});

        // let query: any = [];
        // let projection = fieldKeys;
        // let fieldviews_id: string[] = fieldViewID || [];

        // this.tableKeys = tableKeys || [];
        // this.fieldViewIds = fieldViewID || [];
        // this.commonService.setFieldViewsId(fieldViewID);
        // this.commonService.setFieldProjection(projection);
        // this.fieldProjection = projection;
        // this.activePage += page;

        // let projectionTemp = this.commonService.getFieldProjection();
        // let tableQuery = [
        //   [
        //     this.tableKeys[0],
        //     'skip',
        //     this.resourcePerPage * (this.activePage - 1),
        //   ],
        //   [this.tableKeys[0], 'limit', this.resourcePerPage],
        // ];

        // let newFieldFormat = newGETFormat(
        //   projectionTemp,
        //   tableQuery,
        //   this.tableKeys[0],
        //   [],
        //   '',
        //   ''
        // );

        // const data = {
        //   orgs_id: '00000002',
        //   departments_id: '00000001',
        //   users_id: '00000001',
        //   roles_id: '00000001',
        //   fields: {
        //     projection: this.commonService.getFieldProjection(),
        //     query: [
        //       [
        //         this.tableKeys[0],
        //         'skip',
        //         this.resourcePerPage * (this.activePage - 1),
        //       ],
        //       [this.tableKeys[0], 'limit', this.resourcePerPage],
        //     ],
        //     fieldViews: this.commonService.getFieldViewsId(),
        //   },
        //   collection: this.collection,
        // };

        // // const data = {
        // //   orgs_id: '00000002',
        // //   departments_id: '00000001',
        // //   users_id: '00000001',
        // //   roles_id: '00000001',
        // //   fields: newFieldFormat,
        // //   fieldViews: this.commonService.getFieldViewsId(),
        // //   collection: this.collection,
        // // };
        // this.isLoading = true;
        // this.backendService.readv4(data).subscribe(
        //   (result: any) => {
        //     console.log('!! response from read', result);
        //     this.isLoading = false;
        //     this.gridsterPolicy['header'] = structuredClone(
        //       this.viewMap.header
        //     ) as any;
        //     makeGridsterPolicy(
        //       this.gridsterPolicy['header'],
        //       result.result.fields,
        //       result.result.fieldView,
        //       result.result.data,
        //       this.resourceCount,
        //       this.resourcePerPage,
        //       this.activePage
        //     );

        //     this.gridsterPolicy['body'] = structuredClone(
        //       this.viewMap.body
        //     ) as any;
        //     makeGridsterPolicy(
        //       this.gridsterPolicy['body'],
        //       result.result.fields,
        //       result.result.fieldView,
        //       result.result.data
        //     );
        //   },
        //   (error) => {
        //     console.log('!! error from read', error);
        //   }
        // );
      });

    this.ctaSubscription = this.commonService
      .getCtaListener()
      .subscribe((element: FieldInterface) => {
        if (element.cta) {
          if (element.cta['click']?.type == 0) {
            this.ctaFunctionCaller(element);
          }
        }
      });

    this.groupByExpansionSubscription = this.commonService
      .getExpansionOpenGroupBy()
      .subscribe((value: any) => {
        this.isGroupPage = true;
        console.log(
          'Value in get Expansion open groupby ',
          structuredClone(value),
          ' curr group ',
          this.currGrp
        );
        const previousSelectedGroupBy = this.commonService.getSelectedGroupBy();
        console.log('Previous selected groupby ', previousSelectedGroupBy);
        if (previousSelectedGroupBy != undefined) {
          this.commonService.setPreviousSelectedGroupBy(
            previousSelectedGroupBy
          );
        }
        // else {
        //   this.commonService.setPreviousSelectedGroupBy(value);
        // }
        this.gridsterPolicy['body'] = structuredClone(
          this.gridsterPolicy['body']
        );
        this.filterObj = value.groupby;
        const groupp = value.groupby.groupBy.split(' ');
        if (groupp.length != 0) this.currGrp = groupp[0];
        this.grpArr = groupp.slice(1);
        // if (this.grpArr.length != 0) this.currGrp = this.grpArr[0];
        console.log('Group array in expansion ', this.grpArr);
        // this.currGrp = this.grpArr.shift();
        this.resourcePerPage = value.paginator.itemPerPage;
        this.activePage = value.paginator.pageNumber;
        this.commonService.setSelectedGroupBy(value);
        this.tableLoading = true;
        this.groupByClicked(value);
      });

    //! HERE VIEW_MAP ID IS HARDCODED
    // setTimeout(() => {
    //   if (this.collection == 'fields') {
    this.getViewMap('00000005');
    //   } else this.getViewMap('00000001');
    // }, 2000);
  }

  ngOnChanges(changes: SimpleChange) {}

  ngOnDestroy() {
    this.activatedRouteSubscription &&
      this.activatedRouteSubscription.unsubscribe();
    this.magicModeToggleSubscription &&
      this.magicModeToggleSubscription.unsubscribe();
    this.paginatorSubscription && this.paginatorSubscription.unsubscribe();
    this.ctaSubscription && this.ctaSubscription.unsubscribe();
    this.applyFilterSubscription && this.applyFilterSubscription.unsubscribe();
    this.groupByExpansionSubscription &&
      this.groupByExpansionSubscription.unsubscribe();
    this.groupByPaginationSubscription &&
      this.groupByPaginationSubscription.unsubscribe();
    this.commonService.setItemsPerPage(null);
  }

  //This function is responsible to get the view_map onInit
  getViewMap(_id: string) {
    console.log('....getViewMap called', _id);

    // const data = {
    //   orgs_id: '00000002',
    //   departments_id: '00000001',
    //   users_id: '00000001',
    //   roles_id: '00000001',
    //   resource_id: [_id],
    //   fields: {
    //     query: [],
    //   },
    //   fieldViews: [],
    //   collection: 'viewmaps',
    // };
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

    const userCredentials = this.commonService.getUserCredentials();
    const data = {
      orgs_id: userCredentials.orgId,
      // departments_id: '00000001',
      users_id: userCredentials.userId,
      roles_id: userCredentials.roleId,
      // actionType: 1,
      key: this.viewMapKey,
      source: this.collection,
      viewType: 1,
    };

    this.backendService.getViewMap(data).subscribe(
      (result: any) => {
        console.log('!! response from read', result);
        // this.tableData = [];
        // result.data[0]
        this.viewMap = result.result.viewmaps[0].view;
        this.viewMapId = result.result.viewmaps[0]._id;
        this.sourceCollection = result.result.viewmaps[0].source;
        this.limitFromViewMap = result.result.viewmaps[0].limit || 10;
        this.resourcePerPage = this.limitFromViewMap;
        let sortFromViewMap = result.result.viewmaps[0].sort;
        this.sortInViewMap = sortFromViewMap;
        this.commonService.setItemsPerPage(this.limitFromViewMap);
        this.commonService.setCompleteViewMap(result.result.viewmaps[0]);

        this.commonService.setViewDetails(this.viewMap, this.viewMapId);
        //remember source of the viewMap
        let passObj = {
          isMagicEnabled: this.isMagicModeEnabled,
          source: this.sourceCollection,
        };
        // this.commonService.setMagicModeToggle(passObj);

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
        this.commonService.setFieldViewsId(fieldViewIDs);
        this.commonService.setFieldProjection(projection);
        this.fieldProjection = projection;
        let limit = '',
          skip = '',
          sort = '';

        if (tableKeys !== undefined && tableKeys.length > 0) {
          // query = 'state eq 0'; //! DONT KNOW WHY THIS WAS THERE PLEASE CHECK
          // query = `orgs_id in ['${userCredentials.orgId}']`; //To get data wrt to orgs id
          // query = '';
          // [
          //   // [tableKeys[0], 'skip', this.activePage - 1],
          //   // [tableKeys[0], 'limit', this.resourcePerPage],
          // ];
          // limit = `${tableKeys[0]} limit ${this.resourcePerPage}`;
          // let tableKey=''
          // tableKeys.forEach()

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
        }

        this.getViewData(query, projection, fieldviews_id, skip, limit, sort); //! PLEASE ADD QUERY OBJECT AGAIn
      },
      (error) => {
        console.log('!! error from read', error);
        this.isListViewLoading = false;
        this.viewApiSuccess = false;
      }
    );
  }

  getViewData(
    query: any,
    projection: any,
    fieldviews_id: string[],
    skip: string,
    limit: string,
    sort: string
  ) {
    console.log(
      'input in get view data....',
      structuredClone(skip),
      structuredClone(limit),
      this.tableKeys,
      query
    );

    let projectionTemp = projection;

    let newFieldFormat = newGETFormat(
      projectionTemp,
      query,
      this.tableKeys,
      '',
      skip,
      limit,
      sort
    );
    console.log(
      'newFIELDDATA IN GETVIEWDATA',
      newFieldFormat,
      structuredClone(this.filterObj)
    );

    const userCredentials = this.commonService.getUserCredentials();
    if (
      this.filterObj.search != undefined &&
      this.filterObj.search.length > 0
    ) {
      this.tableKeys.forEach((tableKey) => {
        newFieldFormat[tableKey.key]['search'] = this.filterObj.search;
      });
    }
    if (
      this.filterObj.groupBy != undefined &&
      this.filterObj.groupBy.length > 0
    ) {
      this.grpArr = this.filterObj.groupBy.split(' ');
      console.log('GrpArr view data', structuredClone(this.grpArr));
      this.commonService.setGroupByArr(structuredClone(this.grpArr));
      this.currGrp = this.grpArr.shift();
      // this.currGrp = this.grpArr[0];

      this.tableKeys.forEach((tableKey) => {
        newFieldFormat[tableKey.key]['groupBy'] =
          tableKey.key + " groupBy '" + this.currGrp + "'";
      });

      console.log(
        'group......',
        // structuredClone(newFieldFormat[this.tableKeys[0]]['groupBy']),
        structuredClone(this.grpArr)
      );
    } else {
      this.grpArr = [];
      this.commonService.setGroupByArr(this.grpArr);
      // this.currGrp = '';
    }

    this.tableKeys.forEach((tableKey) => {
      if (
        newFieldFormat[tableKey.key] &&
        newFieldFormat[tableKey.key]['query'].length <= 0
      ) {
        delete newFieldFormat[tableKey.key]['query'];
      }
    });

    console.log(
      'input for filter...',
      structuredClone(newFieldFormat),
      structuredClone(this.tableKeys),
      'filterObj>>',
      structuredClone(this.filterObj)
    );
    if (this.tableKeys.length === 1) {
      const tableKey = this.tableKeys[0].key;
      console.log(
        'input for filter... ',
        tableKey,
        ' paginator ',
        !!newFieldFormat.paginator,
        ' table key ',
        !!newFieldFormat[tableKey]
      );
      if (!!newFieldFormat.paginator && !!newFieldFormat[tableKey]) {
        console.log('input for filter... updatedd');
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
      // departments_id: '00000001',
      users_id: userCredentials.userId,
      roles_id: userCredentials.roleId,
      fields: newFieldFormat,
      fieldViews: fieldviews_id,
      collection: this.collection,
      showHidden: this.showHiddenElement,
    };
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
    //   collection: this.collection,
    // };
    console.log('input in read...', structuredClone(data));
    this.commonService.setDeleteTableItems([]);
    this.commonService.setTableDataLoader(true);
    this.backendService.readv4(data).subscribe(
      (result: any) => {
        console.log('!! response from read', result);
        // makeGridsterPolicy()

        // makeGridsterPolicy()
        // ! softCode this later
        if (result.result.data) {
          console.log(
            '$DATA ',
            result.result.data,
            this.isGroupPage,
            this.isPageChange,
            this.resourceCount,
            this.activePage
          );
          // if (result.result.data['deviceCount']) {
          //   this.resourceCount = result.result.data['deviceCount'];
          // } else {
          // this.resourceCount = result.result.data['fieldsCount'];
          // }
          // this.resourcePerPage=
        }
        if (!this.isPageChange && !this.isGroupPage) {
          this.gridsterPolicy['header'] = structuredClone(
            this.viewMap.header
          ) as any;
          makeGridsterPolicy(
            this.gridsterPolicy['header'],
            result.result.fields,
            result.result.fieldView,
            result.result.data,
            this.resourceCount, //pass deviceCount here
            this.resourcePerPage, //pass items per page hardcode 50
            this.activePage //always first page is 1 while init
          );
        } else {
          for (let headerKey in this.gridsterPolicy['header']) {
            console.log(
              'CHANGE PAGE ',
              headerKey,
              this.gridsterPolicy['header'][headerKey]
            );
            if (
              this.gridsterPolicy['header'][headerKey]['1240']
                .valRepresentation == 24
            ) {
              if (!this.isGroupPage) {
                console.log('heaer', headerKey);

                this.gridsterPolicy['header'][headerKey]['1240'].itemCount =
                  this.resourceCount;
                this.gridsterPolicy['header'][headerKey]['1240'].itemPerPage =
                  this.resourcePerPage;
                this.gridsterPolicy['header'][headerKey]['1240'].pageNumber =
                  this.activePage;
                this.gridsterPolicy['header'][headerKey] = {
                  ...this.gridsterPolicy['header'][headerKey],
                };
              } else {
                let key: any = this.gridsterPolicy['header'][headerKey].key;
                console.log('updated fvalue key', key);

                console.log('keey', key);
                this.groupResourceCount = result.result.data[key];
                // console.log('updated fvalue ');
              }
            }
          }
        }

        this.gridsterPolicy['body'] =
          !!this.gridsterPolicy['body'] &&
          Object.keys(this.gridsterPolicy['body']).length != 0 &&
          this.sfgData.sfg_type === 'group' &&
          !this.isFilterApply &&
          Array.isArray(result.result.data.listTable) &&
          result.result.data.listTable.length > 0
            ? this.gridsterPolicy['body']
            : (structuredClone(this.viewMap.body) as any);
        console.log('list view data...', structuredClone(this.viewMap.body));
        if (this.sfgData.sfg_type === 'list') {
          // Global field and fieldviews
          this.commonService.setTempFieldsAndFieldViews({
            fields: result.result.fields,
            fieldViews: result.result.fieldView,
          });
        }
        makeGridsterPolicy(
          this.gridsterPolicy['body'],
          this.sfgData.sfg_type == 'list'
            ? result.result.fields
            : this.commonService.getTempFieldsAndFieldViews().fields,
          this.sfgData.sfg_type == 'list'
            ? result.result.fieldView
            : this.commonService.getTempFieldsAndFieldViews().fieldViews,
          result.result.data,
          this.resourceCount, //pass deviceCount here
          this.resourcePerPage, //pass items per page hardcode 50
          this.activePage, //always first page is 1 while init
          this.commonService,
          this.sfgData.sfg_type,
          this.filterObj
        );
        // console.log("to be added in groupby element", result);

        this.tableKeys.forEach((tableKey) => {
          this.groupByElements = result.result?.data
            ? result.result?.data[tableKey.key]
            : [];
        });
        Object.keys(this.gridsterPolicy['body']).forEach((bd: any) => {
          if (!!this.gridsterPolicy['body'][bd].groupChild) {
            // const selectedGroup = this.commonService.getSelectedGroupBy();
            // const fValue = this.gridsterPolicy['body'][bd].fValue;
            // const selectedGroupByIndex = fValue.findIndex(
            //   (fV: any) => fV.value === selectedGroup.value
            // );
            // console.log(
            //   'Selected index in grister loop ',
            //   selectedGroupByIndex
            // );
            // if (selectedGroupByIndex != -1) {
            //   this.gridsterPolicy['body'][bd].fValue[
            //     selectedGroupByIndex
            //   ].childs = this.gridsterPolicy['body'][bd].groupChild;
            //   this.gridsterPolicy['body'][bd].fValue[
            //     selectedGroupByIndex
            //   ].check = true;
            // }
            const updatedFValue = addDataToFvalue(
              this.gridsterPolicy['body'][bd].fValue,
              this.commonService,
              this.gridsterPolicy['body'][bd].groupChild,
              this.sfgData.sfg_type,
              this.filterObj,
              this.activeGroupbyPage,
              this.groupResourceCount
            );
            console.log(
              'Updated fValue in getViewData ',
              updatedFValue,
              this.activeGroupbyPage,
              this.groupResourceCount
            );
            this.gridsterPolicy['body'][bd].fValue = updatedFValue;
          }
        });
        this.isFilterApply = false;
        this.groupByElements = result.result.data;

        if (this.grpArr.length > 0) {
          this.createSfgData(this.gridsterPolicy['body']);
        }

        addAffectee(this.gridsterPolicy);
        this.commonService.emitGridster(this.gridsterPolicy);
        console.log(
          'LIST VIEW GRIDster Policy ',
          structuredClone(this.gridsterPolicy),
          structuredClone(this.groupByElements)
        );

        this.commonService.setMagicModeLoaderListener(false);
        this.commonService.setTableDataLoader(false);
        this.tableLoading = false;
        this.isListViewLoading = false;
        this.isGroupPage = false;
        this.activeGroupbyPage = 1;
        // this.commonService.changePage(this.activePage);
      },
      (error: any) => {
        this.tableLoading = false;
        this.commonService.setTableDataLoader(false);
        this.isListViewLoading = false;
        console.log('!! error from read', error);
      }
    );
  }

  ctaFunctionCaller(element: FieldInterface) {
    if (element.cta) {
      if (element.cta['click'].detail?.url) {
        const functionName: string = element.cta['click'].detail?.url;

        switch (functionName) {
          case 'addResourceModal':
            this.addResourceModal(element);
            break;
          case 'inviteModal':
            this.inviteModal(element);
            break;
          case 'remove':
          case 'archive':
            this.actionClicked(element);
            break;
          case 'getData':
            this.getData(element);
            break;
        }
      }
    }
  }

  createSfgData(gridsterPolicy: any) {
    for (let element in gridsterPolicy) {
      console.log('inside createSfgData', gridsterPolicy[element]);
    }
  }

  onPanelOpened(group: any) {
    console.log('Panel opened:', group);
    this.groupByClicked(group);
  }

  onPanelClosed(group: any) {
    console.log('Panel closed:', group);
  }
  groupByClicked(gb: any = '') {
    // this.groupByApplied = !this.groupByApplied;
    // console.log(
    //   'group by clicked',
    //   gb,
    //   structuredClone(this.filterObj),
    //   structuredClone(this.grpArr),
    //   this.currGrp
    // );
    let secondLevelObj = structuredClone(this.filterObj);
    console.log(
      'Apply filter in groupby clicked ',
      this.applyFilterObj,
      this.currGrp,
      structuredClone(this.grpArr)
    );
    if (this.currGrp !== undefined) {
      let queryToBeExtended = secondLevelObj.query;
      console.log('Query to be extended ', queryToBeExtended, this.currGrp);
      if (!!queryToBeExtended) {
        if (gb.value == 'Others') {
          queryToBeExtended = `(${queryToBeExtended}) and ${this.currGrp} exists false`;
        } else {
          queryToBeExtended = `(${queryToBeExtended}) and ${this.currGrp} eq ${
            typeof gb.value == 'string' ? `'` + gb.value + `'` : gb.value
          }`;
        }
        // queryToBeExtended + ' and ' + this.currGrp + " eq " + Number(gb.value) + gb.value + "'";
      } else {
        if (gb.value == 'Others') {
          queryToBeExtended = `${this.currGrp} exists false`;
        } else {
          queryToBeExtended = `${this.currGrp} eq ${
            typeof gb.value === 'string' ? `'` + gb.value + `'` : gb.value
          }`;
        }
        // this.currGrp + " eq '" + gb.value + "'";
      }
      secondLevelObj = {
        ...secondLevelObj,
        query: queryToBeExtended,
      };

      if (this.grpArr && this.grpArr.length > 0) {
        secondLevelObj = {
          ...secondLevelObj,
          groupBy: this.grpArr.join(' '),
        };
      }
      // if(this.grpArr && this.grpArr.length > 0) {}
      else {
        secondLevelObj = {
          ...secondLevelObj,
          groupBy: '',
        };
        this.filterObj.groupBy = '';
      }
    }
    console.log('second level groupby...', structuredClone(secondLevelObj));
    this.applyFilter(secondLevelObj);
  }

  addResourceModal(element: any) {
    if (!this.isMagicModeEnabled) {
      element['collection'] = this.collection;
      const deleteDialog = this.dialog.open(AddRecourceModalComponent, {
        height: '75vh',
        width: '60vw',
        data: element,
      });

      // deleteDialog.afterClosed().subscribe((result: any) => {
      //   if (!!result && result.action === 'delete') {
      //     console.log(
      //       'query to be deleted...',
      //       structuredClone(result.element)
      //     );
      //     this.commonService.updateDeleteFilterListener(result.element);
      //   }
      // });
    }
  }
  inviteModal(element: any) {
    if (!this.isMagicModeEnabled) {
      element['collection'] = this.collection;
      console.log('element for invite popup', element);

      const deleteDialog = this.dialog.open(InviteModalComponent, {
        height: '265px',
        width: '250px',
        data: element,
      });

      // deleteDialog.afterClosed().subscribe((result: any) => {
      //   if (!!result && result.action === 'delete') {
      //     console.log(
      //       'query to be deleted...',
      //       structuredClone(result.element)
      //     );
      //     this.commonService.updateDeleteFilterListener(result.element);
      //   }
      // });
    }
  }

  // openRemoveModal() {
  //   this.dialog.open(PopupComponent, {
  //     height: '12rem', // 55rem
  //     width: '35rem', // 35rem
  //     data: {
  //       key: 'Delete Record',
  //       theme: {
  //         color: 'red',
  //         height: '2rem',
  //       },
  //       elementType: 7,
  //       buttonLabel: 'delete',
  //       buttonStyle: {
  //         'background-color': '#282B2E !important',
  //         width: '5rem !important',
  //         height: '2rem !important',
  //         color: '#F36565',

  //         position: 'absolute',
  //         right: '0.75rem',
  //       },
  //       modalPolicy: {},
  //     },
  //   });
  // }

  // openArchiveModal() {
  //   this.dialog.open(PopupComponent, {
  //     height: '12rem', // 55rem
  //     width: '35rem', // 35rem
  //     data: {
  //       key: 'Archive Record',
  //       theme: {
  //         color: 'red',
  //         height: '2rem',
  //       },
  //       elementType: 7,
  //       buttonLabel: 'delete',
  //       buttonStyle: {
  //         'background-color': '#282B2E !important',
  //         width: '5rem !important',
  //         height: '2rem !important',
  //         color: '#F36565',

  //         position: 'absolute',
  //         right: '0.75rem',
  //       },
  //       modalPolicy: {}
  //     },
  //   });
  // }

  actionClicked(element: FieldInterface) {
    if (!this.isMagicModeEnabled) {
      const deleteDialog = this.dialog.open(DeleteFilterModalComponent, {
        height: '10rem',
        width: '25rem',
        data: element,
      });

      deleteDialog.afterClosed().subscribe((result: any) => {
        let resourceIds = this.commonService.getDeleteTableItems();
        if (!!result && resourceIds.length != 0) {
          console.log('table items', resourceIds, ' result ', result);
          const userCredentials = this.commonService.getUserCredentials();
          if (result.element.key === 'removeAction') {
            let tableItemstobeDeleted = {
              orgs_id: userCredentials.orgId,
              users_id: userCredentials.userId,
              roles_id: userCredentials.roleId,
              collection: this.collection,
              resourceIds: resourceIds,
            };
            this.backendService.delete(tableItemstobeDeleted).subscribe(
              (deleteResult) => {
                let errorCount = 0;
                let toasterData: IToaster = {
                  duration: 5000,
                  horizontalPosition: 'start',
                  verticalPosition: 'bottom',
                  data: {},
                };
                deleteResult.data.forEach((d: any) => {
                  if (!API_SUCCESS.includes(d.status)) {
                    errorCount++;
                  }
                });
                if (errorCount > 0) {
                  if (errorCount === resourceIds.length) {
                    toasterData.data['isError'] = true;
                    toasterData.data['title'] = `Failed to delete records`;
                  } else {
                    toasterData.data['isSuccess'] = true;
                    toasterData.data['title'] = `${
                      resourceIds.length - errorCount
                    } out of the ${
                      resourceIds.length
                    } records deleted successfully`;
                    this.applyFilter(this.filterObject);
                  }
                } else {
                  toasterData.data['isSuccess'] = true;
                  toasterData.data['title'] = `Record${
                    errorCount > 1 ? 's' : ''
                  } deleted successfully`;
                  this.applyFilter(this.filterObject);
                }
                this.snackBar.openFromComponent(ToasterComponent, toasterData);
              },
              (error) => {
                console.log('Error while deleting');
                console.log(error);
                let toasterData: IToaster = {
                  duration: 5000,
                  horizontalPosition: 'start',
                  verticalPosition: 'bottom',
                  data: {},
                };
                this.snackBar.openFromComponent(ToasterComponent, {
                  ...toasterData,
                  data: {
                    ...toasterData.data,
                    isError: true,
                    title: error.error.message,
                  },
                });
              }
            );
          } else if (result.element.key === 'archiveAction') {
            console.log('table items archive...', structuredClone(result));
            const selectedElementDbConfig = this.commonService.getDbConfig();
            const updateData = resourceIds.map((resourceId) => ({
              state: 4,
              _id: resourceId,
            }));
            console.log('archivedata', updateData);

            const tableItemstobeArchived: any = {
              orgs_id: userCredentials.orgId,
              action: 1,
              users_id: userCredentials.userId,
              roles_id: userCredentials.roleId,
              data: updateData,
              collection: this.collection,
            };

            if (
              selectedElementDbConfig &&
              selectedElementDbConfig.collectionType &&
              selectedElementDbConfig.collectionType != undefined
            ) {
              if (selectedElementDbConfig.collectionType == true) {
                tableItemstobeArchived.typeId = '00000001';
                tableItemstobeArchived.viewMapId = this.viewMapId.substring(
                  0,
                  8
                );
              } else if (selectedElementDbConfig.collectionType == false) {
                tableItemstobeArchived.viewMapId = this.viewMapId.substring(
                  0,
                  8
                );
              }
            }

            this.backendService.updateAPI(tableItemstobeArchived).subscribe(
              (archiveResult: any) => {
                let errorCount = 0;
                let toasterData: IToaster = {
                  duration: 5000,
                  horizontalPosition: 'start',
                  verticalPosition: 'bottom',
                  data: {},
                };
                archiveResult.data.forEach((d: any) => {
                  if (!API_SUCCESS.includes(d)) {
                    errorCount++;
                  }
                });
                if (errorCount > 0) {
                  toasterData.data['isError'] = true;
                  if (errorCount === resourceIds.length) {
                    toasterData.data['title'] = `Failed to update records`;
                  } else {
                    toasterData.data['title'] = `${
                      resourceIds.length - errorCount
                    } out of the ${
                      resourceIds.length
                    } records updated successfully`;
                    this.applyFilter(this.filterObject);
                  }
                } else {
                  toasterData.data['isSuccess'] = true;
                  toasterData.data['title'] = `Record${
                    errorCount > 1 ? 's' : ''
                  } updated successfully`;
                  this.applyFilter(this.filterObject);
                }
                this.snackBar.openFromComponent(ToasterComponent, toasterData);
              },
              (error) => {
                console.log('Error while updating');
                console.log(error);
                let toasterData: IToaster = {
                  duration: 5000,
                  horizontalPosition: 'start',
                  verticalPosition: 'bottom',
                  data: {},
                };
                this.snackBar.openFromComponent(ToasterComponent, {
                  ...toasterData,
                  data: {
                    ...toasterData.data,
                    isError: true,
                    title: error.error.message,
                  },
                });
              }
            );
          }
        }
      });
    }
  }

  getData(element: FieldInterface) {
    this.tableData = structuredClone(this.groupByData);
  }

  applyFilter(obj: any) {
    console.log(
      'apply filter in list view',
      structuredClone(obj),
      structuredClone(this.filterObj)
    );
    if (!this.applyFilterObj) this.applyFilterObj = obj;

    const [fieldKeys, fieldViewIDs, tableKeys, tableViewIDs, tableProjection] =
      getKeysFromViewMap(this.viewMap, {}, [], [], [], {});
    let query: any = [];
    let projection = fieldKeys;
    let fieldviews_id: string[] = fieldViewIDs || [];
    this.tableKeys = tableKeys || [];
    this.fieldViewIds = fieldViewIDs || [];
    this.commonService.setFieldViewsId(fieldViewIDs);
    this.commonService.setFieldProjection(projection);
    this.fieldProjection = projection;
    let skip = '',
      limit = '',
      sort = '';
    let tablekey = tableKeys.find((tablekey: any) => {
      return tablekey.elementType == 0;
    });

    limit = `${tablekey.key} limit ${this.resourcePerPage}`;
    console.log('aaactivegroupage', this.activeGroupbyPage);

    skip = `${tablekey.key} skip ${
      this.isGroupPage
        ? (this.activeGroupbyPage > 0
            ? this.activeGroupbyPage - 1
            : this.activeGroupbyPage) * this.resourcePerPage
        : (this.activePage > 0 ? this.activePage - 1 : this.activePage) *
          this.resourcePerPage
    }`;

    if (this.sortInViewMap != undefined) {
      sort = this.sortInViewMap;
    }
    // limit = `${tablekey.key} limit ${this.resourcePerPage}`;
    // skip = `${tablekey.key} skip ${this.activePage - 1}`;

    if (tableKeys !== undefined && tableKeys.length > 0) {
      if (obj.query != undefined && obj.query?.length > 0) {
        query = obj.query;
        this.filterObj.query = obj.query;
      } else {
        this.filterObj.query = '';
      }
      if (obj.groupBy != undefined && obj.groupBy?.length > 0) {
        this.filterObj.groupBy = obj.groupBy;
      } else {
        this.filterObj.groupBy = '';
      }
      if (obj.searchText != undefined && obj.searchText.length > 0) {
        // query = '';
        this.filterObj.search = `${
          this.collection == 'fields' ? 'label' : 'name'
        } regex '${obj.searchText}'`;
      } else if (obj.search != undefined && obj.search.length > 0) {
        this.filterObj.search = obj.search;
      } else {
        this.filterObj.search = '';
      }
    }

    this.getViewData(query, projection, fieldviews_id, skip, limit, sort);
  }

  // onEmptyCell(item: any, itemComponent: any) {
  //   let droppedElement = JSON.parse(
  //     item.dataTransfer.getData('application/json')
  //   );

  //   if (droppedElement.data !== undefined) {
  //     let fieldViews = droppedElement.data[1];
  //     let fields = droppedElement.data[0];

  //     // !SCREEN SIZE HARDCODED
  //     fieldViews['1240']['layout'].x = itemComponent.x;
  //     fieldViews['1240']['layout'].y = itemComponent.y;

  //     this.createFields(fields, fieldViews);

  //     this.gridsterPolicy['header']['ABC'] = fieldViews;
  //   }
  // }

  createFields(fields: FieldInterface, fieldViews: FieldInterface) {
    const userCredentials = this.commonService.getUserCredentials();
    const data = {
      orgs_id: userCredentials.orgId,
      // departments_id: '00000001',
      users_id: userCredentials.userId,
      roles_id: userCredentials.roleId,
      data: fields,
      viewMapId: '00000001',
      source: 'fields',
    };

    this.backendService.write(data).subscribe(
      (result: any) => {
        console.log('!! response from write', result);
        this.snackBar.openFromComponent(ToasterComponent, {
          duration: 5000,
          horizontalPosition: 'start',
          verticalPosition: 'bottom',
          data: {
            isSuccess: true,
            title: result.message,
          },
        });
        this.createFieldViews(fieldViews, result.savedData);
      },
      (error) => {
        console.log('!! error from write', error);
        this.snackBar.openFromComponent(ToasterComponent, {
          duration: 5000,
          horizontalPosition: 'start',
          verticalPosition: 'bottom',
          data: {
            isError: true,
            title: error.error.message,
          },
        });
      }
    );
  }

  createFieldViews(fieldViews: FieldInterface, field: FieldInterface) {
    const userCredentials = this.commonService.getUserCredentials();
    const data = {
      orgs_id: userCredentials.orgId,
      // departments_id: '00000001',
      users_id: userCredentials.userId,
      roles_id: userCredentials.roleId,
      data: {
        name: field._id,
        fields_id: field._id,
        view: fieldViews,
      },
      source: 'fieldviews',
    };

    this.backendService.write(data).subscribe(
      (result: any) => {
        console.log('!! response from write', result);
        this.snackBar.openFromComponent(ToasterComponent, {
          duration: 5000,
          horizontalPosition: 'start',
          verticalPosition: 'bottom',
          data: {
            isSuccess: true,
            title: result.message,
          },
        });
      },
      (error) => {
        console.log('!! error from write', error);
        this.snackBar.openFromComponent(ToasterComponent, {
          duration: 5000,
          horizontalPosition: 'start',
          verticalPosition: 'bottom',
          data: {
            isError: true,
            title: error.error.message,
          },
        });
      }
    );
  }
}
