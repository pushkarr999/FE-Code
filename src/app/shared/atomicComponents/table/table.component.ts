import { Component, Input, OnChanges } from '@angular/core';
import { MatTableDataSource } from '@angular/material/table';
import { CompactType, DisplayGrid, GridType, GridsterConfig } from 'angular-gridster2';
import { VAL_REPRESENTATION } from 'src/app/utilities/constants/constants';
import EnumInterface from 'src/app/utilities/interfaces/common.interface';
import FieldInterface from 'src/app/utilities/interfaces/field.interface';


@Component({
  selector: 'app-table',
  templateUrl: './table.component.html',
  styleUrls: ['./table.component.scss']
})
export class TableComponent implements OnChanges {

  VAL_REPRESENTATION: EnumInterface = VAL_REPRESENTATION;
  dataSource!: MatTableDataSource<any>;
  hoveredRowIndex!:number | null;
  @Input() columnWidth!: number;


  @Input() columnData: Array<any> = [ 
    { "COLUMN1": "Apple", "COLUMN2": "R1C2", "COLUMN3": "R1C3", "COLUMN4": "R1C4" },
    { "COLUMN1": "Apple", "COLUMN2": "R2C2", "COLUMN3": "R2C3", "COLUMN4": "R2C4" },
    { "COLUMN1": "Apple", "COLUMN2": "R3C2", "COLUMN3": "R3C3", "COLUMN4": "R3C4" },
    { "COLUMN1": "Apple", "COLUMN2": "R4C2", "COLUMN3": "R4C3", "COLUMN4": "R4C4" },
    { "COLUMN1": "Apple", "COLUMN2": "R5C2", "COLUMN3": "R5C3", "COLUMN4": "R5C4" },
    { "COLUMN1": "Mango", "COLUMN2": "R6C2", "COLUMN3": "R6C3", "COLUMN4": "R6C4" },
    { "COLUMN1": "Mango", "COLUMN2": "R7C2", "COLUMN3": "R7C3", "COLUMN4": "R7C4" },
    { "COLUMN1": "Mango", "COLUMN2": "R8C2", "COLUMN3": "R8C3", "COLUMN4": "R8C4" },
    { "COLUMN1": "Mango", "COLUMN2": "R9C2", "COLUMN3": "R9C3", "COLUMN4": "R9C4" },
    { "COLUMN1": "Mango", "COLUMN2": "R10C2", "COLUMN3": "R10C3", "COLUMN4": "R10C4" },
    { "COLUMN1": "Banana", "COLUMN2": "R11C2", "COLUMN3": "R11C3", "COLUMN4": "R11C4" },
    { "COLUMN1": "Banana", "COLUMN2": "R12C2", "COLUMN3": "R12C3", "COLUMN4": "R12C4" },
    { "COLUMN1": "Banana", "COLUMN2": "R13C2", "COLUMN3": "R13C3", "COLUMN4": "R13C4" },
    { "COLUMN1": "Banana", "COLUMN2": "R14C2", "COLUMN3": "R14C3", "COLUMN4": "R14C4" },
    { "COLUMN1": "Banana", "COLUMN2": "R15C2", "COLUMN3": "R15C3", "COLUMN4": "R15C4" },
    { "COLUMN1": "Orange", "COLUMN2": "R16C2", "COLUMN3": "R16C3", "COLUMN4": "R16C4" },
    { "COLUMN1": "Orange", "COLUMN2": "R17C2", "COLUMN3": "R17C3", "COLUMN4": "R17C4" },
    { "COLUMN1": "Orange", "COLUMN2": "R18C2", "COLUMN3": "R18C3", "COLUMN4": "R18C4" },
    { "COLUMN1": "Orange", "COLUMN2": "R19C2", "COLUMN3": "R19C3", "COLUMN4": "R19C4" },
    { "COLUMN1": "Orange", "COLUMN2": "R20C2", "COLUMN3": "R20C3", "COLUMN4": "R20C4" },
    { "COLUMN1": "Grapes", "COLUMN2": "R21C2", "COLUMN3": "R21C3", "COLUMN4": "R21C4" },
    { "COLUMN1": "Grapes", "COLUMN2": "R22C2", "COLUMN3": "R22C3", "COLUMN4": "R22C4" },
    { "COLUMN1": "Grapes", "COLUMN2": "R23C2", "COLUMN3": "R23C3", "COLUMN4": "R23C4" },
    { "COLUMN1": "Grapes", "COLUMN2": "R24C2", "COLUMN3": "R24C3", "COLUMN4": "R24C4" },
    { "COLUMN1": "Grapes", "COLUMN2": "R25C2", "COLUMN3": "R25C3", "COLUMN4": "R25C4" }
  ];

