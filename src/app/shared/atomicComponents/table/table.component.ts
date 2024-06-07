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
import { VAL_REPRESENTATION } from 'src/app/utilities/constants/constants';
import EnumInterface from 'src/app/utilities/interfaces/common.interface';
import FieldInterface from 'src/app/utilities/interfaces/field.interface';
import ViewMapInterface from 'src/app/utilities/interfaces/viewMap.interface';
import { ToasterComponent } from '../toaster/toaster.component';
import { MatSnackBar } from '@angular/material/snack-bar';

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

  callResize = false;
  lastColumn!: FieldInterface | undefined;

  @ViewChild('header') tableHeader!: GridsterComponent;
  @ViewChild('body') tableBody!: ElementRef;

  hoverTimeout!: any;
  loading: boolean = false;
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
            this.element.fValue == undefined &&
            this.element.childs !== undefined
          ) {
            let objectKeys = Object.keys(this.element.childs);
            let fValue = [];
            for (let i = 0; i < 3; i++) {
              let obj: any = {};
              objectKeys.forEach((value: string) => {
                if (
                  this.columns !== undefined &&
                  this.columns[value] !== undefined
                ) {
                  if (this.columns[value].key == 'check') {
                    obj[value] = false;
                  } else {
                    obj[value] = '';
                  }
                }
              });
              fValue.push(obj);

              this.element.fValue = fValue;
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
        }
        this.lastColumn = undefined;
        this.setGridsterOptions();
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
  }

  ngAfterViewInit() {
    // Find the scrollable container within the GridsterComponent
    this.gridsterScrollContainer =
      this.tableHeader.el.querySelector('.gridster') || this.tableHeader.el;

    console.log(
      'Could not find the gridster scroll container.',
      this.gridsterScrollContainer
    );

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
        console.log('Item component ', itemComponent);
        // console.log("Item resize condition ", this.callResize, " Id ", itemComponent.el?.id == this.lastColumn!["_id"])
        if (
          this.callResize ||
          (this.lastColumn && itemComponent.el?.id == this.lastColumn['_id'])
        )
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
    console.log(
      'This is the new table data',

      this.magicModeEnabled
    );
    // this.autoResize();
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
    if (this.element.childs !== undefined) {
      let childKeys = Object.keys(this.element.childs);
      childKeys.forEach((key: string, index: number) => {
        if (this.element.childs !== undefined) {
          let childCols: any = this.element.childs[key]['1240'].layout?.cols;
          let childX: any = this.element.childs[key]['1240'].layout?.x;
          if (childX > maxX) {
            maxX = childX;
            maxIndex = index;
          }
          if (childX < minX) {
            minX = childX;
            minIndex = index;
          }
          cols += childCols;
          numCols++;
        }
      });
    }
    if (this.commonService.getMagicMode()) {
      if (cols < this.totalCols) {
        let distributeCols = Math.floor((this.totalCols - cols) / numCols);
        let leftOverCols = (this.totalCols - cols) % numCols;
        console.log(
          'Number of columns in table',
          this.totalCols - cols,
          Math.floor((this.totalCols - cols) / numCols),
          (this.totalCols - cols) % numCols
        );

        if (this.element.childs !== undefined) {
          let childKeys = Object.keys(this.element.childs);
          childKeys.forEach((key: string, index: number) => {
            if (this.element.childs !== undefined) {
              let screenSize = this.element.childs[key]['1240'];
              screenSize.layout.cols = screenSize.layout.cols + distributeCols;
              if (index != minIndex) {
                screenSize.layout.x = screenSize.layout.x + distributeCols;
              }
              if (index != maxIndex) {
                screenSize.layout.cols = screenSize.layout.cols + leftOverCols;
              }
              let apiInput: FieldInterface = {
                '1240': screenSize,
              };

              //! ADD OTHER PROPERTIES HERE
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
                query: [
                  ['_id', 'in', [this.element.childs[key].fieldviews_id]],
                ],
              };
              console.log('This is the data', data);
              this.loading = true;
              this.backendService.updateAPI(data).subscribe(
                (result: any) => {
                  console.log('result of auto resize', this.tableHeader.el);
                  this.loading = false;
                  this.gridsterScrollContainer =
                    this.tableHeader.el.querySelector('.gridster') ||
                    this.tableHeader.el;

                  if (!this.gridsterScrollContainer) {
                    console.error(
                      'Could not find the gridster scroll container.'
                    );
                  }
                },
                (err) => {
                  console.log('search error: ', err);
                }
              );
            }
          });
        }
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

    //! PUSH ALL PROPERTIES IN FIELD_VIEW
    // let apiChild = {
    //   theme: child['1240'].theme,
    //   layout: child['1240'].layout,
    //   valRepresentation: child['1240'].valRepresentation,
    // };

    if (this.addLeft) {
      droppedElement['1240']['layout'].x = child['1240'].layout.x;
    } else {
      droppedElement['1240']['layout'].x =
        child['1240'].layout.x + child['1240'].layout.cols - 1;
    }
    droppedElement['1240']['layout'].y = 0;
    droppedElement['1240']['layout'].rows = 1;
    droppedElement['1240']['layout'].cols = this.defaultCols;

    console.log('Dropped ELement In Table', structuredClone(droppedElement));

    if (droppedElement['action'] == 'existingField') {
      this.createFieldViews(itemComponent, droppedElement);
    } else if (droppedElement['action'] == 'create') {
      droppedElement = droppedElement['1240'];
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
    }
  }

  //This is for existing fields
  createFieldViews(itemComponent: any, item: any) {
    let fieldId: string = item['1240'].key;
    let fieldKey: string = item['1240'].field_key;

    //! CAN BE OPTIMIZED
    let fieldViews: FieldInterface = {
      valRepresentation: 0,
      label: item['1240'].label,
      '1240': {
        layout: item['1240'].layout,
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
    this.commonService.handleSelect({
      field: droppedView,
      action: 'create',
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
        const element = document.getElementById(column.key);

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
      const element = document.getElementById(column.key);
      this.renderer.setStyle(element, 'border', 'none');
    }
    dropzone.style.border = 'none';
  }

  dropFunction(event: any) {
    event.preventDefault();
    console.log('This is a drop function');
  }

  handleSelect(element: FieldInterface, event: Event) {
    event.stopPropagation();
    console.log('Element is clicked', this.magicModeEnabled);

    if (this.magicModeEnabled) {
      this.commonService.handleSelect({ field: element, action: 'edit' });
    }
  }

  onResizeChanged(item: any, element: any) {
    if (
      this.magicModeEnabled &&
      this.columns !== undefined &&
      this.columns[item] !== undefined &&
      this.columns[item].key !== 'check'
    ) {
      console.log('Item Resized', this.columns[item], element);
      let fields: FieldInterface = {};
      let fieldViews: FieldInterface = {};
      let extra = {};
      getBifurcatedDataFromField(
        flattenObj(this.columns[item]),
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
        query: [['_id', 'in', [this.columns[item].fieldviews_id]]],
      };
      console.log(
        'fieldviewsDATA Resized ',
        fieldViewData.data.view['1240'].layout
      );

      this.backendService.updateAPI(fieldViewData).subscribe(
        (fieldViewResult: any) => {
          console.log('field updated', fieldViewResult, this.columns);
          this.getLastColumn();
          console.log('field updated', fieldViewResult);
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
        this.columns !== undefined &&
        this.cloneColumns !== undefined
      ) {
        console.log('Column Changed Happened', item);
        let keys = Object.keys(this.columns);
        for (let child of keys) {
          let clone = this.cloneColumns[child];
          let og = this.columns[child];
          if (clone['1240'].layout.x != og['1240'].layout.x) {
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
              console.log('fieldviewsDATA ', fieldViewData);
              this.backendService.updateAPI(fieldViewData).subscribe(
                (fieldViewResult: any) => {
                  console.log('field updated', fieldViewResult);
                },
                (error: any) => {
                  console.log('error while updating', error);
                }
              );
            }
          }
        }
        this.callResize = true;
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

  selectedItem(element: FieldInterface) {
    console.log('Table selected', element);

    if (element.key !== undefined && this.selectedKey == '') {
      const column = document.getElementById(element.key);
      const columnBody = document.getElementById(element.key + 'data');
      this.renderer.setStyle(column, 'border-left', '1px solid #326EE9');
      this.renderer.setStyle(column, 'border-top', '1px solid #326EE9');
      this.renderer.setStyle(column, 'border-right', '1px solid #326EE9');
      this.renderer.setStyle(columnBody, 'border-left', '1px solid #326EE9');
      this.renderer.setStyle(columnBody, 'border-bottom', '1px solid #326EE9');
      this.renderer.setStyle(columnBody, 'border-right', '1px solid #326EE9');
      this.selectedKey = element.key;
    } else if (element.key !== undefined && this.selectedKey != '') {
      const column = document.getElementById(element.key);
      const columnBody = document.getElementById(element.key + 'data');
      this.renderer.setStyle(column, 'border', 'none');
      this.renderer.setStyle(columnBody, 'border', 'none');
    }
  }
}
