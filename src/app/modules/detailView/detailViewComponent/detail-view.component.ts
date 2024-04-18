import { Component } from '@angular/core';
import { CompactType, DisplayGrid, GridType, GridsterConfig } from 'angular-gridster2';
import FieldInterface from 'src/app/utilities/interfaces/field.interface';

@Component({
  selector: 'app-detail-view',
  templateUrl: './detail-view.component.html',
  styleUrls: ['./detail-view.component.scss']
})
export class DetailViewComponent {
  
  gridsterPolicy: { [key: string]: FieldInterface } = {
    "TEXT": {
      valRepresentation: 0,
      isVisible: {
        '1400': true
      },
      layout:{
        x:1,
        y:0,
        rows:2,
        cols:1
      },
      fLabel: 'Hii',
      fKey: 'Text123',
      theme:{
        "color": 'blue'
      }
    },
    "TEXT2": {
      valRepresentation: 1,
      isVisible: {
        '1400': true
      },
      layout:{
        x:5,
        y:0,
        rows:2,
        cols:1
      },
      fLabel: 'Hii',
      fKey: 'Text123',
      theme:{
        "background-color": 'blue'
      }
    },
    "TEXT3": {
      valRepresentation: 2,
      isVisible: {
        '1400': true
      },
      layout:{
        x:5,
        y:0,
        rows:2,
        cols:1
      },
      fLabel: 'Hii',
      fKey: 'Text123',
      theme:{
        "background-color": 'blue'
      }
    },
    "TABLE": {
      valRepresentation: 4,
      isVisible: {
        '1400': true
      },
      layout:{
        x:1,
        y:10,
        rows:30,
        cols:58
      },
      fLabel: 'Hii',
      fKey: 'Text123',
      theme:{
        "background-color": 'blue'
      },
      childs: {
        "TEXT123": {
          fKey: "COLUMN1",
          fLabel: "Column 1",
          valRepresentation: 0,
          layout: {
            x:0,
            y:0,
            rows:1,
            cols:20
          }
        },
        "TEXT234": {
          fKey: "COLUMN2",
          fLabel: "Column 2",
          valRepresentation: 2,
          layout: {
            x:21,
            y:0,
            rows:1,
            cols:20
          }
        },
        "TEXT345": {
          fKey: "COLUMN3",
          fLabel: "Column 3",
          valRepresentation: 0,
          layout: {
            x:41,
            y:0,
            rows:1,
            cols:20
          }
        },
        "TEXT456": {
          fKey: "COLUMN4",
          fLabel: "Column 4",
          valRepresentation: 0,
          layout: {
            x:61,
            y:0,
            rows:1,
            cols:20
          }
        }
      }
    }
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
    displayGrid: DisplayGrid.Always,
    disableWindowResize: false,
    disableWarnings: false,
    scrollToNewItems: false,
  };
}
