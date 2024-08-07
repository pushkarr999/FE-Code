import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';

import {
  CompactType,
  DisplayGrid,
  GridType,
  GridsterConfig,
} from 'angular-gridster2';
import { BackendService } from 'src/app/core/commonServices/backend.service';
import { CommonService } from 'src/app/core/commonServices/common.service';
import { valTypeData } from 'src/app/utilities/constants/constants';
import {
  combineData,
  flattenObj,
  getRecursiveFvalue,
  isNotPresent,
  removeFromViewMap,
  unflattenObject,
  updateKeyInViewMap,
} from 'src/app/utilities/helpers';
import FieldInterface from 'src/app/utilities/interfaces/field.interface';
import { ToasterComponent } from '../toaster/toaster.component';
import { MatSnackBar } from '@angular/material/snack-bar';
import ViewMapInterface from 'src/app/utilities/interfaces/viewMap.interface';
import FloatingWindowInterface from 'src/app/utilities/interfaces/floatingWindowInterface';

@Component({
  selector: 'app-floating-window',
  templateUrl: './floating-window.component.html',
  styleUrls: ['./floating-window.component.scss'],
})
export class FloatingWindowComponent implements OnInit {
  @Input() element!: FloatingWindowInterface;
  viewMap!: ViewMapInterface;
  viewMapId!: string;
  selectedElement!: FieldInterface;
  isLoading: boolean = false;

