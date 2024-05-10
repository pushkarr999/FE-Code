import { Component, Input, SimpleChange } from '@angular/core';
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
import { BackendService } from 'src/app/core/commonServices/backend.service';

@Component({
  selector: 'app-list-view-component',
  templateUrl: './list-view-component.component.html',
  styleUrls: ['./list-view-component.component.scss'],
})
export class ListViewComponent {
  tableData: { [key: string]: any } = {};
  resourceCount: number = 20;
  changeResource(value: number) {
    this.resourceCount += value;
    this.setGridsterPolicy();
  }
  maxResourcePerPage: number = 50;
  listViewData: { [key: string]: any } = {
    type: 'list',
    data: [
      { Fruit: 'Apple', Location: 'Mumbai', COLUMN3: 'R1C3', COLUMN4: 'R1C4' },
      { Fruit: 'Apple', Location: 'Mumbai', COLUMN3: 'R2C3', COLUMN4: 'R2C4' },
      { Fruit: 'Apple', Location: 'Delhi', COLUMN3: 'R3C3', COLUMN4: 'R3C4' },
      { Fruit: 'Apple', Location: 'Delhi', COLUMN3: 'R4C3', COLUMN4: 'R4C4' },
      { Fruit: 'Apple', Location: '', COLUMN3: 'R5C3', COLUMN4: 'R5C4' },

      { Fruit: 'Mango', Location: 'Mumbai', COLUMN3: 'R6C3', COLUMN4: 'R6C4' },
      { Fruit: 'Mango', Location: 'Delhi', COLUMN3: 'R7C3', COLUMN4: 'R7C4' },
      { Fruit: 'Mango', Location: 'Delhi', COLUMN3: 'R8C3', COLUMN4: 'R8C4' },
      { Fruit: 'Mango', Location: '', COLUMN3: 'R9C3', COLUMN4: 'R9C4' },
      { Fruit: 'Mango', Location: '', COLUMN3: 'R10C3', COLUMN4: 'R10C4' },

      {
        Fruit: 'Banana',
        Location: 'Mumbai',
        COLUMN3: 'R11C3',
        COLUMN4: 'R11C4',
      },
      {
        Fruit: 'Banana',
        Location: 'Mumbai',
        COLUMN3: 'R12C3',
        COLUMN4: 'R12C4',
      },
      {
        Fruit: 'Banana',
        Location: 'Mumbai',
        COLUMN3: 'R13C3',
        COLUMN4: 'R13C4',
      },
      {
        Fruit: 'Banana',
        Location: 'Delhi',
        COLUMN3: 'R14C3',
        COLUMN4: 'R14C4',
      },
      {
        Fruit: 'Banana',
        Location: 'Delhi',
        COLUMN3: 'R15C3',
        COLUMN4: 'R15C4',
      },

      {
        Fruit: 'Orange',
        Location: 'Mumbai',
        COLUMN3: 'R16C3',
        COLUMN4: 'R16C4',
      },
      {
        Fruit: 'Orange',
        Location: 'Mumbai',
        COLUMN3: 'R17C3',
        COLUMN4: 'R17C4',
      },
      {
        Fruit: 'Orange',
        Location: 'Delhi',
        COLUMN3: 'R18C3',
        COLUMN4: 'R18C4',
      },
      { Fruit: 'Orange', Location: '', COLUMN3: 'R19C3', COLUMN4: 'R19C4' },
      { Fruit: 'Orange', Location: '', COLUMN3: 'R20C3', COLUMN4: 'R20C4' },

      {
        Fruit: 'Grapes',
        Location: 'Mumbai',
        COLUMN3: 'R21C3',
        COLUMN4: 'R21C4',
      },
      {
        Fruit: 'Grapes',
        Location: 'Mumbai',
        COLUMN3: 'R22C3',
        COLUMN4: 'R22C4',
      },
      {
        Fruit: 'Grapes',
        Location: 'Mumbai',
        COLUMN3: 'R23C3',
        COLUMN4: 'R23C4',
      },
      {
        Fruit: 'Grapes',
        Location: 'Mumbai',
        COLUMN3: 'R24C3',
        COLUMN4: 'R24C4',
      },
      { Fruit: 'Grapes', Location: '', COLUMN3: 'R25C3', COLUMN4: 'R25C4' },
    ],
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
  setGridsterPolicy() {
    this.gridsterPolicy = {
      TEXT: {
        valRepresentation: 0,
        isVisible: {
          '1400': true,
        },
        layout: {
          x: 1,
          y: 0,
          rows: 2,
          cols: 8,
        },
        label: 'Devices',
        key: 'Text123',
        theme: {
          color: 'blue',
        },
      },
      TEXTBOX: {
        valRepresentation: 11,
        isVisible: {
          '1400': true,
        },
        layout: {
          x: 32,
          y: 0,
          rows: 2,
          cols: 28,
        },
        visibility: 1,
        fValue: '',
        label: 'Textbox',
        key: 'FILTER123',
        theme: {
          'background-color': 'blue',
        },
      },
      ICON1: {
        valRepresentation: 7,
        isVisible: {
          '1400': true,
        },
        layout: {
          x: 1,
          y: 2,
          rows: 2,
          cols: 2,
        },
        fValue: 'devices',
        key: 'Text123',
        theme: {
          // 'background-color': 'blue',
          stroke: 'red',
          scale: 1,
        },
      },
      ICON2: {
        valRepresentation: 7,
        isVisible: {
          '1400': true,
        },
        layout: {
          x: 4,
          y: 2,
          rows: 2,
          cols: 2,
        },
        fValue: 'dashboard',
        key: 'Text123',
        theme: {
          // 'background-color': 'blue',
          stroke: 'red',
          scale: 1,
        },
      },
      page: {
        valRepresentation: 24,
        isVisible: {
          '1400': true,
        },
        layout: {
          x: 50,
          y: 2,
          rows: 2,
          cols: 5,
        },
        itemCount: this.resourceCount,
        itemPerPage: 50,
        pageNumber: 1,
        key: 'page',
        theme: {
          color: 'blue',
        },
      },

      // TEXT2: {
      //   valRepresentation: 1,
      //   isVisible: {
      //     '1400': true,
      //   },
      //   layout: {
      //     x: 41,
      //     y: 7,
      //     rows: 3,
      //     cols: 12,
      //   },
      //   label: 'Text',
      //   key: 'Text123',
      //   theme: {
      //     'background-color': 'blue',
      //   },
      // },
      // "TABLE": {
      //   valRepresentation: 4,
      //   isVisible: {
      //     '1400': true
      //   },
      //   layout:{
      //     x:12,
      //     y:1,
      //     rows:1,
      //     cols:1
      //   },
      //   label: 'Hii',
      //   key: 'TABLE123',
      //   theme:{
      //     "background-color": 'blue'
      //   },
      //   childs: {
      //     "TEXT123": {
      //       key: "Fruit",
      //       label: "Fruit",
      //       valRepresentation: 0,
      //       layout: {
      //         x:0,
      //         y:0,
      //         rows:1,
      //         cols:20
      //       }
      //     },
      //     "TEXT234": {
      //       key: "Location",
      //       label: "Location",
      //       valRepresentation: 0,
      //       layout: {
      //         x:21,
      //         y:0,
      //         rows:1,
      //         cols:20
      //       }
      //     },
      //     "TEXT345": {
      //       key: "COLUMN3",
      //       label: "Column 3",
      //       valRepresentation: 0,
      //       layout: {
      //         x:41,
      //         y:0,
      //         rows:1,
      //         cols:20
      //       }
      //     },
      //     "TEXT456": {
      //       key: "COLUMN4",
      //       label: "Column 4",
      //       valRepresentation: 0,
      //       layout: {
      //         x:61,
      //         y:0,
      //         rows:1,
      //         cols:20
      //       }
      //     }
      //   }
      // },
      // CHIPS: {
      //   valRepresentation: 8,
      //   isVisible: {
      //     '1400': true,
      //   },
      //   layout: {
      //     x: 33,
      //     y: 1,
      //     rows: 3,
      //     cols: 5,
      //   },
      //   label: 'Chip',
      //   key: 'Text123',
      //   fIcon: 'frontArrow',
      //   theme: {
      //     'background-color': 'blue',
      //   },
      // },
      // ICON1: {
      //   valRepresentation: 7,
      //   isVisible: {
      //     '1400': true,
      //   },
      //   layout: {
      //     x: 9,
      //     y: 4,
      //     rows: 2,
      //     cols: 2,
      //   },
      //   fValue: 'frontArrow',
      //   key: 'Text123',
      //   theme: {
      //     'background-color': 'blue',
      //     scale: 1,
      //   },
      // },
      // "ICON2": {
      //   valRepresentation: 7,
      //   isVisible: {
      //     '1400': true
      //   },
      //   layout:{
      //     x:15,
      //     y:10,
      //     rows:2,
      //     cols:2
      //   },
      //   fValue: 'frontArrow',
      //   key: 'Text123',
      //   theme:{
      //     "background-color": 'blue',
      //     "scale": 0.67,
      //   }
      // },
      // "ICON3": {
      //   valRepresentation: 7,
      //   isVisible: {
      //     '1400': true
      //   },
      //   layout:{
      //     x:15,
      //     y:10,
      //     rows:2,
      //     cols:2
      //   },
      //   fValue: 'frontArrow',
      //   key: 'Text123',
      //   theme:{
      //     "background-color": 'blue',
      //     "scale": 0.5,
      //   }
      // },
      // "ICON4": {
      //   valRepresentation: 7,
      //   isVisible: {
      //     '1400': true
      //   },
      //   layout:{
      //     x:15,
      //     y:10,
      //     rows:2,
      //     cols:2
      //   },
      //   fValue: 'frontArrow',
      //   key: 'Text123',
      //   theme:{
      //     "background-color": 'blue',
      //     "scale": 0.34,
      //   }
      // },
      // Toggle: {
      //   valRepresentation: 9,
      //   isVisible: {
      //     '1400': true,
      //   },
      //   layout: {
      //     x: 33,
      //     y: 5,
      //     rows: 4,
      //     cols: 3,
      //   },
      //   data: ['&', '||', '!'],
      //   fValue: '&',
      //   key: 'Text123',
      //   theme: {
      //     'background-color': 'blue',
      //   },
      // },
      // FILTER: {
      //   valRepresentation: 10,
      //   isVisible: {
      //     '1400': true,
      //   },
      //   layout: {
      //     x: 41,
      //     y: 1,
      //     rows: 4,
      //     cols: 15,
      //   },
      //   label: 'Filter',
      //   key: 'FILTER123',
      //   fIcon: 'frontArrow',
      //   fValue: [
      //     {
      //       key: 'Filter',
      //       data: [],
      //     },
      //     {
      //       key: 'GroupBy',
      //       data: ['Group1', 'Group2'],
      //     },
      //     {
      //       key: 'Query',
      //       data: ['query1'],
      //     },
      //   ],
      //   childs: {
      //     Filter: {
      //       label: 'Filter',
      //       key: 'Filter',
      //       valRepresentation: 6,
      //       fValue: [],
      //       childs: {
      //         filter1: {
      //           key: 'filter1',
      //           label: 'Filter 1',
      //         },
      //         filter2: {
      //           key: 'filter2',
      //           label: 'Filter 2',
      //         },
      //         filter3: {
      //           key: 'filter3',
      //           label: 'Filter 3',
      //         },
      //       },
      //     },
      //     GroupBy: {
      //       label: 'Group By',
      //       key: 'GroupBy',
      //       valRepresentation: 6,
      //       fValue: ['Group1', 'Group2'],
      //       childs: {
      //         Group1: {
      //           key: 'Group1',
      //           label: 'Group 1',
      //         },
      //         Group2: {
      //           key: 'Group2',
      //           label: 'Group 2',
      //           fValue: true,
      //         },
      //         Group3: {
      //           key: 'Group3',
      //           label: 'Group 3',
      //         },
      //       },
      //     },
      //     Query: {
      //       label: 'Query',
      //       key: 'Query',
      //       valRepresentation: 13,
      //       fValue: ['query1'],
      //       childs: {
      //         query1: {
      //           label: 'Query 1',
      //           key: 'query1',
      //           data: [
      //             {
      //               key: 'Filter',
      //               data: [],
      //             },
      //             {
      //               key: 'GroupBy',
      //               data: [],
      //             },
      //             {
      //               key: 'Query',
      //               data: ['query1'],
      //             },
      //           ],
      //           fValue: false,
      //         },
      //         query2: {
      //           label: 'Query 2',
      //           data: [
      //             {
      //               key: 'Filter',
      //               data: [
      //                 {
      //                   key: 'filter1',
      //                   label: 'Filter 1',
      //                 },
      //                 {
      //                   key: 'toggleElement1234',
      //                   fValue: '&',
      //                   label: '&',
      //                   data: ['&', '||', '!'],
      //                 },
      //                 {
      //                   key: 'filter2',
      //                   label: 'Filter 2',
      //                 },
      //                 {
      //                   key: 'toggleElement2345',
      //                   fValue: '&',
      //                   label: '&',
      //                   data: ['&', '||', '!'],
      //                 },
      //                 {
      //                   key: 'filter3',
      //                   label: 'Filter 3',
      //                 },
      //               ],
      //             },
      //             {
      //               key: 'GroupBy',
      //               data: [
      //                 {
      //                   key: 'Group1',
      //                   label: 'Group 1',
      //                 },
      //                 {
      //                   key: 'Group2',
      //                   label: 'Group 2',
      //                 },
      //               ],
      //             },
      //             {
      //               key: 'Query',
      //               data: ['query2'],
      //             },
      //           ],
      //           key: 'query2',
      //           fValue: false,
      //         },
      //         query3: {
      //           label: 'Query 3',
      //           data: [
      //             {
      //               key: 'Filter',
      //               data: [],
      //             },
      //             {
      //               key: 'GroupBy',
      //               data: [
      //                 {
      //                   key: 'Group1',
      //                   label: 'Group 1',
      //                 },
      //                 {
      //                   key: 'Group2',
      //                   label: 'Group 2',
      //                 },
      //               ],
      //             },
      //             {
      //               key: 'Query',
      //               data: ['query3'],
      //             },
      //           ],
      //           key: 'query3',
      //           fValue: true,
      //         },
      //       },
      //     },
      //   },
      //   theme: {
      //     'background-color': 'blue',
      //   },
      // },
      // BUTTON1: {
      //   valRepresentation: 2,
      //   isVisible: {
      //     '1400': true,
      //   },
      //   layout: {
      //     x: 0,
      //     y: 12,
      //     rows: 4,
      //     cols: 10,
      //   },
      //   cta: {
      //     click: {
      //       type: 0,
      //       detail: {
      //         url: 'getData',
      //         view: 'list',
      //       },
      //     },
      //   },
      //   label: 'Button',
      //   fIcon: 'frontArrow',
      //   key: 'Text123',
      //   theme: {
      //     border: '1px solid #326EE9 !important',
      //     'border-radius': '0.25rem',
      //     color: '#326EE9',
      //   },
      // },
      // BUTTON2: {
      //   valRepresentation: 2,
      //   isVisible: {
      //     '1400': true,
      //   },
      //   layout: {
      //     x: 11,
      //     y: 13,
      //     rows: 3,
      //     cols: 2,
      //   },
      //   cta: {
      //     click: {
      //       type: 0,
      //       detail: {
      //         url: 'getData',
      //         view: 'list',
      //       },
      //     },
      //   },
      //   fIcon: 'frontArrow',
      //   key: 'Text123',
      //   theme: {
      //     border: '1px solid #326EE9 !important',
      //     'border-radius': '0.25rem',
      //     color: '#326EE9',
      //   },
      // },
      // TEXTBOX: {
      //   valRepresentation: 11,
      //   isVisible: {
      //     '1400': true,
      //   },
      //   layout: {
      //     x: 24,
      //     y: 13,
      //     rows: 4,
      //     cols: 19,
      //   },
      //   fValue: '',
      //   label: 'Textbox',
      //   key: 'FILTER123',
      //   theme: {
      //     'background-color': 'blue',
      //   },
      // },
      // TEXTAREA: {
      //   valRepresentation: 12,
      //   isVisible: {
      //     '1400': true,
      //   },
      //   layout: {
      //     x: 32,
      //     y: 17,
      //     rows: 6,
      //     cols: 11,
      //   },
      //   fValue: '',
      //   label: 'Textarea',
      //   key: 'FILTER123',
      //   theme: {
      //     'background-color': 'blue',
      //   },
      // },
      // TABS: {
      //   valRepresentation: 15,
      //   isVisible: {
      //     '1400': true,
      //   },
      //   layout: {
      //     x: 0,
      //     y: 28,
      //     rows: 30,
      //     cols: 58,
      //   },
      //   childs: {
      //     Tab2: {
      //       label: 'Tab 1',
      //     },
      //     Tab1: {
      //       label: 'Tab 2',
      //     },
      //     Tab3: {
      //       label: 'Tab 3',
      //     },
      //     Tab4: {
      //       label: 'Tab 4',
      //     },
      //     Tab5: {
      //       label: 'Tab 5',
      //     },
      //     Tab6: {
      //       label: 'Tab 6',
      //     },
      //     Tab7: {
      //       label: 'Tab 7',
      //     },
      //     Tab8: {
      //       label: 'Tab 8',
      //     },
      //     Tab9: {
      //       label: 'Tab 9',
      //     },
      //   },
      // },
      // DATETIME_PICKER: {
      //   valRepresentation: 18,
      //   isVisible: {
      //     '1400': true,
      //   },
      //   layout: {
      //     x: 0,
      //     y: 19,
      //     rows: 3,
      //     cols: 15,
      //   },
      //   fValue: '',
      //   label: 'Date-time picker',
      //   key: 'DATE123',
      // },
      // TIME_PICKER: {
      //   valRepresentation: 17,
      //   isVisible: {
      //     '1400': true,
      //   },
      //   layout: {
      //     x: 0,
      //     y: 22,
      //     rows: 4,
      //     cols: 15,
      //   },
      //   fValue: '1340',
      //   label: 'Timepicker',
      //   key: 'DATE123',
      // },
      // DATE_PICKER: {
      //   valRepresentation: 16,
      //   isVisible: {
      //     '1400': true,
      //   },
      //   layout: {
      //     x: 0,
      //     y: 16,
      //     rows: 3,
      //     cols: 15,
      //   },
      //   fValue: '',
      //   label: 'Date Picker',
      //   key: 'DATE123',
      // },
      // CheckBox: {
      //   key: 'checkbox2',
      //   label: 'Checkbox',
      //   fValue: true,
      //   canEdit: true,
      //   valRepresentation: 6,
      //   isVisible: {
      //     '1400': true,
      //   },
      //   layout: {
      //     x: 18,
      //     y: 1,
      //     rows: 3,
      //     cols: 12,
      //   },
      // },
      // Toggle123: {
      //   key: 'Toggle',
      //   label: 'Toggle',
      //   desc: 'TOggle',
      //   fValue: true,
      //   canEdit: true,
      //   valRepresentation: 19,
      //   isVisible: {
      //     '1400': true,
      //   },
      //   layout: {
      //     x: 18,
      //     y: 5,
      //     rows: 3,
      //     cols: 12,
      //   },
      // },
      // ColorPicker: {
      //   key: 'Toggle',
      //   label: 'Toggle',
      //   desc: 'TOggle',
      //   fValue: true,
      //   canEdit: true,
      //   valRepresentation: 22,
      //   isVisible: {
      //     '1400': true,
      //   },
      //   layout: {
      //     x: 18,
      //     y: 5,
      //     rows: 3,
      //     cols: 12,
      //   },
      // },
      // dropdown: {
      //   canEdit: true,
      //   valRepresentation: 20,
      //   key: 'dropdown',
      //   layout: {
      //     x: 32,
      //     y: 23,
      //     cols: 13,
      //     rows: 3,
      //     dragEnabled: true,
      //     resizeEnabled: true,
      //     // minItemCols: 60,
      //   },
      //   isVisible: {
      //     '1400': true,
      //   },
      //   fValue: 'Key 1',
      //   data: [
      //     {
      //       label: 'Label 1',
      //       key: 'Key 1',
      //     },
      //     {
      //       label: 'Label 2',
      //       key: 'Key 2',
      //     },
      //     {
      //       label: 'Label 2',
      //       key: 'Key 2',
      //     },
      //     {
      //       label: 'Label 2',
      //       key: 'Key 2',
      //     },
      //     {
      //       label: 'Label 2',
      //       key: 'Key 2',
      //     },
      //     {
      //       label: 'Label 2',
      //       key: 'Key 2',
      //     },
      //     {
      //       label: 'Label 2',
      //       key: 'Key 2',
      //     },
      //     {
      //       label: 'Label 2',
      //       key: 'Key 2',
      //     },
      //     {
      //       label: 'Label 2',
      //       key: 'Key 2',
      //     },
      //   ],
      // },
    };
  }
  gridsterPolicy: { [key: string]: FieldInterface } = {
    valueType: {
      key: 'valueType',
      label: 'Data Type',
      placeholder: 'Enter key',
      valueType: 5,

      canEdit: true,
      valRepresentation: 20,
      layout: {
        x: 0,
        y: 1,
        cols: 30,
        rows: 2,
        dragEnabled: true,
        resizeEnabled: true,
        // minItemCols: 60,
      },
      isVisible: {
        '1400': true,
      },
      fValue: 'Key 1',
      data: [
        {
          label: 'Label 1',
          key: 'Key 1',
        },
        {
          label: 'Label 3',
          key: 'Key 2',
        },
      ],
    },
    TEXT: {
      valRepresentation: 0,
      isVisible: {
        '1400': true,
      },
      layout: {
        x: 1,
        y: 0,
        rows: 2,
        cols: 8,
      },
      label: 'Devices',
      key: 'Text123',
      theme: {
        color: 'blue',
      },
    },
    TEXTBOX: {
      valRepresentation: 11,
      isVisible: {
        '1400': true,
      },
      layout: {
        x: 32,
        y: 0,
        rows: 2,
        cols: 28,
      },
      visibility: 1,
      fValue: '',
      label: 'Textbox',
      key: 'FILTER123',
      theme: {
        'background-color': 'blue',
      },
    },
    ICON1: {
      valRepresentation: 7,
      isVisible: {
        '1400': true,
      },
      layout: {
        x: 1,
        y: 2,
        rows: 2,
        cols: 2,
      },
      fValue: 'devices',
      key: 'Text123',
      theme: {
        // 'background-color': 'blue',
        stroke: 'red',
        scale: 1,
      },
    },
    ICON2: {
      valRepresentation: 7,
      isVisible: {
        '1400': true,
      },
      layout: {
        x: 4,
        y: 2,
        rows: 2,
        cols: 2,
      },
      fValue: 'dashboard',
      key: 'Text123',
      theme: {
        // 'background-color': 'blue',
        stroke: 'red',
        scale: 1,
      },
    },
    page: {
      valRepresentation: 24,
      isVisible: {
        '1400': true,
      },
      layout: {
        x: 50,
        y: 2,
        rows: 2,
        cols: 5,
      },
      itemCount: this.resourceCount,
      itemPerPage: 50,
      pageNumber: 1,
      key: 'page',
      theme: {
        color: 'blue',
      },
    },

    // TEXT2: {
    //   valRepresentation: 1,
    //   isVisible: {
    //     '1400': true,
    //   },
    //   layout: {
    //     x: 41,
    //     y: 7,
    //     rows: 3,
    //     cols: 12,
    //   },
    //   label: 'Text',
    //   key: 'Text123',
    //   theme: {
    //     'background-color': 'blue',
    //   },
    // },
    // "TABLE": {
    //   valRepresentation: 4,
    //   isVisible: {
    //     '1400': true
    //   },
    //   layout:{
    //     x:12,
    //     y:1,
    //     rows:1,
    //     cols:1
    //   },
    //   label: 'Hii',
    //   key: 'TABLE123',
    //   theme:{
    //     "background-color": 'blue'
    //   },
    //   childs: {
    //     "TEXT123": {
    //       key: "Fruit",
    //       label: "Fruit",
    //       valRepresentation: 0,
    //       layout: {
    //         x:0,
    //         y:0,
    //         rows:1,
    //         cols:20
    //       }
    //     },
    //     "TEXT234": {
    //       key: "Location",
    //       label: "Location",
    //       valRepresentation: 0,
    //       layout: {
    //         x:21,
    //         y:0,
    //         rows:1,
    //         cols:20
    //       }
    //     },
    //     "TEXT345": {
    //       key: "COLUMN3",
    //       label: "Column 3",
    //       valRepresentation: 0,
    //       layout: {
    //         x:41,
    //         y:0,
    //         rows:1,
    //         cols:20
    //       }
    //     },
    //     "TEXT456": {
    //       key: "COLUMN4",
    //       label: "Column 4",
    //       valRepresentation: 0,
    //       layout: {
    //         x:61,
    //         y:0,
    //         rows:1,
    //         cols:20
    //       }
    //     }
    //   }
    // },
    // CHIPS: {
    //   valRepresentation: 8,
    //   isVisible: {
    //     '1400': true,
    //   },
    //   layout: {
    //     x: 33,
    //     y: 1,
    //     rows: 3,
    //     cols: 5,
    //   },
    //   label: 'Chip',
    //   key: 'Text123',
    //   fIcon: 'frontArrow',
    //   theme: {
    //     'background-color': 'blue',
    //   },
    // },
    // ICON1: {
    //   valRepresentation: 7,
    //   isVisible: {
    //     '1400': true,
    //   },
    //   layout: {
    //     x: 9,
    //     y: 4,
    //     rows: 2,
    //     cols: 2,
    //   },
    //   fValue: 'frontArrow',
    //   key: 'Text123',
    //   theme: {
    //     'background-color': 'blue',
    //     scale: 1,
    //   },
    // },
    // "ICON2": {
    //   valRepresentation: 7,
    //   isVisible: {
    //     '1400': true
    //   },
    //   layout:{
    //     x:15,
    //     y:10,
    //     rows:2,
    //     cols:2
    //   },
    //   fValue: 'frontArrow',
    //   key: 'Text123',
    //   theme:{
    //     "background-color": 'blue',
    //     "scale": 0.67,
    //   }
    // },
    // "ICON3": {
    //   valRepresentation: 7,
    //   isVisible: {
    //     '1400': true
    //   },
    //   layout:{
    //     x:15,
    //     y:10,
    //     rows:2,
    //     cols:2
    //   },
    //   fValue: 'frontArrow',
    //   key: 'Text123',
    //   theme:{
    //     "background-color": 'blue',
    //     "scale": 0.5,
    //   }
    // },
    // "ICON4": {
    //   valRepresentation: 7,
    //   isVisible: {
    //     '1400': true
    //   },
    //   layout:{
    //     x:15,
    //     y:10,
    //     rows:2,
    //     cols:2
    //   },
    //   fValue: 'frontArrow',
    //   key: 'Text123',
    //   theme:{
    //     "background-color": 'blue',
    //     "scale": 0.34,
    //   }
    // },
    // Toggle: {
    //   valRepresentation: 9,
    //   isVisible: {
    //     '1400': true,
    //   },
    //   layout: {
    //     x: 33,
    //     y: 5,
    //     rows: 4,
    //     cols: 3,
    //   },
    //   data: ['&', '||', '!'],
    //   fValue: '&',
    //   key: 'Text123',
    //   theme: {
    //     'background-color': 'blue',
    //   },
    // },
    // FILTER: {
    //   valRepresentation: 10,
    //   isVisible: {
    //     '1400': true,
    //   },
    //   layout: {
    //     x: 41,
    //     y: 1,
    //     rows: 4,
    //     cols: 15,
    //   },
    //   label: 'Filter',
    //   key: 'FILTER123',
    //   fIcon: 'frontArrow',
    //   fValue: [
    //     {
    //       key: 'Filter',
    //       data: [],
    //     },
    //     {
    //       key: 'GroupBy',
    //       data: ['Group1', 'Group2'],
    //     },
    //     {
    //       key: 'Query',
    //       data: ['query1'],
    //     },
    //   ],
    //   childs: {
    //     Filter: {
    //       label: 'Filter',
    //       key: 'Filter',
    //       valRepresentation: 6,
    //       fValue: [],
    //       childs: {
    //         filter1: {
    //           key: 'filter1',
    //           label: 'Filter 1',
    //         },
    //         filter2: {
    //           key: 'filter2',
    //           label: 'Filter 2',
    //         },
    //         filter3: {
    //           key: 'filter3',
    //           label: 'Filter 3',
    //         },
    //       },
    //     },
    //     GroupBy: {
    //       label: 'Group By',
    //       key: 'GroupBy',
    //       valRepresentation: 6,
    //       fValue: ['Group1', 'Group2'],
    //       childs: {
    //         Group1: {
    //           key: 'Group1',
    //           label: 'Group 1',
    //         },
    //         Group2: {
    //           key: 'Group2',
    //           label: 'Group 2',
    //           fValue: true,
    //         },
    //         Group3: {
    //           key: 'Group3',
    //           label: 'Group 3',
    //         },
    //       },
    //     },
    //     Query: {
    //       label: 'Query',
    //       key: 'Query',
    //       valRepresentation: 13,
    //       fValue: ['query1'],
    //       childs: {
    //         query1: {
    //           label: 'Query 1',
    //           key: 'query1',
    //           data: [
    //             {
    //               key: 'Filter',
    //               data: [],
    //             },
    //             {
    //               key: 'GroupBy',
    //               data: [],
    //             },
    //             {
    //               key: 'Query',
    //               data: ['query1'],
    //             },
    //           ],
    //           fValue: false,
    //         },
    //         query2: {
    //           label: 'Query 2',
    //           data: [
    //             {
    //               key: 'Filter',
    //               data: [
    //                 {
    //                   key: 'filter1',
    //                   label: 'Filter 1',
    //                 },
    //                 {
    //                   key: 'toggleElement1234',
    //                   fValue: '&',
    //                   label: '&',
    //                   data: ['&', '||', '!'],
    //                 },
    //                 {
    //                   key: 'filter2',
    //                   label: 'Filter 2',
    //                 },
    //                 {
    //                   key: 'toggleElement2345',
    //                   fValue: '&',
    //                   label: '&',
    //                   data: ['&', '||', '!'],
    //                 },
    //                 {
    //                   key: 'filter3',
    //                   label: 'Filter 3',
    //                 },
    //               ],
    //             },
    //             {
    //               key: 'GroupBy',
    //               data: [
    //                 {
    //                   key: 'Group1',
    //                   label: 'Group 1',
    //                 },
    //                 {
    //                   key: 'Group2',
    //                   label: 'Group 2',
    //                 },
    //               ],
    //             },
    //             {
    //               key: 'Query',
    //               data: ['query2'],
    //             },
    //           ],
    //           key: 'query2',
    //           fValue: false,
    //         },
    //         query3: {
    //           label: 'Query 3',
    //           data: [
    //             {
    //               key: 'Filter',
    //               data: [],
    //             },
    //             {
    //               key: 'GroupBy',
    //               data: [
    //                 {
    //                   key: 'Group1',
    //                   label: 'Group 1',
    //                 },
    //                 {
    //                   key: 'Group2',
    //                   label: 'Group 2',
    //                 },
    //               ],
    //             },
    //             {
    //               key: 'Query',
    //               data: ['query3'],
    //             },
    //           ],
    //           key: 'query3',
    //           fValue: true,
    //         },
    //       },
    //     },
    //   },
    //   theme: {
    //     'background-color': 'blue',
    //   },
    // },
    // BUTTON1: {
    //   valRepresentation: 2,
    //   isVisible: {
    //     '1400': true,
    //   },
    //   layout: {
    //     x: 0,
    //     y: 12,
    //     rows: 4,
    //     cols: 10,
    //   },
    //   cta: {
    //     click: {
    //       type: 0,
    //       detail: {
    //         url: 'getData',
    //         view: 'list',
    //       },
    //     },
    //   },
    //   label: 'Button',
    //   fIcon: 'frontArrow',
    //   key: 'Text123',
    //   theme: {
    //     border: '1px solid #326EE9 !important',
    //     'border-radius': '0.25rem',
    //     color: '#326EE9',
    //   },
    // },
    // BUTTON2: {
    //   valRepresentation: 2,
    //   isVisible: {
    //     '1400': true,
    //   },
    //   layout: {
    //     x: 11,
    //     y: 13,
    //     rows: 3,
    //     cols: 2,
    //   },
    //   cta: {
    //     click: {
    //       type: 0,
    //       detail: {
    //         url: 'getData',
    //         view: 'list',
    //       },
    //     },
    //   },
    //   fIcon: 'frontArrow',
    //   key: 'Text123',
    //   theme: {
    //     border: '1px solid #326EE9 !important',
    //     'border-radius': '0.25rem',
    //     color: '#326EE9',
    //   },
    // },
    // TEXTBOX: {
    //   valRepresentation: 11,
    //   isVisible: {
    //     '1400': true,
    //   },
    //   layout: {
    //     x: 24,
    //     y: 13,
    //     rows: 4,
    //     cols: 19,
    //   },
    //   fValue: '',
    //   label: 'Textbox',
    //   key: 'FILTER123',
    //   theme: {
    //     'background-color': 'blue',
    //   },
    // },
    // TEXTAREA: {
    //   valRepresentation: 12,
    //   isVisible: {
    //     '1400': true,
    //   },
    //   layout: {
    //     x: 32,
    //     y: 17,
    //     rows: 6,
    //     cols: 11,
    //   },
    //   fValue: '',
    //   label: 'Textarea',
    //   key: 'FILTER123',
    //   theme: {
    //     'background-color': 'blue',
    //   },
    // },
    // TABS: {
    //   valRepresentation: 15,
    //   isVisible: {
    //     '1400': true,
    //   },
    //   layout: {
    //     x: 0,
    //     y: 28,
    //     rows: 30,
    //     cols: 58,
    //   },
    //   childs: {
    //     Tab2: {
    //       label: 'Tab 1',
    //     },
    //     Tab1: {
    //       label: 'Tab 2',
    //     },
    //     Tab3: {
    //       label: 'Tab 3',
    //     },
    //     Tab4: {
    //       label: 'Tab 4',
    //     },
    //     Tab5: {
    //       label: 'Tab 5',
    //     },
    //     Tab6: {
    //       label: 'Tab 6',
    //     },
    //     Tab7: {
    //       label: 'Tab 7',
    //     },
    //     Tab8: {
    //       label: 'Tab 8',
    //     },
    //     Tab9: {
    //       label: 'Tab 9',
    //     },
    //   },
    // },
    // DATETIME_PICKER: {
    //   valRepresentation: 18,
    //   isVisible: {
    //     '1400': true,
    //   },
    //   layout: {
    //     x: 0,
    //     y: 19,
    //     rows: 3,
    //     cols: 15,
    //   },
    //   fValue: '',
    //   label: 'Date-time picker',
    //   key: 'DATE123',
    // },
    // TIME_PICKER: {
    //   valRepresentation: 17,
    //   isVisible: {
    //     '1400': true,
    //   },
    //   layout: {
    //     x: 0,
    //     y: 22,
    //     rows: 4,
    //     cols: 15,
    //   },
    //   fValue: '1340',
    //   label: 'Timepicker',
    //   key: 'DATE123',
    // },
    // DATE_PICKER: {
    //   valRepresentation: 16,
    //   isVisible: {
    //     '1400': true,
    //   },
    //   layout: {
    //     x: 0,
    //     y: 16,
    //     rows: 3,
    //     cols: 15,
    //   },
    //   fValue: '',
    //   label: 'Date Picker',
    //   key: 'DATE123',
    // },
    // CheckBox: {
    //   key: 'checkbox2',
    //   label: 'Checkbox',
    //   fValue: true,
    //   canEdit: true,
    //   valRepresentation: 6,
    //   isVisible: {
    //     '1400': true,
    //   },
    //   layout: {
    //     x: 18,
    //     y: 1,
    //     rows: 3,
    //     cols: 12,
    //   },
    // },
    // Toggle123: {
    //   key: 'Toggle',
    //   label: 'Toggle',
    //   desc: 'TOggle',
    //   fValue: true,
    //   canEdit: true,
    //   valRepresentation: 19,
    //   isVisible: {
    //     '1400': true,
    //   },
    //   layout: {
    //     x: 18,
    //     y: 5,
    //     rows: 3,
    //     cols: 12,
    //   },
    // },
    // ColorPicker: {
    //   key: 'Toggle',
    //   label: 'Toggle',
    //   desc: 'TOggle',
    //   fValue: true,
    //   canEdit: true,
    //   valRepresentation: 22,
    //   isVisible: {
    //     '1400': true,
    //   },
    //   layout: {
    //     x: 18,
    //     y: 5,
    //     rows: 3,
    //     cols: 12,
    //   },
    // },
    // dropdown: {
    //   canEdit: true,
    //   valRepresentation: 20,
    //   key: 'dropdown',
    //   layout: {
    //     x: 32,
    //     y: 23,
    //     cols: 13,
    //     rows: 3,
    //     dragEnabled: true,
    //     resizeEnabled: true,
    //     // minItemCols: 60,
    //   },
    //   isVisible: {
    //     '1400': true,
    //   },
    //   fValue: 'Key 1',
    //   data: [
    //     {
    //       label: 'Label 1',
    //       key: 'Key 1',
    //     },
    //     {
    //       label: 'Label 2',
    //       key: 'Key 2',
    //     },
    //     {
    //       label: 'Label 2',
    //       key: 'Key 2',
    //     },
    //     {
    //       label: 'Label 2',
    //       key: 'Key 2',
    //     },
    //     {
    //       label: 'Label 2',
    //       key: 'Key 2',
    //     },
    //     {
    //       label: 'Label 2',
    //       key: 'Key 2',
    //     },
    //     {
    //       label: 'Label 2',
    //       key: 'Key 2',
    //     },
    //     {
    //       label: 'Label 2',
    //       key: 'Key 2',
    //     },
    //     {
    //       label: 'Label 2',
    //       key: 'Key 2',
    //     },
    //   ],
    // },
  };

  gridsterOptions: GridsterConfig = {
    emptyCellDropCallback: (item: any, itemComponent: any) => {
      this.onEmptyCell(item, itemComponent);
    },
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
    displayGrid: DisplayGrid.OnDragAndResize,
    disableWindowResize: false,
    disableWarnings: false,
    scrollToNewItems: false,
  };

  constructor(
    private commonService: CommonService,
    private backendService: BackendService
  ) {}

  ngOnInit() {
    this.tableData = structuredClone(this.listViewData);
    console.log('called list view component');

    this.commonService.getMagicModeToggle().subscribe((element: boolean) => {
      console.log('Got to magic mode', element);
      setTimeout(() => {
        this.gridsterOptions = {
          emptyCellDropCallback: (item: any, itemComponent: any) => {
            this.onEmptyCell(item, itemComponent);
          },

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
          enableEmptyCellClick: true,
          enableOccupiedCellDrop: true,
          enableEmptyCellContextMenu: true,
          enableEmptyCellDrop: true,
          enableEmptyCellDrag: false,
          emptyCellDragMaxCols: 50,
          emptyCellDragMaxRows: 50,
          ignoreMarginInRow: false,
          draggable: {
            enabled: true,
          },
          resizable: {
            enabled: true,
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
      }, 500);
    });

    this.commonService.getCtaListener().subscribe((element: FieldInterface) => {
      if (element.cta) {
        if (element.cta['click']?.type == 0) {
          this.ctaFunctionCaller(element);
        }
      }
    });
    // const data = {
    //   orgs_id: '00000002',
    //   departments_id: '00000001',
    //   users_id: '00000001',
    //   roles_id: '00000001',
    //   resource_id: ['00000001'],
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
    //   fields: {
    //     projection: {
    //       textTitle: 1,
    //       searchBox: 1,
    //       icon1: 1,
    //       icon2: 1,
    //       pagination: 1,
    //       deviceListTable: {
    //         _id: 1,
    //         name: 1,
    //       },
    //     },
    //     query: [
    //       ['deviceListTable', 'skip', 0],
    //       ['deviceListTable', 'limit', 10],
    //     ],
    //     fieldViews: [
    //       '00001001',
    //       '00001002',
    //       '00001003',
    //       '00001004',
    //       '00001005',
    //       '00000008',
    //       '00000196',
    //       '00000225',
    //     ],
    //   },
    //   collection: 'devices',
    // };
    // this.backendService.getViewMap(data).subscribe(
    //   (result: any) => {
    //     console.log('search result: ', result);
    //     // this.tableData = [];
    //   },
    //   (err) => {
    //     console.log('search error: ', err);
    //   }
    // );

    //! HERE VIEW_MAP IS HARDCODED
    this.getViewMap('00000001');
  }

  ngOnChanges(changes: SimpleChange) {
    console.log('These are the changes', changes);
  }

  //This function is responsible to get the view_map onInit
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

    this.backendService.read(data).subscribe(
      (result: any) => {
        console.log('search result: ', result);
        // this.tableData = [];
      },
      (err) => {
        console.log('search error: ', err);
      }
    );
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

  onEmptyCell(item: any, itemComponent: any) {
    let droppedElement = JSON.parse(
      item.dataTransfer.getData('application/json')
    );

    if (droppedElement.data !== undefined) {
      let renderElement = droppedElement.data[0];
      renderElement['layout'].x = itemComponent.x;
      renderElement['layout'].y = itemComponent.y;
      this.gridsterPolicy['ABC'] = renderElement;
      console.log('Dropped', renderElement, itemComponent);
    }
  }
}
