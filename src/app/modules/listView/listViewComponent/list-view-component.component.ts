import { Component, Input, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { CommonService } from 'src/app/core/commonServices/common.service';
import BreadcrumbInterface from 'src/app/utilities/interfaces/breadcrumb.interface';
import FieldInterface from 'src/app/utilities/interfaces/field.interface';

import {
  CompactType,
  DisplayGrid,
  GridType,
  GridsterConfig,
} from 'angular-gridster2';
import { makeGridsterPolicy, returnResult } from 'src/app/utilities/helpers';

@Component({
  selector: 'app-list-view-component',
  templateUrl: './list-view-component.component.html',
  styleUrls: ['./list-view-component.component.scss'],
})
export class ListViewComponent implements OnInit {
  tableData: { [key: string]: any } = {};
  resourceCount: number = 120;
  resourcePerPage: number = 50;
  activePage: number = 1;

  maxResourcePerPage: number = 50;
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

  groupBy: Array<FieldInterface> = [
    {
      key: 'TEXT123',
      label: 'TEXT234',
      valRepresentation: 0,
      layout: {
        x: 0,
        y: 0,
        rows: 1,
        cols: 20,
      },
    },
    {
      key: 'Location',
      label: 'Location',
      valRepresentation: 0,
      layout: {
        x: 0,
        y: 0,
        rows: 1,
        cols: 20,
      },
    },
  ];

  gridsterPolicy: { [key: string]: FieldInterface } = {};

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
    enableOccupiedCellDrop: true,
    enableEmptyCellContextMenu: true,
    enableEmptyCellDrop: true,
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
    displayGrid: DisplayGrid.Always,
    disableWindowResize: false,
    disableWarnings: false,
    scrollToNewItems: false,
  };

  viewMap: { [key: string]: FieldInterface } = {
    TEXT: {
      key: 'Text123',
      fieldviews_id: '0001',
    },
    TEXTBOX: {
      fieldviews_id: '0002',

      key: 'TEXTBOX123',
    },
    ICON1: {
      fieldviews_id: '0003',

      key: 'ICON1',
    },
    ICON2: {
      fieldviews_id: '0004',

      key: 'ICON2',
    },
    page: {
      fieldviews_id: '0005',

      key: 'page',
    },

    TABLE: {
      fieldviews_id: '0006',

      key: 'TABLE123',
      childs: {
        TEXT123: {
          key: 'sId',
          fieldviews_id: '0007',
        },
        TEXT234: {
          fieldviews_id: '0008',

          key: 'name',
        },
      },
    },
  };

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
    //     visiblity: 1,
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
  fieldViews: FieldInterface[] = [
    //   {
    //     _id: '0001',
    //     theme: {
    //       color: 'red',
    //     },
    //     valRepresentation: 0,
    //     layout: {
    //       x: 1,
    //       y: 0,
    //       rows: 2,
    //       cols: 8,
    //     },
    //   },
    //   {
    //     _id: '0002',
    //     theme: {
    //       'background-color': 'blue',
    //     },
    //     valRepresentation: 11,
    //     layout: {
    //       x: 32,
    //       y: 0,
    //       rows: 2,
    //       cols: 28,
    //     },
    //   },
    //   {
    //     _id: '0003',
    //     valRepresentation: 7,
    //     layout: {
    //       x: 1,
    //       y: 2,
    //       rows: 2,
    //       cols: 2,
    //     },
    //     theme: {
    //       stroke: 'red',
    //       scale: 1,
    //     },
    //   },
    //   {
    //     _id: '0004',
    //     valRepresentation: 7,
    //     layout: {
    //       x: 4,
    //       y: 2,
    //       rows: 2,
    //       cols: 2,
    //     },
    //     theme: {
    //       stroke: 'red',
    //       scale: 1,
    //     },
    //   },
    //   {
    //     _id: '0005',
    //     valRepresentation: 24,
    //     layout: {
    //       x: 50,
    //       y: 2,
    //       rows: 2,
    //       cols: 10,
    //     },
    //   },
    //   {
    //     _id: '0006',
    //     valRepresentation: 4,
    //     layout: {
    //       x: 0,
    //       y: 5,
    //       rows: 1,
    //       cols: 60,
    //     },
    //     theme: {
    //       'background-color': 'blue',
    //     },
    //   },
    //   {
    //     _id: '0007',
    //     layout: {
    //       x: 0,
    //       y: 0,
    //       rows: 1,
    //       cols: 20,
    //     },
    //     valRepresentation: 0,
    //   },
    //   {
    //     _id: '0008',
    //     valRepresentation: 0,
    //     layout: {
    //       x: 21,
    //       y: 0,
    //       rows: 1,
    //       cols: 40,
    //     },
    //   },
  ];
  data: any = {
    // TABLE123: {
    //   type: 'list',
    //   data: [{ sId: '001', name: 'DEVICE 1' }],
    // },
  };
  constructor(private commonService: CommonService) {}

  ngOnInit() {
    const result: any = returnResult();
    this.fieldViews = result.fieldViews;
    this.fields = result.fields;
    this.data = result.data;
    this.gridsterPolicy = structuredClone(this.viewMap);
    makeGridsterPolicy(
      this.gridsterPolicy,
      this.fields,
      this.fieldViews,
      this.data,
      this.resourceCount,
      this.resourcePerPage,
      this.activePage
    );
    this.tableData = structuredClone(this.listViewData);
    this.setGridsterPolicy();
    console.log(
      'called list view component ',
      this.viewMap,
      this.gridsterPolicy
    );

    this.commonService.getPageListener().subscribe((page: number) => {
      console.log('PAGE CHANGED ', page);
      this.activePage += page;
      this.setGridsterPolicy();
    });

    this.commonService.getCtaListener().subscribe((element: FieldInterface) => {
      if (element.cta) {
        if (element.cta['click']?.type == 0) {
          this.ctaFunctionCaller(element);
        }
      }
    });
  }
  setGridsterPolicy() {
    makeGridsterPolicy(this.viewMap, this.fields, this.fieldViews, this.data);
    // this.gridsterPolicy = {
    //   TEXT: {
    //     valRepresentation: 0,
    //     isVisible: {
    //       '1400': true,
    //     },
    //     layout: {
    //       x: 1,
    //       y: 0,
    //       rows: 2,
    //       cols: 8,
    //     },
    //     label: 'Devices',
    //     key: 'Text123',
    //     theme: {
    //       color: 'blue',
    //     },
    //   },
    //   TEXTBOX: {
    //     valRepresentation: 11,
    //     isVisible: {
    //       '1400': true,
    //     },
    //     layout: {
    //       x: 32,
    //       y: 0,
    //       rows: 2,
    //       cols: 28,
    //     },
    //     visiblity: 1,
    //     fValue: '',
    //     label: 'Textbox',
    //     key: 'FILTER123',
    //     theme: {
    //       'background-color': 'blue',
    //     },
    //   },
    //   ICON1: {
    //     valRepresentation: 7,
    //     isVisible: {
    //       '1400': true,
    //     },
    //     layout: {
    //       x: 1,
    //       y: 2,
    //       rows: 2,
    //       cols: 2,
    //     },
    //     fValue: 'devices',
    //     key: 'Text123',
    //     theme: {
    //       stroke: 'red',
    //       scale: 1,
    //     },
    //   },
    //   ICON2: {
    //     valRepresentation: 7,
    //     isVisible: {
    //       '1400': true,
    //     },
    //     layout: {
    //       x: 4,
    //       y: 2,
    //       rows: 2,
    //       cols: 2,
    //     },
    //     fValue: 'dashboard',
    //     key: 'Text123',
    //     theme: {
    //       stroke: 'red',
    //       scale: 1,
    //     },
    //   },
    //   page: {
    //     valRepresentation: 24,
    //     isVisible: {
    //       '1400': true,
    //     },
    //     layout: {
    //       x: 50,
    //       y: 2,
    //       rows: 2,
    //       cols: 10,
    //     },
    //     itemCount: this.resourceCount,
    //     itemPerPage: this.resourcePerPage,
    //     pageNumber: this.activePage,
    //     key: 'page',
    //     theme: {
    //       color: 'blue',
    //     },
    //   },

    //   TABLE: {
    //     valRepresentation: 4,
    //     isVisible: {
    //       '1400': true,
    //     },
    //     layout: {
    //       x: 0,
    //       y: 5,
    //       rows: 1,
    //       cols: 60,
    //     },
    //     label: 'Hii',
    //     key: 'TABLE123',
    //     theme: {
    //       'background-color': 'blue',
    //     },
    //     childs: {
    //       TEXT123: {
    //         key: 'sId',
    //         label: 'DEVICE ID',
    //         valRepresentation: 0,
    //         layout: {
    //           x: 0,
    //           y: 0,
    //           rows: 1,
    //           cols: 20,
    //         },
    //       },
    //       TEXT234: {
    //         key: 'name',
    //         label: 'DEVICE NAME',
    //         valRepresentation: 0,
    //         layout: {
    //           x: 21,
    //           y: 0,
    //           rows: 1,
    //           cols: 40,
    //         },
    //       },
    //     },
    //   },
    // };
  }

  ctaFunctionCaller(element: FieldInterface) {
    if (element.cta) {
      if (element.cta['click'].detail?.url) {
        const functionName: string = element.cta['click'].detail?.url;
        console.log('Function Name', functionName);
        switch (functionName) {
          case 'getData':
            this.getData(element);
            break;
        }
      }
    }
  }

  getData(element: FieldInterface) {
    this.tableData = structuredClone(this.groupByData);
  }
}
