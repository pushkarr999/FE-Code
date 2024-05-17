import {
  Component,
  Inject,
  OnInit,
  AfterViewInit,
  ViewChild,
  ElementRef,
} from '@angular/core';
import { MAT_DIALOG_DATA } from '@angular/material/dialog';
import {
  DisplayGrid,
  GridType,
  CompactType,
  GridsterConfig,
} from 'angular-gridster2';
import FieldInterface from 'src/app/utilities/interfaces/field.interface';

@Component({
  selector: 'app-popup',
  templateUrl: './popup.component.html',
  styleUrls: ['./popup.component.scss'],
})
export class PopupComponent implements OnInit, AfterViewInit {
  constructor(@Inject(MAT_DIALOG_DATA) public elementData: any) {}
  noOfColumns: number = 30;
  fixedRowHeight: number = 16;
  headerFooterRowHeight: number = 40;
  @ViewChild('popupContainer') popupContainer!: ElementRef;
  bodyPolicy: { [key: string]: FieldInterface } = {
    TEXT2: {
      valRepresentation: 0,
      visible: {
        isVisible: true,
      },
      skipValidation: true,
      layout: {
        x: 0,
        y: 0,
        rows: 2,
        cols: 11,
      },
      label: 'Enter a name for this query:',
      key: 'Text123',
      theme: {
        display: 'flex',
        'align-items': 'center',

        height: '100%',
      },
    },
  };
  headerPolicy: { [key: string]: FieldInterface } = {
    TEXT2: {
      valRepresentation: 0,
      visible: {
        isVisible: true,
      },
      layout: {
        x: 0,
        y: 0,
        rows: 1,
        cols: 2,
      },
      label: 'Text',
      key: 'Text123',
      theme: {
        display: 'flex',
        'align-items': 'center',
        height: '100%',
      },
    },

    // "close": {
    //   valRepresentation: 7,
    //   isVisible: {
    //     '1400': true
    //   },
    //   fValue:'modalcross',
    //   layout:{
    //     x:8,
    //     y:0,
    //     rows:1,
    //     cols:2
    //   },
    //   key: 'close'
    //    }
  };
  footerPolicy: { [key: string]: FieldInterface } = {
    TEXT2: {
      valRepresentation: 2,
      visible: {
        isVisible: true,
      },
      layout: {
        x: 26,
        y: 0,
        rows: 1,
        cols: 2,
      },
      label: 'Text',
      key: 'Text123',
      theme: {
        display: 'flex',
        'align-items': 'center',
        height: '100%',
      },
    },
  };

  headerAndFooterGridsterOptions: GridsterConfig = {
    gridType: GridType.Fixed,
    compactType: CompactType.None,
    margin: 0,
    outerMargin: true,
    outerMarginTop: null,
    outerMarginRight: null,
    outerMarginBottom: null,
    outerMarginLeft: null,
    useTransformPositioning: true,
    mobileBreakpoint: 2,
    minCols: this.noOfColumns,
    maxCols: this.noOfColumns,
    minRows: 1,
    maxRows: 1,
    maxItemCols: this.noOfColumns,
    minItemCols: 1,
    maxItemRows: 100,
    minItemRows: 1,
    maxItemArea: 50000,
    minItemArea: 1,
    defaultItemCols: 1,
    defaultItemRows: 1,
    fixedRowHeight: this.headerFooterRowHeight,
    fixedColWidth: 10,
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
    displayGrid: DisplayGrid.OnDragAndResize,
    disableWindowResize: false,
    disableWarnings: false,
    scrollToNewItems: false,
  };
  bodyGridsterOptions: GridsterConfig = {
    gridType: GridType.Fixed,
    compactType: CompactType.None,
    margin: 0,
    outerMargin: true,
    outerMarginTop: null,
    outerMarginRight: null,
    outerMarginBottom: null,
    outerMarginLeft: null,
    useTransformPositioning: true,
    mobileBreakpoint: 2,
    minCols: 10,
    maxCols: 10,
    minRows: 1,
    maxRows: 1,
    maxItemCols: 10,
    minItemCols: 1,
    maxItemRows: 100,
    minItemRows: 1,
    maxItemArea: 50000,
    minItemArea: 1,
    defaultItemCols: 1,
    defaultItemRows: 1,
    fixedRowHeight: 8,
    fixedColWidth: 48,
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

  ngOnInit(): void {}
  ngAfterViewInit(): void {
    setTimeout(() => {
      console.log(
        'POPUP header ',
        this.popupContainer?.nativeElement?.offsetHeight
      );
      const screenWidth = this.popupContainer?.nativeElement?.offsetWidth;
      const screenHeight =
        this.popupContainer?.nativeElement?.offsetHeight - 80;
      const columnWidth = screenWidth / this.noOfColumns;
      const noOfRows = screenHeight / this.fixedRowHeight;
      console.log('SCREEN height ', screenHeight, columnWidth, noOfRows);
      this.setHeaderOptions(columnWidth);
      this.setBodyOptions(noOfRows, columnWidth);
      this.headerPolicy = structuredClone(this.headerPolicy);
      this.bodyPolicy = structuredClone(this.bodyPolicy);
      this.footerPolicy = structuredClone(this.footerPolicy);
    }, 20);
    // if(this.popupContainer.nativeElement&& this.popupContainer.nativeElement.offsetWidth){

    //   }
  }
  setHeaderOptions(colWidth: number) {
    this.headerAndFooterGridsterOptions = {
      gridType: GridType.Fixed,
      compactType: CompactType.None,
      margin: 0,
      outerMargin: true,
      outerMarginTop: null,
      outerMarginRight: null,
      outerMarginBottom: null,
      outerMarginLeft: null,
      useTransformPositioning: true,
      mobileBreakpoint: 2,
      minCols: this.noOfColumns,
      maxCols: this.noOfColumns,
      minRows: 1,
      maxRows: 1,
      maxItemCols: this.noOfColumns,
      minItemCols: 1,
      maxItemRows: 100,
      minItemRows: 1,
      maxItemArea: 50000,
      minItemArea: 1,
      defaultItemCols: 1,
      defaultItemRows: 1,
      fixedRowHeight: this.headerFooterRowHeight,
      fixedColWidth: colWidth,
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
      displayGrid: DisplayGrid.OnDragAndResize,
      disableWindowResize: false,
      disableWarnings: false,
      scrollToNewItems: false,
    };
  }
  setBodyOptions(noOfRows: number, colWidth: number) {
    this.bodyGridsterOptions = {
      gridType: GridType.Fixed,
      compactType: CompactType.None,
      margin: 0,
      outerMargin: true,
      outerMarginTop: null,
      outerMarginRight: null,
      outerMarginBottom: null,
      outerMarginLeft: null,
      useTransformPositioning: true,
      mobileBreakpoint: 2,
      minCols: this.noOfColumns,
      maxCols: this.noOfColumns,
      minRows: noOfRows,
      maxRows: noOfRows,
      maxItemCols: this.noOfColumns,
      minItemCols: 1,
      maxItemRows: 100,
      minItemRows: 1,
      maxItemArea: 50000,
      minItemArea: 1,
      defaultItemCols: 1,
      defaultItemRows: 1,
      fixedRowHeight: this.fixedRowHeight,
      fixedColWidth: colWidth,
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
}
