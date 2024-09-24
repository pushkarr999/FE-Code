import { removeFromViewMap } from './../../../utilities/helpers';
import viewMapInterface, {
  viewMapHelperInterface,
} from './../../../utilities/interfaces/viewMap.interface';
import { Component, OnDestroy, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { ActivatedRoute } from '@angular/router';
import { DisplayGrid } from 'angular-gridster2';
import * as echarts from 'echarts';
import { Subject, Subscription, filter } from 'rxjs';
import { BackendService } from 'src/app/core/commonServices/backend.service';
import { CommonService } from 'src/app/core/commonServices/common.service';
import { AddWidgetModalComponent } from 'src/app/shared/atomicComponents/addWidgetModal/add-widget-modal.component';
import {
  getFieldViewsOfCanvas,
  getKeysFromViewMap,
  insertOptionsAndDataIntoWidget,
  isNotPresent,
  makeGridsterPolicy,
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
  widgetDeleteSubscription!: Subscription;
  collection: string = '';
  resourceId: string = '';
  firstReadFieldViews!: string[];
  firstReadProjection!: any;

  //this viewMap eventually changes to policy
  dashBoardViewMap!: any;
  viewMap!: any;
  isHeaderLoading: boolean = true;
  isBodyLoading: boolean = true;
  isMagicModeEnabled: boolean = false;
  getFieldViewIds: any;
  getWidgetDimensions: any = [];
  widgetsViewMap: any = {};
  widgetsViewMapPerCard: any = {};
  widgetFields: any;
  widgetCardFields: any;
  widgetValuesAgainstCard: any = {};
  widgetDataPerId: any = {};
  canvasKeys: any = [];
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

  viewMapListener: Subject<any> = new Subject<any>();
  graphicLoaderListener: Subject<any> = new Subject<any>();
  allFields: any;
  allFieldViews: any;
  graphicData: any;
  isEmpty: boolean = false;

  constructor(
    private commonService: CommonService,
    private _backendService: BackendService,
    private activatedRoute: ActivatedRoute,
    private dialog: MatDialog,
  ) {}
  ngOnInit() {
    this.widgetDeleteSubscription = this.commonService
      .getWidgetDeleteListener()
      .subscribe((policy: any) => {
        console.log('Delete this widget ', policy);
        this.deleteWidgetField(policy);
      });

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

    // this.graphicLoaderListener =
    this.commonService.getGraphicLoader().subscribe((isLoading: boolean) => {
      this.isBodyLoading = isLoading;
    });
    this.activatedRoute.queryParams.subscribe((params) => {
      if (params['collection'] != undefined) {
        this.collection = params['collection'];
        this.resourceId = params['resourceId'];
      }
    });
    this.mockGetViewMap();
  }
  ngOnDestroy(): void {
    this.ctaListener?.unsubscribe();
    this.widgetDeleteSubscription?.unsubscribe();
    this.graphicLoaderListener?.unsubscribe();
  }

  ctaFunctionCaller(element: FieldInterface) {
    if (element.cta) {
      if (element.cta['click'].detail?.url) {
        const functionName: string = element.cta['click'].detail?.url;
        console.log('FUNCTION: ', functionName);
        switch (functionName) {
          case 'addWidgetModal':
            this.addWidgetModal(element);
            break;
          case 'fetchWidgets':
            this.fetchWidget();
            break;
        }
      }
    }
  }
  fetchWidget() {
    const userCredentials = this.commonService.getUserCredentials();

    const readData = {
      orgs_id: userCredentials.orgId,
      users_id: userCredentials.userId,
      roles_id: userCredentials.roleId,
      collection: this.collection,
      fieldViews: this.firstReadFieldViews,
      fields: {
        ...this.firstReadProjection,
        query: `_id eq '${this.resourceId}'`,
      },
    };

    this.isBodyLoading = true;
    this.mockFirstRead(readData);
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
    this._backendService.delete(data).subscribe(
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

    this._backendService.delete(data).subscribe(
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
    if (this.viewMap != undefined) {
      removedFieldViewId = removeFromViewMap(
        this.viewMap.view['body'],
        policy.fieldviews_id,
      );
    }

    if (removedFieldViewId) {
      const userCredentials = this.commonService.getUserCredentials();
      let data = {
        _id: this.viewMap._id,
        view: this.viewMap.view,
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
      this._backendService.updateAPI(viewMapToBeUpdated).subscribe(
        (result) => {
          console.log('!! response from updateAPI', result);
          this.updateDashboard(policy);
        },
        (error: any) => {
          console.log('!! error from updateAPI', error);
        },
      );
    }
  }

  updateDashboard(policy: any) {
    let widgetIds: any = [];
    this.widgetCardFields.forEach((widgets: any) => {
      console.log('Widgets Deleting', widgets.value, widgetIds);

      if (widgets.value !== policy.value) {
        if (Array.isArray(widgets.value)) {
          widgets.value.forEach((id: string) => {
            widgetIds.push(id);
          });
        } else {
          widgetIds.push(widgets.value);
        }
      }
    });

    let data: any = {};
    data[this.canvasKeys[0]] = widgetIds;
    console.log('Widgets Deleting', data);
    data['_id'] = this.resourceId;

    const userCredentials = this.commonService.getUserCredentials();
    const updateData = {
      orgs_id: userCredentials.orgId,
      users_id: userCredentials.userId,
      roles_id: userCredentials.roleId,
      data: [data],
      collection: 'dashboards',
      viewMapId: this.dashBoardViewMap['_id'],
      action: 1,
    };

    this.widgetsViewMapPerCard = {};

    // delete this.widgetsViewMapPerCard[policy._id];
    // delete this.widgetsViewMap[policy._id];

    // console.log(
    //   '$widget Viewmpa ',
    //   structuredClone(this.widgetsViewMapPerCard),
    //   structuredClone(this.widgetsViewMap)
    // );
    // let fieldViews: any = [];
    // let projection = {};
    // const viewmapKyes = Object.keys(this.widgetsViewMap);
    // viewmapKyes.forEach((viewMap: any) => {
    //   //remember all viewmaps that we received
    //   const [fieldKeys, fieldViewIDs] = getKeysFromViewMap(
    //     this.widgetsViewMap[viewMap].view,
    //     {},
    //     [],
    //     [],
    //     [],
    //     {},
    //     []
    //   );
    //   fieldViews.push(...fieldViewIDs);
    // });

    // const [fieldKeys, fieldViewIDs, tableKeys, tableViewIDs, canvasKeys] =
    //   getKeysFromViewMap(this.viewMap.view, {}, [], [], [], {}, []);

    // this.getFieldViewIds = [];
    // getFieldViewsOfCanvas(
    //   this.viewMap.view.body,
    //   canvasKeys[0],
    //   this.getFieldViewIds
    // );

    // projection = fieldKeys;
    // this.canvasKeys = canvasKeys;
    // fieldViews.push(...fieldViewIDs);

    // this.firstReadFieldViews = fieldViews;
    // this.firstReadProjection = projection;

    this._backendService.updateAPI(updateData).subscribe(
      (result) => {
        console.log('!! response from updateAPI', result);
        // this.mockGetViewMap();
        this.widgetCardFields = this.widgetCardFields.filter((card: any) => {
          return card._id != policy._id;
        });
        console.log('$AFTER DELETE ', this.widgetCardFields, policy);
        let dashboardsFields: any = [];
        this.allFields.forEach((field: any) => {
          if (field.dbConfig.source != 'widgets') {
            dashboardsFields.push(field);
          }
        });
        this.dashBoardViewMap = this.viewMap;
        makeGridsterPolicy(
          this.dashBoardViewMap.view.header,
          dashboardsFields,
          this.allFieldViews,
          this.graphicData,
        );
        makeGridsterPolicy(
          this.dashBoardViewMap.view.body,
          dashboardsFields,
          this.allFieldViews,
          this.graphicData,
        );
        this.isBodyLoading = false;
      },
      (error) => {
        console.log('!! error from updateAPI', error);
      },
    );
  }

  addWidgetModal(element: any) {
    if (!this.isMagicModeEnabled) {
      let modalData = {
        widgets: this.widgetCardFields,
        dashboard: {
          _id: this.resourceId,
          canvasKey: this.canvasKeys[0],
          viewMapId: this.dashBoardViewMap['_id'],
          viewMap: this.viewMap,
        },
        existingWidgetDimension: this.getWidgetDimensions,
      };
      const addWidgetDialog = this.dialog.open(AddWidgetModalComponent, {
        height: '75vh',
        width: '60vw',
        data: modalData,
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

  mockGetViewMap() {
    const userCredentials = this.commonService.getUserCredentials();

    let data: any = {
      orgs_id: userCredentials.orgId,
      users_id: userCredentials.userId,
      roles_id: userCredentials.roleId,
      source: this.collection,
      resourceId: this.resourceId,
      viewType: 4,
    };
    this.isHeaderLoading = true;
    this.isBodyLoading = true;

    this._backendService.getViewMap(data).subscribe((getView) => {
      let fieldViews: any = [];
      let projection = {};
      getView.result.viewmaps.forEach((viewMap: any) => {
        if (isNotPresent(viewMap.resourceId)) {
          //remember all viewmaps that we received
          this.widgetsViewMap[viewMap._id] = viewMap;
          const [fieldKeys, fieldViewIDs] = getKeysFromViewMap(
            viewMap.view,
            {},
            [],
            [],
            [],
            {},
            [],
          );
          fieldViews.push(...fieldViewIDs);
        } else {
          const [fieldKeys, fieldViewIDs, tableKeys, tableViewIDs, canvasKeys] =
            getKeysFromViewMap(viewMap.view, {}, [], [], [], {}, []);

          this.getFieldViewIds = [];
          getFieldViewsOfCanvas(
            viewMap.view.body,
            canvasKeys[0],
            this.getFieldViewIds,
          );

          console.log(
            'These are fieldViews inside canvas',
            viewMap,
            this.getFieldViewIds,
          );

          projection = fieldKeys;
          this.canvasKeys = canvasKeys;
          fieldViews.push(...fieldViewIDs);
          this.dashBoardViewMap = viewMap;
          this.viewMap = structuredClone(viewMap);
          console.log('These are the canvas keys', canvasKeys, viewMap);
        }

        // this.getViewData(query, projection, fieldviews_id, isGeneric);
      });

      console.log('These are the projection', projection, fieldViews);

      const userCredentials = this.commonService.getUserCredentials();
      const readData = {
        orgs_id: userCredentials.orgId,
        users_id: userCredentials.userId,
        roles_id: userCredentials.roleId,
        collection: this.collection,
        fieldViews: fieldViews,
        fields: { ...projection, query: `_id eq '${this.resourceId}'` },
      };
      this.firstReadFieldViews = fieldViews;
      this.firstReadProjection = projection;
      this.mockFirstRead(readData);
      console.log('This is the read of second mock', readData);
    });
  }

  mockFirstRead(apiData: any) {
    this._backendService.readv4(apiData).subscribe((read) => {
      console.log('This is the result of first read', read);
      this.allFields = read.result.fields;
      this.allFieldViews = read.result.fieldView;
      this.graphicData = read.result.data;
      let data = read.result.data;
      let fields = read.result.fields;

      // fields = fields.concat(this.hardcodedWidgetsFields);
      let fieldViews = read.result.fieldView;

      //!GET DIMENSIONS OF CURRENT WIDGETS
      this.getFieldViewIds.forEach((id: string) => {
        let fieldView = fieldViews.filter((obj: any) => obj._id == id)[0];
        console.log('This is the required fieldView', fieldView);
        // if (fieldView)
        this.getWidgetDimensions.push(fieldView.view['1240'].layout);
      });
      //! ASSUMING WIDGET TYPE 109
      this.widgetFields = fields.filter((obj: any) => obj.type == 109);

      this.widgetCardFields = fields.filter((obj: any) => obj.type == 15);
      console.log('$widget Fields ', this.widgetFields, this.widgetCardFields);

      //!THIS SHOULD BE OPTIMIZED LATER
      let canvasChilds = this.getCanvasChilds(
        this.dashBoardViewMap.view.body,
        this.canvasKeys[0],
      );
      console.log('These are canvas childs', canvasChilds);

      //get all widget cards and save their viewMap
      let canvasChildKeys = Object.keys(canvasChilds || {});
      this.isEmpty = false;
      if (canvasChildKeys.length == 0) {
        this.widgetCardFields = [];
        this.isBodyLoading = false;
      }
      canvasChildKeys.forEach((widgetCardKey: string) => {
        let widgetViewMapIds = Object.keys(this.widgetsViewMap);

        widgetViewMapIds.forEach((viewMapId: string) => {
          if (
            this.widgetsViewMap[viewMapId]._id ==
            canvasChilds[widgetCardKey].viewMapId
          ) {
            this.widgetsViewMapPerCard[widgetCardKey] = structuredClone(
              this.widgetsViewMap[viewMapId],
            );
          }
        });
      });

      console.log('These are the widgets field', this.widgetFields);
      let dashboardsFields: any = [];
      fields.forEach((field: any) => {
        if (field.dbConfig.source != 'widgets') {
          dashboardsFields.push(field);
        }
      });
      makeGridsterPolicy(
        this.dashBoardViewMap.view.header,
        dashboardsFields,
        fieldViews,
        data,
      );
      makeGridsterPolicy(
        this.dashBoardViewMap.view.body,
        dashboardsFields,
        fieldViews,
        data,
      );
      this.isHeaderLoading = false;
      let viewMapIds = Object.keys(this.widgetsViewMapPerCard);
      let widgetInsideFields: any = [];
      fields.forEach((field: any) => {
        if (field.dbConfig.source == 'widgets') {
          widgetInsideFields.push(field);
        }
      });
      console.log('$WIDGET FIELDVIEWS ', fieldViews);

      //construct viewMap of widgets according to data
      viewMapIds.forEach((widgetCardId: any, index: number) => {
        let widgetCardField = this.widgetCardFields.filter(
          (obj: any) => obj._id == widgetCardId,
        )[0];

        console.log(
          'These are the viewMaps',
          widgetCardField,
          widgetCardId,
          this.widgetCardFields,
        );

        let widgetCardWidgetId = widgetCardField.value;
        let widgetCardViewMap = this.widgetsViewMapPerCard[widgetCardId];
        let widgetData = data[this.canvasKeys[0]].filter(
          (obj: any) => obj._id == widgetCardWidgetId,
        )[0];

        this.widgetDataPerId[widgetCardId] = widgetData;

        console.log(
          'These are the values',
          widgetCardId,

          this.widgetsViewMapPerCard[widgetCardId],
          widgetData,
        );

        console.log(
          '$running ',
          structuredClone(widgetCardViewMap.view.header),
          fields,
          fieldViews,
        );
        makeGridsterPolicy(
          widgetCardViewMap.view.header,
          structuredClone(widgetInsideFields),
          structuredClone(fieldViews),
          widgetData,
        );
        console.log(
          '$running ',
          structuredClone(widgetCardViewMap.view.header),
          fields,
          fieldViews,
        );
        makeGridsterPolicy(
          widgetCardViewMap.view.body,
          widgetInsideFields,
          fieldViews,
          widgetData,
        );
      });

      this.commonService.setWidgetData(this.widgetDataPerId);
      //You can now view at least the title and other things of widget card, everything apart from data(actual widget)
      this.commonService.setWidgetPolicies(this.widgetsViewMapPerCard);
      this.mockSecondRead(data);
    });
  }

  mockSecondRead(data: any) {
    console.log(
      'These are the viewMap ID',
      data,
      this.widgetCardFields,
      this.widgetFields,
    );

    this.widgetCardFields.forEach((widgetCard: any) => {
      console.log('This is the widgetCard ', widgetCard);

      //Get the keys of current viewMap and match the fields received in second API (can there be duplicate keys?)
      let widgetCardViewMap = this.widgetsViewMapPerCard[widgetCard._id];
      const [fieldKeys, fieldViewIDs, tableKeys, tableViewIDs, canvasKeys] =
        getKeysFromViewMap(widgetCardViewMap.view, {}, []);
      let fieldKeyInCurrentViewMap = Object.keys(fieldKeys);
      // console.log(
      //   'Mocking Second Read',
      //   this.widgetFields,
      //   fieldKeyInCurrentViewMap
      // );
      this.widgetFields.forEach((field: any) => {
        if (fieldKeyInCurrentViewMap.includes(field.key)) {
          console.log('This is the viewMap', field);
          let widgetValueInField = widgetCard.value;
          //we will now find widget data received in API 2 corresponding to the widget with given key/id and present in current viewMap
          let matchingWidgetInData: any = [];
          this.canvasKeys.forEach((key: string) => {
            matchingWidgetInData = data[key].filter(
              (obj: any) => obj._id == widgetValueInField,
            );
          });
          let matchingWidget = matchingWidgetInData[0];
          console.log(
            'This is the value',
            this.widgetValuesAgainstCard,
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

          this._backendService.readWidget(readData).subscribe((read) => {
            let options = matchingWidget.options;
            options.series.data = read.body.result.data[field.key];
            insertOptionsAndDataIntoWidget(
              widgetCardViewMap.view.body,
              field.key,
              options,
            );
            this.isBodyLoading = false;
            console.log('This is output of mock second read', read, options);
          });
        }
      });
    });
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
}