  @Output() closeWindowEmitter: EventEmitter<any> = new EventEmitter();
  constructor(
    private backendService: BackendService,
    private commonService: CommonService,
    private snackBar: MatSnackBar,
  ) {}
  editingField!: FieldInterface;
  editingFieldView!: FieldInterface;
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
      isVisible: true,
      '1240': {
        valRepresentation: 15,
        visible: {
          isVisible: true,
        },
        layout: {
          x: 0,
          y: 0,
          rows: 35,
          cols: 60,
        },
        theme: { height: 'calc(100% - 32px) !important' },
        elementType: 2, //! REMOVE PAGINATION FROM TABS
        childs: {
          Tab2: {
            label: 'Basic',
            isForm: true,
            childs: {
              //General
              container: {
                isVisible: true,
                1240: {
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
                      isVisible: true,
                      1240: {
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
                    },
                    key: {
                      isVisible: true,
                      1240: {
                        key: 'key',
                        label: ' Key (prefix - fields.)',
                        placeholder: 'Enter key',
                        valueType: 5,
                        canEdit: false,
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
                    valueType: {
                      isVisible: true,
                      1240: {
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
                        fValue: 3,
                        data: [
                          {
                            label: 'Boolean',
                            key: 0,
                          },
                          {
                            label: 'Integer',
                            key: 1,
                          },
                          {
                            label: 'Float',
                            key: 2,
                          },
                          {
                            label: 'String',
                            key: 3,
                          },
                          {
                            label: 'Array',
                            key: 4,
                          },
                          {
                            label: 'Object',
                            key: 5,
                          },
                        ],
                      },
                    },
                    valRep: {
                      isVisible: true,
                      1240: {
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
                            key: 11,
                          },

                          {
                            label: 'DROPDOWN',
                            key: 20,
                          },
                        ],
                      },
                    },
                    TEXTAREA: {
                      isVisible: true,
                      1240: {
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
                        fValue: 'abc',
                        label: 'List of choices',
                        key: 'valueOptions',
                        theme: {
                          'background-color': 'blue',
                        },
                      },
                    },
                    help: {
                      isVisible: true,
                      1240: {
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
                    },
                    group: {
                      isVisible: true,
                      1240: {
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
                        fValue: '',
                        data: [],
                      },
                    },
                    placeholder: {
                      isVisible: true,
                      1240: {
                        key: 'placeholder',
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
              },
              // e2e divider
              divider: {
                isVisible: true,
                1240: {
                  valRepresentation: 1,
                  isVisible: {
                    '1400': true,
                  },
                  layout: {
                    x: 0,
                    y: 30,
                    rows: 2,
                    cols: 60,
                  },
                  key: 'divi123',
                },
              },
              //Edit
              container2: {
                isVisible: true,
                1240: {
                  valRepresentation: 21,
                  isVisible: {
                    '1400': true,
                  },
                  canEdit: true,
                  layout: {
                    x: 3,
                    y: 33,
                    rows: 11,
                    cols: 52,
                  },
                  key: 'EDIT',
                  childs: {
                    isEditable: {
                      isVisible: true,
                      1240: {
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
                    },
                    Dependent: {
                      isVisible: true,
                      1240: {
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
                    },
                    label: {
                      isVisible: true,
                      1240: {
                        key: 'testLabel',
                        fValue: 'Field Editable Conditions',
                        placeholder: 'Enter key',
                        valueType: 5,
                        canEdit: true,
                        valRepresentation: 0,
                        layout: {
                          x: 0,
                          y: 7,
                          rows: 2,
                          cols: 7,
                          dragEnabled: true,
                          resizeEnabled: true,
                        },
                        isVisible: {
                          '1400': true,
                        },
                        theme: {
                          'font-size': '0.75rem',
                          'line-height': '0.975rem',
                          color: '#6c757d',
                          'white-space': 'nowrap',
                          width: '23ch',
                          'max-width': '23ch',
                          'text-overflow': 'ellipsis',
                          overflow: 'hidden',
                        },
                      },
                    },
                    expr: {
                      isVisible: true,
                      1240: {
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
              },
              // // e2e divider
              divider2: {
                isVisible: true,
                1240: {
                  valRepresentation: 1,
                  isVisible: {
                    '1400': true,
                  },
                  layout: {
                    x: 0,
                    y: 44,
                    rows: 2,
                    cols: 60,
                  },
                  key: 'divi123',
                },
              },
              // //Visible
              container3: {
                isVisible: true,
                1240: {
                  label: 'Visible',
                  valRepresentation: 21,
                  isVisible: {
                    '1400': true,
                  },
                  layout: {
                    x: 3,
                    y: 47,
                    rows: 14,
                    cols: 52,
                  },
                  key: 'Visible',
                  childs: {
                    isEditable: {
                      isVisible: true,
                      1240: {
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
                    },
                    Dependent: {
                      isVisible: true,
                      1240: {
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
                    },
                    expr: {
                      isVisible: true,
                      1240: {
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
                    },
                    visibility: {
                      isVisible: true,
                      1240: {
                        key: 'visibility',
                        label: 'Display type',
                        placeholder: 'Enter visibility',
                        valueType: 1,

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
                            label: 'Both Label and Value',
                            key: 1,
                          },
                          {
                            label: 'Only Label',
                            key: 2,
                          },
                          {
                            label: 'Only Value',
                            key: 3,
                          },
                        ],
                      },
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
              // // e2e divider
              divider3: {
                isVisible: true,
                1240: {
                  valRepresentation: 1,
                  isVisible: {
                    '1400': true,
                  },
                  layout: {
                    x: 0,
                    y: 61,
                    rows: 2,
                    cols: 60,
                  },
                  key: 'divi123',
                },
              },
            },
          },
          Tab3: {
            label: 'Advanced',
            childs: {
              //Field Behaviour
              container: {
                isVisible: true,
                1240: {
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
                      isVisible: true,
                      1240: {
                        valRepresentation: 19,
                        isVisible: {
                          '1400': true,
                        },
                        label: 'Update in real time',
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
                    },
                    getSource: {
                      isVisible: true,
                      1240: {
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
                        fValue: 1,
                        data: [
                          {
                            label: 'database',
                            key: 0,
                          },
                          {
                            label: 'device',
                            key: 1,
                          },
                        ],
                      },
                    },
                    copyValue: {
                      isVisible: true,
                      1240: {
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
                        fValue: 'false',
                        key: 'copyValue',
                        canEdit: true,
                        theme: {},
                      },
                    },
                    systemField: {
                      isVisible: true,
                      1240: {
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
                        fValue: 'false',
                        key: 'systemField',
                        canEdit: true,
                        theme: {},
                      },
                    },
                    logChanges: {
                      isVisible: true,
                      1240: {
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
                        fValue: 'false',
                        key: 'logChanges',
                        canEdit: true,
                        theme: {},
                      },
                    },
                    parentId: {
                      isVisible: true,
                      1240: {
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
                        fValue: 0,
                        data: [],
                      },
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
              },
              // e2e divider
              divider2: {
                isVisible: true,
                1240: {
                  valRepresentation: 1,
                  isVisible: {
                    '1400': true,
                  },
                  layout: {
                    x: 0,
                    y: 21,
                    rows: 2,
                    cols: 60,
                  },
                  key: 'divi123',
                },
              },
              // //Deletion
              container2: {
                isVisible: true,
                1240: {
                  valRepresentation: 21,
                  isVisible: {
                    '1400': true,
                  },
                  layout: {
                    x: 3,
                    y: 24,
                    rows: 8,
                    cols: 52,
                  },
                  childs: {
                    type: {
                      isVisible: true,
                      1240: {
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
                        fValue: 2,
                        data: [
                          {
                            label: 'set Null',
                            key: 0,
                          },
                          {
                            label: 'set defaultValue',
                            key: 1,
                          },
                          {
                            label: 'set some user provided value',
                            key: 2,
                          },
                          {
                            label: 'cascade',
                            key: 3,
                          },
                          {
                            label: 'restrict',
                            key: 4,
                          },
                        ],
                      },
                    },
                    value: {
                      isVisible: true,
                      1240: {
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
                // e2e divider
                divider3: {
                  valRepresentation: 1,
                  isVisible: {
                    '1400': true,
                  },
                  layout: {
                    x: 0,
                    y: 32,
                    rows: 2,
                    cols: 60,
                  },
                  key: 'divi123',
                },
              },
              // //Validation - req
              container3: {
                isVisible: true,
                1240: {
                  valRepresentation: 21,
                  isVisible: {
                    '1400': true,
                  },
                  layout: {
                    x: 3,
                    y: 35,
                    rows: 14,
                    cols: 52,
                  },
                  childs: {
                    validationType: {
                      isVisible: true,
                      1240: {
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
                    },
                    Dependent: {
                      isVisible: true,
                      1240: {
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
                    },
                    function: {
                      isVisible: true,
                      1240: {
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
                    },
                    query: {
                      isVisible: true,
                      1240: {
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
              },
              // e2e divider
              divider4: {
                isVisible: true,
                1240: {
                  valRepresentation: 1,
                  isVisible: {
                    '1400': true,
                  },
                  layout: {
                    x: 0,
                    y: 49,
                    rows: 2,
                    cols: 60,
                  },
                  key: 'divi123',
                },
              },
              //Validation - unique
              container4: {
                isVisible: true,
                1240: {
                  valRepresentation: 21,
                  isVisible: {
                    '1400': true,
                  },
                  layout: {
                    x: 3,
                    y: 52,
                    rows: 14,
                    cols: 52,
                  },
                  childs: {
                    validationType: {
                      isVisible: true,
                      1240: {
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
                    },
                    Dependent: {
                      isVisible: true,
                      1240: {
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
                    },
                    function: {
                      isVisible: true,
                      1240: {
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
                    query: {
                      isVisible: true,
                      1240: {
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
              },
              // e2e divider
              divider5: {
                isVisible: true,
                1240: {
                  valRepresentation: 1,
                  isVisible: {
                    '1400': true,
                  },
                  layout: {
                    x: 0,
                    y: 66,
                    rows: 2,
                    cols: 60,
                  },
                  key: 'divi123',
                },
              },
              // //Validation - data
              container5: {
                isVisible: true,
                1240: {
                  valRepresentation: 21,
                  isVisible: {
                    '1400': true,
                  },
                  layout: {
                    x: 3,
                    y: 69,
                    rows: 14,
                    cols: 52,
                  },
                  childs: {
                    validationType: {
                      isVisible: true,
                      1240: {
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
                    },
                    Dependent: {
                      isVisible: true,
                      1240: {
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
                    },
                    function: {
                      isVisible: true,
                      1240: {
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
                    },
                    query: {
                      isVisible: true,
                      1240: {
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
              },
              // // e2e divider
              divider6: {
                isVisible: true,
                1240: {
                  valRepresentation: 1,
                  isVisible: {
                    '1400': true,
                  },
                  layout: {
                    x: 0,
                    y: 83,
                    rows: 2,
                    cols: 60,
                  },
                  key: 'divi123',
                },
              },
              // //Queries
              container6: {
                isVisible: true,
                1240: {
                  valRepresentation: 21,
                  isVisible: {
                    '1400': true,
                  },
                  layout: {
                    x: 3,
                    y: 86,
                    rows: 8,
                    cols: 52,
                  },
                  childs: {
                    userQuery: {
                      isVisible: true,
                      1240: {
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
                    },
                    query: {
                      isVisible: true,
                      1240: {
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
              },
              // // e2e divider
              divider7: {
                isVisible: true,
                1240: {
                  valRepresentation: 1,
                  isVisible: {
                    '1400': true,
                  },
                  layout: {
                    x: 0,
                    y: 94,
                    rows: 2,
                    cols: 60,
                  },
                  key: 'divi123',
                },
              },
              // //Relation
              container7: {
                isVisible: true,
                1240: {
                  valRepresentation: 21,
                  isVisible: {
                    '1400': true,
                  },
                  layout: {
                    x: 3,
                    y: 97,
                    rows: 11,
                    cols: 52,
                  },
                  childs: {
                    source: {
                      isVisible: true,
                      1240: {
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
                    },
                    key: {
                      isVisible: true,
                      1240: {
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
                    },
                    localKey: {
                      isVisible: true,
                      1240: {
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
              },
              // // e2e divider
              divider8: {
                isVisible: true,
                1240: {
                  valRepresentation: 1,
                  isVisible: {
                    '1400': true,
                  },
                  layout: {
                    x: 0,
                    y: 108,
                    rows: 2,
                    cols: 60,
                  },
                  key: 'divi123',
                },
              },
              // //Role Access
              container8: {
                isVisible: true,
                1240: {
                  valRepresentation: 21,
                  isVisible: {
                    '1400': true,
                  },
                  layout: {
                    x: 3,
                    y: 111,
                    rows: 11,
                    cols: 52,
                  },
                  childs: {
                    accessControl: {
                      isVisible: true,
                      1240: {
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
                        fValue: false,
                        key: 'accessControl',
                        canEdit: true,
                        theme: {},
                      },
                    },
                    view: {
                      isVisible: true,
                      1240: {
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
                        fValue: 0,
                        data: ['00000023', '00000032'],
                      },
                    },
                    control: {
                      isVisible: true,
                      1240: {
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
                        fValue: 0,
                        data: ['00000023', '00000032'],
                      },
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
              },

              // // e2e divider
              divider9: {
                isVisible: true,
                1240: {
                  valRepresentation: 1,
                  isVisible: {
                    '1400': true,
                  },
                  layout: {
                    x: 0,
                    y: 122,
                    rows: 2,
                    cols: 60,
                  },
                  key: 'divi123',
                },
              },
              //Parsing UI to Database
              container9: {
                isVisible: true,
                1240: {
                  valRepresentation: 21,
                  isVisible: {
                    '1400': true,
                  },
                  layout: {
                    x: 3,
                    y: 125,
                    rows: 8,
                    cols: 52,
                  },
                  childs: {
                    Dependent: {
                      isVisible: true,
                      1240: {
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
                    },
                    Parser: {
                      isVisible: true,
                      1240: {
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
              },

              // // e2e divider
              divider10: {
                isVisible: true,
                1240: {
                  valRepresentation: 1,
                  isVisible: {
                    '1400': true,
                  },
                  layout: {
                    x: 0,
                    y: 133,
                    rows: 2,
                    cols: 60,
                  },
                  key: 'divi123',
                },
                // //Parsing Database to UI
                // container10: {
                //   valRepresentation: 21,
                //   isVisible: {
                //     '1400': true,
                //   },
                //   layout: {
                //     x: 3,
                //     y: 136,
                //     rows: 8,
                //     cols: 52,
                //   },
                //   childs: {
                //     Dependent: {
                //       key: 'parsing.db2ui.dependentField',
                //       label: 'Dependent Field',
                //       placeholder: 'Select dependent field',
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
                //     Parser: {
                //       key: 'parsing.db2ui.parsing',
                //       label: 'Parser',
                //       valueType: 5,
                //       canEdit: true,
                //       valRepresentation: 2,
                //       layout: {
                //         x: 13,
                //         y: 4,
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
                //   key: 'parsing.db2ui',
                //   label: 'Parsing Database to UI',
                //   theme: {
                //     color: 'var(--body-title)',
                //     'background-color': 'white',
                //     'font-weight': 600,
                //     'font-size': '0.875rem', // 14px
                //     'line-height': '1.138rem', // 18.2px
                //   },
                // },
                // // e2e divider
                // divider11: {
                //   valRepresentation: 1,
                //   isVisible: {
                //     '1400': true,
                //   },
                //   layout: {
                //     x: 0,
                //     y: 144,
                //     rows: 2,
                //     cols: 60,
                //   },
                //   key: 'divi123',
                // },
                // //Parsing Device to Database
                // container11: {
                //   valRepresentation: 21,
                //   isVisible: {
                //     '1400': true,
                //   },
                //   layout: {
                //     x: 3,
                //     y: 147,
                //     rows: 8,
                //     cols: 52,
                //   },
                //   childs: {
                //     Dependent: {
                //       key: 'parsing.device2db.dependentField',
                //       label: 'Dependent Field',
                //       placeholder: 'Select dependent field',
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
                //     Parser: {
                //       key: 'parsing.device2db.parsing',
                //       label: 'Parser',
                //       valueType: 5,
                //       canEdit: true,
                //       valRepresentation: 2,
                //       layout: {
                //         x: 13,
                //         y: 4,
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
                //   key: 'parsing.device2db',
                //   label: 'Parsing Device to Database',
                //   theme: {
                //     color: 'var(--body-title)',
                //     'background-color': 'white',
                //     'font-weight': 600,
                //     'font-size': '0.875rem', // 14px
                //     'line-height': '1.138rem', // 18.2px
                //   },
                // },
                // // e2e divider
                // divider12: {
                //   valRepresentation: 1,
                //   isVisible: {
                //     '1400': true,
                //   },
                //   layout: {
                //     x: 0,
                //     y: 155,
                //     rows: 2,
                //     cols: 60,
                //   },
                //   key: 'divi123',
                // },
                // //Parsing Database to Device
                // container12: {
                //   valRepresentation: 21,
                //   isVisible: {
                //     '1400': true,
                //   },
                //   layout: {
                //     x: 3,
                //     y: 158,
                //     rows: 8,
                //     cols: 52,
                //   },
                //   childs: {
                //     Dependent: {
                //       key: 'parsing.db2device.dependentField',
                //       label: 'Dependent Field',
                //       placeholder: 'Select dependent field',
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
                //     Parser: {
                //       key: 'parsing.db2device.parsing',
                //       label: 'Parser',
                //       valueType: 5,
                //       canEdit: true,
                //       valRepresentation: 2,
                //       layout: {
                //         x: 13,
                //         y: 4,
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
                //   key: 'parsing.db2device',
                //   label: 'Parsing Database to Device',
                //   theme: {
                //     color: 'var(--body-title)',
                //     'background-color': 'white',
                //     'font-weight': 600,
                //     'font-size': '0.875rem', // 14px
                //     'line-height': '1.138rem', // 18.2px
                //   },
                // },
                // // e2e divider
                // divider13: {
                //   valRepresentation: 1,
                //   isVisible: {
                //     '1400': true,
                //   },
                //   layout: {
                //     x: 0,
                //     y: 166,
                //     rows: 2,
                //     cols: 60,
                //   },
                //   key: 'divi123',
                // },
              },
            },
          },
          Tab4: {
            label: 'Database',
            childs: {
              container2: {
                isVisible: true,
                1240: {
                  valRepresentation: 21,
                  isVisible: {
                    '1400': true,
                  },
                  layout: {
                    x: 3,
                    y: 1,
                    rows: 11, //short-12 e2e-11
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
                      isVisible: true,
                      1240: {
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
                        fValue: true,
                      },
                    },
                    Dependent: {
                      isVisible: true,
                      1240: {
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
                    },
                    expr: {
                      isVisible: true,
                      1240: {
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
                    },
                    // divider: {// short
                    //   valRepresentation: 1,
                    //   isVisible: {
                    //     '1400': true,
                    //   },
                    //   layout: {
                    //     x: 0,
                    //     y: 10,
                    //     rows: 1,
                    //     cols: 30,
                    //   },
                    //   key: 'divi123',
                    // },
                  },
                },
              },
              // e2e divider
              divider: {
                isVisible: true,
                1240: {
                  valRepresentation: 1,
                  isVisible: {
                    '1400': true,
                  },
                  layout: {
                    x: 0,
                    y: 11,
                    rows: 2,
                    cols: 60,
                  },
                  key: 'divi123',
                },
              },

              container3: {
                isVisible: true,
                1240: {
                  valRepresentation: 21,
                  isVisible: {
                    '1400': true,
                  },
                  layout: {
                    x: 3,
                    y: 15, //short-15 e2e-14
                    rows: 14, //short-15 e2e-14
                    cols: 52,
                  },
                  label: 'Data Updation',
                  theme: {
                    color: 'var(--body-title)',
                    'background-color': 'white',
                    'font-weight': 600,
                    'font-size': '0.875rem', // 14px
                    'line-height': '1.138rem', // 18.2px
                  },
                  key: 'Text123',
                  childs: {
                    updateOn: {
                      isVisible: true,
                      1240: {
                        key: 'update.updateSource',
                        label: 'Update data on',
                        placeholder: 'Enter key',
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
                        fValue: 0,
                        data: [
                          {
                            label: 'hardware',
                            key: 0,
                          },
                          {
                            label: 'software',
                            key: 1,
                          },
                        ],
                      },
                    },
                    send: {
                      isVisible: true,
                      1240: {
                        key: 'update.sendToDevice',
                        label: 'Send data to device',
                        placeholder: 'Enter key',
                        valueType: 5,
                        canEdit: true,
                        valRepresentation: 6,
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
                        fValue: true,
                        valueOptions: [
                          {
                            canEdit: true,
                            fValue: true,
                            key: 'Yes',
                          },
                        ],
                      },
                    },
                    Dependent: {
                      isVisible: true,
                      1240: {
                        key: 'update.condition.dependentField',
                        label: 'Update data on',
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
                    },
                    expr: {
                      isVisible: true,
                      1240: {
                        key: 'visible.condition.expr',
                        label: 'Update data condition',
                        placeholder: 'Enter key',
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
                    // short
                    // divider: {
                    //   valRepresentation: 1,
                    //   isVisible: {
                    //     '1400': true,
                    //   },
                    //   layout: {
                    //     x: 0,
                    //     y: 13,
                    //     rows: 1,
                    //     cols: 30,
                    //   },
                    //   key: 'divi123',
                    // },
                  },
                },
              },

              // e2e
              divider2: {
                isVisible: true,
                1240: {
                  valRepresentation: 1,
                  isVisible: {
                    '1400': true,
                  },
                  layout: {
                    x: 0,
                    y: 28, //27
                    rows: 2,
                    cols: 60,
                  },
                  key: 'divi123',
                },
              },
              container4: {
                isVisible: true,
                1240: {
                  valRepresentation: 21,
                  isVisible: {
                    '1400': true,
                  },
                  layout: {
                    x: 3,
                    y: 32, //short-29 e2e-30
                    rows: 11, //short-12 e2e-11
                    cols: 52,
                  },
                  label: 'Data Configuration',
                  theme: {
                    color: 'var(--body-title)',
                    'background-color': 'white',
                    'font-weight': 600,
                    'font-size': '0.875rem', // 14px
                    'line-height': '1.138rem', // 18.2px
                  },
                  key: 'Text123',
                  childs: {
                    'dbConfig.dbType': {
                      isVisible: true,
                      1240: {
                        key: 'dbConfig.dbType',
                        label: 'Database type',
                        placeholder: 'Enter key',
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
                        fValue: 1,
                        data: [
                          {
                            label: 'mongodb',
                            key: 0,
                          },
                          {
                            label: 'influxdb',
                            key: 1,
                          },
                        ],
                      },
                    },
                    collectionType: {
                      isVisible: true,
                      1240: {
                        key: 'dbConfig.source',
                        label: 'Collection',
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
                        isVisible: {
                          '1400': true,
                        },
                        fValue: '..',
                      },
                    },
                    send: {
                      isVisible: true,
                      1240: {
                        key: 'dbConfig.index',
                        label: 'This field is an index',
                        placeholder: 'Enter key',
                        valueType: 5,
                        canEdit: true,
                        valRepresentation: 6,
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
                        fValue: true,
                        valueOptions: [
                          {
                            canEdit: true,
                            fValue: true,
                            key: 'Yes',
                          },
                        ],
                      },
                    },
                    divider: {
                      isVisible: true,
                      1240: {
                        valRepresentation: 1,
                        isVisible: {
                          '1400': true,
                        },
                        layout: {
                          x: 0,
                          y: 10,
                          rows: 1,
                          cols: 30,
                        },
                        key: 'divi123',
                      },
                    },
                  },
                },
              },

              // e2e
              divider3: {
                isVisible: true,
                1240: {
                  valRepresentation: 1,
                  isVisible: {
                    '1400': true,
                  },
                  layout: {
                    x: 0,
                    y: 42, //40
                    rows: 2,
                    cols: 60,
                  },
                  key: 'divi123',
                },
              },
            },
          },
          Tab5: {
            label: 'Visualisation',
            childs: {
              container2: {
                isVisible: true,
                1240: {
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
                      isVisible: true,
                      1240: {
                        valRepresentation: 19,
                        // isVisible: {
                        //   '1400': true,
                        // },
                        visible: {
                          isVisible: true,
                        },
                        label: 'Visible on screen size',
                        layout: {
                          x: 0,
                          y: 1,
                          rows: 2,
                          cols: 30,
                        },
                        key: '2000.visible.isVisible',
                        canEdit: true,
                        fValue: false,
                      },
                    },
                    theme2000: {
                      isVisible: true,
                      1240: {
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
                    },
                  },
                },
              },
              // e2e divider
              divider: {
                isVisible: true,
                1240: {
                  valRepresentation: 1,
                  isVisible: {
                    '1400': true,
                  },
                  layout: {
                    x: 0,
                    y: 9,
                    rows: 2,
                    cols: 60,
                  },
                  key: 'divi123',
                },
              },
              container3: {
                isVisible: true,
                1240: {
                  valRepresentation: 21,
                  isVisible: {
                    '1400': true,
                  },
                  layout: {
                    x: 3,
                    y: 12,
                    rows: 8,
                    cols: 52,
                  },
                  label: 'Laptop',
                  theme: {
                    color: 'var(--body-title)',
                    'background-color': 'white',
                    'font-weight': 600,
                    'font-size': '0.875rem', // 14px
                    'line-height': '1.138rem', // 18.2px
                  },
                  key: 'Text123',
                  childs: {
                    '1440.visible': {
                      isVisible: true,
                      1240: {
                        valRepresentation: 19,
                        visible: {
                          isVisible: true,
                        },
                        label: 'Visible on screen size',
                        layout: {
                          x: 0,
                          y: 1,
                          rows: 2,
                          cols: 30,
                        },
                        key: '1240.visible.isVisible',
                        canEdit: true,
                        theme: {},
                        fValue: false,
                      },
                    },
                    theme: {
                      isVisible: true,
                      1240: {
                        key: '1440.theme',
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
                    },
                  },
                },
              },
              // e2e divider
              divider2: {
                isVisible: true,
                1240: {
                  valRepresentation: 1,
                  isVisible: {
                    '1400': true,
                  },
                  layout: {
                    x: 0,
                    y: 20,
                    rows: 2,
                    cols: 60,
                  },
                  key: 'divi123',
                },
              },
              container4: {
                isVisible: true,
                1240: {
                  valRepresentation: 21,
                  visible: {
                    isVisible: true,
                  },
                  layout: {
                    x: 3,
                    y: 23,
                    rows: 8,
                    cols: 52,
                  },
                  label: 'Tablet',
                  theme: {
                    color: 'var(--body-title)',
                    'background-color': 'white',
                    'font-weight': 600,
                    'font-size': '0.875rem', // 14px
                    'line-height': '1.138rem', // 18.2px
                  },
                  key: 'Text123',
                  childs: {
                    isVisible: true,
                    '1240.visible': {
                      isVisible: true,
                      1240: {
                        valRepresentation: 19,
                        visible: {
                          isVisible: true,
                        },
                        label: 'Visible on screen size',
                        layout: {
                          x: 0,
                          y: 1,
                          rows: 2,
                          cols: 30,
                        },
                        key: '1240.visible.isVisible',
                        canEdit: true,
                        theme: {},
                        fValue: false,
                      },
                    },
                    theme: {
                      isVisible: true,
                      1240: {
                        key: '1240.theme',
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
                    },
                  },
                },
              },
              // e2e divider
              divider3: {
                isVisible: true,
                1240: {
                  valRepresentation: 1,
                  isVisible: {
                    '1400': true,
                  },
                  layout: {
                    x: 0,
                    y: 31,
                    rows: 2,
                    cols: 60,
                  },
                  key: 'divi123',
                },
              },
              container5: {
                isVisible: true,
                1240: {
                  valRepresentation: 21,
                  isVisible: {
                    '1400': true,
                  },
                  layout: {
                    x: 3,
                    y: 34,
                    rows: 8,
                    cols: 52,
                  },
                  label: 'Laptop',
                  theme: {
                    color: 'var(--body-title)',
                    'background-color': 'white',
                    'font-weight': 600,
                    'font-size': '0.875rem', // 14px
                    'line-height': '1.138rem', // 18.2px
                  },
                  key: 'Text123',
                  childs: {
                    '900.visible': {
                      isVisible: true,
                      1240: {
                        valRepresentation: 19,
                        visible: {
                          isVisible: true,
                        },
                        label: 'Visible on screen size',
                        layout: {
                          x: 0,
                          y: 1,
                          rows: 2,
                          cols: 30,
                        },
                        key: '900.visible.isVisible',
                        canEdit: true,
                        theme: {},
                        fValue: false,
                      },
                    },
                    theme: {
                      isVisible: true,
                      1240: {
                        key: '900.theme',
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
                    },
                  },
                },
              },
              // e2e divider
              divider4: {
                isVisible: true,
                1240: {
                  valRepresentation: 1,
                  isVisible: {
                    '1400': true,
                  },
                  layout: {
                    x: 0,
                    y: 42,
                    rows: 2,
                    cols: 60,
                  },
                  key: 'divi123',
                },
              },
            },
          },
        },
      },
    },
  };

  ngOnInit() {
    this.selectedElement = this.element.field;
    if (
      this.element.action == 'create' &&
      this.element.field.valueType != undefined
    ) {
      //! DANGEROUS HARDCODE FOR KEY
      this.gridsterPolicy['TABS']['1240'].childs['Tab2'].childs.container[
        '1240'
      ].childs.key['1240'].canEdit = true;
    }
    console.log('SELECTED ELEMENT ', this.element);

    this.getViewMap();

    const input = {
      orgs_id: '00000002',
      departments_id: '00000001',
      users_id: '00000001',

      roles_id: '00000001',
      resource_id: [this.selectedElement._id],
      fields: {
        projection: {},
        fieldViews: [this.selectedElement.fieldviews_id],
      },
      collection: 'fields',
    };
    // this.isLoading = true;
    // this.backendService.read(input).subscribe((data: any) => {
    //   this.editingFieldView = {
    //     ...flattenObj(data.result.fieldView[0].view),
    //     fieldviews_id: structuredClone(data.result.fieldView[0]._id),
    //   };
    //   this.editingField = flattenObj(data.result.data);
    //   const combinedData = {
    //     ...this.editingFieldView,
    //     ...this.editingField,
    //     fieldviews_id: structuredClone(data.result.fieldView[0]._id),
    //   };
    //   console.log(
    //     'combinedData ',
    //     structuredClone(data.result.fieldView[0]),
    //     combinedData,
    //     combinedData.valueType
    //   );
    //   combineData(this.gridsterPolicy, combinedData);
    //   console.log('ADDING STRING FORM ', this.gridsterPolicy);

    //   //! DANGEROUS HARDCODE TO REPLACE VAL_REPRESENTATION
    //   if (combinedData.type !== undefined) {
    //     this.gridsterPolicy['TABS']['1240']['childs']['Tab2']['childs'][
    //       'container'
    //     ]['1240']['childs']['valRep']['1240']['data'] =
    //       valTypeData[combinedData.type];
    //   }
    //   this.gridsterPolicy = structuredClone(this.gridsterPolicy);
    //   console.log('ADDING STRING FORM ', this.gridsterPolicy);
    //   this.isLoading = false;
    // });
    console.log('GRIDSTER POLICY SET ', this.gridsterPolicy);
  }

  print() {
    let fields: FieldInterface = {};
    let fieldViews: FieldInterface = {};
    let extra = {};
    getRecursiveFvalue(this.gridsterPolicy, fields, fieldViews, extra);
    fields = unflattenObject(fields);
    fieldViews = unflattenObject(fieldViews);
    extra = unflattenObject(extra);
    const fieldData = {
      orgs_id: '00000002',
      departments_id: '00000001',
      users_id: '00000001',
      roles_id: '00000001',
      data: fields,
      source: 'fields',
      // "viewMapId": "00000001",
      query: [['_id', 'in', [this.editingField._id]]],
    };

    fieldViews = {
      ...fieldViews,
      1240: {
        ...fieldViews['1240'],
        layout:
          this.selectedElement.layout || this.selectedElement['1240'].layout,
      },
    };

    if (
      this.selectedElement.theme !== undefined ||
      (this.selectedElement['1240'] !== undefined &&
        this.selectedElement['1240'].theme !== undefined)
    ) {
      fieldViews['1240']['theme'] =
        this.selectedElement.theme || this.selectedElement['1240'].theme;
    }

    if (this.selectedElement.cta !== undefined) {
      fieldViews['cta'] = this.selectedElement.cta;
    }

    if (this.selectedElement.affected !== undefined) {
      fieldViews['cta'] = this.selectedElement.affected;
    }

    const fieldViewData: any = {
      orgs_id: '00000002',
      departments_id: '00000001',
      users_id: '00000001',
      roles_id: '00000001',
      data: { view: fieldViews },
      source: 'fieldviews',
      // "viewMapId": "00000001",
      query: [['_id', 'in', [this.editingFieldView.fieldviews_id]]],
    };
    // const temp = fieldViewData.data.view;

    let shouldStop = updateKeyInViewMap(
      this.viewMap['body'],
      this.editingField._id,
      this.editingFieldView.fieldviews_id,
      fields.key,
    );
    if (!shouldStop) {
      shouldStop = updateKeyInViewMap(
        this.viewMap['header'],
        this.editingField._id,
        this.editingFieldView.fieldviews_id,
        fields.key,
      );
      if (!shouldStop) {
        shouldStop = updateKeyInViewMap(
          this.viewMap['footer'],
          this.editingField._id,
          this.editingFieldView.fieldviews_id,
          fields.key,
        );
      }
    }

    const viewMapData = {
      orgs_id: '00000002',
      departments_id: '00000001',
      users_id: '00000001',
      roles_id: '00000001',
      data: {
        view: this.viewMap,
      },
      source: 'viewmaps',
      // "viewMapId": "00000001",
      query: [['_id', 'in', [this.viewMapId]]],
    };
    this.backendService.updateAPI(viewMapData).subscribe(
      (result) => {
        console.log('!! response from updateAPI', result);
      },
      (error) => {
        console.log('!! error from updateAPI', error);
      },
    );

    this.backendService.updateAPI(fieldData).subscribe(
      (fieldResult: any) => {
        console.log('!! response from updateAPI', fieldResult);
        this.backendService.updateAPI(fieldViewData).subscribe(
          (fieldViewResult: any) => {
            console.log('!! response from updateAPI', fieldViewResult);
            // close floating window
            this.commonService.changePage(0);
            this.notifyMain();
            this.snackBar.openFromComponent(ToasterComponent, {
              duration: 5000,
              horizontalPosition: 'start',
              verticalPosition: 'bottom',
              data: {
                isSuccess: true,
                title: fieldResult.message,
              },
            });
          },
          (error: any) => {
            console.log('!! error from updateAPI', error);
            this.snackBar.openFromComponent(ToasterComponent, {
              duration: 5000,
              horizontalPosition: 'start',
              verticalPosition: 'bottom',
              data: {
                isError: true,
                title: error.error.message,
              },
            });
          },
        );
      },
      (error: any) => {
        console.log('!! error from updateAPI', error);
      },
    );
  }
  delete() {
    let fieldId = this.selectedElement._id;
    let fieldViewId: string | undefined;
    if (this.selectedElement.fieldviews_id == undefined) {
      fieldViewId = this.selectedElement[1240].fieldviews_id;
    } else {
      fieldViewId = this.selectedElement.fieldviews_id;
    }

    const fieldViewToBeDeleted = {
      orgs_id: '00000002',
      departments_id: '00000001',
      users_id: '00000001',
      roles_id: '00000011',
      collection: 'fieldviews',
      query: [
        ['_id', 'in', [fieldViewId]],
        // more array can be added
      ],
    };

    // delete fieldviews
    this.backendService.delete(fieldViewToBeDeleted).subscribe(
      (result) => {
        console.log('!! response from delete', result);
        let removedFieldViewId = false;

        this.getViewMap();
        if (this.viewMap != undefined) {
          removedFieldViewId = removeFromViewMap(
            this.viewMap['body'],
            fieldViewId,
          );
          if (this.viewMap['header'] && !removedFieldViewId) {
            removedFieldViewId = removeFromViewMap(
              this.viewMap['header'],
              fieldViewId,
            );
          }
          if (this.viewMap['footer'] && !removedFieldViewId) {
            removedFieldViewId = removeFromViewMap(
              this.viewMap['footer'],
              fieldViewId,
            );
          }
        }

        if (removedFieldViewId) {
          this.commonService.setViewDetails(this.viewMap, this.viewMapId);

          const viewMapToBeUpdated = {
            orgs_id: '00000002',
            departments_id: '00000001',
            users_id: '00000001',
            roles_id: '00000001',
            data: {
              view: this.viewMap,
            },
            source: 'viewmaps',
            // "viewMapId": "00000001",
            query: [['_id', 'in', [this.viewMapId]]],
          };
          // update viewMap
          this.backendService.updateAPI(viewMapToBeUpdated).subscribe(
            (result) => {
              console.log('!! response from updateAPI', result, this.element);
              if (isNotPresent(this.element.field.isTable))
                this.commonService.changePage(0);
              this.notifyMain();
              this.autoResizeTable(fieldViewId || '');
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
            (error: any) => {
              console.log('!! error from updateAPI', error);
              this.snackBar.openFromComponent(ToasterComponent, {
                duration: 5000,
                horizontalPosition: 'start',
                verticalPosition: 'bottom',
                data: {
                  isError: true,
                  title: error.error.message,
                },
              });
            },
          );
        }
      },
      (error: any) => {
        console.log('!! error from delete', error);
        this.snackBar.openFromComponent(ToasterComponent, {
          duration: 5000,
          horizontalPosition: 'start',
          verticalPosition: 'bottom',
          data: {
            isError: true,
            title: error.error.message,
          },
        });
      },
    );
  }

  getViewMap() {
    this.viewMap = this.commonService.getViewDetails().viewMap;
    this.viewMapId = this.commonService.getViewDetails().viewMapId;
  }

  notifyMain() {
    this.closeWindowEmitter.emit();
  }

  autoResizeTable(id: string) {
    this.commonService.setAutoResizeTable(id);
  }
}
