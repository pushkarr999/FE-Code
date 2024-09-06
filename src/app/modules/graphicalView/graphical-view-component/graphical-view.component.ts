import { Component, OnDestroy, OnInit } from '@angular/core';
import { DisplayGrid } from 'angular-gridster2';
import * as echarts from 'echarts';
import { Subject, Subscription } from 'rxjs';
import { BackendService } from 'src/app/core/commonServices/backend.service';
import { CommonService } from 'src/app/core/commonServices/common.service';
import {
  getKeysFromViewMap,
  mergeArrayOfObjects,
  mergeArrayToObject,
  mergeArraysToArray,
} from 'src/app/utilities/helpers';
import FieldInterface from 'src/app/utilities/interfaces/field.interface';
@Component({
  selector: 'app-graphical-view-component',
  templateUrl: './graphical-view.component.html',
  styleUrls: ['./graphical-view.component.scss'],
})
export class GraphicalViewComponent implements OnInit, OnDestroy {
  ctaListener!: Subscription;
  gridOptions = {
    animate: true,
    handle: '.drag',
    disableDrag: true,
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
  gridstackPolicy: any = {
    header: {
      '00015245': {
        '1240': {
          valRepresentation: 2,
          fIcon: 'fetch',
          visible: {
            isVisible: true,
            condition: {
              dependentField: [],
              expr: '',
            },
          },
          layout: {
            x: 2,
            y: 2,
            rows: 2,
            cols: 1,
          },
          theme: {
            width: '72px !important',
            height: '32px !important',
            color: '#326EE9',
            'font-family': 'Poppins',
            stroke: '#326EE9 !important',
            'margin-left': '12px',
            gap: '3px',
          },
          label: 'Add',
          cta: {
            click: {
              type: 0,
              detail: {
                url: 'addWidget',
              },
            },
          },
          canEdit: false,
          key: 'fetch',
          _id: '00015245',
          fieldviews_id: '00011338',
        },

        key: 'fetch',
        fieldviews_id: '00011338',
        cta: {
          click: {
            type: 0,
            detail: {
              url: 'addRecord',
            },
          },
        },
        allowedView: [0, 1, 2],
        _id: '00015245',
        label: 'Add',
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
          isEditable: false,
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
        type: 0,
        copyValue: true,
        help: 'fetch',
        typeId: ['00000000'],
        relation: {
          source: '',
          localKey: '',
          queryKey: '',
          projectionKey: '',
        },
        dbConfig: {
          dbType: 0,
          source: 'devicetypes',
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
        value: null,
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
        updatedAt: '1970-01-02T10:17:36.789Z',
        __v: 0,
        canEdit: false,
        isVisible: true,
      },
      '00002110': {
        '1240': {
          defaultView: 1,
          valRepresentation: 0,
          layout: {
            x: 0,
            y: 0,
            rows: 2,
            cols: 3,
          },
          canEdit: true,
          visibility: 1,
          theme: {
            'font-size': '16px !important',
            'font-weight': '500 !important',
            'line-height': '20.8px !important',
            color: '#212529 !important',
            'margin-right': '1.5rem !important',
            'margin-left': '1.5rem !important',
          },
          visible: {
            isVisible: true,
            condition: {
              dependentField: [],
              expr: '',
            },
          },
          fValue: 'New Dashboard',
          key: 'name',
          _id: '00002110',
          fieldviews_id: '00011339',
        },

        key: 'name',
        fieldviews_id: '00011339',
        allowedView: [0, 1, 2],
        _id: '00002110',
        label: '',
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
        relation: {
          source: null,
          localKey: null,
          queryKey: null,
          projectionKey: null,
        },
        typeId: ['00000000'],
        dbConfig: {
          dbType: 0,
          source: 'devicetypes',
          index: false,
          primaryKey: '_id',
        },
        orgs_id: [
          '00000002',
          '00000001',
          '00000003',
          '00000004',
          '00000005',
          '00000006',
          '00000007',
        ],
        group: [],
        systemField: false,
        placeHolder: null,
        logChanges: true,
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
        createdAt: '123456789',
        createdBy: '00000002',
        state: 0,
        visibility: 1,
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
        updatedAt: '1970-01-02T10:17:36.789Z',
        __v: 0,
        canEdit: true,
        isVisible: true,
        fValue: 'ILM',
      },
      '00015242': {
        '1240': {
          valRepresentation: 2,
          fIcon: 'saveBlue',
          visible: {
            isVisible: true,
            condition: {
              dependentField: [],
              expr: '',
            },
          },
          layout: {
            x: 0,
            y: 2,
            rows: 2,
            cols: 1,
          },
          theme: {
            border: '#326EE9 1px solid !important',
            width: '72px !important',
            height: '32px !important',
            'border-radius': '4px !important',
            color: '#326EE9',
            'font-family': 'Poppins',
            stroke: '#326EE9 !important',
            'margin-left': '1.5rem',
            'margin-right': '1.5rem',
          },
          label: 'Save',
          canEdit: false,
          key: 'save',
          _id: '00015247',
          fieldviews_id: '00011340',
        },
        key: 'save',
        fieldviews_id: '00011340',
        allowedView: [0, 1, 2],
        _id: '00015247',
        label: 'Save',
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
          isEditable: false,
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
        type: 0,
        copyValue: true,
        help: 'save',
        typeId: ['00000000'],
        relation: {
          source: '',
          localKey: '',
          queryKey: '',
          projectionKey: '',
        },
        dbConfig: {
          dbType: 0,
          source: 'devicetypes',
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
        value: null,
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
        updatedAt: '1970-01-02T10:17:36.789Z',
        __v: 0,
        canEdit: false,
        isVisible: true,
      },
    },
    body: {
      graphicalComponent: {
        valRepresentation: 33,
        label: 'Graphical Component',
        key: 'dashboardCanvas',
        isVisible: true,
        1240: {
          valRepresentation: 33,
          visibility: 1,
          visible: { isVisible: true },
          layout: {
            x: 0,
            y: 0,
            rows: 10,
            cols: 2,
          },
        },
        childs: {
          abcd: {
            _id: '00009902',
            valRepresentation: 33,
            key: 'graphical',
            label: 'Graphical Component',
            isVisible: true,

            // childs: {
            //   abcd2: {
            //     _id: '000099902',
            //     key: 'abcd23easas',
            //     valRepresentation: 33,
            //     label: 'Line Chart of Device 1',
            //     isVisible: true,
            //     1240: {
            //       valRepresentation: 33,
            //       visibility: 1,
            //       visible: { isVisible: true },
            //       layout: {
            //         x: 0,
            //         y: 0,
            //         rows: 2,
            //         cols: 4,
            //       },
            //     },
            //   },
            // },
            header: {
              abcd2: {
                _id: '000099902',
                key: 'abcd23easas',
                valRepresentation: 0,
                label: 'Line Chart of Device 1',
                isVisible: true,
                1240: {
                  valRepresentation: 0,
                  visibility: 1,
                  label: 'Line Chart of Device 1',
                  visible: { isVisible: true },
                  layout: {
                    x: 0,
                    y: 0,
                    rows: 1,
                    cols: 4,
                  },
                },
              },
              abcd4: {
                _id: '001299902',
                key: 'abcd23easas2',
                valRepresentation: 7,
                fValue: 'kebab',
                isVisible: true,
                1240: {
                  valRepresentation: 7,
                  fValue: 'kebab',
                  visibility: 1,
                  visible: { isVisible: true },
                  layout: {
                    x: 8,
                    y: 0,
                    rows: 1,
                    cols: 4,
                  },
                },
              },
            },
            body: {
              abcd2: {
                _id: '00009901',
                widgetId: '00009902',
                key: 'abcd23easas',
                valRepresentation: 34,
                label: 'Line Chart of Device 1',
                isVisible: true,
                1240: {
                  valRepresentation: 34,
                  visibility: 1,
                  visible: { isVisible: true },
                  layout: {
                    x: 0,
                    y: 0,
                    rows: 5,
                    cols: 12,
                  },
                },
                // options: {
                //   title: {
                //     text: 'Referer of a Website',
                //     subtext: 'Fake Data',
                //     left: 'center',
                //   },
                //   tooltip: {
                //     trigger: 'item',
                //   },
                //   legend: {
                //     orient: 'vertical',
                //     left: 'left',
                //   },
                //   series: [
                //     {
                //       name: 'Access From',
                //       type: 'pie',
                //       radius: '50%',
                //       data: [
                //         { value: 1048, name: 'Search Engine' },
                //         { value: 735, name: 'Direct' },
                //         { value: 580, name: 'Email' },
                //         { value: 484, name: 'Union Ads' },
                //         { value: 300, name: 'Video Ads' },
                //       ],
                //       emphasis: {
                //         itemStyle: {
                //           shadowBlur: 10,
                //           shadowOffsetX: 0,
                //           shadowColor: 'rgba(0, 0, 0, 0.5)',
                //         },
                //       },
                //     },
                //   ],
                // },
                options: {
                  xAxis: {
                    type: 'time', // X-axis expects numerical values
                    name: 'a',
                  },
                  yAxis: {
                    type: 'value', // Y-axis expects categorical values
                    name: 'b',
                  },
                  tooltip: {
                    show: true,
                  },
                  // toolbox: {
                  dataZoom: [
                    {
                      type: 'slider',
                      xAxisIndex: 0,
                      filterMode: 'none',
                    },
                    {
                      type: 'slider',
                      yAxisIndex: 0,
                      filterMode: 'none',
                    },
                    {
                      type: 'inside',
                      xAxisIndex: 0,
                      filterMode: 'none',
                    },
                    {
                      type: 'inside',
                      yAxisIndex: 0,
                      filterMode: 'none',
                    },
                  ],
                  // },
                  series: [
                    {
                      data: [
                        [2, 1725345350],
                        [3, 2],

                        [4, 1725345249],
                        [6, 17250000000],
                        [7, 1025345249],
                        [9, 1025345249],
                        [10, 1225345249],
                      ],
                      type: 'line', // Change to 'scatter' or 'bar' instead of 'line'
                      // encode: {
                      //   x: 0, // Map property 'a' to x-axis
                      //   y: 1, // Map property 'b' to y-axis
                      // },
                    },
                  ],
                },
              },
            },
            1240: {
              valRepresentation: 33,
              visibility: 1,
              visible: { isVisible: true },
              layout: {
                x: 1,
                y: 3,
                rows: 7,
                cols: 5,
              },
            },
          },
          // abcd2: {
          //   _id: '00000002',
          //   key: 'ADDED Component ',
          //   valRepresentation: 33,
          //   label: 'ADDED Component',
          //   isVisible: true,
          //   1240: {
          //     valRepresentation: 33,
          //     visibility: 1,
          //     visible: { isVisible: true },
          //     layout: {
          //       x: 0,
          //       y: 0,
          //       rows: 5,
          //       cols: 12,
          //     },
          //   },
          //   options: {
          //     xAxis: {
          //       type: 'time', // X-axis expects numerical values
          //       name: 'a',
          //     },
          //     yAxis: {
          //       type: 'value', // Y-axis expects categorical values
          //       name: 'b',
          //     },
          //     tooltip: {
          //       show: true,
          //     },
          //     // toolbox: {
          //     dataZoom: [
          //       {
          //         type: 'slider',
          //         xAxisIndex: 0,
          //         filterMode: 'none',
          //       },
          //       {
          //         type: 'slider',
          //         yAxisIndex: 0,
          //         filterMode: 'none',
          //       },
          //       {
          //         type: 'inside',
          //         xAxisIndex: 0,
          //         filterMode: 'none',
          //       },
          //       {
          //         type: 'inside',
          //         yAxisIndex: 0,
          //         filterMode: 'none',
          //       },
          //     ],
          //     // },
          //     series: [
          //       {
          //         data: [
          //           [2, 1725345350],
          //           [3, 1725345249],
          //         ],
          //         type: 'line', // Change to 'scatter' or 'bar' instead of 'line'
          //         // encode: {
          //         //   x: 0, // Map property 'a' to x-axis
          //         //   y: 1, // Map property 'b' to y-axis
          //         // },
          //       },
          //     ],
          //   },
          //   childs: {
          //     abcd2: {
          //       _id: '21212',
          //       key: 'abcd23ea',
          //       valRepresentation: 33,
          //       label: 'Line Chart of Device 2',
          //       isVisible: true,
          //       1240: {
          //         valRepresentation: 33,
          //         visibility: 1,
          //         visible: { isVisible: true },
          //         layout: {
          //           x: 0,
          //           y: 0,
          //           rows: 2,
          //           cols: 4,
          //         },
          //       },
          //     },
          //   },
          // },
        },
      },
    },
  };

  viewMapListener: Subject<any> = new Subject<any>();
  constructor(
    private commonService: CommonService,
    private _backendService: BackendService,
  ) {}
  ngOnInit() {
    this.ctaListener = this.commonService
      .getCtaListener()
      .subscribe((ctaData: any) => {
        console.log('CTA DATA ', ctaData);
        if (ctaData.cta) {
          if (ctaData.cta['click']?.type == 0) {
            this.ctaFunctionCaller(ctaData);
          }
        }
      });
    this.getViewmapListener().subscribe((result) => {
      const [
        fieldKeys,
        fieldViewIDs,
        tableKeys,
        tableViewIDs,
        tableProjection,
      ]: any = [[], [], [], [], []];
      result.result.viewmaps.forEach((viewmap: any, ind: number) => {
        const keys = getKeysFromViewMap(viewmap.view, {}, [], [], [], {});
        console.log('KYEEEEES ', keys);
        fieldKeys[ind] = keys[0];
        fieldViewIDs[ind] = keys[1];
        tableKeys[ind] = keys[2];
        tableViewIDs[ind] = keys[3];
        tableProjection[ind] = keys[4];
      });
      let AllfieldKeys = mergeArrayToObject(fieldKeys);
      let AllfieldViews = mergeArraysToArray(fieldViewIDs);
      console.log(
        'VIEWMAPDATA ',
        result,
        AllfieldKeys,
        AllfieldViews,
        fieldKeys,
        fieldViewIDs,
        tableKeys,
        tableViewIDs,
        tableProjection,
      );

      const readData = {
        orgs_id: '00000002',
        users_id: '00000001',
        roles_id: '00000001',
        fields: AllfieldKeys,
        fieldViews: AllfieldViews,
        collection: 'dashboards',
      };
      this._backendService.readv4(readData).subscribe((readOutput) => {
        console.log('readOutput ', readOutput);
      });
    });

    // this.viewMapListener.next()
    this.giveViewMap();
  }
  ngOnDestroy(): void {
    this.ctaListener?.unsubscribe();
  }

  ctaFunctionCaller(element: FieldInterface) {
    if (element.cta) {
      if (element.cta['click'].detail?.url) {
        const functionName: string = element.cta['click'].detail?.url;
        console.log('FUNCTION: ', functionName);
        switch (functionName) {
          case 'addWidget':
            // this.getData(element);
            this.callAddWidget();
            break;
        }
      }
    }
  }
  callAddWidget() {
    this.commonService.setAddWidgetListener({
      abcd2: {
        valRepresentation: 33,
        label: 'ADDED Component',
        isVisible: true,
        1240: {
          valRepresentation: 33,
          visibility: 1,
          visible: { isVisible: true },
          layout: {
            x: 3,
            y: 6,
            rows: 5,
            cols: 2,
          },
        },
        options: {
          xAxis: {
            type: 'time', // X-axis expects numerical values
            name: 'a',
          },
          yAxis: {
            type: 'value', // Y-axis expects categorical values
            name: 'b',
          },
          tooltip: {
            show: true,
          },
          series: [
            {
              data: [
                [2, 1725345350],
                [3, 1725345249],
              ],
              type: 'line', // Change to 'scatter' or 'bar' instead of 'line'
              encode: {
                x: 1, // Map property 'a' to x-axis
                y: 0, // Map property 'b' to y-axis
              },
            },
          ],
        },
      },
    });
  }

  getViewmapListener() {
    return this.viewMapListener.asObservable();
  }
  giveViewMap() {
    this.viewMapListener.next({
      result: {
        viewmaps: [
          {
            _id: '00000808',
            name: 'Dashboard 1 Viewmap',
            source: 'devicetypes',
            view: {
              header: {
                '00000763': {
                  key: 'name',
                  fieldviews_id: '00000030',
                },
              },
              body: {
                '00000314': {
                  key: 'canvas',
                  fieldviews_id: '00000031',
                  elementType: 3,
                  childs: {
                    '00000315': {
                      key: 'widget1',
                      fieldviews_id: '00000034',
                      viewMapId: '00000809',
                    },
                  },
                },
              },
            },
            viewType: 4,
            state: 0,
            orgs_id: ['00000002'],
            type: '00000000',
            isDefault: false,
            createdBy: '00000001',
            createdAt:
              'Thu Aug 29 2024 14:36:56 GMT+0000 (Coordinated Universal Time)',
            updatedAt: '2024-08-30T07:03:30.045Z',
            __v: 0,
          },
          {
            _id: '00000809',
            name: 'Line Chart Viewmap',
            source: 'devicetypes',
            view: {
              header: {
                '00000320': {
                  key: 'widgetTitle',
                  fieldviews_id: '00000032',
                },
              },
              body: {
                '00000316': {
                  key: 'lineChart',
                  fieldviews_id: '00000033',
                },
              },
            },
            viewType: 4,
            state: 0,
            orgs_id: ['00000002'],
            type: '00000000',
            isDefault: false,
            createdBy: '00000001',
            createdAt:
              'Thu Aug 29 2024 14:36:56 GMT+0000 (Coordinated Universal Time)',
            updatedAt: '2024-08-30T07:03:30.045Z',
            __v: 0,
          },
        ],
      },
    });
  }
}
