import { Component, OnDestroy, OnInit } from '@angular/core';
import { DisplayGrid } from 'angular-gridster2';
import * as echarts from 'echarts';
import { Subscription } from 'rxjs';
import { CommonService } from 'src/app/core/commonServices/common.service';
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
            _id: '00000001',
            valRepresentation: 33,
            label: 'Graphical Component',
            isVisible: true,
            options: {
              title: {
                text: 'Referer of a Website',
                subtext: 'Fake Data',
                left: 'center',
              },
              tooltip: {
                trigger: 'item',
              },
              legend: {
                orient: 'vertical',
                left: 'left',
              },
              series: [
                {
                  name: 'Access From',
                  type: 'pie',
                  radius: '50%',
                  data: [
                    { value: 1048, name: 'Search Engine' },
                    { value: 735, name: 'Direct' },
                    { value: 580, name: 'Email' },
                    { value: 484, name: 'Union Ads' },
                    { value: 300, name: 'Video Ads' },
                  ],
                  emphasis: {
                    itemStyle: {
                      shadowBlur: 10,
                      shadowOffsetX: 0,
                      shadowColor: 'rgba(0, 0, 0, 0.5)',
                    },
                  },
                },
              ],
            },
            1240: {
              valRepresentation: 33,
              visibility: 1,
              visible: { isVisible: true },
              layout: {
                x: 0,
                y: 0,
                rows: 5,
                cols: 10,
              },
            },
          },
          abcd2: {
            _id: '00000002',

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
                    x: 0, // Map property 'a' to x-axis
                    y: 1, // Map property 'b' to y-axis
                  },
                },
              ],
            },
          },
        },
      },
    },
  };
  constructor(private commonService: CommonService) {}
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
    // const data = {
    //   energyparametersCount: 13,
    //   energyparametersListTable: [
    //     {
    //       id: '00000001',
    //       deviceName: 'Sakinaka New Gateway',
    //       I: {
    //         value: 1083.44872197,
    //         time: '12/8/2024, 11:15:18 am',
    //       },
    //       V: {
    //         value: 25.0657045869,
    //         time: '2024-08-12T05:45:18.059000064Z',
    //       },
    //       power: 27157.40559995437,
    //       ch1: {
    //         value: null,
    //         time: null,
    //       },
    //       bi: {
    //         value: null,
    //         time: null,
    //       },
    //     },
    //     {
    //       id: '00000002',
    //       deviceName: '2 Channel converter',
    //       I: {
    //         value: 1245.32436534,
    //         time: '12/8/2024, 11:15:18 am',
    //       },
    //       V: {
    //         value: 28.123456789,
    //         time: '2024-08-12T05:45:18.060000065Z',
    //       },
    //       power: 35022.82597692834,
    //       ch1: {
    //         value: null,
    //         time: null,
    //       },
    //       bi: {
    //         value: null,
    //         time: null,
    //       },
    //     },
    //     {
    //       id: '00000001',
    //       deviceName: 'Sakinaka New Gateway',
    //       I: {
    //         value: 1123.45678901,
    //         time: '12/8/2024, 11:15:18 am',
    //       },
    //       V: {
    //         value: 26.987654321,
    //         time: '2024-08-12T05:45:18.061000066Z',
    //       },
    //       power: 30319.463466382513,
    //       ch1: {
    //         value: null,
    //         time: null,
    //       },
    //       bi: {
    //         value: null,
    //         time: null,
    //       },
    //     },
    //     {
    //       id: '00000003',
    //       deviceName: 'EM6436 Device',
    //       I: {
    //         value: 987.6543210899999,
    //         time: '12/8/2024, 11:15:18 am',
    //       },
    //       V: {
    //         value: 22.5432109876,
    //         time: '2024-08-12T05:45:18.062000067Z',
    //       },
    //       power: 22264.899743146703,
    //       ch1: {
    //         value: null,
    //         time: null,
    //       },
    //       bi: {
    //         value: null,
    //         time: null,
    //       },
    //     },
    //     {
    //       id: '00000002',
    //       deviceName: '2 Channel converter',
    //       I: {
    //         value: 1056.78901234,
    //         time: '12/8/2024, 11:15:18 am',
    //       },
    //       V: {
    //         value: 23.2109876543,
    //         time: '2024-08-12T05:45:18.063000068Z',
    //       },
    //       power: 24529.116718623627,
    //       ch1: {
    //         value: null,
    //         time: null,
    //       },
    //       bi: {
    //         value: null,
    //         time: null,
    //       },
    //     },
    //     {
    //       id: '00000006',
    //       deviceName: null,
    //       I: {
    //         value: null,
    //         time: null,
    //       },
    //       V: {
    //         value: null,
    //         time: null,
    //       },
    //       power: {
    //         value: null,
    //         time: null,
    //       },
    //       ch1: {
    //         value: null,
    //         time: null,
    //       },
    //       bi: {
    //         value: 24.5678901234,
    //         time: '2024-08-12T05:45:18.063000068Z',
    //       },
    //     },
    //   ],
    // };
    // function convertData(input: any, key: any) {
    //   // Initialize the result array
    //   const result: any = [];
    //   // Loop through each item in the energyparametersListTable array
    //   input.forEach((item: any) => {
    //     // Check if the key exists in the item and has a value that is not null
    //     if (item[key] && item[key].value !== null && item[key].time !== null) {
    //       result.push([
    //         item[key].time, // Add the time
    //         item[key].value, // Add the value
    //       ]);
    //     }
    //   });
    //   return { data: result };
    // }
    // const widgetContainer = document.getElementById('widgetContainer');
    // const myChart = echarts.init(widgetContainer, null, {
    //   renderer: 'canvas',
    //   useDirtyRect: false,
    // });
    // let option = {
    //   xAxis: {
    //     type: 'time',
    //     // data: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
    //     axisLabel: {
    //       formatter: {
    //         hour: 'HH:mm',
    //         day: 'MMM DD',
    //         month: 'MMM',
    //         year: 'YYYY',
    //       },
    //     },
    //   },
    //   yAxis: {
    //     type: 'value',
    //   },
    //   legend: {
    //     data: ['current', 'voltage'],
    //   },
    //   tooltip: {
    //     shared: true,
    //   },
    //   series: [
    //     // {
    //     //   name: 'current',
    //     //   data: [12, 13],
    //     //   type: 'line',
    //     // },
    //     {
    //       name: 'voltage',
    //       data: convertData(data.energyparametersListTable, 'V').data,
    //       type: 'line',
    //     },
    //   ],
    // };
    // console.log(
    //   ' convertData ',
    //   convertData(data.energyparametersListTable, 'V')
    // );
    // myChart.setOption(option);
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
}
