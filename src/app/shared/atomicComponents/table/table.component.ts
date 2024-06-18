import {
  flattenObj,
  flattenObject2,
  getBifurcatedDataFromField,
  unflattenObject,
} from './../../../utilities/helpers';
import {
  Component,
  ElementRef,
  Input,
  OnChanges,
  SimpleChanges,
  ViewChild,
  AfterViewInit,
  Renderer2,
} from '@angular/core';
import { MatTableDataSource } from '@angular/material/table';
import {
  CompactType,
  DisplayGrid,
  GridType,
  GridsterComponent,
  GridsterConfig,
} from 'angular-gridster2';
import { BackendService } from 'src/app/core/commonServices/backend.service';
import { CommonService } from 'src/app/core/commonServices/common.service';
import {
  GRID_TYPES,
  VAL_REPRESENTATION,
} from 'src/app/utilities/constants/constants';
import EnumInterface from 'src/app/utilities/interfaces/common.interface';
import FieldInterface from 'src/app/utilities/interfaces/field.interface';
import ViewMapInterface from 'src/app/utilities/interfaces/viewMap.interface';
import { ToasterComponent } from '../toaster/toaster.component';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Subscription } from 'rxjs';
import GridTypeInterface from 'src/app/utilities/interfaces/gridType.interface';

@Component({
  selector: 'app-table',
  templateUrl: './table.component.html',
  styleUrls: ['./table.component.scss'],
})
export class TableComponent implements OnChanges, AfterViewInit {
  VAL_REPRESENTATION: EnumInterface = VAL_REPRESENTATION;
  dataSource!: MatTableDataSource<any>;
  magicModeEnabled: boolean = false;
  hoveredRowIndex!: number | null;
  isGroupBy: boolean = false;
  dataType: string = 'list';
  childWidth: number = 0;
  selectedKey: string = '';
  //** These constants are for tables */
  addLeft!: boolean;
  defaultCols: number = 5;
  minCols: number = 5;
  totalCols: number = 58;
  numberOfEvents: number = -1;

  callResize = false;
  autoResizing = false;
  columnReordering = false;
  selectedSubscription!: Subscription;
  lastColumn!: FieldInterface | undefined;

  @ViewChild('header') tableHeader!: GridsterComponent;
  @ViewChild('body') tableBody!: ElementRef;

