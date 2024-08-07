import {
  flattenObj,
  flattenObject2,
  getBifurcatedDataFromField,
  removeFromViewMap,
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
  NgZone,
  HostListener,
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
  NEW_COMPONENT_DATA,
  NEW_FIELDS_DATA,
  VAL_REPRESENTATION,
} from 'src/app/utilities/constants/constants';
import { EnumInterface } from 'src/app/utilities/interfaces/common.interface';
import FieldInterface from 'src/app/utilities/interfaces/field.interface';
import ViewMapInterface from 'src/app/utilities/interfaces/viewMap.interface';
import { ToasterComponent } from '../toaster/toaster.component';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Subject, Subscription, debounceTime, every } from 'rxjs';
import GridTypeInterface from 'src/app/utilities/interfaces/gridType.interface';
import {
  GridStack,
  GridStackNode,
  GridStackOptions,
  GridHTMLElement,
  GridItemHTMLElement,
  GridStackWidget,
} from 'gridstack';
import { KeyValue } from '@angular/common';
import { ActivatedRoute } from '@angular/router';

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
  totalCols: number = 60;
  numberOfEvents: number = -1;
  minWidthOfTable: number = 5;
  maxWidthOfTable: number = 30;

  callResize = false;
  autoResizing = false;
  columnReordering = false;
  selectedSubscription!: Subscription;
  widgetDragStartSubscription!: Subscription;
  widgetDragStopSubscription!: Subscription;
  autoResizeSubscription!: Subscription;
  widgetDeletedSubscription!: Subscription;
  magicModeToggleSubscription!: Subscription;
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
  @Input() sfgData!: any;
  @Input() gridKey!: string;
  showHiddenElements: boolean = false;
  resizeClone!: FieldInterface;
  @Input() columns: { [key: string]: FieldInterface } = {};
  cloneColumns!: { [key: string]: FieldInterface } | undefined;
  checkKey: string = '00000122';
  resizeTimeout!: ReturnType<typeof setTimeout>;
  selectIcon!: FieldInterface;
  hamburgerItems!: { [key: string]: FieldInterface };
  hamburger = {
    key: 'hamburger' + '123',
    fValue: 'hamburger',
  };
  moveIcon = {
    key: 'moveIcon' + '123',
    fValue: 'move',
    theme: {
      height: '16px',
    },
  };
  collection!: string;
  droppedOnElement!: any;
  //!EXP
  private mouseOverSubject = new Subject<{ event: MouseEvent; element: any }>();
  private dragOverSubject = new Subject<{ event: MouseEvent; element: any }>();
  private dragLeaveSubject = new Subject<{ event: MouseEvent; element: any }>();
  private mouseLeaveSubject = new Subject<{
    event: MouseEvent;
    element: any;
  }>();

  constructor(
    private commonService: CommonService,
    private backendService: BackendService,
    private snackBar: MatSnackBar,
    private renderer: Renderer2,
    private activatedRoute: ActivatedRoute,
  ) {}

  dynamicallyAddedStyle!: any;
  viewPortColumns: number = 60;
  totalColumnsInTable: number = 0;
  cellWidth: number = 10;
  maxColumnsInTable: number = 100;
  totalUpdateCallsAfterDrop: number = 0;
  droppedFieldKey: string = '';
  droppedFieldViewId: string = '';
  fieldDropped: boolean = false;
  fieldDroppedCompleted: boolean = false;
  originalWidthBeforeStart: number = 0;

  intervalId: any;
  timeoutId: any;
  conditionMet: boolean = false;
  changedItems: any = {};
  resizedItems: any = {};
  gridInitialized: boolean = false;

  tableFieldDragStop: boolean = false;
  tableFieldResizeStop: boolean = false;
  tableFieldDelete: boolean = false;
  emptyColumnsInTable: number = 2;

  previousStateOfGridHashMapForResize: any = [];
  sortedPreviousStateOfGridHashMapForResize: any = [];
  listeningGridEvents: boolean = false;
  grid!: GridStack;
  gridHam!: GridStack;
  rowOptions: GridStackOptions = {
    animate: false,
    handle: '.drag',
    disableDrag: false,
    disableResize: false,
    cellHeight: '2000px',
    margin: 0,
    float: true,
    acceptWidgets: true,
    draggable: {
      handle: '.drag',
      scroll: true,
    },
    resizable: {
      handles: 'e',
    },
  };
  private eventHandlers = new Map<
    HTMLElement,
    { mouseover: any; mouseleave: any }
  >();

  compareFn(a: KeyValue<string, any>, b: KeyValue<string, any>): number {
    return a.value[1240].layout.x - b.value[1240].layout.x;
  }

  private initializeGridStack(toggle?: boolean): void {
    let element = document.getElementById(
      this.element._id + this.gridKey + 'table',
    );

    console.log('element', element, this.element._id + this.gridKey + 'table');

    let emptySpace = document.getElementById('emptyTableSpace');
    let emptyColumn = document.getElementById('emptyColumn');

    if (!this.magicModeEnabled && toggle) {
      this.updateX(this.checkKey, -this.emptyColumnsInTable, 'magic');
    }

    if (element) {
      if (this.grid) {
        this.grid.destroy(false); // Destroy the existing GridStack instance to reinitialize
      }
      console.log('Initialising gridstack', this.dataSource.data.length);
      let height = this.dataSource.data.length * 32 + 32;

      //Minus 6 because the vertical scroll is of that width
      let width = element.offsetWidth - 6;

      console.log('Table Width', width);

      this.totalColumnsInTable = 0;
      let columnKeys = Object.keys(this.columns || {});
      if (columnKeys.length > 0 && this.columns !== undefined) {
        //Calculate total number of columns occupied by the table
        columnKeys.forEach((key: string) => {
          if (this.columns !== undefined) {
            let column = this.columns[key];
            this.totalColumnsInTable += column['1240']?.layout.cols;
          }
        });

        if (this.totalColumnsInTable < 60) {
          this.totalColumnsInTable = 60;
        }
        // this.totalColumnsInTable = 100;
        let widthScroll = Math.ceil(
          ((this.magicModeEnabled
            ? this.maxColumnsInTable
            : this.totalColumnsInTable) *
            width) /
            this.viewPortColumns,
        );

        this.rowOptions = {
          staticGrid: false,
          animate: false,
          column: this.magicModeEnabled
            ? this.maxColumnsInTable
            : this.totalColumnsInTable,
          handle: '.drag',
          disableDrag: true,
          disableResize: false,
          cellHeight: height + 'px',
          margin: 0,
          float: true,
          minRow: 1,
          maxRow: 1,
          columnOpts: {
            columnMax: 100,
            layout: 'none',
            breakpoints: [],
          },
          acceptWidgets: false,
          draggable: {
            handle: '.drag',
            scroll: true,
          },
          resizable: {
            handles: 'e',
          },
        };

        this.grid = GridStack.init(this.rowOptions, element);
        this.gridInitialized = true;

        //Calculate the width for empty space
        if (this.magicModeEnabled) {
          setTimeout(() => {
            this.cellWidth = this.grid.cellWidth();
            let totalOccupied =
              this.totalColumnsInTable +
              columnKeys.length * this.emptyColumnsInTable;
            let emptySpaceInPixels =
              this.maxColumnsInTable * this.cellWidth -
              totalOccupied * this.cellWidth;
            this.renderer.setStyle(
              emptySpace,
              'width',
              `${emptySpaceInPixels}px`,
            );
            let emptyColumnInPx = totalOccupied * this.cellWidth;
            console.log(
              'totalOccupied',
              totalOccupied,
              'totalColumnsInTable',
              this.totalColumnsInTable,
              columnKeys,
              this.emptyColumnsInTable,
            );
            this.renderer.setStyle(
              emptyColumn,
              'width',
              `${emptyColumnInPx}px `,
            );
          }, 50);
        } else {
          this.renderer.setStyle(emptySpace, 'width', '0px');
        }

        //--------------------------

        this.renderer.setStyle(element, 'width', `${widthScroll}px`);
        this.previousStateOfGridHashMapForResize = this.grid
          .getGridItems()
          .reduce(
            (acc, item) => {
              const gridItem = {
                x: parseInt(item.getAttribute('gs-x') || '1'),
                y: parseInt(item.getAttribute('gs-y') || '1'),
                h: item.getAttribute('gs-h'),
                id: item.getAttribute('gs-id'),
                w: parseInt(item.getAttribute('gs-w') || '1'),
                el: item,
              };
              if (gridItem.id) acc[gridItem.id] = gridItem;
              return acc;
            },
            {} as { [key: string]: any },
          );
        this.sortedPreviousStateOfGridHashMapForResize = Object.keys(
          this.previousStateOfGridHashMapForResize,
        ).sort((a, b) => {
          const valueA = this.previousStateOfGridHashMapForResize[a].x;
          const valueB = this.previousStateOfGridHashMapForResize[b].x;
          return valueA - valueB;
        });

        if (this.magicModeEnabled) {
          this.grid.opts.disableResize = false;
          this.grid.enableResize(true, true);
          this.gridstackEventListeners();
        } else {
          this.gridstackBlockEventListeners();
        }

        if (this.magicModeEnabled) {
          this.updateX(this.checkKey, this.emptyColumnsInTable, 'magic');
        }
        console.log('Table Gridstack', this.grid, widthScroll);
      }
    }
  }

  updateX(id: string, stepSize: number, event: string) {
    this.grid.batchUpdate(true);

    let increaseBy = 1;
    let resizeEventX = this.previousStateOfGridHashMapForResize[id]?.x;
    let index = 1;

    console.log('This is increase by', increaseBy * stepSize);

    for (let item of this.sortedPreviousStateOfGridHashMapForResize) {
      console.log('This is the keys', item);
      let currentX = this.previousStateOfGridHashMapForResize[item].x;

      if (currentX > resizeEventX) {
        if (event == 'magic') {
          this.grid.update(this.previousStateOfGridHashMapForResize[item].el, {
            x: currentX + stepSize * index,
          });
          this.previousStateOfGridHashMapForResize[item].x =
            currentX + stepSize * index;
          index += 1;
        } else {
          this.grid.update(this.previousStateOfGridHashMapForResize[item].el, {
            x: currentX + stepSize,
          });
          this.resizedItems[this.previousStateOfGridHashMapForResize[item].id] =
            1;
          this.previousStateOfGridHashMapForResize[item].x =
            currentX + stepSize;
        }
      }
    }

    console.log('Entered if', this.previousStateOfGridHashMapForResize);
    if (event != 'magic') {
      let emptySpace = document.getElementById('emptyTableSpace');
      let emptyColumn = document.getElementById('emptyColumn');
      console.log('ee', emptyColumn);
      if (emptySpace && emptyColumn) {
        let width = emptySpace.offsetWidth;
        let colWidth = emptyColumn?.offsetWidth;
        width = width - stepSize * this.cellWidth;
        colWidth = colWidth + stepSize * this.cellWidth;
        if (width < 2 * this.cellWidth) width = 0;
        this.renderer.setStyle(emptySpace, 'width', `${width}px`);
        this.renderer.setStyle(emptyColumn, 'width', `${colWidth}px`);
      }
    }
    this.grid.batchUpdate(false);
  }

  //These are update API calls after resize
  callUpdateAPI(resizedItems: any) {
    let keys = Object.keys(resizedItems);
    let lastColumnKey =
      this.sortedPreviousStateOfGridHashMapForResize[
        this.sortedPreviousStateOfGridHashMapForResize.length - 1
      ];
    let totalOccupiedColumnsAfterResize = 0;
    let emptyColumnsInTableAfterResize = 0;

    this.sortedPreviousStateOfGridHashMapForResize.forEach((key: string) => {
      totalOccupiedColumnsAfterResize +=
        this.previousStateOfGridHashMapForResize[key].w;
    });

    emptyColumnsInTableAfterResize =
      this.viewPortColumns - totalOccupiedColumnsAfterResize;
    if (emptyColumnsInTableAfterResize < 0) {
      emptyColumnsInTableAfterResize = 0;
    }

    console.log(
      'These are the keys for resize',
      keys,
      this.sortedPreviousStateOfGridHashMapForResize,
    );

    keys.forEach((key: string, index) => {
      let indexOfKey =
        this.sortedPreviousStateOfGridHashMapForResize.indexOf(key);
      let item = this.previousStateOfGridHashMapForResize[key];
      let fieldview_id = item.id;
      let contentElement = item.el.querySelector('.grid-stack-content');
      let field_id: string = contentElement
        ? contentElement.id.substring(0, 8)
        : '';

      if (this.columns !== undefined && this.columns[field_id] !== undefined) {
        let fields: FieldInterface = {};
        let fieldViews: FieldInterface = {};
        let extra = {};
        getBifurcatedDataFromField(
          flattenObj(this.columns[field_id]),
          fields,
          fieldViews,
          extra,
        );
        fieldViews = unflattenObject(fieldViews);

        if (fieldViews['1240'].layout !== undefined) {
          fieldViews['1240'].layout.x =
            item.x - this.emptyColumnsInTable * indexOfKey;
          fieldViews['1240'].layout.y = item.y;
          fieldViews['1240'].layout.rows = item.h || 1;
          fieldViews['1240'].layout.cols = item.w || 1;
        }

        if (key == lastColumnKey) {
          fieldViews['1240'].layout.cols += emptyColumnsInTableAfterResize;
        }

        if (this.columns[field_id].fieldviews_id != undefined) {
          const userCredentials = this.commonService.getUserCredentials();
          const fieldViewData = {
            orgs_id: userCredentials.orgId,
            // departments_id: '00000001',
            users_id: userCredentials.userId,
            roles_id: userCredentials.roleId,
            data: { view: { ...fieldViews } },
            collection: 'fieldviews',
            // "viewMapId": "00000001",
            query: [['_id', 'in', [this.columns[field_id].fieldviews_id]]],
          };

          console.log(
            'This is the changed fieldview',
            fieldViewData.data,
            indexOfKey,
          );
          this.backendService.updateAPI(fieldViewData).subscribe(
            (fieldViewResult: any) => {
              console.log('!! response from updateAPI', fieldViewResult);
              this.snackBar.openFromComponent(ToasterComponent, {
                duration: 5000,
                horizontalPosition: 'start',
                verticalPosition: 'bottom',
                data: {
                  isSuccess: true,
                  title: fieldViewResult.message,
                },
              });

              //re-render when all api calls are completed
              if (index == keys.length - 1) {
                this.commonService.changePage(0);
                this.commonService.handleSelect({
                  field: {},
                  action: 'deselect',
                });
              }

              console.log('field updated', fieldViewResult);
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
              console.log('error while updating', error);
            },
          );
        }
      }
    });
  }

  gridstackBlockEventListeners() {
    if (!this.magicModeEnabled && this.grid) {
      console.log('Blocking events');
      this.listeningGridEvents = false;
      this.grid.enableResize(false, true);
    }
  }

  gridstackEventListeners() {
    // if (this.magicModeEnabled && this.grid) {
    console.log('This is change static false');
    this.listeningGridEvents = true;

    // this.grid.disable(false);
    this.grid.opts.disableResize = false;
    this.grid.enableResize(true, true);

    this.grid.update(
      this.previousStateOfGridHashMapForResize[this.checkKey].el,
      {
        noResize: true,
      },
    );
    this.grid.on('dragstop', (event: Event, items: GridStackNode[]) => {
      this.tableFieldDragStop = true;
      console.log('Changed Items', event, items);
    });

    this.grid.on('resizestop', (event: Event, items: GridStackNode[]) => {
      // this.gridInitialized = false;
      this.tableFieldResizeStop = true;
      this.callUpdateAPI(this.resizedItems);

      this.previousStateOfGridHashMapForResize = this.grid
        .getGridItems()
        .reduce(
          (acc, item) => {
            const gridItem = {
              x: parseInt(item.getAttribute('gs-x') || '1'),
              y: parseInt(item.getAttribute('gs-y') || '1'),
              h: item.getAttribute('gs-h'),
              id: item.getAttribute('gs-id'),
              w: parseInt(item.getAttribute('gs-w') || '1'),
              el: item,
            };
            if (gridItem.id) acc[gridItem.id] = gridItem;
            return acc;
          },
          {} as { [key: string]: any },
        );

      this.sortedPreviousStateOfGridHashMapForResize = Object.keys(
        this.previousStateOfGridHashMapForResize,
      ).sort((a, b) => {
        const valueA = this.previousStateOfGridHashMapForResize[a].x;
        const valueB = this.previousStateOfGridHashMapForResize[b].x;
        return valueA - valueB;
      });

      console.log('Changed Items', this.resizedItems);
      this.resizedItems = {};
    });

    this.grid.on(
      'dropped',
      (
        event: Event,
        previousWidget: GridStackNode,
        newWidget: GridStackNode,
      ) => {
        let lastColumn =
          this.previousStateOfGridHashMapForResize[
            this.sortedPreviousStateOfGridHashMapForResize[
              this.sortedPreviousStateOfGridHashMapForResize.length - 1
            ]
          ];
        this.commonService.setWidgetDropped(previousWidget.el);
        if (newWidget.el) {
          this.grid.removeWidget(newWidget.el);
        }
        if (
          lastColumn.x + lastColumn.w >
          this.maxColumnsInTable - this.defaultCols - this.emptyColumnsInTable
        ) {
          console.log('No Empty spaces in table available');
          this.snackBar.openFromComponent(ToasterComponent, {
            duration: 5000,
            horizontalPosition: 'start',
            verticalPosition: 'bottom',
            data: {
              isError: true,
              title: 'Table full, cannot drop',
            },
          });
        } else {
          let contentElement = previousWidget.el?.querySelector(
            '.grid-stack-content',
          );
          let id: string = contentElement ? contentElement.id : '';
          let dropId = previousWidget.el?.id;

          let data = [];
          let item: any = {};
          if (dropId == 'components') {
            data = NEW_COMPONENT_DATA[id];
            data[0].dbConfig.source = this.collection;
            item = {
              data: data,
              action: 'create',
            };
          } else if (dropId == 'newFields') {
            data = NEW_FIELDS_DATA[id];
            data[0].dbConfig.source = this.collection;
            item = {
              data: data,
              action: 'create',
            };
          } else if (dropId == 'existingField') {
            let label = previousWidget.el?.getAttribute('label');
            let key = previousWidget.el?.getAttribute('key');
            let id = previousWidget.el?.getAttribute('field_id');
            item = {
              label,
              action: 'existingFields',
              key,
              _id: id,
              field_id: id,
            };
          }
          let itemComponent = {
            x: newWidget.x,
            y: newWidget.y,
            cols: newWidget.w,
            rows: newWidget.h,
          };

          if (data.length > 0 || item.key !== undefined) {
            this.onEmptyCellTable(item, itemComponent);
            this.fieldDropped = true;
          }

          console.log('Removed widget that was dragged out of grid:', id);
          console.log('Added widget in dropped grid:', previousWidget.el?.id);
        }
      },
    );

    this.grid.on('resize', (event: Event, item: GridItemHTMLElement) => {
      let node: GridStackNode = item.gridstackNode || {};
      let newW = node.w;
      console.log(
        'Position of last column',
        this.previousStateOfGridHashMapForResize,
        this.previousStateOfGridHashMapForResize[
          this.sortedPreviousStateOfGridHashMapForResize[
            this.sortedPreviousStateOfGridHashMapForResize.length - 1
          ]
        ],
      );
      let allowResize = true;

      let lastColumn =
        this.previousStateOfGridHashMapForResize[
          this.sortedPreviousStateOfGridHashMapForResize[
            this.sortedPreviousStateOfGridHashMapForResize.length - 1
          ]
        ];

      let lastElementSpan = lastColumn.x + lastColumn.w;

      if (lastElementSpan > this.maxColumnsInTable - this.emptyColumnsInTable) {
        allowResize = false;
      }

      if (node.id && newW) {
        this.resizedItems[
          this.previousStateOfGridHashMapForResize[node.id].id
        ] = 1;
        let oldW = this.previousStateOfGridHashMapForResize[node.id].w;
        this.previousStateOfGridHashMapForResize[node.id].w = newW;
        let stepSize = newW - oldW;
        if (stepSize > 0 && allowResize) {
          this.updateX(node.id, stepSize, 'resize');
        } else if (stepSize < 0) {
          this.updateX(node.id, stepSize, 'resize');
        } else {
          this.previousStateOfGridHashMapForResize[node.id].w =
            newW - this.emptyColumnsInTable;
          this.snackBar.openFromComponent(ToasterComponent, {
            duration: 5000,
            horizontalPosition: 'start',
            verticalPosition: 'bottom',
            data: {
              isError: true,
              title: 'Table full, cannot resize further',
            },
          });
        }
      }
    });
    // }
  }

  ngOnInit() {
    this.selectIcon = {
      key: 'selectIcon' + this.element.key,
      fValue: 'select',
      theme: {
        width: '16px',
        cursor: 'pointer',
        // scale: '0.7',
      },
    };

    // this.element.fValue = [];
    this.hamburgerItems = structuredClone(this.columns) || {};

    Object.keys(this.hamburgerItems).forEach((item: any) => {
      if (this.hamburgerItems[item].key == 'check') {
        this.checkKey = this.hamburgerItems[item].fieldviews_id || '';
      }
    });
    //softcode this key later
    delete this.hamburgerItems[this.checkKey];
    this.activatedRoute.queryParams.subscribe((params) => {
      if (params['collection'] != undefined) {
        this.collection = params['collection'];
      }
    });
    const colIds = Object.keys(this.columns as any);
    const tableCol: any[] = [];
    colIds.forEach((colId) => {
      tableCol.push({
        key: (this.columns as any)[colId].key,
        label: (this.columns as any)[colId].label,
      });
    });

    this.commonService
      .getHiddenELementListener()
      .subscribe((hidden: boolean) => {
        this.showHiddenElements = hidden;
      });
    this.commonService.setTableColums(tableCol);
    if (
      this.element.fValue == undefined ||
      this.element.childs == undefined ||
      (this.element.fValue != undefined && this.element.fValue.length == 0)
    ) {
      this.emptyTable = true;
    } else {
      this.emptyTable = false;
    }

    if (this.emptyTable) {
      // let fValue = [];
      // for (let i = 0; i < 3; i++) {
      //   let obj: any = { check: false };
      //   fValue.push(obj);
      // }
      this.element.fValue = [
        {
          ' _id': '',
          check: false,
          name: '',
        },
        {
          ' _id': '',
          check: false,
          name: '',
        },
        {
          ' _id': '',
          check: false,
          name: '',
        },
      ];
      console.log('faavalue', this.element.fValue);
    }

    this.cloneColumns = structuredClone(this.columns);
    this.lastColumn =
      this.columns![
        Object.keys(this.columns as { [key: string]: FieldInterface })[0]
      ];

    this.setGridsterOptions();
    this.magicModeEnabled = this.commonService.getMagicMode();

    this.widgetDragStartSubscription = this.commonService
      .getWidgetDragStart()
      .subscribe((obj: any) => {
        console.log('This is widget drag start');
        this.grid.batchUpdate(true);
        let element = document.getElementById(
          this.element._id + this.gridKey + 'table',
        );

        if (element) {
          const column = element.querySelectorAll('.grid-stack-item');

          column.forEach((userItem: any) => {
            const columnKey = userItem.id.substring(8, 16);

            if (columnKey && this.columns[columnKey].key !== 'check') {
              const mouseOverHandler = (event: MouseEvent) =>
                this.onMouseOver(event, userItem);
              const mouseLeaveHandler = (event: MouseEvent) =>
                this.onMouseLeave(event, userItem);

              userItem.addEventListener('mouseover', mouseOverHandler);
              userItem.addEventListener('mouseleave', mouseLeaveHandler);

              // Store the handlers to remove them later
              this.eventHandlers.set(userItem, {
                mouseover: mouseOverHandler,
                mouseleave: mouseLeaveHandler,
              });
            }
          });
        }

        let gridItems: any = this.grid.getGridItems();
        gridItems.forEach((item: GridItemHTMLElement) => {
          this.grid.update(item, {
            noMove: true,
            locked: true,
          });
        });
        this.grid.batchUpdate(false);
        let contentElement = obj.element.querySelector('.grid-stack-content');
        let id: string = contentElement
          ? contentElement.id.substring(0, 8)
          : '';
        console.log('Applying styles now', id, obj.element.id);
        const newClassName = 'grid-stack-placeholder';
        let newClassStyles = `
            background: #E7F5E9;
            border: none;
          `;

        const styleElement = this.renderer.createElement('style');
        styleElement.innerHTML = `.tableClass > .${newClassName} { ${newClassStyles} }`;
        this.renderer.appendChild(this.grid.el, styleElement);

        this.dynamicallyAddedStyle = styleElement;
      });

    this.magicModeToggleSubscription = this.commonService
      .getMagicModeToggle()
      .subscribe((element: { [key: string]: string | boolean }) => {
        if (typeof element['isMagicEnabled'] == 'boolean')
          this.magicModeEnabled = element['isMagicEnabled'];
        console.log(
          'Magic mode enabled',
          this.magicModeEnabled,
          'empty table',
          this.emptyTable,
        );
        if (this.magicModeEnabled) {
          // this.grid.column(this.maxColumnsInTable);

          // setTimeout(() => {
          //   this.updateX(this.checkKey, this.emptyColumnsInTable, 'magic');
          // }, 100);
          //! change this later
          this.initializeGridStack();
          // this.gridstackEventListeners();
          if (this.emptyTable) {
            // let fValue = [];
            // for (let i = 0; i < 3; i++) {
            //   let obj: any = { check: false };
            //   fValue.push(obj);
            // }
            setTimeout(() => {
              this.initializeGridStack();
            }, 1000);
            this.element.fValue = [
              {
                ' _id': '',
                check: false,
                name: '',
              },
              {
                ' _id': '',
                check: false,
                name: '',
              },
              {
                ' _id': '',
                check: false,
                name: '',
              },
            ];
            console.log('faavalue', this.element.fValue);
          }
        } else {
          //remove borders if any
          // this.initializeGridStack(true);
          this.element.fValue = '';

          //!THIS IS A TEMPORARY FIX
          this.commonService.changePage(0);
          this.gridInitialized = false;

          let preSelectedElement = this.commonService.getSelectedElementKey();

          if (
            preSelectedElement.key !== '' &&
            preSelectedElement.grid == GRID_TYPES[2] &&
            this.element !== undefined
          ) {
            const element = document.getElementById(
              preSelectedElement.key + this.gridKey + 'table',
            );
            console.log('Inside third if', element);
            if (element !== undefined && element !== null)
              this.renderer.setStyle(element, 'border', 'none');
          }

          console.log('This is preselected', preSelectedElement);

          if (
            preSelectedElement.key !== '' &&
            preSelectedElement.grid == GRID_TYPES[6] &&
            this.element !== undefined
          ) {
            const element = document.getElementById(
              preSelectedElement.key + this.gridKey + 'column',
            );
            console.log('Inside third if', element);
            if (element !== undefined && element !== null)
              this.renderer.setStyle(element, 'border', 'none');
          }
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
        console.log('datasource', this.dataSource.data);
        this.lastColumn = undefined;
      });

    //used for auto resize on delete
    this.widgetDeletedSubscription = this.commonService
      .getWidgetDeleted()
      .subscribe((element: any) => {
        let widgets: GridItemHTMLElement[] = this.grid.getGridItems();
        console.log('Deleting this fieldView', element.fieldviews_id, widgets);

        widgets.forEach((widget: any) => {
          console.log(
            'This is deleted',
            widget.gridstackNode.id,
            element.fieldviews_id,
          );
          if (widget.gridstackNode.id == element.fieldviews_id) {
            if (this.columns !== undefined) {
              let columnKeys = Object.keys(this.columns);
              columnKeys.forEach((columnKey: string) => {
                if (
                  this.columns !== undefined &&
                  this.columns[columnKey].fieldviews_id == element.fieldviews_id
                ) {
                  console.log('This is matched fieldview', widget);
                  this.tableFieldDeleted(
                    widget,
                    element.fieldviews_id,
                    element,
                  );
                }
              });
            }
            // this.grid.removeWidget(widget);
          }
        });
      });

    //used for auto resize on delete
    this.autoResizeSubscription = this.commonService
      .getAutoResizeTable()
      .subscribe((emit: string) => {
        if (emit !== '') {
          console.log('event to be emitted', emit);
          if (this.element.childs !== undefined) {
            delete this.element.childs[emit];
            this.autoResize();
          }
        }
      });

    this.widgetDragStopSubscription = this.commonService
      .getWidgetDragStop()
      .subscribe((obj: any) => {
        let element = document.getElementById(
          this.element._id + this.gridKey + 'table',
        );
        this.grid.batchUpdate(true);

        if (this.droppedOnElement) {
          let lastColumn =
            this.previousStateOfGridHashMapForResize[
              this.sortedPreviousStateOfGridHashMapForResize[
                this.sortedPreviousStateOfGridHashMapForResize.length - 1
              ]
            ];

          if (
            lastColumn.x + lastColumn.w >
            this.maxColumnsInTable - this.defaultCols - this.emptyColumnsInTable
          ) {
            console.log('No Empty spaces in table available');
            this.snackBar.openFromComponent(ToasterComponent, {
              duration: 5000,
              horizontalPosition: 'start',
              verticalPosition: 'bottom',
              data: {
                isError: true,
                title: 'Table full, cannot drop',
              },
            });
          } else {
            let contentElement = obj.element.querySelector(
              '.grid-stack-content',
            );
            let id: string = contentElement ? contentElement.id : '';
            let dropId = obj.element.id;

            //get info of element on which field is dropped
            let droppedOver = {
              x: this.droppedOnElement.getAttribute('gs-x'),
              y: this.droppedOnElement.getAttribute('gs-y'),
              w: this.droppedOnElement.getAttribute('gs-w'),
              id: this.droppedOnElement.getAttribute('gs-id'),
            };

            let data = [];
            let item: any = {};
            console.log('Dropped over this', id, dropId, obj.element);
            if (dropId == 'components') {
              data = NEW_COMPONENT_DATA[id];
              data[0].dbConfig.source = this.collection;
              item = {
                data: data,
                action: 'create',
              };
            } else if (dropId == 'newFields') {
              data = NEW_FIELDS_DATA[id];
              data[0].dbConfig.source = this.collection;
              item = {
                data: data,
                action: 'create',
              };
            } else if (dropId == 'existingField') {
              let label = obj.element.getAttribute('label');
              let key = obj.element.getAttribute('key');
              let id = obj.element.getAttribute('field_id');
              item = {
                label,
                action: 'existingFields',
                key,
                _id: id,
                field_id: id,
              };
            }

            console.log(
              'Dropped over this',
              this.droppedOnElement,
              obj.element,
              item,
              this.previousStateOfGridHashMapForResize,
            );
            let itemComponent = {
              x: parseInt(droppedOver.x) + parseInt(droppedOver.w),
              y: parseInt(droppedOver.y),
              cols: 5,
              rows: 1,
            };

            if (data.length > 0 || item.key !== undefined) {
              this.onEmptyCellTable(item, itemComponent);
              this.fieldDropped = true;
            }

            // console.log('Removed widget that was dragged out of grid:', id);
            // console.log('Added widget in dropped grid:', previousWidget.el?.id);
          }
        }

        if (element) {
          // Remove all event listeners
          this.eventHandlers.forEach((handlers, element) => {
            element.removeEventListener('mouseover', handlers.mouseover);
            element.removeEventListener('mouseleave', handlers.mouseleave);
          });

          // Clear the event handlers map
          this.eventHandlers.clear();
        }
        let gridItems: any = this.grid.getGridItems();
        gridItems.forEach((item: GridItemHTMLElement) => {
          this.grid.update(item, {
            noMove: false,
            locked: false,
          });
        });
        this.grid.batchUpdate(false);

        if (
          this.dynamicallyAddedStyle &&
          this.dynamicallyAddedStyle.parentNode === this.grid.el
        ) {
          this.renderer.removeChild(this.grid.el, this.dynamicallyAddedStyle);
          this.dynamicallyAddedStyle = null; // Reset reference
        }
        // if (element) {
        //   //Minus 6 because the vertical scroll is of that width
        //   let width = this.originalWidthBeforeStart;
        //   let widthScroll = Math.ceil(
        //     (this.totalColumnsInTable * width) / this.viewPortColumns
        //   );
        //   this.renderer.setStyle(element, 'width', `${widthScroll}px`);
        // }
        // this.grid.column(this.totalColumnsInTable, 'none');
        // this.grid.compact();
      });

    //this is to flatten the backend data like fields{desc} converts to fields.desc

    if (this.element.fValue)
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

    //This listener is for editing field and fieldView of selected element
    this.selectedSubscription = this.commonService
      .getSelectedElement()
      .subscribe((elementKey: GridTypeInterface) => {
        const preSelectedElement = this.commonService.getSelectedElementKey();
        console.log(
          'Selected Element in table',
          elementKey,
          preSelectedElement,
          this.columns,
        );
        //trying to select table
        if (
          this.magicModeEnabled &&
          this.columns !== undefined &&
          elementKey.grid == GRID_TYPES[2] &&
          elementKey.gridKey == this.gridKey &&
          preSelectedElement.key !== elementKey.key &&
          this.columns[elementKey.key] !== undefined
        ) {
          console.log('Inside table selection');
          this.commonService.handleSelect({
            field: this.columns[elementKey.key],
            action: 'edit',
          });
          setTimeout(() => {
            this.commonService.setSelectedElementKey(elementKey);
          }, 100);
          const element = document.getElementById(
            elementKey.key + this.gridKey + 'tableBorder',
          );

          if (element !== undefined) {
            this.renderer.setStyle(element, 'border', '1px solid #30D5C8');
          }
        }

        if (
          this.magicModeEnabled &&
          this.columns !== undefined &&
          elementKey.grid == GRID_TYPES[6] &&
          elementKey.gridKey == this.gridKey &&
          preSelectedElement.key !== elementKey.key &&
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
          const element = document.getElementById(
            elementKey.key + this.gridKey + 'column',
          );

          if (element !== undefined) {
            this.renderer.setStyle(element, 'border', '1px solid #30D5C8');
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
            preSelectedElement.key + this.gridKey + 'column',
          );

          console.log('Inside third if', element);
          if (element !== undefined && element !== null) {
            this.renderer.setStyle(element, 'border', 'none');
          }
        }
        console.log(
          'Table condition column',
          preSelectedElement.key !== '' &&
            preSelectedElement.grid == GRID_TYPES[6] &&
            preSelectedElement.key !== elementKey.key &&
            this.columns !== undefined &&
            this.columns[preSelectedElement.key] !== undefined,
        );

        if (
          preSelectedElement.key !== '' &&
          preSelectedElement.grid == GRID_TYPES[6] &&
          preSelectedElement.key !== elementKey.key &&
          this.columns !== undefined &&
          this.columns[preSelectedElement.key] !== undefined
        ) {
          const element = document.getElementById(
            preSelectedElement.key + this.gridKey + 'column',
          );

          console.log('Inside third if', element);
          if (element !== undefined && element !== null) {
            this.renderer.setStyle(element, 'border', 'none');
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
            preSelectedElement.key + this.gridKey + 'column',
          );

          this.commonService.handleSelect({
            field: this.columns[preSelectedElement.key],
            action: 'deselect',
          });
          setTimeout(() => {
            this.commonService.setSelectedElementKey({
              key: '',
              grid: '',
              gridKey: '',
            });
          }, 100);
          console.log('Inside fourth if', element);
          if (element !== undefined && element !== null) {
            this.renderer.setStyle(element, 'border', 'none');
          }
        }
        //this condition deselects item when add tab is clicked
        if (
          preSelectedElement.key !== '' &&
          preSelectedElement.grid == GRID_TYPES[6] &&
          elementKey.grid !== GRID_TYPES[6] &&
          elementKey.key == 'addTab'
        ) {
          const element = document.getElementById(
            preSelectedElement.key + this.gridKey + 'column',
          );
          setTimeout(() => {
            this.commonService.setSelectedElementKey({
              key: '',
              grid: '',
              gridKey: '',
            });
          }, 100);
          // console.log('add tab if', element);
          if (element !== undefined && element !== null)
            this.renderer.setStyle(element, 'border', 'none');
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
          const element = document.getElementById(
            elementKey.key + this.gridKey + 'tableBorder',
          );
          if (element !== undefined)
            this.renderer.setStyle(element, 'border', '4px solid #30D5C8');
        }

        if (
          preSelectedElement.key !== '' &&
          preSelectedElement.grid == GRID_TYPES[2] &&
          elementKey.grid !== GRID_TYPES[2] &&
          this.element !== undefined
        ) {
          const element = document.getElementById(
            preSelectedElement.key + this.gridKey + 'tableBorder',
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
            preSelectedElement.key + this.gridKey + 'tableBorder',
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
            preSelectedElement.key + this.gridKey + 'tableBorder',
          );
          this.commonService.handleSelect({
            field: this.element,
            action: 'deselect',
          });
          setTimeout(() => {
            this.commonService.setSelectedElementKey({
              key: '',
              grid: '',
              gridKey: '',
            });
          }, 100);
          console.log('Inside fourth if', element);
          if (element !== undefined && element !== null)
            this.renderer.setStyle(element, 'border', 'none');
        }

        //this condition deselects item when add tab is clicked
        if (
          preSelectedElement.key !== '' &&
          preSelectedElement.grid == GRID_TYPES[2] &&
          elementKey.grid !== GRID_TYPES[2] &&
          elementKey.key == 'addTab'
        ) {
          const element = document.getElementById(
            preSelectedElement.key + this.gridKey + 'tableBorder',
          );
          setTimeout(() => {
            this.commonService.setSelectedElementKey({
              key: '',
              grid: '',
              gridKey: '',
            });
          }, 100);
          // console.log('add tab if', element);
          if (element !== undefined && element !== null)
            this.renderer.setStyle(element, 'border', 'none');
        }
      });

    // this.commonService.getApplyFilterListener().subscribe((obj: any) => {
    //   this.setGridsterOptions();
    //   this.initializeGridStack();
    // });
  }

  ngOnDestroy() {
    this.selectedSubscription && this.selectedSubscription.unsubscribe();
    this.widgetDragStartSubscription &&
      this.widgetDragStartSubscription.unsubscribe();
    this.widgetDragStopSubscription &&
      this.widgetDragStopSubscription.unsubscribe();
    this.autoResizeSubscription && this.autoResizeSubscription.unsubscribe();
    this.widgetDeletedSubscription &&
      this.widgetDeletedSubscription.unsubscribe();
    this.magicModeToggleSubscription &&
      this.magicModeToggleSubscription.unsubscribe();
    if (this.grid) {
      this.grid.destroy(false);
    }
  }

  ngAfterViewInit() {
    setTimeout(() => {
      // this.initializeGridStack();
    }, 100);
    // console.log("Last column before ", this.lastColumn)
    // if (this.sfgData.type == 'list') {
    this.getLastColumn();
    // }

    // console.log("Last column after ", this.lastColumn)
  }

  onMouseOver(event: MouseEvent, target: HTMLElement) {
    this.renderer.setStyle(target, 'border-right', '2px solid pink');
    this.droppedOnElement = target;
  }

  onMouseLeave(event: MouseEvent, target: HTMLElement) {
    this.renderer.removeStyle(target, 'border-right');
    this.droppedOnElement = undefined;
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
    this.cloneColumns = structuredClone(this.columns);
  }

  ngOnChanges(changes: SimpleChanges) {
    console.log('Changes on table', this.magicModeEnabled);
    this.setGridsterOptions();

    if (changes['columnData']) {
      this.dataSource = new MatTableDataSource<any>(this.columnData['data']);
      this.dataType = this.columnData['type'];
      setTimeout(() => {
        this.initializeGridStack();
      }, 100);
    }
  }

  //---handles resize events to resize table width
  @HostListener('window:resize', ['$event'])
  // onResize(event: Event) {
  //   clearTimeout(this.resizeTimeout);
  //   this.resizeTimeout = setTimeout(() => {
  //     let element = document.getElementById(this.element._id + 'table');

  //     if (element) {
  //       //Minus 6 because the vertical scroll is of that width
  //       let width = element.offsetWidth - 6;
  //       let widthScroll = Math.ceil(
  //         (this.totalColumnsInTable * width) / this.viewPortColumns
  //       );
  //       this.renderer.setStyle(element, 'width', `${widthScroll}px`);
  //       console.log('This is the host listener');
  //     }
  //   }, 50);
  // }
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
      numCols,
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
                structuredClone(this.columns[key]),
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
            const userCredentials = this.commonService.getUserCredentials();
            const data = {
              orgs_id: userCredentials.orgId,
              // departments_id: '00000001',
              users_id: userCredentials.userId,
              roles_id: userCredentials.roleId,
              data: {
                view: apiInput,
              },
              collection: 'fieldviews',
              query: [['_id', 'in', [this.columns[key].fieldviews_id]]],
            };

            this.loading = true;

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
                    'Could not find the gridster scroll container.',
                  );
                }
                this.autoResizing = true;
              },
              (err) => {
                console.log('search error: ', err);
              },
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

    if (!editMode && !magicModeEnabled) {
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

  tableFieldDeleted(
    widget: GridHTMLElement,
    fieldViewId: string,
    element: any,
  ) {
    const userCredentials = this.commonService.getUserCredentials();
    let fieldType = element['fieldType'];
    let data = {};
    if (fieldType == 'fieldview') {
      data = {
        orgs_id: userCredentials.orgId,
        users_id: userCredentials.userId,
        roles_id: userCredentials.roleId,
        collection: 'fieldviews',
        query: [
          ['_id', 'in', [element.fieldviews_id]],
          // more array can be added
        ],
      };
    } else if (fieldType == 'field') {
      data = {
        orgs_id: userCredentials.orgId,
        users_id: userCredentials.userId,
        roles_id: userCredentials.roleId,
        collection: 'fields',
        query: [
          ['_id', 'in', [element._id]],
          // more array can be added
        ],
      };
    }

    this.backendService.delete(data).subscribe(
      (result) => {
        console.log('!! response from delete', result);
        let removedFieldViewId = false;

        this.snackBar.openFromComponent(ToasterComponent, {
          duration: 5000,
          horizontalPosition: 'start',
          verticalPosition: 'bottom',
          data: {
            isSuccess: true,
            title: 'Deleted Successfully',
          },
        });
        // this.completeViewMap = this.commonService.getCompleteViewMap();
        console.log(' this.completeViewMap ', this.viewMap);
        // this.getViewMap();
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

          const userCredentials = this.commonService.getUserCredentials();
          const viewMapToBeUpdated = {
            orgs_id: userCredentials.orgId,
            // departments_id: '00000001',
            users_id: userCredentials.userId,
            roles_id: userCredentials.roleId,
            data: {
              view: this.viewMap,
            },
            collection: 'viewmaps',
            // "viewMapId": "00000001",
            query: [['_id', 'in', [this.viewMapId.substring(0, 8)]]],
          };

          // update viewMap
          this.backendService.updateAPI(viewMapToBeUpdated).subscribe(
            (result) => {
              console.log('!! response from updateAPI', result);
              this.commonService.setCompleteViewMap(result.data);
              this.grid.removeWidget(widget);
              // this.grid.compact();
              // this.commonService.changePage(0);
              // this.notifyMain();
              this.updateCorrespondingFieldViewAfterDelete(fieldViewId);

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

  // tableFieldAutoResized(changedItems: any) {
  //   //grid.save returns the widgets in order of their position
  //   let gridNodes: GridStackWidget[] | GridStackOptions =
  //     this.grid.save() as GridStackWidget[];
  //   console.log('These are grid items', gridNodes);

  //   let cols = 0;
  //   let numCols = 0;
  //   let nodeLayout: any = [];

  //   gridNodes.forEach((node: GridStackWidget, index) => {
  //     // console.log('These are grid items', node);
  //     let childCols: any = structuredClone(node.w) || 1;
  //     nodeLayout[index] = structuredClone(node);
  //     cols += childCols;
  //     numCols++;
  //   });

  //   console.log('These are the results', cols, this.totalCols, numCols);

  //   if (cols < this.totalCols) {
  //     let distributeCols = Math.floor((this.totalCols - cols) / (numCols - 1));
  //     let leftOverCols = (this.totalCols - cols) % (numCols - 1);
  //     console.log('Number of columns in table', distributeCols, leftOverCols);
  //     gridNodes.forEach((node: GridStackWidget, index) => {
  //       console.log('These are grid items', node);

  //       if (index !== 0) {
  //         nodeLayout[index].w = nodeLayout[index].w + distributeCols;
  //         if (index > 1) {
  //           nodeLayout[index].x = nodeLayout[index].x + distributeCols;
  //         }
  //         if (index == nodeLayout.length - 1) {
  //           nodeLayout[index].w = nodeLayout[index].w + leftOverCols;
  //         }
  //       }
  //     });

  //     console.log('Resized layout is', nodeLayout);

  //     nodeLayout.forEach((node: any, index: number) => {
  //       if (this.columns !== undefined && this.columns[node.id] !== undefined) {
  //         let fields: FieldInterface = {};
  //         let fieldViews: FieldInterface = {};
  //         let extra = {};
  //         getBifurcatedDataFromField(
  //           flattenObj(this.columns[node.id]),
  //           fields,
  //           fieldViews,
  //           extra
  //         );
  //         fieldViews = unflattenObject(fieldViews);

  //         if (fieldViews['1240'].layout !== undefined) {
  //           fieldViews['1240'].layout.x = node.x;
  //           fieldViews['1240'].layout.y = node.y;
  //           fieldViews['1240'].layout.rows = node.h || 1;
  //           fieldViews['1240'].layout.cols = node.w || 1;
  //         }

  //         if (this.columns[node.id].fieldviews_id != undefined) {
  //           const fieldViewData = {
  //             orgs_id: '00000002',
  //             departments_id: '00000001',
  //             users_id: '00000001',
  //             roles_id: '00000001',
  //             data: { view: { ...fieldViews } },
  //             source: 'fieldviews',
  //             // "viewMapId": "00000001",
  //             query: [['_id', 'in', [this.columns[node.id].fieldviews_id]]],
  //           };

  //           console.log('Updating this field', fieldViewData);

  //           if (this.columns[node.id].key !== 'check') {
  //             this.backendService.updateAPI(fieldViewData).subscribe(
  //               (fieldViewResult: any) => {
  //                 console.log('!! response from updateAPI', fieldViewResult);
  //                 this.snackBar.openFromComponent(ToasterComponent, {
  //                   duration: 5000,
  //                   horizontalPosition: 'start',
  //                   verticalPosition: 'bottom',
  //                   data: {
  //                     isSuccess: true,
  //                     title: fieldViewResult.message,
  //                   },
  //                 });
  //                 if (index == nodeLayout.length - 1) {
  //                   this.commonService.changePage(0);
  //                   this.changedItems = [];
  //                 }
  //                 console.log('field updated', fieldViewResult);
  //               },
  //               (error: any) => {
  //                 console.log('!! error from updateAPI', error);
  //                 this.snackBar.openFromComponent(ToasterComponent, {
  //                   duration: 5000,
  //                   horizontalPosition: 'start',
  //                   verticalPosition: 'bottom',
  //                   data: {
  //                     isError: true,
  //                     title: error.error.message,
  //                   },
  //                 });
  //                 console.log('error while updating', error);
  //               }
  //             );
  //           }
  //         }
  //       }
  //     });
  //   } else {
  //     let itemKeys = Object.keys(changedItems);
  //     itemKeys.forEach((item: any, index: number) => {
  //       console.log('This is the item', item, this.columns);

  //       if (this.columns !== undefined && this.columns[item] !== undefined) {
  //         let fields: FieldInterface = {};
  //         let fieldViews: FieldInterface = {};
  //         let extra = {};
  //         getBifurcatedDataFromField(
  //           flattenObj(this.columns[item]),
  //           fields,
  //           fieldViews,
  //           extra
  //         );
  //         fieldViews = unflattenObject(fieldViews);

  //         if (fieldViews['1240'].layout !== undefined) {
  //           fieldViews['1240'].layout.x = changedItems[item].x;
  //           fieldViews['1240'].layout.y = changedItems[item].y;
  //           fieldViews['1240'].layout.rows = changedItems[item].h || 1;
  //           fieldViews['1240'].layout.cols = changedItems[item].w || 1;
  //         }

  //         if (this.columns[item].fieldviews_id != undefined) {
  //           const fieldViewData = {
  //             orgs_id: '00000002',
  //             departments_id: '00000001',
  //             users_id: '00000001',
  //             roles_id: '00000001',
  //             data: { view: { ...fieldViews } },
  //             source: 'fieldviews',
  //             // "viewMapId": "00000001",
  //             query: [['_id', 'in', [this.columns[item].fieldviews_id]]],
  //           };

  //           console.log('Updating this field', fieldViewData);
  //           if (this.columns[item].key !== 'check') {
  //             this.backendService.updateAPI(fieldViewData).subscribe(
  //               (fieldViewResult: any) => {
  //                 console.log('!! response from updateAPI', fieldViewResult);
  //                 this.snackBar.openFromComponent(ToasterComponent, {
  //                   duration: 5000,
  //                   horizontalPosition: 'start',
  //                   verticalPosition: 'bottom',
  //                   data: {
  //                     isSuccess: true,
  //                     title: fieldViewResult.message,
  //                   },
  //                 });
  //                 if (index == itemKeys.length - 1) {
  //                   this.commonService.changePage(0);
  //                   this.changedItems = [];
  //                 }
  //                 console.log('field updated', fieldViewResult);
  //               },
  //               (error: any) => {
  //                 console.log('!! error from updateAPI', error);
  //                 this.snackBar.openFromComponent(ToasterComponent, {
  //                   duration: 5000,
  //                   horizontalPosition: 'start',
  //                   verticalPosition: 'bottom',
  //                   data: {
  //                     isError: true,
  //                     title: error.error.message,
  //                   },
  //                 });
  //                 console.log('error while updating', error);
  //               }
  //             );
  //           }
  //         }
  //       }
  //     });
  //   }
  // }

  // tableFieldChangedAfterDelete(changedItem: any) {
  //   let changedKeys = Object.keys(changedItem);
  //   changedKeys.forEach((key: string) => {
  //     if (this.columns !== undefined && this.columns[key] !== undefined) {
  //       let fields: FieldInterface = {};
  //       let fieldViews: FieldInterface = {};
  //       let extra = {};
  //       getBifurcatedDataFromField(
  //         flattenObj(this.columns[key]),
  //         fields,
  //         fieldViews,
  //         extra
  //       );
  //       fieldViews = unflattenObject(fieldViews);

  //       if (fieldViews['1240'].layout !== undefined) {
  //         fieldViews['1240'].layout.x = changedItem[key].x;
  //         fieldViews['1240'].layout.y = changedItem[key].y;
  //         fieldViews['1240'].layout.rows = changedItem[key].h;
  //         fieldViews['1240'].layout.cols = changedItem[key].w;
  //       }

  //       if (this.columns[key].fieldviews_id != undefined) {
  //         const fieldViewData = {
  //           orgs_id: '00000002',
  //           departments_id: '00000001',
  //           users_id: '00000001',
  //           roles_id: '00000001',
  //           data: { view: { ...fieldViews } },
  //           source: 'fieldviews',
  //           // "viewMapId": "00000001",
  //           query: [['_id', 'in', [this.columns[key].fieldviews_id]]],
  //         };

  //         this.backendService.updateAPI(fieldViewData).subscribe(
  //           (fieldViewResult: any) => {
  //             console.log('!! response from updateAPI', fieldViewResult);
  //             this.snackBar.openFromComponent(ToasterComponent, {
  //               duration: 5000,
  //               horizontalPosition: 'start',
  //               verticalPosition: 'bottom',
  //               data: {
  //                 isSuccess: true,
  //                 title: fieldViewResult.message,
  //               },
  //             });

  //             console.log('field updated', fieldViewResult);
  //           },
  //           (error: any) => {
  //             console.log('!! error from updateAPI', error);
  //             this.snackBar.openFromComponent(ToasterComponent, {
  //               duration: 5000,
  //               horizontalPosition: 'start',
  //               verticalPosition: 'bottom',
  //               data: {
  //                 isError: true,
  //                 title: error.error.message,
  //               },
  //             });
  //             console.log('error while updating', error);
  //           }
  //         );
  //       }
  //       console.log('This is the changed fieldview', fieldViews);
  //     }
  //   });
  //   this.changedItems = [];
  //   this.commonService.changePage(0);
  // }

  tableFieldChanged(changedItem: any) {
    let changedKeys = Object.keys(changedItem);
    changedKeys.forEach((key: string) => {
      if (this.columns !== undefined && this.columns[key] !== undefined) {
        let fields: FieldInterface = {};
        let fieldViews: FieldInterface = {};
        let extra = {};
        getBifurcatedDataFromField(
          flattenObj(this.columns[key]),
          fields,
          fieldViews,
          extra,
        );
        fieldViews = unflattenObject(fieldViews);

        if (fieldViews['1240'].layout !== undefined) {
          fieldViews['1240'].layout.x = changedItem[key].x;
          fieldViews['1240'].layout.y = changedItem[key].y;
          fieldViews['1240'].layout.rows = changedItem[key].h;
          fieldViews['1240'].layout.cols = changedItem[key].w;
        }

        if (this.columns[key].fieldviews_id != undefined) {
          const userCredentials = this.commonService.getUserCredentials();
          const fieldViewData = {
            orgs_id: userCredentials.orgId,
            // departments_id: '00000001',
            users_id: userCredentials.userId,
            roles_id: userCredentials.roleId,
            data: { view: { ...fieldViews } },
            collection: 'fieldviews',
            // "viewMapId": "00000001",
            query: [['_id', 'in', [this.columns[key].fieldviews_id]]],
          };

          this.backendService.updateAPI(fieldViewData).subscribe(
            (fieldViewResult: any) => {
              console.log('!! response from updateAPI', fieldViewResult);
              this.snackBar.openFromComponent(ToasterComponent, {
                duration: 5000,
                horizontalPosition: 'start',
                verticalPosition: 'bottom',
                data: {
                  isSuccess: true,
                  title: fieldViewResult.message,
                },
              });

              if (this.totalUpdateCallsAfterDrop > 0) {
                this.totalUpdateCallsAfterDrop--;
              }

              if (this.totalUpdateCallsAfterDrop == 0) {
                this.totalUpdateCallsAfterDrop = 0;
                this.fieldDropped = false;
                this.tableFieldDragStop = false;
                this.tableFieldResizeStop = false;
                this.changedItems = {};

                this.commonService.changePage(0);
              }

              console.log('field updated', fieldViewResult);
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
              console.log('error while updating', error);
            },
          );
        }
        console.log('This is the changed fieldview', fieldViews);
      }
    });
  }

  onEmptyCellTable(item: any, itemComponent: any) {
    console.log('DROPPED item', item, itemComponent);
    let droppedElement = item;
    let action = droppedElement['action'];
    const keysInPolicy = Object.keys(this.columns || {});

    let dropX = 0;

    let keys = Object.keys(this.previousStateOfGridHashMapForResize).sort(
      (a, b) => {
        const valueA = this.previousStateOfGridHashMapForResize[a].x;
        const valueB = this.previousStateOfGridHashMapForResize[b].x;
        return valueA - valueB;
      },
    );

    let index = 0;
    for (let item of keys) {
      console.log(
        'Action is this',
        this.previousStateOfGridHashMapForResize[item],
      );
      let currentX = this.previousStateOfGridHashMapForResize[item].x;
      let currentW = this.previousStateOfGridHashMapForResize[item].w;
      if (currentX > itemComponent.x) {
        break;
      }
      dropX = currentX + currentW - index * this.emptyColumnsInTable;
      index += 1;
    }

    console.log('Action is', action, droppedElement, dropX);
    if (action === 'create' && droppedElement.data !== undefined) {
      // droppedElement = droppedElement['1240'];
      let fieldViews = droppedElement.data[1];
      let fields = droppedElement.data[0];

      // !SCREEN SIZE HARDCODED
      fieldViews['1240']['layout'].x = dropX;
      fieldViews['1240']['layout'].y = itemComponent.y;
      fieldViews['1240']['layout'].rows = 1;
      fieldViews['1240']['layout'].cols = 5;

      this.createFields(fields, fieldViews);
    } else if (
      action === 'existingFields' &&
      !keysInPolicy.includes(item._id)
    ) {
      droppedElement['layout'] = {};
      droppedElement['layout'].x = dropX;
      droppedElement['layout'].y = itemComponent.y;
      droppedElement['layout'].rows = 1;
      droppedElement['layout'].cols = 5;

      this.createFieldViews(itemComponent, droppedElement, 'existingField');
    } else {
      this.throwError('Cannot add same field twice');
    }
  }

  onEmptyCell(item: any, itemComponent: any) {
    console.log('CHILDS BEFORE DROP ', structuredClone(this.element.childs));

    let x = itemComponent.x;
    let child: FieldInterface = {};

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
    itemComponent['layout'] = {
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
      itemComponent['layout'].x = child['1240'].layout.x;
    } else {
      itemComponent['layout'].x =
        child['1240'].layout.x + child['1240'].layout.cols;
    }
    console.log('DROPPED ELEMENT ', itemComponent);
    itemComponent['layout'].y = 0;
    itemComponent['layout'].rows = 1;
    itemComponent['layout'].cols = this.defaultCols;

    console.log('Dropped ELement In Table', structuredClone(itemComponent));

    if (itemComponent['action'] == 'create') {
      // itemComponent = itemComponent['1240'];
      let fieldViews = itemComponent.data[1];
      let fields = itemComponent.data[0];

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
      itemComponent['action'] == 'existingField' &&
      !keysInPolicy.includes(itemComponent.key)
    ) {
      this.createFieldViews(itemComponent, itemComponent, 'existingField');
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
  createFieldViews(itemComponent: any, item: any, action: string) {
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
    const userCredentials = this.commonService.getUserCredentials();
    const data = {
      orgs_id: userCredentials.orgId,
      // departments_id: '00000001',
      users_id: userCredentials.userId,
      roles_id: userCredentials.roleId,
      data: [
        {
          name: fieldId,
          fields_id: fieldId,
          view: fieldViews,
        },
      ],
      action: 1,
      collection: 'fieldviews',
    };

    console.log('FIELD VIEW NEW', data);
    this.backendService.write(data).subscribe(
      (result: any) => {
        console.log('result of fieldViews', result);
        let fieldviews_id = result.data[0].data._id;
        let viewMapObj: any = {
          key: fieldKey,
          fieldviews_id: result.data[0].data._id,
        };
        let floatingWindow = { ...result.data[0].data.view };
        floatingWindow['field_id'] = fieldId;
        floatingWindow['_id'] = fieldId;
        floatingWindow['fieldviews_id'] = result.data[0].data._id;
        this.commonService.handleSelect({
          field: floatingWindow,
          action: action, // can be existingField
        });
        this.updateViewMap(fieldId, fieldKey, fieldviews_id, fieldViews);
      },
      (err) => {
        console.log('search error: ', err);
      },
    );
  }

  updateViewMap(
    fieldId: string,
    fieldKey: string,
    fieldviews_id: string,
    fieldViews: any,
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
    const userCredentials = this.commonService.getUserCredentials();
    const data = {
      orgs_id: userCredentials.orgId,
      // departments_id: '00000001',
      users_id: userCredentials.userId,
      roles_id: userCredentials.roleId,
      data: {
        view: this.viewMap,
      },
      collection: 'viewmaps',
      // "viewMapId": "00000001",
      query: [['_id', 'in', [this.viewMapId.substring(0, 8)]]],
    };
    this.backendService.updateAPI(data).subscribe(
      (result: any) => {
        this.commonService.setCompleteViewMap(result.data);
        let projection = this.commonService.getFieldProjection();
        let fieldView = this.commonService.getFieldViewsId();

        if (this.element.key)
          projection[this.element.key][this.droppedFieldKey] = 1;
        fieldView.push(this.droppedFieldViewId);
        this.commonService.setFieldProjection(projection);
        this.commonService.setFieldViewsId(fieldView);

        this.totalUpdateCallsAfterDrop = Object.keys(this.changedItems).length;
        console.log(
          'changed items',
          this.changedItems,
          this.totalUpdateCallsAfterDrop,
        );

        //When dropped after the last column
        if (this.totalUpdateCallsAfterDrop == 0) {
          this.commonService.changePage(0);
        }
        this.updateCorrespondingFieldView(fieldViews, fieldviews_id);
        // this.tableFieldChanged(this.changedItems);
      },
      (err) => {
        console.log('search error: ', err);
      },
    );
    this.callResize = false;
  }

  updateCorrespondingFieldViewAfterDelete(fieldViewId: string) {
    let deletedX = this.previousStateOfGridHashMapForResize[fieldViewId].x;

    let totalUpdateCalls = 0;

    for (let item in this.previousStateOfGridHashMapForResize) {
      let currentX = this.previousStateOfGridHashMapForResize[item].x;

      if (deletedX < currentX) {
        totalUpdateCalls += 1;
      }
    }

    if (totalUpdateCalls == 0) {
      this.commonService.changePage(0);
    }

    for (let item in this.previousStateOfGridHashMapForResize) {
      let currentX = this.previousStateOfGridHashMapForResize[item].x;
      let fieldview_id = this.previousStateOfGridHashMapForResize[item].id;
      let contentElement = this.previousStateOfGridHashMapForResize[
        item
      ].el.querySelector('.grid-stack-content');
      let field_id: string = contentElement
        ? contentElement.id.substring(0, 8)
        : '';

      if (deletedX < currentX && field_id !== '' && this.columns) {
        if (this.columns[field_id] !== undefined) {
          let fields: FieldInterface = {};
          let fieldViews: FieldInterface = {};
          let extra = {};
          getBifurcatedDataFromField(
            flattenObj(this.columns[field_id]),
            fields,
            fieldViews,
            extra,
          );
          fieldViews = unflattenObject(fieldViews);

          if (fieldViews['1240'].layout !== undefined) {
            fieldViews['1240'].layout.x =
              fieldViews['1240'].layout.x - this.defaultCols;
          }

          if (this.columns[field_id].fieldviews_id != undefined) {
            const userCredentials = this.commonService.getUserCredentials();
            const fieldViewData = {
              orgs_id: userCredentials.orgId,
              // departments_id: '00000001',
              users_id: userCredentials.userId,
              roles_id: userCredentials.roleId,
              data: { view: { ...fieldViews } },
              collection: 'fieldviews',
              query: [['_id', 'in', [this.columns[field_id].fieldviews_id]]],
            };

            console.log('This is going to update', fieldViewData);

            this.backendService.updateAPI(fieldViewData).subscribe(
              (fieldViewResult: any) => {
                console.log('!! response from updateAPI', fieldViewResult);
                this.snackBar.openFromComponent(ToasterComponent, {
                  duration: 5000,
                  horizontalPosition: 'start',
                  verticalPosition: 'bottom',
                  data: {
                    isSuccess: true,
                    title: fieldViewResult.message,
                  },
                });

                totalUpdateCalls -= 1;

                if (totalUpdateCalls == 0) {
                  this.commonService.changePage(0);
                }
                console.log('field updated', fieldViewResult);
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
                console.log('error while updating', error);
              },
            );
          }
          console.log('This is the changed fieldview', fieldViews);
        }
      }
    }
  }

  updateCorrespondingFieldView(fieldViews: any, fieldviews_id: string) {
    let droppedX = fieldViews['1240'].layout.x;

    let totalUpdateCalls = 0;

    for (let item in this.previousStateOfGridHashMapForResize) {
      let currentX = this.previousStateOfGridHashMapForResize[item].x;

      if (droppedX < currentX) {
        totalUpdateCalls += 1;
      }
    }

    for (let item in this.previousStateOfGridHashMapForResize) {
      let currentX = this.previousStateOfGridHashMapForResize[item].x;
      let fieldview_id = this.previousStateOfGridHashMapForResize[item].id;
      let contentElement = this.previousStateOfGridHashMapForResize[
        item
      ].el.querySelector('.grid-stack-content');
      let field_id: string = contentElement
        ? contentElement.id.substring(0, 8)
        : '';

      if (droppedX < currentX && field_id !== '' && this.columns) {
        if (this.columns[field_id] !== undefined) {
          let fields: FieldInterface = {};
          let fieldViews: FieldInterface = {};
          let extra = {};
          getBifurcatedDataFromField(
            flattenObj(this.columns[field_id]),
            fields,
            fieldViews,
            extra,
          );
          fieldViews = unflattenObject(fieldViews);

          if (fieldViews['1240'].layout !== undefined) {
            fieldViews['1240'].layout.x =
              fieldViews['1240'].layout.x + this.defaultCols;
          }

          if (this.columns[field_id].fieldviews_id != undefined) {
            const userCredentials = this.commonService.getUserCredentials();
            const fieldViewData = {
              orgs_id: userCredentials.orgId,
              // departments_id: '00000001',
              users_id: userCredentials.userId,
              roles_id: userCredentials.roleId,
              data: { view: { ...fieldViews } },
              collection: 'fieldviews',
              query: [['_id', 'in', [this.columns[field_id].fieldviews_id]]],
            };

            console.log('This is going to update', fieldViewData);

            this.backendService.updateAPI(fieldViewData).subscribe(
              (fieldViewResult: any) => {
                console.log('!! response from updateAPI', fieldViewResult);
                this.snackBar.openFromComponent(ToasterComponent, {
                  duration: 5000,
                  horizontalPosition: 'start',
                  verticalPosition: 'bottom',
                  data: {
                    isSuccess: true,
                    title: fieldViewResult.message,
                  },
                });

                totalUpdateCalls -= 1;

                if (totalUpdateCalls == 0) {
                  this.commonService.changePage(0);
                }
                console.log('field updated', fieldViewResult);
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
                console.log('error while updating', error);
              },
            );
          }
          console.log('This is the changed fieldview', fieldViews);
        }
      }
    }
  }

  createFields(fields: FieldInterface, fieldViews: FieldInterface) {
    const userCredentials = this.commonService.getUserCredentials();
    const data = {
      orgs_id: userCredentials.orgId,
      // departments_id: '00000001',
      users_id: userCredentials.userId,
      roles_id: userCredentials.roleId,
      data: [fields],
      viewMapId: this.viewMapId.substring(0, 8),
      collection: 'fields',
      action: 1,
    };

    this.backendService.write(data).subscribe(
      (result: any) => {
        console.log('result of fields', result);
        this.droppedFieldKey = result.data[0].data._id;
        this.createNewFieldViews(fieldViews, result.data[0].data);
      },
      (err) => {
        console.log('search error: ', err);
      },
    );
  }

  // This creates field views on drag and drop of new fields
  createNewFieldViews(fieldViews: FieldInterface, field: FieldInterface) {
    let fieldId: string = field._id || '';
    let fieldKey: string = field.key || '';
    this.droppedFieldKey = fieldKey;
    const userCredentials = this.commonService.getUserCredentials();
    const data = {
      orgs_id: userCredentials.orgId,
      // departments_id: '00000001',
      users_id: userCredentials.userId,
      roles_id: userCredentials.roleId,
      data: [
        {
          name: fieldId,
          fields_id: fieldId,
          view: fieldViews,
        },
      ],
      collection: 'fieldviews',
      action: 1,
    };
    console.log('$FIELDVIEW createNew ', data);
    this.backendService.write(data).subscribe(
      (result: any) => {
        console.log('result of fieldViews', result);
        let viewMapObj: any = {
          key: fieldKey,
          fieldviews_id: result.data[0].data._id,
        };
        this.droppedFieldViewId = result.data[0].data._id;
        let floatingWindow = { ...field, ...result.data[0].data };
        floatingWindow['_id'] = fieldId;
        floatingWindow['field_id'] = fieldId;
        floatingWindow['fieldviews_id'] = result.data[0].data._id;
        this.commonService.handleSelect({
          field: floatingWindow,
          action: 'create', // can be existingField
        });
        this.updateViewMap(
          fieldId,
          fieldKey,
          result.data[0].data._id,
          fieldViews,
        );
        // this.insertInViewMap(viewMapObj, field, result.savedData);
      },
      (err) => {
        console.log('search error: ', err);
      },
    );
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

  onScroll(event: Event) {
    const targetDiv = event.target as HTMLElement;

    if (this.gridsterScrollContainer) {
      // Set the Gridster's scroll position to match the div2's scroll position
      // this.gridsterScrollContainer.scrollTop = targetDiv.scrollTop;
      this.gridsterScrollContainer.scrollLeft = targetDiv.scrollLeft;
    }
  }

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
    const column = document.getElementById(key + this.gridKey + 'column');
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
    const column = document.getElementById(key + this.gridKey + 'column');
    if (column) {
      this.renderer.setStyle(column, 'z-index', '1');
      this.renderer.setStyle(column, 'border', 'none');
    }
  }

  onDragOver() {
    console.log('This is the dragover');
  }

  onDragLeave(event: MouseEvent, element: any) {
    this.dragLeaveSubject.next({ event, element });
  }

  currentTarget!: HTMLElement;
  private handleDragOver(event: Event, column: FieldInterface) {
    var dropzone = event.currentTarget as HTMLElement;
    if (
      dropzone !== null &&
      dropzone !== undefined &&
      column.key !== undefined
    ) {
      this.currentTarget = dropzone;
      const element = document.getElementById(column.key + 'data+column');
      console.log('This is handle drag over', element);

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
  }

  private handleDragLeave(event: Event, column: FieldInterface) {
    console.log('This is handle drag leave');
    const dropzone = event.currentTarget as HTMLElement;
    if (column.key !== undefined) {
      const element = document.getElementById(column.key + 'data+column');
      this.renderer.setStyle(element, 'border', 'none');
    }
    dropzone.style.border = 'none';
  }

  private handleMouseOver(event: MouseEvent, element: any) {
    if (
      element.key !== undefined &&
      this.selectedKey == '' &&
      this.magicModeEnabled &&
      !this.columnReordering
    ) {
      const column = document.getElementById(element.key + 'column');
      if (column !== null) {
        this.renderer.setStyle(column, 'border-right', '1px solid #326EE9');
      }
    }
  }

  // OnMouseOver(element: FieldInterface) {
  //   clearTimeout(this.resizeTimeout);
  //   this.resizeTimeout = setTimeout(() => {
  //     if (
  //       element.key !== undefined &&
  //       this.selectedKey == '' &&
  //       this.magicModeEnabled &&
  //       !this.columnReordering
  //     ) {
  //       const column = document.getElementById(element.key + 'column');
  //       if (column !== null)
  //         this.renderer.setStyle(column, 'border-right', '1px solid #326EE9');
  //     }
  //   }, 50);
  // }

  private handleMouseLeave(event: MouseEvent, element: FieldInterface) {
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
          gridKey: this.gridKey,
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
          gridKey: this.gridKey,
        });
    }
  }

  onMouseDown(column: any, key: string) {
    console.log('This is the clicked column', column);
    if (this.columns !== undefined) {
      this.columns[key][1240].layout.cols =
        this.columns[key][1240].layout.cols - 2;
    }
  }

  opened() {
    let element = document.getElementById('hamburger');

    if (element && this.hamburgerItems) {
      console.log('This is the gridstack', this.grid);
      if (this.gridHam) {
        this.gridHam.destroy(false); // Destroy the existing GridStack instance to reinitialize
      }

      let rowOptions: GridStackOptions = {
        animate: false,
        handle: '.drag',
        disableDrag: false,
        disableResize: true,
        cellHeight: 32,
        margin: 0,
        minRow: Object.keys(this.hamburgerItems).length,
        maxRow: Object.keys(this.hamburgerItems).length,
        float: true,
        acceptWidgets: false,
        draggable: {
          handle: '.dragIcon',
          scroll: true,
        },
        resizable: {
          handles: 'e, se, s, sw, w',
        },
      };
      this.gridHam = GridStack.init(rowOptions, element);
      console.log('This is the gridstack', this.grid);
      this.gridHam.on('change', (event: Event, items: GridStackNode[]) => {
        this.repositionColumns(items);
      });
    }
  }

  close() {
    if (this.gridHam) {
      setTimeout(() => {
        this.gridHam.destroy(false); // Destroy the existing GridStack instance to reinitialize
      }, 200);
    }
  }

  repositionColumns(item: GridStackNode[]) {
    if (this.magicModeEnabled) {
      let hamKeys = Object.keys(this.hamburgerItems).sort((a, b) => {
        const valueA = this.hamburgerItems[a][1240].layout.x;
        const valueB = this.hamburgerItems[b][1240].layout.x;
        return valueA - valueB;
      });

      let changedKeys: any = item.sort((a, b) => {
        const valueA = a.y || 0;
        const valueB = b.y || 0;
        return valueA - valueB;
      });

      let updatedFieldViewX: any = {};
      updatedFieldViewX[changedKeys[0]['id']] =
        this.hamburgerItems[hamKeys[changedKeys[0].y]]['1240'].layout.x;

      changedKeys.forEach((key: any, i: number) => {
        if (i !== 0) {
          updatedFieldViewX[changedKeys[i]['id']] =
            updatedFieldViewX[changedKeys[i - 1].id] +
            this.hamburgerItems[changedKeys[i - 1].id]['1240'].layout.cols;
        }
      });
      console.log(
        'This is the input',
        this.hamburgerItems,
        hamKeys,
        changedKeys,
        updatedFieldViewX,
      );

      changedKeys.forEach((key: any, i: number) => {
        if (key !== '' && this.columns && key.id !== undefined) {
          let fields: FieldInterface = {};
          let fieldViews: FieldInterface = {};
          let extra = {};
          getBifurcatedDataFromField(
            flattenObj(this.hamburgerItems[key.id]),
            fields,
            fieldViews,
            extra,
          );

          fieldViews = unflattenObject(fieldViews);
          if (fieldViews['1240'].layout !== undefined) {
            fieldViews['1240'].layout.x = updatedFieldViewX[key.id];
          }

          const fieldViewData = {
            orgs_id: '00000002',
            // departments_id: '00000001',
            users_id: '00000001',
            roles_id: '00000001',
            data: { view: { ...fieldViews } },
            collection: 'fieldviews',
            // "viewMapId": "00000001",
            query: [['_id', 'in', [this.hamburgerItems[key.id].fieldviews_id]]],
          };

          console.log('This is updated', fieldViewData);

          if (this.hamburgerItems[key.id].fieldviews_id != undefined) {
            this.backendService.updateAPI(fieldViewData).subscribe(
              (fieldViewResult: any) => {
                if (i == changedKeys.length - 1) {
                  this.commonService.changePage(0);
                }
                this.snackBar.openFromComponent(ToasterComponent, {
                  duration: 5000,
                  horizontalPosition: 'start',
                  verticalPosition: 'bottom',
                  data: {
                    isSuccess: true,
                    title: fieldViewResult.message,
                  },
                });

                console.log('field updated', fieldViewResult);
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
                console.log('error while updating', error);
              },
            );
          }
        }
      });
    }
  }
}
