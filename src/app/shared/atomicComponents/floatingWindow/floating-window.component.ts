import { Component, OnInit } from '@angular/core';

import {
  CompactType,
  DisplayGrid,
  GridType,
  GridsterConfig,
} from 'angular-gridster2';

@Component({
  selector: 'app-floating-window',
  templateUrl: './floating-window.component.html',
  styleUrls: ['./floating-window.component.scss'],
})
export class FloatingWindowComponent implements OnInit {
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
  gridsterPolicy: any = {
    TABS: {
      valRepresentation: 15,
      visible: {
        isVisible: true,
      },
      layout: {
        x: 0,
        y: 0,
        rows: 30,
        cols: 58,
      },
      childs: {
        Tab2: {
          label: 'Basic',
          isForm: true,
          childs: {
            TEXT: {
              valRepresentation: 0,
              isVisible: {
                '1400': true,
              },
              layout: {
                x: 1,
                y: 1,
                rows: 2,
                cols: 11,
              },
              key: 'Text123',
              label: 'Search',
              theme: {
                color: 'blue',
                'background-color': 'white',
              },
            },
            container: {
              valRepresentation: 21,
              isVisible: {
                '1400': true,
              },
              layout: {
                x: 1,
                y: 1,
                rows: 60,
                cols: 60,
              },
              childs: {
                input1: {
                  key: 'input1',
                  label: 'Label',
                  placeholder: 'Enter Label',
                  valueType: 5,
                  canEdit: true,
                  valRepresentation: 11,
                  layout: {
                    x: 0,
                    y: 0,
                    cols: 30,
                    rows: 2,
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
                    y: 2,
                    cols: 30,
                    rows: 2,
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
                    y: 4,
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
                valRep: {
                  key: 'valRepresentation',
                  label: 'Value representation',
                  placeholder: 'Enter key',
                  valueType: 5,

                  canEdit: true,
                  valRepresentation: 20,
                  layout: {
                    x: 0,
                    y: 6,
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
                      label: 'Label 2',
                      key: 'Key 2',
                    },
                  ],
                },
              },
              key: 'Text123',
              label: 'General',
              theme: {
                color: 'blue',
                'background-color': 'white',
              },
            },
          },
        },
      },
    },
  };
  ngOnInit() {}
}
