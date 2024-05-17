import { flattenObject2 } from './../../../utilities/helpers';
import { Component, Input, OnChanges, SimpleChanges } from '@angular/core';
import { MatTableDataSource } from '@angular/material/table';
import {
  CompactType,
  DisplayGrid,
  GridType,
  GridsterConfig,
} from 'angular-gridster2';
import { CommonService } from 'src/app/core/commonServices/common.service';
import { VAL_REPRESENTATION } from 'src/app/utilities/constants/constants';
import EnumInterface from 'src/app/utilities/interfaces/common.interface';
import FieldInterface from 'src/app/utilities/interfaces/field.interface';

@Component({
  selector: 'app-table',
  templateUrl: './table.component.html',
  styleUrls: ['./table.component.scss'],
})
export class TableComponent implements OnChanges {
  VAL_REPRESENTATION: EnumInterface = VAL_REPRESENTATION;
  dataSource!: MatTableDataSource<any>;
  magicModeEnabled: boolean = false;
  hoveredRowIndex!: number | null;
  isGroupBy: boolean = false;
  dataType: string = 'list';
  childWidth: number = 0;

  selectAllCheckBox: boolean = false;

  @Input() columnWidth!: number;

  @Input() columnData!: { [key: string]: any };
  @Input() printHeader!: boolean;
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
    minCols: 30,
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

  constructor(private commonService: CommonService) {}
  ngOnInit() {
    this.commonService.getMagicModeToggle().subscribe((element: boolean) => {
      this.magicModeEnabled = element;
    });

    //this is to flatten the backend data like fields{desc} converts to fields.desc
    this.element.fValue.forEach((value: any, index: number) => {
      this.element.fValue[index] = flattenObject2(value);
      // !dangerous hardcode for checkbox in table
      this.element.fValue[index]['check'] = false;
    });
    this.columnData = this.element.fValue;
    console.log('TABLE INIT ', this.columnData);

    // if (this.columnData['type'] == 'list')
    // ! edit this for groupBy later
    this.dataSource = new MatTableDataSource<any>(this.element.fValue);
    console.log('TABLE INIT ', this.dataSource.data);
    if (this.columnWidth > 0)
      this.gridsterTableOptions.fixedColWidth = this.columnWidth;
    this.gridsterTableOptions.minCols = this.element.layout?.cols || 60;
    this.gridsterTableOptions.maxCols = 100;
    console.log('Table Init', this.columnData, this.columns, this.columnWidth);
  }

  ngOnChanges(changes: SimpleChanges) {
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
      minCols: 30,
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
        enabled: this.magicModeEnabled,
      },
      resizable: {
        enabled: this.magicModeEnabled,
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
    console.log(
      'This is the new table data',
      this.columnData,
      changes,
      this.columnWidth,
      this.element
    );
    let cols = 0;
    if (this.element.childs !== undefined) {
      let childKeys = Object.keys(this.element.childs);
      childKeys.forEach((key: string) => {
        if (this.element.childs !== undefined) {
          let childCols: any = this.element.childs[key].layout?.cols;
          cols += childCols;
        }
      });
    }
    this.childWidth = cols * this.columnWidth;
    if (changes['columnData']) {
      this.dataSource = new MatTableDataSource<any>(this.columnData['data']);
      this.dataType = this.columnData['type'];
    }
  }

  callCta(column: FieldInterface, row: any, index: number) {
    console.log('Table Clicked', column, row);
    let cta = column.cta;

    //this cta routes
    if (cta !== undefined && column.key !== 'check') {
      column.label = row['_id'];
      cta['click'].detail.url = row['_id'];
      this.commonService.callCta(column);
    }

    // !dangerous hardcode for checkbox

    if (cta !== undefined && column.key === 'check') {
      if (index == -1) {
        this.selectAllCheckBox = !this.selectAllCheckBox;
        this.element.fValue.forEach((value: any, index: number) => {
          this.element.fValue[index]['check'] = this.selectAllCheckBox;
        });
      } else {
        this.element.fValue[index]['check'] =
          !this.element.fValue[index]['check'];
      }
      this.dataSource = new MatTableDataSource<any>(this.element.fValue);
    }
  }
}