  hoverTimeout!: any;
  loading: boolean = false;
  emptyTable: boolean = false;
  selectAllCheckBox: boolean = false;
  gridsterScrollContainer: HTMLElement | null = null;
  @Input() columnWidth!: number;
  @Input() viewMap!: ViewMapInterface;
  @Input() viewMapId!: string;
  @Input() columnData!: { [key: string]: any };
  @Input() printHeader!: boolean;
  @Input() element!: FieldInterface;
  resizeClone!: FieldInterface;
  @Input() columns!: { [key: string]: FieldInterface } | undefined;
  cloneColumns!: { [key: string]: FieldInterface } | undefined;
  resizeTimeout!: ReturnType<typeof setTimeout>;
  @Input() gridsterTableHeaderOptions: GridsterConfig = {
    emptyCellDropCallback: (item: any, itemComponent: any) => {
      this.onEmptyCell(item, itemComponent);
    },
    itemChangeCallback: (item: any, itemComponent: any) => {
      this.onColumnChanged(itemComponent.el?.id, item);
    },
    itemResizeCallback: (item: any, itemComponent: any) => {
      this.onResizeChanged(item, itemComponent);
    },
    gridType: GridType.HorizontalFixed,
    compactType: CompactType.CompactLeft,
    margin: 0,
    outerMargin: true,
    outerMarginTop: null,
    outerMarginRight: null,
    outerMarginBottom: null,
    outerMarginLeft: null,
    useTransformPositioning: true,
    mobileBreakpoint: 200,
    minCols: this.totalCols,
    maxCols: 100,
    minRows: 1,
    maxRows: 1,
    maxItemCols: this.totalCols,
    minItemCols: this.minCols,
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
  @Input() gridsterTableBodyOptions: GridsterConfig = {
    gridType: GridType.HorizontalFixed,
    compactType: CompactType.CompactLeft,
    margin: 0,
    outerMargin: true,
    outerMarginTop: null,
    outerMarginRight: null,
    outerMarginBottom: null,
    outerMarginLeft: null,
    useTransformPositioning: true,
    mobileBreakpoint: 200,
    minCols: this.totalCols,
    maxCols: 100,
    minRows: 1,
    maxRows: 1,
    maxItemCols: this.totalCols,
    minItemCols: this.minCols,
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

  constructor(
    private commonService: CommonService,
    private backendService: BackendService,
    private snackBar: MatSnackBar,
    private renderer: Renderer2
  ) {}

  ngOnInit() {
    // this.element.fValue = [];
    if (
      this.element.fValue == undefined ||
      this.element.childs == undefined ||
      (this.element.fValue != undefined && this.element.fValue.length == 0)
    ) {
      this.emptyTable = true;
    } else {
      this.emptyTable = false;
    }
    this.cloneColumns = structuredClone(this.columns);
    this.lastColumn =
      this.columns![
        Object.keys(this.columns as { [key: string]: FieldInterface })[0]
      ];
    this.magicModeEnabled = this.commonService.getMagicMode();
    this.setGridsterOptions();

    this.commonService
      .getMagicModeToggle()
      .subscribe((element: { [key: string]: string | boolean }) => {
        if (typeof element['isMagicEnabled'] == 'boolean')
          this.magicModeEnabled = element['isMagicEnabled'];
        console.log('Changes on table', this.magicModeEnabled);
        if (this.magicModeEnabled) {
          if (
            (this.element.fValue == undefined &&
              this.element.childs !== undefined) ||
            this.element.fValue.length == 0
          ) {
            let fValue = [];
            for (let i = 0; i < 3; i++) {
              let obj: any = { check: false };
              fValue.push(obj);

              this.element.fValue = fValue;
            }
          }
        } else {
          if (
            this.element.childs !== undefined &&
            this.element.fValue !== undefined
          ) {
            let objectKeys = Object.keys(this.element.fValue);
            if (objectKeys.length == 1) {
              this.element.fValue = [];
              this.emptyTable = true;
            }
          }
        }
        this.element.fValue.forEach((value: any, index: number) => {
          this.element.fValue[index] = flattenObject2(value);
          // !dangerous hardcode for checkbox in table
          this.element.fValue[index]['check'] = false;
        });
        this.columnData = this.element.fValue;

        // if (this.columnData['type'] == 'list')
        // ! edit this for groupBy later
        this.dataSource = new MatTableDataSource<any>(this.element.fValue);
        this.autoResize();
        this.lastColumn = undefined;
        this.setGridsterOptions();
      });

    //used for auto resize on delete
    this.commonService.getAutoResizeTable().subscribe((emit: string) => {
      if (emit !== '') {
        console.log('event to be emitted', emit);
        if (this.element.childs !== undefined) {
          delete this.element.childs[emit];
          this.autoResize();
        }
      }
    });

    //this is to flatten the backend data like fields{desc} converts to fields.desc
    this.element.fValue.forEach((value: any, index: number) => {
      this.element.fValue[index] = flattenObject2(value);
      // !dangerous hardcode for checkbox in table
      this.element.fValue[index]['check'] = false;
    });
    this.columnData = this.element.fValue;

    // if (this.columnData['type'] == 'list')
    // ! edit this for groupBy later
    this.dataSource = new MatTableDataSource<any>(this.element.fValue);
    console.log('TABLE INIT ', this.dataSource.data);
    if (this.columnWidth > 0) {
      this.gridsterTableHeaderOptions.fixedColWidth = this.columnWidth;
      this.gridsterTableBodyOptions.fixedColWidth = this.columnWidth;
    }
    this.gridsterTableHeaderOptions.minCols = this.totalCols;
    this.gridsterTableBodyOptions.minCols = this.totalCols;
    this.gridsterTableHeaderOptions.maxCols = 100;
    this.gridsterTableBodyOptions.maxCols = 100;

    //This listener is for editing field and fieldView of selected element
    this.selectedSubscription = this.commonService
      .getSelectedElement()
      .subscribe((elementKey: GridTypeInterface) => {
        const preSelectedElement = this.commonService.getSelectedElementKey();
        console.log(
          'Selected Element',
          elementKey,
          preSelectedElement,
          this.columns
        );

        if (
          this.magicModeEnabled &&
          this.columns !== undefined &&
          elementKey.grid == GRID_TYPES[6] &&
          this.columns[elementKey.key] !== undefined
        ) {
          console.log('Inside first if');
          this.commonService.handleSelect({
            field: this.columns[elementKey.key],
            action: 'edit',
          });
          setTimeout(() => {
            this.commonService.setSelectedElementKey(elementKey);
          }, 100);
          const element = document.getElementById(elementKey.key + 'column');
          const elementBody = document.getElementById(
            elementKey.key + 'data+column'
          );
          if (element !== undefined) {
            this.renderer.setStyle(element, 'border-top', '1px solid #326EE9');
            this.renderer.setStyle(
              element,
              'border-right',
              '1px solid #326EE9'
            );
            this.renderer.setStyle(element, 'border-left', '1px solid #326EE9');
            this.renderer.setStyle(
              elementBody,
              'border-bottom',
              '1px solid #326EE9'
            );
            this.renderer.setStyle(
              elementBody,
              'border-left',
              '1px solid #326EE9'
            );
            this.renderer.setStyle(
              elementBody,
              'border-right',
              '1px solid #326EE9'
            );
          }
        }

        if (
          preSelectedElement.key !== '' &&
          preSelectedElement.grid == GRID_TYPES[6] &&
          elementKey.grid !== GRID_TYPES[6] &&
          this.columns !== undefined &&
          this.columns[elementKey.key] !== undefined
        ) {
          const element = document.getElementById(
            preSelectedElement.key + 'column'
          );
          const elementBody = document.getElementById(
            preSelectedElement.key + 'data+column'
          );
          console.log('Inside third if', element);
          if (element !== undefined && element !== null) {
            this.renderer.setStyle(element, 'border', 'none');
            this.renderer.setStyle(elementBody, 'border', 'none');
          }
        }

        if (
          preSelectedElement.key !== '' &&
          preSelectedElement.grid == GRID_TYPES[6] &&
          preSelectedElement.key !== elementKey.key &&
          this.columns !== undefined &&
          this.columns[preSelectedElement.key] !== undefined
        ) {
          const element = document.getElementById(
            preSelectedElement.key + 'column'
          );
          const elementBody = document.getElementById(
            preSelectedElement.key + 'data+column'
          );
          console.log('Inside third if', element);
          if (element !== undefined && element !== null) {
            this.renderer.setStyle(element, 'border', 'none');
            this.renderer.setStyle(elementBody, 'border', 'none');
          }
        }

        //This condition de-selects selected element when selected element if clicked
        if (
          preSelectedElement.grid == GRID_TYPES[6] &&
          preSelectedElement.grid == elementKey.grid &&
          preSelectedElement.key == elementKey.key &&
          this.columns !== undefined &&
          this.columns[preSelectedElement.key] !== undefined
        ) {
          const element = document.getElementById(
            preSelectedElement.key + 'column'
          );
          const elementBody = document.getElementById(
            preSelectedElement.key + 'data+column'
          );
          this.commonService.handleSelect({
            field: this.columns[preSelectedElement.key],
            action: 'deselect',
          });
          setTimeout(() => {
            this.commonService.setSelectedElementKey({
              key: '',
              grid: '',
            });
          }, 100);
          console.log('Inside fourth if', element);
          if (element !== undefined && element !== null) {
            this.renderer.setStyle(element, 'border', 'none');
            this.renderer.setStyle(elementBody, 'border', 'none');
          }
        }

        //These are for table
        if (
          this.magicModeEnabled &&
          this.columns !== undefined &&
          elementKey.grid == GRID_TYPES[2] &&
          this.element !== undefined
        ) {
          console.log('Inside first if');
          this.commonService.handleSelect({
            field: this.columns[elementKey.key],
            action: 'edit',
          });
          setTimeout(() => {
            this.commonService.setSelectedElementKey(elementKey);
          }, 100);
          const element = document.getElementById(elementKey.key + 'table');
          if (element !== undefined)
            this.renderer.setStyle(element, 'border', '1px solid #326EE9');
        }

        if (
          preSelectedElement.key !== '' &&
          preSelectedElement.grid == GRID_TYPES[2] &&
          elementKey.grid !== GRID_TYPES[2] &&
          this.element !== undefined
        ) {
          const element = document.getElementById(
            preSelectedElement.key + 'table'
          );
          console.log('Inside third if', element);
          if (element !== undefined && element !== null)
            this.renderer.setStyle(element, 'border', 'none');
        }
        // console.log('Before third if', preSelectedElement, this.gridsterPolicy);
        if (
          preSelectedElement.key !== '' &&
          preSelectedElement.grid == GRID_TYPES[2] &&
          preSelectedElement.key !== elementKey.key &&
          this.element !== undefined
        ) {
          const element = document.getElementById(
            preSelectedElement.key + 'table'
          );
          console.log('Inside third if', element);
          if (element !== undefined && element !== null)
            this.renderer.setStyle(element, 'border', 'none');
        }

        //This condition de-selects selected element when selected element if clicked
        if (
          preSelectedElement.grid == GRID_TYPES[2] &&
          preSelectedElement.grid == elementKey.grid &&
          preSelectedElement.key == elementKey.key &&
          this.element !== undefined
        ) {
          const element = document.getElementById(
            preSelectedElement.key + 'table'
          );
          this.commonService.handleSelect({
            field: this.element,
            action: 'deselect',
          });
          setTimeout(() => {
            this.commonService.setSelectedElementKey({
              key: '',
              grid: '',
            });
          }, 100);
          console.log('Inside fourth if', element);
          if (element !== undefined && element !== null)
            this.renderer.setStyle(element, 'border', 'none');
        }
      });
  }

  ngOnDestroy() {
    this.selectedSubscription.unsubscribe();
  }

  ngAfterViewInit() {
    // Find the scrollable container within the GridsterComponent
    if (!this.emptyTable && this.tableHeader != undefined) {
      this.gridsterScrollContainer =
        this.tableHeader.el.querySelector('.gridster') || this.tableHeader.el;
    }

    // console.log("Last column before ", this.lastColumn)
    this.getLastColumn();
    // console.log("Last column after ", this.lastColumn)
  }

  getLastColumn() {
    for (let col in this.columns) {
      if (this.lastColumn) {
        if (
          this.columns[col]['1240']['layout']['x'] >
          this.lastColumn!['1240']['layout']['x']
        ) {
          this.lastColumn = this.columns[col];
        }
      } else {
        this.lastColumn =
          this.columns![
            Object.keys(this.columns as { [key: string]: FieldInterface })[0]
          ];
      }
    }
  }

  setGridsterOptions() {
    this.gridsterTableHeaderOptions = {
      emptyCellDropCallback: (item: any, itemComponent: any) => {
        this.onEmptyCell(item, itemComponent);
      },
      itemChangeCallback: (item: any, itemComponent: any) => {
        this.onColumnChanged(itemComponent.el?.id, item);
      },
      itemResizeCallback: (item: any, itemComponent: any) => {
        // console.log('Item component ', itemComponent);
        // console.log('Item resize condition ', this.callResize);
        // if (
        //   this.callResize ||
        //   (this.lastColumn && itemComponent.el?.id == this.lastColumn['_id'])
        // ) {
        // }
        this.onResizeChanged(itemComponent.el?.id, itemComponent);
      },
      gridType: GridType.HorizontalFixed,
      compactType: CompactType.CompactLeftAndUp,
      margin: 0,
      outerMargin: true,
      outerMarginTop: null,
      outerMarginRight: null,
      outerMarginBottom: null,
      outerMarginLeft: null,
      useTransformPositioning: true,
      mobileBreakpoint: 200,
      minCols: this.totalCols,
      maxCols: this.totalCols,
      minRows: 1,
      maxRows: 1,
      maxItemCols: this.totalCols,
      minItemCols: this.minCols,
      maxItemRows: 1,
      minItemRows: 1,
      maxItemArea: 50000,
      minItemArea: 1,
      defaultItemCols: 1,
      defaultItemRows: 1,
      fixedRowHeight: 40,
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
        start: (item: any, itemComponent: any) => {
          this.OnDragStart(item, itemComponent);
        },
        stop: (item: any, itemComponent: any) => {
          this.OnDragStop(item, itemComponent);
        },
      },
      resizable: {
        enabled: this.magicModeEnabled,
        start: (item: any, itemComponent: any) => {
          this.OnResizeStart(item, itemComponent);
        },
        stop: (item: any, itemComponent: any) => {
          this.OnResizeStop();
        },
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
      swap: false,

      pushItems: true,
      disablePushOnDrag: false,
      disablePushOnResize: false,

      disableScrollVertical: true,
      disableScrollHorizontal: true,
      enableBoundaryControl: true,

      pushDirections: { north: true, east: true, south: true, west: true },
      pushResizeItems: false,
      displayGrid: DisplayGrid.Always,
      disableWindowResize: false,
      disableWarnings: false,
      scrollToNewItems: false,
    };
    this.gridsterTableBodyOptions = {
      emptyCellDropCallback: (item: any, itemComponent: any) => {
        this.onEmptyCell(item, itemComponent);
      },
      itemChangeCallback: (item: any, itemComponent: any) => {
        this.onColumnChanged(itemComponent.el?.id, item);
      },
      itemResizeCallback: (item: any, itemComponent: any) => {
        this.onResizeChanged(itemComponent.el?.id, itemComponent);
      },
      gridType: GridType.HorizontalFixed,
      compactType: CompactType.CompactLeftAndUp,
      margin: 0,
      outerMargin: true,
      outerMarginTop: null,
      outerMarginRight: null,
      outerMarginBottom: null,
      outerMarginLeft: null,
      useTransformPositioning: true,
      mobileBreakpoint: 200,
      minCols: this.totalCols,
      maxCols: 100,
      minRows: 1,
      maxRows: 1,
      maxItemCols: this.totalCols,
      minItemCols: this.minCols,
      maxItemRows: 100,
      minItemRows: 1,
      maxItemArea: 50000,
      minItemArea: 1,
      defaultItemCols: 1,
      defaultItemRows: 1,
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
      disableScrollVertical: true,
      disableScrollHorizontal: true,
      enableBoundaryControl: true,
      pushDirections: { north: true, east: true, south: true, west: true },
      pushResizeItems: false,
      displayGrid: DisplayGrid.Always,
      disableWindowResize: false,
      disableWarnings: false,
      scrollToNewItems: false,
    };
    this.cloneColumns = structuredClone(this.columns);
  }

  ngOnChanges(changes: SimpleChanges) {
    console.log('Changes on table', this.magicModeEnabled);
    this.gridsterTableHeaderOptions.fixedColWidth = this.columnWidth;
    this.gridsterTableBodyOptions.fixedColWidth = this.columnWidth;
    this.setGridsterOptions();
    if (changes['columnData']) {
      this.dataSource = new MatTableDataSource<any>(this.columnData['data']);
      this.dataType = this.columnData['type'];
    }
  }

  autoResize() {
    let cols = 0;
    let numCols = 0;
    let maxIndex = -1;
    let maxX = -1;
    let minIndex = 10000;
    let minX = 10000;
    if (this.columns !== undefined) {
      let childKeys = Object.keys(this.columns);
      childKeys.forEach((key: string, index: number) => {
        if (this.columns !== undefined) {
          let childCols: any = this.columns[key]['1240'].layout?.cols;
          let childX: any = this.columns[key]['1240'].layout?.x;
          if (childX > maxX && this.columns[key].key !== 'check') {
            maxX = childX;
            maxIndex = index;
          }
          if (childX < minX && this.columns[key].key !== 'check') {
            minX = childX;
            minIndex = index;
          }
          cols += childCols;
          numCols++;
        }
      });
    }

    console.log(
      'Table auto-resize of table',
      cols,
      this.totalCols,
      structuredClone(this.columns),
      numCols
    );

    if (cols < this.totalCols) {
      let distributeCols = Math.floor((this.totalCols - cols) / (numCols - 1));
      let leftOverCols = (this.totalCols - cols) % (numCols - 1);
      console.log('Number of columns in table', distributeCols, leftOverCols);

      if (this.columns !== undefined) {
        let childKeys = Object.keys(this.columns);
        childKeys.forEach((key: string, index: number) => {
          if (this.columns !== undefined && this.columns[key].key !== 'check') {
            let screenSize = this.columns[key]['1240'];
            screenSize.layout.cols = screenSize.layout.cols + distributeCols;
            if (index != minIndex) {
              console.log(
                'This is minIndex',
                structuredClone(this.columns[key])
              );
              screenSize.layout.x = screenSize.layout.x + distributeCols;
            }
            if (index == maxIndex) {
              screenSize.layout.cols = screenSize.layout.cols + leftOverCols;
            }
            let minIndexSpan =
              this.columns[childKeys[minIndex]]['1240'].layout.x +
              this.columns[childKeys[minIndex]]['1240'].layout.cols +
              distributeCols;
            //this if is to double the x of all components to the right of minIndex+1
            if (screenSize.layout.x > minIndexSpan) {
              console.log('This is minIndex+1', structuredClone(screenSize));
              screenSize.layout.x = screenSize.layout.x + distributeCols;
            }
            let apiInput: FieldInterface = {
              '1240': screenSize,
            };

            //! ADD OTHER PROPERTIES HERE
            if (this.columns[key].cta !== undefined) {
              apiInput['cta'] = this.columns[key].cta;
            }
            if (this.columns[key].affected !== undefined) {
              apiInput['affected'] = this.columns[key].affected;
            }
            const data = {
              orgs_id: '00000002',
              departments_id: '00000001',
              users_id: '00000001',
              roles_id: '00000001',
              data: {
                view: apiInput,
              },
              source: 'fieldviews',
              query: [['_id', 'in', [this.columns[key].fieldviews_id]]],
            };
            console.log(
              'This is the data',
              data.data.view[1240].layout,
              data.query[0][2]
            );
            this.loading = true;
            console.log('AUTO REIZE $FIELDVIEW ', data);
            this.backendService.updateAPI(data).subscribe(
              (result: any) => {
                this.loading = false;
                if (this.tableHeader != undefined) {
                  this.gridsterScrollContainer =
                    this.tableHeader.el.querySelector('.gridster') ||
                    this.tableHeader.el;
                }

                if (!this.gridsterScrollContainer) {
                  console.error(
                    'Could not find the gridster scroll container.'
                  );
                }
                this.autoResizing = true;
              },
              (err) => {
                console.log('search error: ', err);
              }
            );
            setTimeout(() => {
              this.autoResizing = false;
              this.setGridsterOptions();
            }, 1000);
          }
        });
      }
    }
  }

  callCta(column: FieldInterface, row: any, index: number, event?: Event) {
    if (event != undefined) event.stopPropagation();
    const magicModeEnabled = this.commonService.getMagicMode();
    const editMode = this.commonService.getEditMode();

    if (!editMode) {
      console.log('Table Clicked', column, row);
      let cta = column.cta;

      //this cta routes
      if (cta !== undefined && column.key !== 'check') {
        column.label = row['_id'];
        cta['click'].detail.url = row['_id'];
        cta['click'].detail.data.params.resourceId = row['_id'];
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
          if (
            this.selectAllCheckBox &&
            this.element.fValue[index]['check'] == false
          ) {
            this.selectAllCheckBox = false;
          }
          // check if all true
          let allTrue = true;
          this.element.fValue.forEach((value: any, ind: number) => {
            if (!this.element.fValue[ind]['check']) {
              allTrue = false;
            }
          });
          if (allTrue) {
            this.selectAllCheckBox = true;
          }
        }
        this.dataSource = new MatTableDataSource<any>(this.element.fValue);
      }
    }
  }

  onEmptyCell(item: any, itemComponent: any) {
    console.log('CHILDS BEFORE DROP ', structuredClone(this.element.childs));
    let droppedElement = JSON.parse(
      item.dataTransfer.getData('application/json')
    );

    let x = itemComponent.x;
    let child: FieldInterface = {};
    console.log('Dropped inside', itemComponent, droppedElement);

    // This gets the child on which we have dropped
    let occupiedCols = 0;
    const keysInPolicy = Object.keys(this.element.childs as Object);

    // This resets the drag when we drop. The elements falls back into their space
    if (this.element.childs !== undefined) {
      let childKeys = Object.keys(this.element.childs);
      childKeys.forEach((key: string) => {
        if (this.element.childs !== undefined) {
          let childCols: any = this.element.childs[key]['1240'].layout?.cols;
          let childX: any = this.element.childs[key]['1240'].layout?.x;
          occupiedCols += childCols;
          let colSpan = childCols + childX;

          if (x > childX && x < colSpan) {
            child = this.element.childs[key];
          }
        }
      });
    }
    droppedElement['layout'] = {
      x: 0,
      y: 0,
      cols: 1,
      rows: 2,
    };
    console.log('child ', child);
    //! PUSH ALL PROPERTIES IN FIELD_VIEW
    // let apiChild = {
    //   theme: child['1240'].theme,
    //   layout: child['1240'].layout,
    //   valRepresentation: child['1240'].valRepresentation,
    // };

    if (this.addLeft) {
      droppedElement['layout'].x = child['1240'].layout.x;
    } else {
      droppedElement['layout'].x =
        child['1240'].layout.x + child['1240'].layout.cols;
    }
    console.log('DROPPED ELEMENT ', droppedElement);
    droppedElement['layout'].y = 0;
    droppedElement['layout'].rows = 1;
    droppedElement['layout'].cols = this.defaultCols;

    console.log('Dropped ELement In Table', structuredClone(droppedElement));

    if (droppedElement['action'] == 'create') {
      // droppedElement = droppedElement['1240'];
      let fieldViews = droppedElement.data[1];
      let fields = droppedElement.data[0];

      // !SCREEN SIZE HARDCODED
      if (this.addLeft) {
        fieldViews['1240']['layout'].x = child['1240'].layout.x;
      } else {
        fieldViews['1240']['layout'].x =
          child['1240'].layout.x + child['1240'].layout.cols - 1;
      }
      fieldViews['1240']['layout'].y = 0;
      fieldViews['1240']['layout'].rows = 1;
      fieldViews['1240']['layout'].cols = this.defaultCols;

      this.createFields(fields, fieldViews);
    } else if (
      droppedElement['action'] == 'existingField' &&
      !keysInPolicy.includes(droppedElement.key)
    ) {
      this.createFieldViews(itemComponent, droppedElement);
    } else {
      this.throwError('Cannot add same field twice');
    }
  }
  throwError(message: string) {
    this.snackBar.openFromComponent(ToasterComponent, {
      duration: 5000,
      horizontalPosition: 'start',
      verticalPosition: 'bottom',
      data: {
        isError: true,
        title: message,
      },
    });
  }

  //This is for existing fields
  createFieldViews(itemComponent: any, item: any) {
    console.log('CREATING FIELD VIEWS', item);
    let fieldId: string = item._id;
    let fieldKey: string = item.key;

    //! CAN BE OPTIMIZED
    let fieldViews: FieldInterface = {
      valRepresentation: 0,
      label: item.label,
      '1240': {
        layout: item.layout,
        theme: {
          'font-size': '12px !important',
          'font-weight': '400',
          color: '#5B6885',
          cursor: 'pointer',
        },
      },
    };

    const data = {
      orgs_id: '00000001',
      departments_id: '00000002',
      users_id: '00000001',
      roles_id: '00000001',
      data: {
        name: fieldId,
        fields_id: fieldId,
        view: fieldViews,
      },
      source: 'fieldviews',
    };

    console.log('FIELD VIEW NEW', data);
    this.backendService.write(data).subscribe(
      (result: any) => {
        console.log('result of fieldViews', result);
        let fieldviews_id = result.savedData._id;
        let viewMapObj: any = {
          key: fieldKey,
          fieldviews_id: result.savedData._id,
        };

        this.updateViewMap(fieldId, fieldKey, fieldviews_id, fieldViews);
      },
      (err) => {
        console.log('search error: ', err);
      }
    );
  }

  updateViewMap(
    fieldId: string,
    fieldKey: string,
    fieldviews_id: string,
    fieldViews: any
  ) {
    console.log('updateViewMap ', fieldId, fieldKey, fieldviews_id, fieldViews);
    //handle a case in if where the obj goes inside child
    let insertObj = {
      fieldviews_id: fieldviews_id,
      key: fieldKey,
    };

    //! DANGEROUS HARDCODED FOR LIST VIEW TABLE
    let bodyKeys = Object.keys(this.viewMap.body);
    if (
      this.viewMap.body[bodyKeys[0]].childs !== undefined &&
      fieldId !== undefined
    ) {
      let child: any = this.viewMap.body[bodyKeys[0]].childs;
      child[fieldId] = insertObj;
    }
    console.log('This is the viewMap', this.viewMap, bodyKeys[0]);
    const data = {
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
    this.backendService.updateAPI(data).subscribe(
      (result: any) => {
        this.updateCorrespondingFieldView(
          fieldviews_id,
          fieldKey,
          fieldViews,
          fieldId
        );
      },
      (err) => {
        console.log('search error: ', err);
      }
    );
    this.callResize = false;
  }

  updateCorrespondingFieldView(
    fieldviews_id: string,
    fieldKey: string,
    fieldViews: any,
    fieldId: string
  ) {
    console.log(
      'console log update corresponding field view',
      fieldviews_id,
      fieldKey,
      fieldViews,
      fieldId
    );
    if (this.element.childs !== undefined) {
      let childKeys = Object.keys(this.element.childs);
      childKeys.forEach((key: string) => {
        if (this.element.childs !== undefined) {
          let childCols: any = this.element.childs[key]['1240'].layout?.cols;
          let childX: any = this.element.childs[key]['1240'].layout?.x;
          console.log(
            'Child Found',
            childX,
            this.element.childs[key],
            fieldViews['1240'].layout.x
          );
          if (childX >= fieldViews['1240'].layout.x) {
            let screenSize = this.element.childs[key]['1240'];
            screenSize.layout.x = screenSize.layout.x + this.defaultCols;
            let apiInput: FieldInterface = {
              '1240': screenSize,
            };
            if (this.element.childs[key].cta !== undefined) {
              apiInput['cta'] = this.element.childs[key].cta;
            }
            if (this.element.childs[key].affected !== undefined) {
              apiInput['affected'] = this.element.childs[key].affected;
            }
            const data = {
              orgs_id: '00000002',
              departments_id: '00000001',
              users_id: '00000001',
              roles_id: '00000001',
              data: {
                view: apiInput,
              },
              source: 'fieldviews',
              query: [['_id', 'in', [this.element.childs[key].fieldviews_id]]],
            };
            this.backendService.updateAPI(data).subscribe(
              (result: any) => {
                console.log('result of update viewMap', result);
              },
              (err) => {
                console.log('search error: ', err);
              }
            );
          }
        }
      });
    }
    let projection = this.commonService.getFieldProjection();
    let fieldView = this.commonService.getFieldViewsId();

    projection['deviceListTable'][fieldKey] = 1;
    fieldView.push(fieldviews_id);
    this.commonService.setFieldProjection(projection);
    this.commonService.setFieldViewsId(fieldView);

    this.commonService.changePage(0);
    let droppedView = fieldViews['1240'];

    droppedView['fieldviews_id'] = fieldviews_id;
    droppedView['_id'] = fieldId;
    droppedView['isTable'] = 'true';
    this.commonService.handleSelect({
      field: droppedView,
      action: 'existingField',
      // action: 'create',
    });
  }

  createFields(fields: FieldInterface, fieldViews: FieldInterface) {
    const data = {
      orgs_id: '00000002',
      departments_id: '00000001',
      users_id: '00000001',
      roles_id: '00000001',
      data: fields,
      viewMapId: this.viewMapId,
      source: 'fields',
    };

    this.backendService.write(data).subscribe(
      (result: any) => {
        console.log('result of fields', result);
        this.createNewFieldViews(fieldViews, result.savedData);
      },
      (err) => {
        console.log('search error: ', err);
      }
    );
  }

  // This creates field views on drag and drop of new fields
  createNewFieldViews(fieldViews: FieldInterface, field: FieldInterface) {
    let fieldId: string = field._id || '';
    let fieldKey: string = field.key || '';

    const data = {
      orgs_id: '00000001',
      departments_id: '00000002',
      users_id: '00000001',
      roles_id: '00000001',
      data: {
        name: fieldId,
        fields_id: fieldId,
        view: fieldViews,
      },
      source: 'fieldviews',
    };
    console.log('$FIELDVIEW createNew ', data);
    this.backendService.write(data).subscribe(
      (result: any) => {
        console.log('result of fieldViews', result);
        let viewMapObj: any = {
          key: fieldKey,
          fieldviews_id: result.savedData._id,
        };
        this.updateViewMap(fieldId, fieldKey, result.savedData._id, fieldViews);
        // this.insertInViewMap(viewMapObj, field, result.savedData);
      },
      (err) => {
        console.log('search error: ', err);
      }
    );
  }

  currentTarget!: HTMLElement;
  hoverFunction(event: Event, column: FieldInterface) {
    var dropzone = event.currentTarget as HTMLElement;
    clearTimeout(this.resizeTimeout);
    this.resizeTimeout = setTimeout(() => {
      if (
        dropzone !== null &&
        dropzone !== undefined &&
        column.key !== undefined
      ) {
        this.currentTarget = dropzone;
        const element = document.getElementById(column.key + 'data+column');

        // Typecast event to MouseEvent to access clientX
        var mouseEvent = event as MouseEvent;
        // Calculate the position of the mouse relative to the width of the currentTarget element
        var mouseX = mouseEvent.clientX - dropzone.getBoundingClientRect().left;
        var width = dropzone.offsetWidth;
        // Calculate the percentage of the width the mouse is positioned at
        var percentage = (mouseX / width) * 100;
        // Apply left border if the mouse is in the first 50% of the width, otherwise apply right border
        if (percentage <= 50) {
          dropzone.style.borderLeft = '2px solid #326EE9';
          dropzone.style.borderRight = 'none';

          this.renderer.setStyle(element, 'border-left', '2px solid #326EE9');
          this.renderer.setStyle(element, 'border-right', 'none');

          this.addLeft = true;
        } else {
          dropzone.style.borderRight = '2px solid #326EE9';
          dropzone.style.borderLeft = 'none';
          this.renderer.setStyle(element, 'border-right', '2px solid #326EE9');
          this.renderer.setStyle(element, 'border-left', 'none');

          this.addLeft = false;
        }
      }
    }, 50);
  }

  onDragLeave(event: Event, column: FieldInterface) {
    const dropzone = event.currentTarget as HTMLElement;
    if (column.key !== undefined) {
      const element = document.getElementById(column.key + 'data+column');
      this.renderer.setStyle(element, 'border', 'none');
    }
    dropzone.style.border = 'none';
  }

  dropFunction(event: any) {
    // event.preventDefault();
    console.log('This is a drop function');
  }

  handleSelect(element: FieldInterface, event: Event) {
    event.stopPropagation();
    console.log('Element is clicked', this.magicModeEnabled);

    if (this.magicModeEnabled) {
      element['isTable'] = 'true';
      this.commonService.handleSelect({ field: element, action: 'edit' });
    }
  }

  onResizeChanged(item: any, element: any) {
    let itemKey = item.substring(0, 8);
    console.log(
      'Resize called',
      this.magicModeEnabled,
      this.autoResizing,
      this.callResize,
      itemKey,
      this.magicModeEnabled &&
        !this.autoResizing &&
        this.callResize &&
        this.columns !== undefined &&
        this.columns[itemKey] !== undefined &&
        this.columns[itemKey].key !== 'check'
    );
    if (
      this.magicModeEnabled &&
      !this.autoResizing &&
      this.callResize &&
      this.columns !== undefined &&
      this.columns[itemKey] !== undefined &&
      this.columns[itemKey].key !== 'check'
    ) {
      console.log('Item Resized', this.columns[itemKey], element);
      let fields: FieldInterface = {};
      let fieldViews: FieldInterface = {};
      let extra = {};
      getBifurcatedDataFromField(
        flattenObj(this.columns[itemKey]),
        fields,
        fieldViews,
        extra
      );

      fields = unflattenObject(fields);
      fieldViews = unflattenObject(fieldViews);
      extra = unflattenObject(extra);

      //! SCREEN SIZE HARDCODE
      fieldViews['1240'].layout = element['$item'];
      const fieldViewData = {
        orgs_id: '00000002',
        departments_id: '00000001',
        users_id: '00000001',
        roles_id: '00000001',
        data: { view: { ...fieldViews } },
        source: 'fieldviews',
        // "viewMapId": "00000001",
        query: [['_id', 'in', [this.columns[itemKey].fieldviews_id]]],
      };
      console.log(
        'fieldviewsDATA Resized ',
        fieldViewData.data.view['1240'].layout
      );
      console.log('$FIELDVIEW onresize ', fieldViewData);

      this.backendService.updateAPI(fieldViewData).subscribe(
        (fieldViewResult: any) => {
          console.log('field updated', fieldViewResult, this.columns);
          //This is for autoResize, we calculate the number of events that might trigger
          let events = 0;
          if (this.element.childs !== undefined) {
            let keys = Object.keys(this.element.childs);
            keys.forEach((key: string) => {
              if (
                this.element.childs !== undefined &&
                this.element.childs[key]['1240'].layout !== undefined
              ) {
                if (
                  this.element.childs[key]['1240'].layout.x >
                  fieldViewData.data.view['1240'].layout.x
                ) {
                  events++;
                }
              }
            });
          }
          this.numberOfEvents = events;
          if (events == 0) {
            this.numberOfEvents = -1;
            this.autoResize();
          }
          console.log('Number of events to execute', this.numberOfEvents);
          this.getLastColumn();
          console.log('field updated', fieldViewResult);
          this.cloneColumns = structuredClone(this.columns);
        },
        (error: any) => {
          console.log('error while updating', error);
        }
      );
    }
  }

  onColumnChanged(item: any, element: any) {
    clearTimeout(this.resizeTimeout);
    this.resizeTimeout = setTimeout(() => {
      if (
        this.magicModeEnabled &&
        !this.autoResizing &&
        this.columns !== undefined &&
        this.cloneColumns !== undefined
      ) {
        console.log('Column Changed Happened', item);
        let keys = Object.keys(this.columns);
        for (let child of keys) {
          let clone = this.cloneColumns[child];
          let og = this.columns[child];
          if (
            clone['1240'].layout.x != og['1240'].layout.x &&
            og['1240'].key != 'check'
          ) {
            console.log('There is a change in', og);
            if (this.magicModeEnabled) {
              let fields: FieldInterface = {};
              let fieldViews: FieldInterface = {};
              let extra = {};
              getBifurcatedDataFromField(
                flattenObj(og),
                fields,
                fieldViews,
                extra
              );
              fields = unflattenObject(fields);
              fieldViews = unflattenObject(fieldViews);
              extra = unflattenObject(extra);

              const fieldViewData = {
                orgs_id: '00000002',
                departments_id: '00000001',
                users_id: '00000001',
                roles_id: '00000001',
                data: { view: { ...fieldViews } },
                source: 'fieldviews',
                // "viewMapId": "00000001",
                query: [['_id', 'in', [og.fieldviews_id]]],
              };
              console.log('$FIELDVIEW onCOlumnCHanged ', fieldViewData);
              console.log('fieldviewsDATA ', fieldViewData);
              this.backendService.updateAPI(fieldViewData).subscribe(
                (fieldViewResult: any) => {
                  console.log(
                    'field updated',
                    fieldViewResult,
                    structuredClone(this.numberOfEvents)
                  );
                  if (this.numberOfEvents > 0) {
                    this.numberOfEvents -= 1;
                  }
                  if (this.numberOfEvents == 0) {
                    console.log('You can call autoResize now');
                    this.numberOfEvents = -1;
                    this.autoResize();
                  }
                },
                (error: any) => {
                  console.log('error while updating', error);
                }
              );
            }
          }
        }
        this.cloneColumns = structuredClone(this.columns);
        this.getLastColumn();

        console.log('Updated and new copy', this.cloneColumns, this.columns);
      }
    }, 20);
    console.log('Item changed', item, element);
  }

  onScroll(event: Event) {
    const targetDiv = event.target as HTMLElement;

    if (this.gridsterScrollContainer) {
      // Set the Gridster's scroll position to match the div2's scroll position
      // this.gridsterScrollContainer.scrollTop = targetDiv.scrollTop;
      this.gridsterScrollContainer.scrollLeft = targetDiv.scrollLeft;
    }
  }

  // selectedItem(element: FieldInterface) {
  //   console.log('This is the element', element, this.selectedKey);
  //   if (this.element.childs !== undefined && this.selectedKey !== '') {
  //     let keys = Object.keys(this.element.childs);
  //     keys.forEach((child: string) => {
  //       if (
  //         this.element.childs !== undefined &&
  //         this.element.childs[child] !== undefined
  //       ) {
  //         if (this.element.childs[child].key !== element.key) {
  //           const column = document.getElementById(child || '');
  //           const columnBody = document.getElementById(child + 'data');
  //           if (column !== null && columnBody !== null) {
  //             this.renderer.setStyle(column, 'border', 'none');
  //             this.renderer.setStyle(columnBody, 'border', 'none');
  //           }
  //         }
  //       }
  //     });
  //   }

  //   if (this.element.key !== undefined) {
  //     const column = document.getElementById(this.element.key);
  //     if (column !== null) this.renderer.setStyle(column, 'border', 'none');
  //   }

  //   if (element.key !== undefined) {
  //     if (element.key == this.selectedKey) {
  //       const column = document.getElementById(element.key);
  //       if (column !== null) this.renderer.setStyle(column, 'border', 'none');
  //       const columnBody = document.getElementById(element.key + 'data');
  //       if (columnBody !== null)
  //         this.renderer.setStyle(columnBody, 'border', 'none');
  //       this.selectedKey = '';
  //     } else {
  //       const column = document.getElementById(element.key);
  //       const columnBody = document.getElementById(element.key + 'data');
  //       this.renderer.setStyle(column, 'border-left', '1px solid #326EE9');
  //       this.renderer.setStyle(column, 'border-top', '1px solid #326EE9');
  //       this.renderer.setStyle(column, 'border-right', '1px solid #326EE9');
  //       this.commonService.handleSelect({
  //         field: element.value,
  //         action: 'edit',
  //       });
  //       if (element.key == this.element.key)
  //         this.renderer.setStyle(column, 'border-bottom', '1px solid #326EE9');
  //       if (columnBody !== null) {
  //         this.renderer.setStyle(
  //           columnBody,
  //           'border-left',
  //           '1px solid #326EE9'
  //         );
  //         this.renderer.setStyle(
  //           columnBody,
  //           'border-bottom',
  //           '1px solid #326EE9'
  //         );
  //         this.renderer.setStyle(
  //           columnBody,
  //           'border-right',
  //           '1px solid #326EE9'
  //         );
  //       }
  //       this.selectedKey = element.key;
  //     }
  //   }
  // }

  openTableProperties(element: FieldInterface) {
    if (this.magicModeEnabled) {
      element['isTable'] = 'true';
      this.commonService.handleSelect({ field: element, action: 'edit' });
    }
  }

  OnResizeStart(item: any, itemComponent: any) {
    console.log('Resize has started genuinely', item, itemComponent.el?.id);
    this.callResize = true;
  }

  OnResizeStop() {
    console.log('Resize has started genuinely');
    // this.callResize = false;
  }

  OnDragStart(item: any, itemComponent: any) {
    // console.log('Drag has started genuinely', item, itemComponent.el?.id);
    let key = itemComponent.el?.id;
    const column = document.getElementById(key + 'column');
    this.columnReordering = true;
    if (column) {
      this.renderer.setStyle(column, 'z-index', '2');
      this.renderer.setStyle(column, 'border', '1px solid #326EE9');
    }
  }

  OnDragStop(item: any, itemComponent: any) {
    // console.log('Drag has started genuinely', item, itemComponent.el?.id);
    let key = itemComponent.el?.id;
    this.columnReordering = false;
    const column = document.getElementById(key + 'column');
    if (column) {
      this.renderer.setStyle(column, 'z-index', '1');
      this.renderer.setStyle(column, 'border', 'none');
    }
  }

  OnMouseOver(element: FieldInterface) {
    clearTimeout(this.resizeTimeout);
    this.resizeTimeout = setTimeout(() => {
      if (
        element.key !== undefined &&
        this.selectedKey == '' &&
        this.magicModeEnabled &&
        !this.columnReordering
      ) {
        const column = document.getElementById(element.key + 'column');
        if (column !== null)
          this.renderer.setStyle(column, 'border-right', '1px solid #326EE9');
      }
    }, 50);
  }

  OnMouseLeave(element: FieldInterface) {
    if (
      element.key !== undefined &&
      this.selectedKey == '' &&
      this.magicModeEnabled &&
      !this.columnReordering
    ) {
      const column = document.getElementById(element.key + 'column');
      if (column !== null) this.renderer.setStyle(column, 'border', 'none');
    }
  }

  selectItem(item: string, event: any) {
    event.stopPropagation();

    if (this.magicModeEnabled) {
      if (item !== undefined)
        this.commonService.setSelectedElement({
          key: item,
          grid: GRID_TYPES[6],
        });
    }
  }

  selectItemTable(item: string, event: any) {
    event.stopPropagation();

    if (this.magicModeEnabled) {
      if (item !== undefined)
        this.commonService.setSelectedElement({
          key: item,
          grid: GRID_TYPES[2],
        });
    }
  }
}
