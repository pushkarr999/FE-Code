import { Component, OnInit } from '@angular/core';

import {
  CompactType,
  DisplayGrid,
  GridType,
  GridsterConfig,
} from 'angular-gridster2';
import { BackendService } from 'src/app/core/commonServices/backend.service';
import {
  combineData,
  flattenObj,
  getRecursiveFvalue,
  unflattenObject,
} from 'src/app/utilities/helpers';

@Component({
  selector: 'app-floating-window',
  templateUrl: './floating-window.component.html',
  styleUrls: ['./floating-window.component.scss'],
})
export class FloatingWindowComponent implements OnInit {
  constructor(private backendService: BackendService) {}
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
    maxRows: 500,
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
  gridsterPolicy: any = {
    TABS: {
      valRepresentation: 15,
      isVisible: {
        '1400': true,
      },
      layout: {
        x: 0,
        y: 0,
        rows: 35,
        cols: 60,
      },
      theme: { height: 'calc(100% - 32px) !important' },
      elementType: 2, // ! REMOVE PAGINATION FROM TABS
      childs: {
        Tab2: {
          label: 'Basic',
          isForm: true,
          childs: {
            //General
            container: {
              valRepresentation: 21,
              isVisible: {
                '1400': true,
              },
              canEdit: true,
              layout: {
                x: 3,
                y: 1,
                rows: 29,
                cols: 52,
              },
              childs: {
                label: {
                  key: 'label',
                  label: 'Label',
                  placeholder: 'Enter Label',
                  valueType: 5,
                  canEdit: true,
                  valRepresentation: 11,
                  layout: {
                    x: 0,
                    y: 1,
                    rows: 2,
                    cols: 30,
                    dragEnabled: true,
                    resizeEnabled: true,

                    // minItemCols: 60,
                  },
                },
                key: {
                  key: 'key',
                  label: ' Key (prefix - fields.)',
                  placeholder: 'Enter key',
                  valueType: 5,
                  canEdit: true,
                  valRepresentation: 11,
                  layout: {
                    x: 0,
                    y: 4,
                    rows: 2,
                    cols: 30,
                    dragEnabled: true,
                    resizeEnabled: true,

                    // minItemCols: 60,
                  },
                },
                valueType: {
                  key: 'valueType',
                  label: 'Data Type',
                  placeholder: 'Enter key',
                  valueType: 5,
                  canEdit: true,
                  valRepresentation: 20,
                  layout: {
                    x: 0,
                    y: 7,
                    rows: 2,
                    cols: 30,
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
                valRep: {
                  key: '1240.valRepresentation',
                  label: 'Value representation',
                  placeholder: 'Enter key',
                  valueType: 5,
                  canEdit: true,
                  valRepresentation: 20,
                  layout: {
                    x: 0,
                    y: 10,
                    rows: 2,
                    cols: 30,
                    dragEnabled: true,
                    resizeEnabled: true,
                    // minItemCols: 60,
                  },
                  isVisible: {
                    '1400': true,
                  },
                  fValue: 0,
                  data: [
                    {
                      label: 'TEXT',
                      key: 0,
                    },
                    {
                      label: 'TEXTBOX',
                      key: 3,
                    },

                    {
                      label: 'DROPDOWN',
                      key: 20,
                    },
                  ],
                },
                TEXTAREA: {
                  valRepresentation: 12,
                  isVisible: {
                    '1400': true,
                  },
                  layout: {
                    x: 0,
                    y: 13,
                    rows: 5,
                    cols: 30,
                  },
                  fValue: '',
                  label: 'List of choices',
                  key: 'valueOptions',
                  theme: {
                    'background-color': 'blue',
                  },
                },
                help: {
                  key: 'help',
                  label: 'Tooltip display text',
                  placeholder: 'Enter Label',
                  valueType: 5,
                  canEdit: true,
                  valRepresentation: 11,
                  layout: {
                    x: 0,
                    y: 19,
                    rows: 2,
                    cols: 30,
                    dragEnabled: true,
                    resizeEnabled: true,

                    // minItemCols: 60,
                  },
                },
                group: {
                  key: 'group',
                  label: 'Group',
                  placeholder: 'Enter key',
                  valueType: 5,

                  canEdit: true,
                  valRepresentation: 20,
                  layout: {
                    x: 0,
                    y: 22,
                    rows: 2,
                    cols: 30,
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
                placeHolder: {
                  key: 'placeHolder',
                  label: 'PlaceHolder',
                  placeholder: 'Enter placeHolder',
                  valueType: 5,
                  canEdit: true,
                  valRepresentation: 11,
                  layout: {
                    x: 0,
                    y: 25,
                    rows: 2,
                    cols: 30,
                    dragEnabled: true,
                    resizeEnabled: true,

                    // minItemCols: 60,
                  },
                },
              },
              key: 'general',
              label: 'General',
              theme: {
                color: 'var(--body-title)',
                'background-color': 'white',
                'font-weight': 600,
                'font-size': '0.875rem', // 14px
                'line-height': '1.138rem', // 18.2px
              },
            },
            //Edit
            container2: {
              valRepresentation: 21,
              isVisible: {
                '1400': true,
              },
              canEdit: true,
              layout: {
                x: 3,
                y: 31,
                rows: 11,
                cols: 52,
              },
              key: 'EDIT',
              childs: {
                isEditable: {
                  valRepresentation: 19,
                  isVisible: {
                    '1400': true,
                  },
                  label: 'Editable Field',
                  layout: {
                    x: 0,
                    y: 1,
                    rows: 2,
                    cols: 30,
                  },
                  fValue: '&',
                  key: 'edit.isEditable',
                  canEdit: true,
                  theme: {},
                },
                Dependent: {
                  key: 'edit.condition.dependentField',
                  label: 'Dependent field',
                  placeholder: 'Enter key',
                  valueType: 5,
                  canEdit: true,
                  valRepresentation: 20,
                  layout: {
                    x: 0,
                    y: 4,
                    rows: 2,
                    cols: 30,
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
                expr: {
                  key: 'edit.condition.expr',
                  label: 'Field Editable Conditions',
                  placeholder: 'Enter key',
                  valueType: 5,
                  canEdit: true,
                  valRepresentation: 2,
                  layout: {
                    x: 13,
                    y: 7,
                    rows: 2,
                    cols: 15,
                    dragEnabled: true,
                    resizeEnabled: true,
                    // minItemCols: 60,
                  },
                  isVisible: {
                    '1400': true,
                  },
                  theme: {
                    border: '1px solid #326EE9 !important',
                    color: '#326EE9',
                  },
                },
              },
              label: 'Edit',
              theme: {
                color: 'var(--body-title)',
                'background-color': 'white',
                'font-weight': 600,
                'font-size': '0.875rem', // 14px
                'line-height': '1.138rem', // 18.2px
              },
            },
            //Visible
            container3: {
              label: 'Visible',
              valRepresentation: 21,
              isVisible: {
                '1400': true,
              },
              layout: {
                x: 3,
                y: 43,
                rows: 14,
                cols: 52,
              },
              key: 'Visible',
              childs: {
                isEditable: {
                  valRepresentation: 19,
                  isVisible: {
                    '1400': true,
                  },
                  label: 'Visible Field',
                  layout: {
                    x: 0,
                    y: 1,
                    rows: 2,
                    cols: 30,
                  },
                  fValue: '&',
                  key: 'visible.isEditable',
                  canEdit: true,
                  theme: {},
                },
                Dependent: {
                  key: 'visible.condition.dependentField',
                  label: 'Dependent field',
                  placeholder: 'Enter key',
                  valueType: 5,

                  canEdit: true,
                  valRepresentation: 20,
                  layout: {
                    x: 0,
                    y: 4,
                    rows: 2,
                    cols: 30,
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
                expr: {
                  key: 'visible.condition.expr',
                  label: 'Field visible Conditions',
                  placeholder: 'Enter key',
                  valueType: 5,

                  canEdit: true,
                  valRepresentation: 2,
                  layout: {
                    x: 13,
                    y: 7,
                    rows: 2,
                    cols: 15,
                    dragEnabled: true,
                    resizeEnabled: true,
                    // minItemCols: 60,
                  },
                  isVisible: {
                    '1400': true,
                  },
                  theme: {
                    border: '1px solid #326EE9 !important',
                    color: '#326EE9',
                  },
                },
                visiblity: {
                  key: 'visiblity',
                  label: 'Dependent field',
                  placeholder: 'Enter key',
                  valueType: 5,

                  canEdit: true,
                  valRepresentation: 20,
                  layout: {
                    x: 0,
                    y: 10,
                    rows: 2,
                    cols: 30,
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
                      label: 'Only Label',
                      key: 0,
                    },
                    {
                      label: 'Only Field',
                      key: 1,
                    },
                    {
                      label: 'Both Label and Field',
                      key: 2,
                    },
                  ],
                },
              },
              theme: {
                color: 'var(--body-title)',
                'background-color': 'white',
                'font-weight': 600,
                'font-size': '0.875rem', // 14px
                'line-height': '1.138rem', // 18.2px
              },
            },
          },
        },
        Tab3: {
          label: 'Advanced',
          childs: {
            //Field Behaviour
            container: {
              valRepresentation: 21,
              isVisible: {
                '1400': true,
              },
              layout: {
                x: 3,
                y: 1,
                rows: 20,
                cols: 52,
              },
              childs: {
                realTimeUpdate: {
                  valRepresentation: 19,
                  isVisible: {
                    '1400': true,
                  },
                  label: 'Update inreal time',
                  layout: {
                    x: 0,
                    y: 1,
                    rows: 2,
                    cols: 30,
                  },
                  fValue: 'true',
                  key: 'realTimeUpdate',
                  canEdit: true,
                  theme: {
                    'font-weight': 400,
                    'font-size': '0.875rem', // 14px
                    'line-height': '1.138rem', // 18.2px
                  },
                },
                getSource: {
                  key: 'getSource',
                  label: 'Data source',
                  placeholder: 'Select source',
                  valueType: 5,
                  canEdit: true,
                  valRepresentation: 20,
                  layout: {
                    x: 0,
                    y: 4,
                    rows: 2,
                    cols: 30,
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
                copyValue: {
                  valRepresentation: 19,
                  isVisible: {
                    '1400': true,
                  },
                  label: 'Copy value',
                  layout: {
                    x: 0,
                    y: 7,
                    rows: 2,
                    cols: 30,
                  },
                  fValue: 'true',
                  key: 'copyValue',
                  canEdit: true,
                  theme: {},
                },
                systemField: {
                  valRepresentation: 19,
                  isVisible: {
                    '1400': true,
                  },
                  label: 'System field',
                  layout: {
                    x: 0,
                    y: 10,
                    rows: 2,
                    cols: 30,
                  },
                  fValue: 'true',
                  key: 'systemField',
                  canEdit: true,
                  theme: {},
                },
                logChanges: {
                  valRepresentation: 19,
                  isVisible: {
                    '1400': true,
                  },
                  label: 'Activity log',
                  layout: {
                    x: 0,
                    y: 13,
                    rows: 2,
                    cols: 30,
                  },
                  fValue: 'true',
                  key: 'logChanges',
                  canEdit: true,
                  theme: {},
                },
                parentId: {
                  key: 'parentId',
                  label: 'Parent',
                  placeholder: 'Select field',
                  valueType: 5,
                  canEdit: true,
                  valRepresentation: 20,
                  layout: {
                    x: 0,
                    y: 16,
                    rows: 2,
                    cols: 30,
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
              },
              key: 'Text123',
              label: 'Field Behaviour',
              theme: {
                color: 'var(--body-title)',
                'background-color': 'white',
                'font-weight': 600,
                'font-size': '0.875rem', // 14px
                'line-height': '1.138rem', // 18.2px
              },
            },
            // divider: {
            //   valRepresentation: 1,
            //   isVisible: {
            //     '1400': true,
            //   },
            //   layout: {
            //     x: 2,
            //     y: 21,
            //     rows: 1,
            //     cols: 60,
            //   },
            //   key: 'divi123',
            // },
            //Deletion
            container2: {
              valRepresentation: 21,
              isVisible: {
                '1400': true,
              },
              layout: {
                x: 3,
                y: 22,
                rows: 8,
                cols: 52,
              },
              childs: {
                type: {
                  key: 'onDelete.type',
                  label: 'Deletion behaviour',
                  placeholder: 'Select behaviour',
                  valueType: 5,
                  canEdit: true,
                  valRepresentation: 20,
                  layout: {
                    x: 0,
                    y: 1,
                    rows: 2,
                    cols: 30,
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
                value: {
                  key: 'onDelete.value',
                  label: 'Fall back value',
                  placeholder: 'Enter fallback value',
                  valueType: 5,
                  canEdit: true,
                  valRepresentation: 11,
                  layout: {
                    x: 0,
                    y: 4,
                    rows: 2,
                    cols: 30,
                    dragEnabled: true,
                    resizeEnabled: true,
                    // minItemCols: 60,
                  },
                },
              },
              key: 'deletion',
              label: 'Deletion',
              theme: {
                color: 'var(--body-title)',
                'background-color': 'white',
                'font-weight': 600,
                'font-size': '0.875rem', // 14px
                'line-height': '1.138rem', // 18.2px
              },
            },
            //Validation - req
            container3: {
              valRepresentation: 21,
              isVisible: {
                '1400': true,
              },
              layout: {
                x: 3,
                y: 31,
                rows: 14,
                cols: 52,
              },
              childs: {
                validationType: {
                  key: 'validation0.validationType',
                  label: 'Validation type',
                  placeholder: 'Select behaviour',
                  valueType: 5,
                  canEdit: true,
                  valRepresentation: 20,
                  layout: {
                    x: 0,
                    y: 1,
                    rows: 2,
                    cols: 30,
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
                Dependent: {
                  key: 'validation0.dependentField',
                  label: 'Dependent field',
                  placeholder: 'Select dependent field',
                  valueType: 5,
                  canEdit: true,
                  valRepresentation: 20,
                  layout: {
                    x: 0,
                    y: 4,
                    rows: 2,
                    cols: 30,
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
                function: {
                  key: 'validation0.function',
                  label: 'Validation expression',
                  valueType: 5,
                  canEdit: true,
                  valRepresentation: 2,
                  layout: {
                    x: 13,
                    y: 7,
                    rows: 2,
                    cols: 15,
                    dragEnabled: true,
                    resizeEnabled: true,
                    // minItemCols: 60,
                  },
                  isVisible: {
                    '1400': true,
                  },
                  theme: {
                    border: '1px solid #326EE9 !important',
                    color: '#326EE9',
                  },
                },
                query: {
                  key: 'validation0.query',
                  label: 'Validation query',
                  valueType: 5,
                  canEdit: true,
                  valRepresentation: 2,
                  layout: {
                    x: 13,
                    y: 10,
                    rows: 2,
                    cols: 15,
                    dragEnabled: true,
                    resizeEnabled: true,
                    // minItemCols: 60,
                  },
                  isVisible: {
                    '1400': true,
                  },
                  theme: {
                    border: '1px solid #326EE9 !important',
                    color: '#326EE9',
                  },
                },
              },
              key: 'validation0',
              label: 'reqValidation',
              theme: {
                color: 'var(--body-title)',
                'background-color': 'white',
                'font-weight': 600,
                'font-size': '0.875rem', // 14px
                'line-height': '1.138rem', // 18.2px
              },
            },
            //Validation - unique
            container4: {
              valRepresentation: 21,
              isVisible: {
                '1400': true,
              },
              layout: {
                x: 3,
                y: 46,
                rows: 15,
                cols: 52,
              },
              childs: {
                validationType: {
                  key: 'validation1.validationType',
                  label: 'Validation type',
                  placeholder: 'Select behaviour',
                  valueType: 5,
                  canEdit: true,
                  valRepresentation: 20,
                  layout: {
                    x: 0,
                    y: 1,
                    rows: 2,
                    cols: 30,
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
                Dependent: {
                  key: 'validation1.dependentField',
                  label: 'Dependent field',
                  placeholder: 'Select dependent field',
                  valueType: 5,
                  canEdit: true,
                  valRepresentation: 20,
                  layout: {
                    x: 0,
                    y: 4,
                    rows: 2,
                    cols: 30,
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
                function: {
                  key: 'validation1.function',
                  label: 'Validation expression',
                  valueType: 5,
                  canEdit: true,
                  valRepresentation: 2,
                  layout: {
                    x: 13,
                    y: 7,
                    rows: 2,
                    cols: 15,
                    dragEnabled: true,
                    resizeEnabled: true,
                    // minItemCols: 60,
                  },
                  isVisible: {
                    '1400': true,
                  },
                  theme: {
                    border: '1px solid #326EE9 !important',
                    color: '#326EE9',
                  },
                },
                query: {
                  key: 'validation1.query',
                  label: 'Validation query',
                  valueType: 5,
                  canEdit: true,
                  valRepresentation: 2,
                  layout: {
                    x: 13,
                    y: 10,
                    rows: 2,
                    cols: 15,
                    dragEnabled: true,
                    resizeEnabled: true,
                    // minItemCols: 60,
                  },
                  isVisible: {
                    '1400': true,
                  },
                  theme: {
                    border: '1px solid #326EE9 !important',
                    color: '#326EE9',
                  },
                },
              },
              key: 'validation1',
              label: 'uniqueValidation',
              theme: {
                color: 'var(--body-title)',
                'background-color': 'white',
                'font-weight': 600,
                'font-size': '0.875rem', // 14px
                'line-height': '1.138rem', // 18.2px
              },
            },
            //Validation - data
            container5: {
              valRepresentation: 21,
              isVisible: {
                '1400': true,
              },
              layout: {
                x: 3,
                y: 61,
                rows: 14,
                cols: 52,
              },
              childs: {
                validationType: {
                  key: 'validation2.validationType',
                  label: 'Validation type',
                  placeholder: 'Select behaviour',
                  valueType: 5,
                  canEdit: true,
                  valRepresentation: 20,
                  layout: {
                    x: 0,
                    y: 1,
                    rows: 2,
                    cols: 30,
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
                Dependent: {
                  key: 'validation2.dependentField',
                  label: 'Dependent field',
                  placeholder: 'Select dependent field',
                  valueType: 5,
                  canEdit: true,
                  valRepresentation: 20,
                  layout: {
                    x: 0,
                    y: 4,
                    rows: 2,
                    cols: 30,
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
                function: {
                  key: 'validation2.function',
                  label: 'Validation expression',
                  valueType: 5,
                  canEdit: true,
                  valRepresentation: 2,
                  layout: {
                    x: 13,
                    y: 7,
                    rows: 2,
                    cols: 15,
                    dragEnabled: true,
                    resizeEnabled: true,
                    // minItemCols: 60,
                  },
                  isVisible: {
                    '1400': true,
                  },
                  theme: {
                    border: '1px solid #326EE9 !important',
                    color: '#326EE9',
                  },
                },
                query: {
                  key: 'validation2.query',
                  label: 'Validation query',
                  valueType: 5,
                  canEdit: true,
                  valRepresentation: 2,
                  layout: {
                    x: 13,
                    y: 10,
                    rows: 2,
                    cols: 15,
                    dragEnabled: true,
                    resizeEnabled: true,
                    // minItemCols: 60,
                  },
                  isVisible: {
                    '1400': true,
                  },
                  theme: {
                    border: '1px solid #326EE9 !important',
                    color: '#326EE9',
                  },
                },
              },
              key: 'validation2',
              label: 'dataValidation',
              theme: {
                color: 'var(--body-title)',
                'background-color': 'white',
                'font-weight': 600,
                'font-size': '0.875rem', // 14px
                'line-height': '1.138rem', // 18.2px
              },
            },
            //Queries
            container6: {
              valRepresentation: 21,
              isVisible: {
                '1400': true,
              },
              layout: {
                x: 3,
                y: 76,
                rows: 8,
                cols: 52,
              },
              childs: {
                userQuery: {
                  key: 'query.userQuery',
                  label: 'User Query',
                  valueType: 5,
                  canEdit: true,
                  valRepresentation: 2,
                  layout: {
                    x: 13,
                    y: 1,
                    rows: 2,
                    cols: 15,
                    dragEnabled: true,
                    resizeEnabled: true,
                    // minItemCols: 60,
                  },
                  isVisible: {
                    '1400': true,
                  },
                  theme: {
                    border: '1px solid #326EE9 !important',
                    color: '#326EE9',
                  },
                },
                query: {
                  key: 'query.defaultQuery',
                  label: 'Default Query',
                  valueType: 5,
                  canEdit: true,
                  valRepresentation: 2,
                  layout: {
                    x: 13,
                    y: 4,
                    rows: 2,
                    cols: 15,
                    dragEnabled: true,
                    resizeEnabled: true,
                    // minItemCols: 60,
                  },
                  isVisible: {
                    '1400': true,
                  },
                  theme: {
                    border: '1px solid #326EE9 !important',
                    color: '#326EE9',
                  },
                },
              },
              key: 'queries',
              label: 'Queries',
              theme: {
                color: 'var(--body-title)',
                'background-color': 'white',
                'font-weight': 600,
                'font-size': '0.875rem', // 14px
                'line-height': '1.138rem', // 18.2px
              },
            },
            //Relation
            container7: {
              valRepresentation: 21,
              isVisible: {
                '1400': true,
              },
              layout: {
                x: 3,
                y: 85,
                rows: 11,
                cols: 52,
              },
              childs: {
                source: {
                  key: 'relation.source',
                  label: 'Source collection',
                  placeholder: 'Select source collection',
                  valueType: 5,
                  canEdit: true,
                  valRepresentation: 20,
                  layout: {
                    x: 0,
                    y: 1,
                    rows: 2,
                    cols: 30,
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
                key: {
                  key: 'relation.key',
                  label: 'Fields',
                  placeholder: 'Select keys',
                  valueType: 5,
                  canEdit: true,
                  valRepresentation: 20,
                  layout: {
                    x: 0,
                    y: 4,
                    rows: 2,
                    cols: 30,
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
                localKey: {
                  key: 'relation.localKey',
                  label: 'Source field',
                  placeholder: 'Select field',
                  valueType: 5,
                  canEdit: true,
                  valRepresentation: 20,
                  layout: {
                    x: 0,
                    y: 7,
                    rows: 2,
                    cols: 30,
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
              },
              key: 'relation',
              label: 'Relation',
              theme: {
                color: 'var(--body-title)',
                'background-color': 'white',
                'font-weight': 600,
                'font-size': '0.875rem', // 14px
                'line-height': '1.138rem', // 18.2px
              },
            },
            //Role Access
            container8: {
              valRepresentation: 21,
              isVisible: {
                '1400': true,
              },
              layout: {
                x: 3,
                y: 98,
                rows: 11,
                cols: 52,
              },
              childs: {
                accessControl: {
                  valRepresentation: 19,
                  isVisible: {
                    '1400': true,
                  },
                  label: 'Allow role access',
                  layout: {
                    x: 0,
                    y: 1,
                    rows: 2,
                    cols: 30,
                  },
                  fValue: 'true',
                  key: 'accessControl',
                  canEdit: true,
                  theme: {},
                },
                view: {
                  key: 'access.view',
                  label: 'Roles with read access',
                  placeholder: 'Select roles',
                  valueType: 5,
                  canEdit: true,
                  valRepresentation: 20,
                  layout: {
                    x: 0,
                    y: 4,
                    rows: 2,
                    cols: 30,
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
                control: {
                  key: 'access.control',
                  label: 'Roles with write access',
                  placeholder: 'Select roles',
                  valueType: 5,
                  canEdit: true,
                  valRepresentation: 20,
                  layout: {
                    x: 0,
                    y: 7,
                    rows: 2,
                    cols: 30,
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
              },
              key: 'Text123',
              label: 'Role Access',
              theme: {
                color: 'var(--body-title)',
                'background-color': 'white',
                'font-weight': 600,
                'font-size': '0.875rem', // 14px
                'line-height': '1.138rem', // 18.2px
              },
            },
            //Parsing UI to Database
            container9: {
              valRepresentation: 21,
              isVisible: {
                '1400': true,
              },
              layout: {
                x: 3,
                y: 110,
                rows: 8,
                cols: 52,
              },
              childs: {
                Dependent: {
                  key: 'parsing.ui2db.dependentField',
                  label: 'Dependent Field',
                  placeholder: 'Select dependent field',
                  valueType: 5,
                  canEdit: true,
                  valRepresentation: 20,
                  layout: {
                    x: 0,
                    y: 1,
                    rows: 2,
                    cols: 30,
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
                Parser: {
                  key: 'parsing.ui2db.parsing',
                  label: 'Parser',
                  valueType: 5,
                  canEdit: true,
                  valRepresentation: 2,
                  layout: {
                    x: 13,
                    y: 4,
                    rows: 2,
                    cols: 15,
                    dragEnabled: true,
                    resizeEnabled: true,
                    // minItemCols: 60,
                  },
                  isVisible: {
                    '1400': true,
                  },
                  theme: {
                    border: '1px solid #326EE9 !important',
                    color: '#326EE9',
                  },
                },
              },
              key: 'parsing.ui2db',
              label: 'Parsing UI to Database',
              theme: {
                color: 'var(--body-title)',
                'background-color': 'white',
                'font-weight': 600,
                'font-size': '0.875rem', // 14px
                'line-height': '1.138rem', // 18.2px
              },
            },
            //Parsing Database to UI
            container10: {
              valRepresentation: 21,
              isVisible: {
                '1400': true,
              },
              layout: {
                x: 3,
                y: 119,
                rows: 8,
                cols: 52,
              },
              childs: {
                Dependent: {
                  key: 'parsing.db2ui.dependentField',
                  label: 'Dependent Field',
                  placeholder: 'Select dependent field',
                  valueType: 5,
                  canEdit: true,
                  valRepresentation: 20,
                  layout: {
                    x: 0,
                    y: 1,
                    rows: 2,
                    cols: 30,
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
                Parser: {
                  key: 'parsing.db2ui.parsing',
                  label: 'Parser',
                  valueType: 5,
                  canEdit: true,
                  valRepresentation: 2,
                  layout: {
                    x: 13,
                    y: 4,
                    rows: 2,
                    cols: 15,
                    dragEnabled: true,
                    resizeEnabled: true,
                    // minItemCols: 60,
                  },
                  isVisible: {
                    '1400': true,
                  },
                  theme: {
                    border: '1px solid #326EE9 !important',
                    color: '#326EE9',
                  },
                },
              },
              key: 'parsing.db2ui',
              label: 'Parsing Database to UI',
              theme: {
                color: 'var(--body-title)',
                'background-color': 'white',
                'font-weight': 600,
                'font-size': '0.875rem', // 14px
                'line-height': '1.138rem', // 18.2px
              },
            },
            //Parsing Device to Database
            container11: {
              valRepresentation: 21,
              isVisible: {
                '1400': true,
              },
              layout: {
                x: 3,
                y: 128,
                rows: 8,
                cols: 52,
              },
              childs: {
                Dependent: {
                  key: 'parsing.device2db.dependentField',
                  label: 'Dependent Field',
                  placeholder: 'Select dependent field',
                  valueType: 5,
                  canEdit: true,
                  valRepresentation: 20,
                  layout: {
                    x: 0,
                    y: 1,
                    rows: 2,
                    cols: 30,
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
                Parser: {
                  key: 'parsing.device2db.parsing',
                  label: 'Parser',
                  valueType: 5,
                  canEdit: true,
                  valRepresentation: 2,
                  layout: {
                    x: 13,
                    y: 4,
                    rows: 2,
                    cols: 15,
                    dragEnabled: true,
                    resizeEnabled: true,
                    // minItemCols: 60,
                  },
                  isVisible: {
                    '1400': true,
                  },
                  theme: {
                    border: '1px solid #326EE9 !important',
                    color: '#326EE9',
                  },
                },
              },
              key: 'parsing.device2db',
              label: 'Parsing Device to Database',
              theme: {
                color: 'var(--body-title)',
                'background-color': 'white',
                'font-weight': 600,
                'font-size': '0.875rem', // 14px
                'line-height': '1.138rem', // 18.2px
              },
            },
            //Parsing Database to Device
            container12: {
              valRepresentation: 21,
              isVisible: {
                '1400': true,
              },
              layout: {
                x: 3,
                y: 137,
                rows: 8,
                cols: 52,
              },
              childs: {
                Dependent: {
                  key: 'parsing.db2device.dependentField',
                  label: 'Dependent Field',
                  placeholder: 'Select dependent field',
                  valueType: 5,
                  canEdit: true,
                  valRepresentation: 20,
                  layout: {
                    x: 0,
                    y: 1,
                    rows: 2,
                    cols: 30,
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
                Parser: {
                  key: 'parsing.db2device.parsing',
                  label: 'Parser',
                  valueType: 5,
                  canEdit: true,
                  valRepresentation: 2,
                  layout: {
                    x: 13,
                    y: 4,
                    rows: 2,
                    cols: 15,
                    dragEnabled: true,
                    resizeEnabled: true,
                    // minItemCols: 60,
                  },
                  isVisible: {
                    '1400': true,
                  },
                  theme: {
                    border: '1px solid #326EE9 !important',
                    color: '#326EE9',
                  },
                },
              },
              key: 'parsing.db2device',
              label: 'Parsing Database to Device',
              theme: {
                color: 'var(--body-title)',
                'background-color': 'white',
                'font-weight': 600,
                'font-size': '0.875rem', // 14px
                'line-height': '1.138rem', // 18.2px
              },
            },
          },
        },
        Tab4: {
          label: 'Database',
          childs: {
            container2: {
              valRepresentation: 21,
              isVisible: {
                '1400': true,
              },
              layout: {
                x: 3,
                y: 1,
                rows: 11,
                cols: 52,
              },
              label: 'Database Storage',
              theme: {
                color: 'var(--body-title)',
                'background-color': 'white',
                'font-weight': 600,
                'font-size': '0.875rem', // 14px
                'line-height': '1.138rem', // 18.2px
              },
              key: 'Text123',
              childs: {
                'create.canStore': {
                  valRepresentation: 19,
                  isVisible: {
                    '1400': true,
                  },
                  label: 'Store in Database',
                  layout: {
                    x: 0,
                    y: 1,
                    rows: 2,
                    cols: 30,
                  },
                  key: 'create.canStore',
                  canEdit: true,
                  theme: {},
                },
                Dependent: {
                  key: 'create.condition.dependentField',
                  label: 'Dependent field',
                  placeholder: 'Enter key',
                  valueType: 5,

                  canEdit: true,
                  valRepresentation: 20,
                  layout: {
                    x: 0,
                    y: 4,
                    rows: 2,
                    cols: 30,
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
                expr: {
                  key: 'create.condition.expr',
                  label: 'Store data condition',
                  placeholder: 'Enter key',
                  valueType: 5,

                  canEdit: true,
                  valRepresentation: 2,
                  layout: {
                    x: 13,
                    y: 7,
                    rows: 2,
                    cols: 15,
                    dragEnabled: true,
                    resizeEnabled: true,
                    // minItemCols: 60,
                  },
                  isVisible: {
                    '1400': true,
                  },
                  theme: {
                    border: '1px solid #326EE9 !important',
                    color: '#326EE9',
                  },
                },
                // divider: {
                //   valRepresentation: 1,
                //   isVisible: {
                //     '1400': true,
                //   },
                //   layout: {
                //     x: 2,
                //     y: 11,
                //     rows: 1,
                //     cols: 60,
                //   },
                //   key: 'divi123',
                // },
              },
            },
            // container3: {
            //   valRepresentation: 21,
            //   isVisible: {
            //     '1400': true,
            //   },
            //   layout: {
            //     x: 3,
            //     y: 13,
            //     rows: 14,
            //     cols: 52,
            //   },
            //   label: 'Data Updation',
            //   theme: {
            //     color: 'var(--body-title)',
            //     'background-color': 'white',
            //     'font-weight': 600,
            //     'font-size': '0.875rem', // 14px
            //     'line-height': '1.138rem', // 18.2px
            //   },
            //   key: 'Text123',
            //   childs: {
            //     updateOn: {
            //       key: 'update.updateSource',
            //       label: 'Update data on',
            //       placeholder: 'Enter key',
            //       valueType: 5,

            //       canEdit: true,
            //       valRepresentation: 20,
            //       layout: {
            //         x: 0,
            //         y: 1,
            //         rows: 2,
            //         cols: 30,
            //         dragEnabled: true,
            //         resizeEnabled: true,
            //         // minItemCols: 60,
            //       },
            //       isVisible: {
            //         '1400': true,
            //       },
            //       fValue: 'Key 1',
            //       data: [
            //         {
            //           label: 'Label 1',
            //           key: 'Key 1',
            //         },
            //         {
            //           label: 'Label 3',
            //           key: 'Key 2',
            //         },
            //       ],
            //     },
            //     send: {
            //       key: 'update.sendToDevice',
            //       label: 'Send data to device',
            //       placeholder: 'Enter key',
            //       valueType: 5,
            //       canEdit: true,
            //       valRepresentation: 6,
            //       layout: {
            //         x: 0,
            //         y: 4,
            //         rows: 2,
            //         cols: 30,
            //         dragEnabled: true,
            //         resizeEnabled: true,
            //         // minItemCols: 60,
            //       },
            //       isVisible: {
            //         '1400': true,
            //       },
            //       fValue: ['Yes'],
            //       valueOptions: [
            //         {
            //           canEdit: true,
            //           fValue: true,
            //           key: 'Yes',
            //         },
            //       ],
            //     },
            //     Dependent: {
            //       key: 'update.condition.dependentField',
            //       label: 'Update data on',
            //       placeholder: 'Enter key',
            //       valueType: 5,

            //       canEdit: true,
            //       valRepresentation: 20,
            //       layout: {
            //         x: 0,
            //         y: 7,
            //         rows: 2,
            //         cols: 30,
            //         dragEnabled: true,
            //         resizeEnabled: true,
            //         // minItemCols: 60,
            //       },
            //       isVisible: {
            //         '1400': true,
            //       },
            //       fValue: 'Key 1',
            //       data: [
            //         {
            //           label: 'Label 1',
            //           key: 'Key 1',
            //         },
            //         {
            //           label: 'Label 3',
            //           key: 'Key 2',
            //         },
            //       ],
            //     },
            //     expr: {
            //       key: 'visible.condition.expr',
            //       label: 'Update data condition',
            //       placeholder: 'Enter key',
            //       valueType: 5,

            //       canEdit: true,
            //       valRepresentation: 2,
            //       layout: {
            //         x: 13,
            //         y: 10,
            //         rows: 2,
            //         cols: 15,
            //         dragEnabled: true,
            //         resizeEnabled: true,
            //         // minItemCols: 60,
            //       },
            //       isVisible: {
            //         '1400': true,
            //       },
            //       theme: {
            //         border: '1px solid #326EE9 !important',
            //         color: '#326EE9',
            //       },
            //     },
            //   },
            // },
            // container4: {
            //   valRepresentation: 21,
            //   isVisible: {
            //     '1400': true,
            //   },
            //   layout: {
            //     x: 3,
            //     y: 28,
            //     rows: 10,
            //     cols: 52,
            //   },
            //   label: 'Data Updation',
            //   theme: {
            //     color: 'var(--body-title)',
            //     'background-color': 'white',
            //     'font-weight': 600,
            //     'font-size': '0.875rem', // 14px
            //     'line-height': '1.138rem', // 18.2px
            //   },
            //   key: 'Text123',
            //   childs: {
            //     databaseType: {
            //       key: 'dbConfig.dbType',
            //       label: 'Database type',
            //       placeholder: 'Enter key',
            //       valueType: 5,

            //       canEdit: true,
            //       valRepresentation: 20,
            //       layout: {
            //         x: 0,
            //         y: 1,
            //         rows: 2,
            //         cols: 30,
            //         dragEnabled: true,
            //         resizeEnabled: true,
            //         // minItemCols: 60,
            //       },
            //       isVisible: {
            //         '1400': true,
            //       },
            //       fValue: 'Key 1',
            //       data: [
            //         {
            //           label: 'Label 1',
            //           key: 'Key 1',
            //         },
            //         {
            //           label: 'Label 3',
            //           key: 'Key 2',
            //         },
            //       ],
            //     },
            //     collectionType: {
            //       key: 'dbConfig.source',
            //       label: 'Collection',
            //       placeholder: 'Enter key',
            //       valueType: 5,

            //       canEdit: true,
            //       valRepresentation: 20,
            //       layout: {
            //         x: 0,
            //         y: 4,
            //         rows: 2,
            //         cols: 30,
            //         dragEnabled: true,
            //         resizeEnabled: true,
            //         // minItemCols: 60,
            //       },
            //       isVisible: {
            //         '1400': true,
            //       },
            //       fValue: 'Key 1',
            //       data: [
            //         {
            //           label: 'Label 1',
            //           key: 'Key 1',
            //         },
            //         {
            //           label: 'Label 3',
            //           key: 'Key 2',
            //         },
            //       ],
            //     },
            //     send: {
            //       key: 'dbConfig.index',
            //       label: 'This field is an index',
            //       placeholder: 'Enter key',
            //       valueType: 5,
            //       canEdit: true,
            //       valRepresentation: 6,
            //       layout: {
            //         x: 0,
            //         y: 7,
            //         rows: 2,
            //         cols: 30,
            //         dragEnabled: true,
            //         resizeEnabled: true,
            //         // minItemCols: 60,
            //       },
            //       isVisible: {
            //         '1400': true,
            //       },
            //       fValue: ['Yes'],
            //       valueOptions: [
            //         {
            //           canEdit: true,
            //           fValue: true,
            //           key: 'Yes',
            //         },
            //       ],
            //     },
            //   },
            // },
          },
        },
        Tab5: {
          label: 'Visualisation',
          childs: {
            container2: {
              valRepresentation: 21,
              isVisible: {
                '1400': true,
              },
              layout: {
                x: 3,
                y: 1,
                rows: 8,
                cols: 52,
              },
              label: 'Desktop & TV',
              theme: {
                color: 'var(--body-title)',
                'background-color': 'white',
                'font-weight': 600,
                'font-size': '0.875rem', // 14px
                'line-height': '1.138rem', // 18.2px
              },
              key: 'Text123',
              childs: {
                visible2000: {
                  valRepresentation: 19,
                  isVisible: {
                    '1400': true,
                  },
                  label: 'Visible on screen size',
                  layout: {
                    x: 0,
                    y: 1,
                    rows: 2,
                    cols: 30,
                  },
                  key: '2000.visible',
                  canEdit: true,
                  theme: {
                    border: '1px solid #326EE9 !important',
                    color: '#326EE9',
                  },
                },
                theme2000: {
                  key: '2000.theme',
                  label: 'Edit CSS',
                  placeholder: 'Enter key',
                  valueType: 5,

                  canEdit: true,
                  valRepresentation: 2,
                  layout: {
                    x: 13,
                    y: 4,
                    rows: 2,
                    cols: 15,
                    dragEnabled: true,
                    resizeEnabled: true,
                    // minItemCols: 60,
                  },
                  isVisible: {
                    '1400': true,
                  },
                  theme: {
                    border: '1px solid #326EE9 !important',
                    color: '#326EE9',
                  },
                },
                theme2: {
                  key: 'validation1.function',
                  label: 'Validation expression',
                  valueType: 5,
                  canEdit: true,
                  valRepresentation: 2,
                  layout: {
                    x: 13,
                    y: 7,
                    rows: 2,
                    cols: 15,
                    dragEnabled: true,
                    resizeEnabled: true,
                    // minItemCols: 60,
                  },
                  isVisible: {
                    '1400': true,
                  },
                  theme: {
                    border: '1px solid #326EE9 !important',
                    color: '#326EE9',
                  },
                },
              },
            },
            // container3: {
            //   valRepresentation: 21,
            //   isVisible: {
            //     '1400': true,
            //   },
            //   layout: {
            //     x: 3,
            //     y: 10,
            //     rows: 8,
            //     cols: 52,
            //   },
            //   label: 'Laptop',
            //   theme: {
            //     color: 'var(--body-title)',
            //     'background-color': 'white',
            //     'font-weight': 600,
            //     'font-size': '0.875rem', // 14px
            //     'line-height': '1.138rem', // 18.2px
            //   },
            //   key: 'Text123',
            //   childs: {
            //     '1440.visible': {
            //       valRepresentation: 19,
            //       isVisible: {
            //         '1400': true,
            //       },
            //       label: 'Visible on screen size',
            //       layout: {
            //         x: 0,
            //         y: 1,
            //         rows: 2,
            //         cols: 30,
            //       },
            //       key: '1440.visible',
            //       canEdit: true,
            //       theme: {},
            //     },
            //     theme: {
            //       key: '1440.theme',
            //       label: 'Edit CSS',
            //       placeholder: 'Enter key',
            //       valueType: 5,

            //       canEdit: true,
            //       valRepresentation: 2,
            //       layout: {
            //         x: 13,
            //         y: 6,
            //         rows: 2,
            //         cols: 15,
            //         dragEnabled: true,
            //         resizeEnabled: true,
            //         // minItemCols: 60,
            //       },
            //       isVisible: {
            //         '1400': true,
            //       },
            //       theme: {
            //         border: '1px solid #326EE9 !important',
            //         color: '#326EE9',
            //       },
            //     },
            //   },
            // },
            // container4: {
            //   valRepresentation: 21,
            //   isVisible: {
            //     '1400': true,
            //   },
            //   layout: {
            //     x: 3,
            //     y: 19,
            //     rows: 8,
            //     cols: 52,
            //   },
            //   label: 'Tablet',
            //   theme: {
            //     color: 'var(--body-title)',
            //     'background-color': 'white',
            //     'font-weight': 600,
            //     'font-size': '0.875rem', // 14px
            //     'line-height': '1.138rem', // 18.2px
            //   },
            //   key: 'Text123',
            //   childs: {
            //     '1240.visible': {
            //       valRepresentation: 19,
            //       isVisible: {
            //         '1400': true,
            //       },
            //       label: 'Visible on screen size',
            //       layout: {
            //         x: 0,
            //         y: 0,
            //         rows: 2,
            //         cols: 30,
            //       },
            //       key: '1240.visible',
            //       canEdit: true,
            //       theme: {},
            //     },
            //     theme: {
            //       key: '1240.theme',
            //       label: 'Edit CSS',
            //       placeholder: 'Enter key',
            //       valueType: 5,

            //       canEdit: true,
            //       valRepresentation: 2,
            //       layout: {
            //         x: 0,
            //         y: 4,
            //         cols: 30,
            //         rows: 2,
            //         dragEnabled: true,
            //         resizeEnabled: true,
            //         // minItemCols: 60,
            //       },
            //       isVisible: {
            //         '1400': true,
            //       },
            //       theme: {
            //         border: '1px solid #326EE9 !important',
            //         color: '#326EE9',
            //       },
            //     },
            //   },
            // },
            // container5: {
            //   valRepresentation: 21,
            //   isVisible: {
            //     '1400': true,
            //   },
            //   layout: {
            //     x: 3,
            //     y: 2,
            //     rows: 10,
            //     cols: 52,
            //   },
            //   label: 'Laptop',
            //   theme: {
            //     color: 'var(--body-title)',
            //     'background-color': 'white',
            //     'font-weight': 600,
            //     'font-size': '0.875rem', // 14px
            //     'line-height': '1.138rem', // 18.2px
            //   },
            //   key: 'Text123',
            //   childs: {
            //     '900.visible': {
            //       valRepresentation: 19,
            //       isVisible: {
            //         '1400': true,
            //       },
            //       label: 'Visible on screen size',
            //       layout: {
            //         x: 0,
            //         y: 0,
            //         rows: 2,
            //         cols: 30,
            //       },
            //       key: '900.visible',
            //       canEdit: true,
            //       theme: {},
            //     },
            //     theme: {
            //       key: '900.theme',
            //       label: 'Edit CSS',
            //       placeholder: 'Enter key',
            //       valueType: 5,
            //       canEdit: true,
            //       valRepresentation: 2,
            //       layout: {
            //         x: 0,
            //         y: 4,
            //         cols: 30,
            //         rows: 2,
            //         dragEnabled: true,
            //         resizeEnabled: true,
            //         // minItemCols: 60,
            //       },
            //       isVisible: {
            //         '1400': true,
            //       },
            //       theme: {
            //         border: '1px solid #326EE9 !important',
            //         color: '#326EE9',
            //       },
            //     },
            //   },
            // },
          },
        },
      },
    },
  };
  ngOnInit() {
    const input = {
      orgs_id: '00000002',
      departments_id: '00000001',
      users_id: '00000001',
      roles_id: '00000001',
      resource_id: ['00000105'],
      fields: {
        projection: {},
        fieldViews: ['00000102'],
      },
      collection: 'fields',
    };
    this.backendService.read(input).subscribe((data: any) => {
      const fieldViewData = flattenObj(data.result.fieldView[0].view);
      const fieldData = flattenObj(data.result.data);
      console.log('READ API response ', { ...fieldViewData, ...fieldData });
      combineData(this.gridsterPolicy, { ...fieldViewData, ...fieldData });
      this.gridsterPolicy = structuredClone(this.gridsterPolicy);
      console.log('ADDINF STRING FORM ', this.gridsterPolicy);
    });
    console.log('GRDISTER POLICY SET ', this.gridsterPolicy);
  }

  print() {
    console.log('GRDISTER POLICY SET ', this.gridsterPolicy);
    let fields = {};
    let fieldViews = {};
    let extra = {};
    getRecursiveFvalue(this.gridsterPolicy, fields, fieldViews, extra);
    // fields = unflattenObject(fields);
    // fieldViews = unflattenObject(fieldViews);
    // extra = unflattenObject(extra);
    console.log(
      'BIFURCATED FIELDS ',
      this.gridsterPolicy,
      fields,
      fieldViews,
      extra
    );
  }
}