  @Input() element!: FieldInterface;
  @Input() columns!: { [key: string]: FieldInterface } | undefined;
  @Input() gridsterTableOptions: GridsterConfig = {
    gridType: GridType.Fixed,
    compactType: CompactType.CompactLeft,
    margin: 0,
    outerMargin: true,
    outerMarginTop: null,
    outerMarginRight: null,
    outerMarginBottom: null,
    outerMarginLeft: null,
    useTransformPositioning: true,
    mobileBreakpoint: 200,
    minCols: 60,
    maxCols: 100,
    minRows: 1,
    maxRows: 1,
    maxItemCols: 60,
    minItemCols: 1,
    maxItemRows: 100,
    minItemRows: 1,
    maxItemArea: 50000,
    minItemArea: 1,
    defaultItemCols: 1,
    defaultItemRows: 1,
    // fixedRowHeight: 'auto',
    keepFixedHeightInMobile: false,
    keepFixedWidthInMobile: false,
    scrollSensitivity: 10,
    scrollSpeed: 20,
    enableEmptyCellClick: false,
    enableEmptyCellContextMenu: true,
    enableEmptyCellDrop: true,
    enableOccupiedCellDrop: true,
    enableEmptyCellDrag: false,
    emptyCellDragMaxCols: 50,
    emptyCellDragMaxRows: 50,
    ignoreMarginInRow: false,
    draggable: {
      enabled: false,
    },
    resizable: {
      enabled: false,
      handles: {
        s: false,
        e: true,
        n: false,
        w: false,
        se: false,
        ne: false,
        sw: false,
        nw: false,
      },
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

  ngOnInit(){

    console.log('Table Init');
    this.dataSource = new MatTableDataSource<any>(this.columnData);
    if(this.columnWidth > 0)
      this.gridsterTableOptions.fixedColWidth = this.columnWidth;
    this.gridsterTableOptions.minCols = this.element.layout?.cols || 60;
    this.gridsterTableOptions.maxCols = 100;

  }

  ngOnChanges(){

    this.gridsterTableOptions.fixedColWidth = this.columnWidth;
    this.gridsterTableOptions = {
      gridType: GridType.Fixed,
      compactType: CompactType.CompactLeft,
      margin: 0,
      outerMargin: true,
      outerMarginTop: null,
      outerMarginRight: null,
      outerMarginBottom: null,
      outerMarginLeft: null,
      useTransformPositioning: true,
      mobileBreakpoint: 200,
      minCols: 60,
      maxCols: 100,
      minRows: 1,
      maxRows: 1,
      maxItemCols: 60,
      minItemCols: 1,
      maxItemRows: 100,
      minItemRows: 1,
      maxItemArea: 50000,
      minItemArea: 1,
      defaultItemCols: 1,
      defaultItemRows: 1,
      // fixedRowHeight: 'auto',
      fixedColWidth: this.columnWidth,
      keepFixedHeightInMobile: false,
      keepFixedWidthInMobile: false,
      scrollSensitivity: 10,
      scrollSpeed: 20,
      enableEmptyCellClick: false,
      enableEmptyCellContextMenu: true,
      enableEmptyCellDrop: true,
      enableOccupiedCellDrop: true,
      enableEmptyCellDrag: false,
      emptyCellDragMaxCols: 50,
      emptyCellDragMaxRows: 50,
      ignoreMarginInRow: false,
      draggable: {
        enabled: true,
      },
      resizable: {
        enabled: true,
        handles: {
          s: false,
          e: true,
          n: false,
          w: false,
          se: false,
          ne: false,
          sw: false,
          nw: false,
        },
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
    console.log("Width has been changed",this.columnWidth)
  }

}
