import {
  isNotPresent,
  insertFieldViewsIntoScreenSize,
  getRecursiveFvalue,
  unflattenObject,
  getBifurcatedDataFromField,
  flattenObj,
  removeFromViewMap,
} from './../../../../utilities/helpers';
import {
  Component,
  ElementRef,
  EventEmitter,
  HostListener,
  Input,
  Output,
  Renderer2,
  SimpleChanges,
  ViewChild,
} from '@angular/core';
import {
  FILTER_FIELDS,
  FORM_FIELDS,
  GRID_TYPES,
  GROUPBY_FIELDS,
  NAVBAR_FIELDS,
  NEW_COMPONENT_DATA,
  NEW_FIELDS_DATA,
  VAL_REPRESENTATION,
} from 'src/app/utilities/constants/constants';
import { EnumInterface } from 'src/app/utilities/interfaces/common.interface';
import FieldInterface from 'src/app/utilities/interfaces/field.interface';
import {
  CompactType,
  DisplayGrid,
  GridType,
  GridsterItem,
  GridsterConfig,
  GridsterComponent,
} from 'angular-gridster2';
import { CommonService } from 'src/app/core/commonServices/common.service';
import { Router } from '@angular/router';
import BreadcrumbInterface from 'src/app/utilities/interfaces/breadcrumb.interface';
import { BackendService } from 'src/app/core/commonServices/backend.service';
import ViewMapInterface from 'src/app/utilities/interfaces/viewMap.interface';
import { ToasterComponent } from 'src/app/shared/atomicComponents/toaster/toaster.component';
import { MatSnackBar } from '@angular/material/snack-bar';
import GridTypeInterface from 'src/app/utilities/interfaces/gridType.interface';
import { Subscription } from 'rxjs';
import {
  GridItemHTMLElement,
  GridStack,
  GridStackNode,
  GridStackOptions,
  GridStackWidget,
} from 'gridstack';
import { RelatedModalComponent } from 'src/app/shared/atomicComponents/relatedModal/relatedModal.component';
import { REMOVE_STYLES_ON_COMPONENT_DESTROY } from '@angular/platform-browser';
import { GridstackComponent } from 'gridstack/dist/angular';
import { NgStyle } from '@angular/common';
import { NavBarModalComponent } from 'src/app/shared/atomicComponents/navBarModal/navBarModal.component';
import { MatDialog } from '@angular/material/dialog';

@Component({
  selector: 'app-ui-builder',
  templateUrl: './ui-builder.component.html',
  styleUrls: ['./ui-builder.component.scss'],
})
export class UiBuilderComponent {
  /**
   * This component provides a rule engine that takes merged policy as an input and outputs the UI.
   */
  @Input() autoHeight: boolean = false;
  @Input() id!: string;
  @Input() gridsterPolicy: { [key: string]: FieldInterface } = {};
  @Input() totalColumns: number = 1;
  @Input() gridKey: string = '';
  @Input() element!: FieldInterface;

  @Input() bgColor!: string;
  VAL_REPRESENTATION: EnumInterface = VAL_REPRESENTATION;
  @Input() gridsterOptions!: GridsterConfig;
  @Input() viewMap!: ViewMapInterface;
  @Input() viewMapId!: string;
  @Input() tableData!: { [key: string]: any };
  @Input() magicModeEnabled: boolean = false;
  @Input() inputValue!: any;
  @Input() columns!: { [key: string]: FieldInterface } | undefined;
  @Input() unitOptions!: GridStackOptions;
  @Input() isFilter: boolean = false;
  @Input() isGroupBy: boolean = false;
  isMagic: boolean = false;
  @ViewChild('gridster') gridsterComponent!: GridsterComponent;
  columnWidth!: number;
  selectedSubscription!: Subscription;
  widgetDragStartSubscription!: Subscription;
  widgetDeleteSubscription!: Subscription;
  magicModeToggleSubscription!: Subscription;
  dragStartSubscription!: Subscription;
  widgetDragStopSubscription!: Subscription;
  widgetDroppedSubscription!: Subscription;
  applyFilterSubscription!: Subscription;
  numberOfCols: number = 60;
  uiFieldDragStop: boolean = false;
  uiFieldResizeStop: boolean = false;
  uiFieldDelete: boolean = false;
  totalUpdateCallsAfterDrop: number = 0;
  totalCols: number = 60;

  resizeTimeout!: ReturnType<typeof setTimeout>;
  viewId!: number;
  screenSize: string = '1240';
  changedItems: any = {};
  selectedElement: string = '';
  showHiddenElements: boolean = true;
  gridInitialized: boolean = false;
  dynamicallyAddedStyle!: any;
  previousStateOfGrid: any;
  uiFieldChangeDueToIncorrectDrop!: boolean;
  uiFieldChangeDueToDelete!: boolean;
  newField!: string;
  draggedItem: any;

  keysWithOperators!: {
    filterAndGroupBy: Array<string>;
    completeQuery: string;
    saved_section: string;
  };

  constructor(
    private commonService: CommonService,
    private router: Router,
    private backendService: BackendService,
    private snackBar: MatSnackBar,
    private renderer: Renderer2,
    private dialog: MatDialog,
  ) {}

  field: FieldInterface = {
    key: 'key1',
    label: 'label1',
  };

  breadcrumb!: BreadcrumbInterface[];

  print(item: any) {
    console.log('item:', item);
  }
  ngOnInit(): void {
    console.log('...inside init', this.gridKey, structuredClone(this.element));
    console.log('Gridster policy from ui builder', this.gridsterPolicy);

    this.applyFilterSubscription = this.commonService
      .getApplyFilterListener()
      .subscribe(
        (keysWithOperators: {
          filterAndGroupBy: Array<string>;
          completeQuery: string;
          saved_section: string;
        }) => {
          this.keysWithOperators = keysWithOperators;
        },
      );

    this.setGridStackOptions();
    this.viewId = Math.floor(1000 + Math.random() * 9000);
    const str = localStorage.getItem('breadcrumb');
    this.commonService
      .getHiddenELementListener()
      .subscribe((hidden: boolean) => {
        this.showHiddenElements = true;
      });
    if (str != null) {
      this.breadcrumb = JSON.parse(str);
    }
    this.magicModeEnabled = this.commonService.getMagicMode();

    if (this.router.url.includes('magic=true')) {
      this.magicModeEnabled = true;
    }
    this.widgetDragStartSubscription = this.commonService
      .getWidgetDragStart()
      .subscribe((obj: any) => {
        console.log('Objecttt ', obj, 'Id of element ', obj.element.id);
        let contentElement = obj.element.querySelector('.grid-stack-content');
        let id: string = contentElement
          ? contentElement.id.substring(0, 8)
          : '';
        console.log('Applying styles now', id, obj.element.id, this.gridKey);
        const newClassName = 'grid-stack-placeholder';
        let newClassStyles = '';

        if (
          !!NAVBAR_FIELDS[obj.element.id] &&
          (NAVBAR_FIELDS[obj.element.id] == true ||
            (Array.isArray(NAVBAR_FIELDS[obj.element.id]) &&
              NAVBAR_FIELDS[obj.element.id].includes(id)))
        ) {
          // Observe changes in the child elements of the host element

          // Define a new CSS class
          newClassStyles = `
            background: #E7F5E9;
            border: none;
          `;
        } else {
          this.uiFieldChangeDueToIncorrectDrop = true;
          newClassStyles = `
          background: #F5E7E7;
          border: none;
        `;
        }

        const styleElement = this.renderer.createElement('style');
        if (this.isGroupBy) {
          if (obj.element.id == 'newFields') {
            console.log('Applying error styles now ', this.gridKey);
            this.uiFieldChangeDueToIncorrectDrop = true;
            newClassStyles = `
            background: #F5E7E7;
            border: none;
          `;
          } else {
            this.uiFieldChangeDueToIncorrectDrop = false;
            newClassStyles = `
            background: #E7F5E9;
            border: none;
          `;
          }
          styleElement.innerHTML = `.group > .${newClassName} { ${newClassStyles} }`;
        } else if (this.isFilter) {
          console.log('Applying error styles now ', this.gridKey);
          if (obj.element.id == 'existingField') {
            this.uiFieldChangeDueToIncorrectDrop = true;
            newClassStyles = `
          background: #F5E7E7;
          border: none;
        `;
          } else {
            this.uiFieldChangeDueToIncorrectDrop = false;
            newClassStyles = `
            background: #E7F5E9;
            border: none;
          `;
          }
          styleElement.innerHTML = `.filter > .${newClassName} { ${newClassStyles} }`;
        } else {
          styleElement.innerHTML = `.uiBuilder > .${newClassName} { ${newClassStyles} }`;
        }
        console.log('Applying error styles now ', styleElement.innerHTML);

        // Create a <style> element and append it to the grid.el
        this.renderer.appendChild(this.grid.el, styleElement);

        this.dynamicallyAddedStyle = styleElement;

        this.previousStateOfGrid = this.grid.getGridItems().map((item) => ({
          x: item.getAttribute('gs-x'),
          y: item.getAttribute('gs-y'),
          el: item,
        }));
      });
    this.widgetDeleteSubscription = this.commonService
      .getWidgetDeleted()
      .subscribe((element: any) => {
        if (this.grid.opts) {
          console.log('ELEMENTTTT ', element, this.grid, this.gridsterPolicy);
          let widgets: GridItemHTMLElement[] = this.grid.getGridItems();

          widgets.forEach((widget: any) => {
            console.log(
              'This is deleted',
              widget,

              element.fieldviews_id,
            );
            console.log('This is the node', widget.gridstackNode);

            if (widget.gridstackNode.id == element.fieldviews_id) {
              console.log('This is matched fieldview', widget);
              this.uiFieldChangeDueToDelete = true;

              //handle a case where there are no change events
              let objectKeys = Object.keys(this.gridsterPolicy).sort((a, b) => {
                const valueA = this.gridsterPolicy[a][1240].layout.y;
                const valueB = this.gridsterPolicy[b][1240].layout.y;
                return valueA - valueB;
              });

              const fieldViewToBeDeleted = {
                orgs_id: '00000002',
                // departments_id: '00000001',
                users_id: '00000001',
                roles_id: '00000011',
                collection: 'fieldviews',
                query: [
                  ['_id', 'in', [element.fieldviews_id]],
                  // more array can be added
                ],
              };
              this.backendService.delete(fieldViewToBeDeleted).subscribe(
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
                      element.fieldviews_id,
                    );
                    if (this.viewMap['header'] && !removedFieldViewId) {
                      removedFieldViewId = removeFromViewMap(
                        this.viewMap['header'],
                        element.fieldviews_id,
                      );
                    }
                    if (this.viewMap['footer'] && !removedFieldViewId) {
                      removedFieldViewId = removeFromViewMap(
                        this.viewMap['footer'],
                        element.fieldviews_id,
                      );
                    }
                  }

                  if (removedFieldViewId) {
                    const viewMapToBeUpdated = {
                      orgs_id: '00000002',
                      // departments_id: '00000001',
                      users_id: '00000001',
                      roles_id: '00000001',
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
                        if (element._id == objectKeys[objectKeys.length - 1]) {
                          if (this.element._id)
                            this.commonService.setHandleFormDelete(
                              this.element._id,
                            );
                        }
                        // this.notifyMain();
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
          });
        }
      });

    this.magicModeToggleSubscription = this.commonService
      .getMagicModeToggle()
      .subscribe((element: { [key: string]: string | boolean }) => {
        if (typeof element['isMagicEnabled'] == 'boolean') {
          this.magicModeEnabled = element['isMagicEnabled'];
          if (this.magicModeEnabled) {
            this.gridstackEventListeners();
          } else {
            this.gridstackBlockEventListeners();
          }
        }
      });

    //This listener is for editing field and fieldView of selected element
    this.selectedSubscription = this.commonService
      .getSelectedElement()
      .subscribe((elementKey: GridTypeInterface) => {
        const preSelectedElement = this.commonService.getSelectedElementKey();
        // console.log('This is selected element', elementKey);
        console.log(
          'Selected Element',
          elementKey,
          preSelectedElement,
          this.gridsterPolicy,
        );
        if (
          this.magicModeEnabled &&
          elementKey.grid == GRID_TYPES[0] &&
          preSelectedElement.key !== elementKey.key &&
          elementKey.gridKey == this.gridKey &&
          this.gridsterPolicy[elementKey.key] !== undefined
        ) {
          console.log('Inside first if');
          this.commonService.handleSelect({
            field: this.gridsterPolicy[elementKey.key],
            action: 'edit',
          });
          setTimeout(() => {
            this.commonService.setSelectedElementKey(elementKey);
          }, 100);
          const element = document.getElementById(
            elementKey.key + this.gridKey + 'ui',
          );
          if (element !== undefined)
            this.renderer.setStyle(element, 'border', '1px solid #30D5C8');
        }

        //This condition de-selects the element of different gridKey and select is in another
        if (
          preSelectedElement.key !== '' &&
          preSelectedElement.grid == GRID_TYPES[0] &&
          elementKey.grid !== GRID_TYPES[0] &&
          this.gridsterPolicy[preSelectedElement.key] !== undefined
        ) {
          const element = document.getElementById(
            preSelectedElement.key + this.gridKey + 'ui',
          );
          console.log('Inside third if', element);
          if (element !== undefined && element !== null)
            this.renderer.setStyle(element, 'border', 'none');
        }

        //This condition de-selects of the same grid
        if (
          preSelectedElement.key !== '' &&
          preSelectedElement.grid == GRID_TYPES[0] &&
          preSelectedElement.key !== elementKey.key &&
          this.gridsterPolicy[preSelectedElement.key] !== undefined
        ) {
          const element = document.getElementById(
            preSelectedElement.key + this.gridKey + 'ui',
          );

          console.log('Inside third if', element);
          if (element !== undefined && element !== null)
            this.renderer.setStyle(element, 'border', 'none');
        }

        //This condition de-selects selected element when selected element if clicked
        if (
          preSelectedElement.grid == GRID_TYPES[0] &&
          preSelectedElement.grid == elementKey.grid &&
          preSelectedElement.key == elementKey.key &&
          this.gridsterPolicy[preSelectedElement.key] !== undefined
        ) {
          const element = document.getElementById(
            preSelectedElement.key + this.gridKey + 'ui',
          );
          this.commonService.handleSelect({
            field: this.gridsterPolicy[elementKey.key],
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
      });

    this.widgetDragStopSubscription = this.commonService
      .getWidgetDragStop()
      .subscribe((obj: any) => {
        if (
          this.dynamicallyAddedStyle &&
          this.dynamicallyAddedStyle.parentNode === this.grid.el
        ) {
          this.uiFieldChangeDueToIncorrectDrop = false;
          this.renderer.removeChild(this.grid.el, this.dynamicallyAddedStyle);
          this.dynamicallyAddedStyle = null; // Reset reference
        }
      });

    this.widgetDroppedSubscription = this.commonService
      .getWidgetDropped()
      .subscribe((draggedItem: any) => {
        // Create a new element for the widget
        console.log(
          'Dropped item in magic navbar ',
          draggedItem,
          'this dragged item',
          this.draggedItem,
        );
        const widgetElement = document.createElement('div');
        widgetElement.classList.add('grid-stack-item');
        widgetElement.classList.add('componentsCards');
        let contentElement = draggedItem.querySelector('.grid-stack-content');

        if (contentElement) {
          const contentWrapper = document.createElement('div');
          contentWrapper.classList.add('grid-stack-item-content');
          contentWrapper.classList.add('fillParent');
          widgetElement.appendChild(contentElement.cloneNode(true));
        }

        // Assign the gridstack attributes to the element
        widgetElement.setAttribute('gs-w', '1');
        widgetElement.setAttribute('gs-h', '1');
        widgetElement.setAttribute('gs-x', this.draggedItem.x);
        widgetElement.setAttribute('gs-y', this.draggedItem.y);

        const id = draggedItem.id;
        // // Create the new div element
        console.log('Dragged ID in widget dropped ', id);
        widgetElement.id = 'components';
        this.grid.el.appendChild(widgetElement);
        this.grid.makeWidget(widgetElement);
        if (id == 'groupBy') {
          // Append the new div to gridNewFields
          // Add the new element to the grid
          widgetElement.id = 'groupBy';
          this.grid.el.appendChild(widgetElement);
          this.grid.makeWidget(widgetElement);
        } else if (id == 'filters') {
          // Append the new div to gridNewFields
          // Add the new element to the grid
          widgetElement.id = 'filters';
          this.grid.el.appendChild(widgetElement);
          this.grid.makeWidget(widgetElement);
        }
      });
  }

  grid!: GridStack;
  listeningGridEvents: boolean = false;
  rowOptions: GridStackOptions = {
    staticGrid: false,
    animate: false,
    handle: '.drag',
    disableDrag: false,
    disableResize: true,
    cellHeight: 16,
    margin: 0,
    float: true,
    minRow: 10,
    acceptWidgets: true,
    draggable: {
      handle: '.drag',
      scroll: true,
    },
    // resizable: {
    //   handles: 'e, se, s, sw, w',
    // },
  };

  @ViewChild('gridster', { static: true }) gridsterElement!: ElementRef;

  private initializeGridStack(): void {
    let element = document.getElementById(
      this.element && this.element.key
        ? (this.element.key as string)
        : this.viewMapId,
    );

    console.log('This is the gridstack', element);

    if (element) {
      if (this.grid) {
        this.grid.destroy(false); // Destroy the existing GridStack instance to reinitialize
      }
      console.log(
        'Initialising gridstack',
        this.totalColumns,
        structuredClone(this.rowOptions),
        structuredClone(this.gridKey),
      );
      if (isNotPresent(this.unitOptions)) {
        this.grid = GridStack.init(this.rowOptions, element);
      } else {
        this.grid = GridStack.init(this.unitOptions, element);
      }
      this.grid.column(this.totalColumns, 'none');
      this.gridInitialized = true;
      // this.renderer.setStyle(
      //   element,
      //   'background-size',
      //   `100px 62px, calc(${
      //     100 / (this.grid.getColumn() as number)
      //   }% + 0px) 100px, 20px 20px, 20px 20px`
      // );

      this.gridstackEventListeners();

      // this.applyCustomColumnStyles(60);
    }
  }

  gridstackBlockEventListeners() {
    if (!this.magicModeEnabled && this.grid) {
      console.log('Blocking events');
      this.grid.setStatic(true);
      this.grid.opts.disableDrag =
        this.isFilter || this.isGroupBy || !!this.rowOptions.staticGrid
          ? true
          : false;
      this.listeningGridEvents = false;
    }
  }

  gridstackEventListeners() {
    // console.log('This is init', this.grid.el);

    if (this.magicModeEnabled && this.grid) {
      console.log('Condition true', this.grid);
      this.listeningGridEvents = true;

      this.grid.setStatic(
        this.rowOptions.staticGrid != undefined
          ? this.rowOptions.staticGrid
          : true,
      );

      this.grid.opts.disableDrag =
        this.isFilter || this.isGroupBy || !!this.rowOptions.staticGrid
          ? true
          : false;
      if (!this.isFilter && !this.isGroupBy && !this.rowOptions.staticGrid) {
        this.grid.movable('.grid-stack-item', true);
      }
      // this.grid.opts.disableDrag = false;
      // this.grid.movable('.grid-stack-item', true);

      // this.grid.opts.disableResize = false;
      // this.grid.resizable('.grid-stack-item', true);

      this.grid.on('change', (event: Event, items: GridStackNode[]) => {
        let changedItems: any = {};
        const previousGridKey = this.commonService.getFilterAndGroupByGridKey();
        console.log(
          'Change event in uiBuilder ',
          event,
          items,
          this.gridKey,
          ' previous grid key ',
          previousGridKey,
        );
        if (previousGridKey == this.gridKey) {
          items.forEach((item: GridStackNode) => {
            console.log('This is change', item);
            let node: GridStackNode = item.el?.gridstackNode || {};
            let contentElement = item.el?.querySelector('.grid-stack-content');
            let id: string = contentElement
              ? contentElement.id.substring(0, 8)
              : '';
            changedItems[id] = node;
          });
          this.changedItems = { ...this.changedItems, ...changedItems };
          console.log('Changed items in UiBuilder', changedItems);
          if (!this.uiFieldChangeDueToIncorrectDrop) {
            this.uiChanged(changedItems);
          }
        }
      });

      this.grid.on('resizestop', (event: Event, el: GridItemHTMLElement) => {
        if (el !== null) {
          // let width = parseInt(el.getAttribute('gs-w')) || 0;
          // or all values...
          let node: GridStackNode = el.gridstackNode || {}; // {x, y, width, height, id, ....}
          let contentElement = el?.querySelector('.grid-stack-content');
          let id: string = contentElement
            ? contentElement.id.substring(0, 8)
            : '';
          this.gridsterPolicy[id][1240]['layout'] = {
            x: node.x,
            y: node.y,
            cols: node.w,
            rows: node.h,
          };

          this.onPositionChanged(id);
          console.log('Item is resized', node);
          this.uiFieldResizeStop = true;
        }
      });

      this.grid.on(
        'dropped',
        (
          event: Event,
          previousWidget: GridStackNode,
          newWidget: GridStackNode,
        ) => {
          console.log(
            '...inside ui builder',
            structuredClone(this.gridsterPolicy),
            this.gridKey,
            previousWidget,
            newWidget,
          );

          // this.commonService.setWidgetDropped(previousWidget.el);
          let contentElement = previousWidget.el?.querySelector(
            '.grid-stack-content',
          );
          let id: string = contentElement ? contentElement.id : '';
          let dropId = previousWidget.el?.id || '';
          console.log('Drop ID in uiBuilder ', dropId);
          console.log('further check', NAVBAR_FIELDS[dropId], id);

          //! DO THIS ACCORDING TO VIEW
          if (
            !this.isGroupBy &&
            !this.isFilter &&
            !!NAVBAR_FIELDS[dropId] &&
            ((typeof NAVBAR_FIELDS[dropId] == 'boolean' &&
              NAVBAR_FIELDS[dropId] == true) ||
              (typeof NAVBAR_FIELDS[dropId] != 'boolean' &&
                NAVBAR_FIELDS[dropId].includes(id)))
          ) {
            this.addWidget(id, dropId, previousWidget, newWidget);
          } else if (
            this.isFilter &&
            !!FILTER_FIELDS[dropId] &&
            Array.isArray(FILTER_FIELDS[dropId]) &&
            FILTER_FIELDS[dropId].includes(id)
          ) {
            //Add Widget
            this.addWidget(id, dropId, previousWidget, newWidget);
          } else if (
            this.isGroupBy &&
            !!GROUPBY_FIELDS[dropId] &&
            GROUPBY_FIELDS[dropId] == true
          ) {
            // Add Widget
            this.addWidget(id, dropId, previousWidget, newWidget);
          } else {
            if (newWidget.el) {
              this.grid.removeAll();

              // Re-add items from previous state
              this.previousStateOfGrid.forEach((item: any) => {
                this.grid.addWidget(item.el, { x: item.x, y: item.y });
              });
            }
          }
          this.commonService.setWidgetDropped(previousWidget.el);

          // else {
          //   if (newWidget.el) {
          //     this.grid.removeAll();

          //     // Re-add items from previous state
          //     this.previousStateOfGrid.forEach((item: any) => {
          //       this.grid.addWidget(item.el, { x: item.x, y: item.y });
          //     });
          //     this.commonService.setWidgetDropped(previousWidget.el);
          //   }
          //   let data = [];
          //   let item: any = {};
          //   if (dropId == 'components') {
          //     data = NEW_COMPONENT_DATA[id];
          //     item = {
          //       data: data,
          //       action: 'create',
          //     };
          //   } else if (dropId == 'newFields') {
          //     data = NEW_FIELDS_DATA[id];
          //     item = {
          //       data: data,
          //       action: 'create',
          //     };
          //   } else if (dropId == 'existingField') {
          //     console.log('>> inside existing fields drop');

          //     let label = previousWidget.el?.getAttribute('label');
          //     let key = previousWidget.el?.getAttribute('key');
          //     let id = previousWidget.el?.getAttribute('field_id');
          //     item = {
          //       label,
          //       action: 'existingFields',
          //       key,
          //       _id: id,
          //       field_id: id,
          //     };
          //   }
          //   let itemComponent = {
          //     x: newWidget.x,
          //     y: newWidget.y,
          //     cols: newWidget.w,
          //     rows: newWidget.h,
          //   };

          //   if (data.length > 0 || item.key !== undefined) {
          //     this.onEmptyCell(item, itemComponent, id, dropId);
          //     console.log('onemptycell called');
          //   }

          //   setTimeout(() => {
          //     console.log(
          //       'apis done',
          //       structuredClone(this.gridsterPolicy),
          //       this.newField
          //     );
          //     if (this.gridsterPolicy[this.newField]) {
          //       this.commonService.handleSelect({
          //         field: this.gridsterPolicy[this.newField] as any,
          //         action: 'edit',
          //       });
          //     }
          //   }, 1000);
          // }
        },
      );

      this.grid.on('dragstart', (event, item) => {
        console.log(
          'Getting drag start event ',
          event,
          this.gridKey,
          ' item ',
          item,
        );
        this.commonService.setFilterAndGroupByGridKey(this.gridKey);
        let node: GridStackNode = item.gridstackNode || {};
        this.draggedItem = {
          x: structuredClone(node.x),
          y: structuredClone(node.y),
          w: node.w,
          h: node.h,
        };
        this.commonService.setWidgetDragStart(event, item);
        // this.previousStateOfGrid = this.grid.getGridItems().map((item) => ({
        //   x: item.getAttribute('gs-x'),
        //   y: item.getAttribute('gs-y'),
        //   el: item,
        // }));
        // console.log()
      });
      this.grid.on('drag', (event) => {
        console.log('Getting drag event ', event, this.gridKey);
        //   const newClassName = 'grid-stack-placeholder';
        //   let newClassStyles = '';
        //   const styleElement = this.renderer.createElement('style');
        //   if (this.isGroupBy) {
        //     console.log('Applying error styles now ', this.gridKey);
        //     this.uiFieldChangeDueToIncorrectDrop = true;
        //     newClassStyles = `
        //     background: #F5E7E7;
        //     border: none;
        //   `;
        //     styleElement.innerHTML = `.group > .${newClassName} { ${newClassStyles} }`;
        //   } else if (this.isFilter) {
        //     console.log('Applying error styles now ', this.gridKey);
        //     this.uiFieldChangeDueToIncorrectDrop = true;
        //     newClassStyles = `
        //   background: #F5E7E7;
        //   border: none;
        // `;
        //     styleElement.innerHTML = `.filter > .${newClassName} { ${newClassStyles} }`;
        //   }
        //   // else {
        //   //   styleElement.innerHTML = `.uiBuilder > .${newClassName} { ${newClassStyles} }`;
        //   // }
        //   console.log('newClassStyles ', newClassStyles);
        //   // styleElement.innerHTML = `.uiBuilder > .${newClassName} { ${newClassStyles} }`;
        //   console.log('Applying error styles now ', styleElement.innerHTML);

        //   // Create a <style> element and append it to the grid.el
        //   this.renderer.appendChild(this.grid.el, styleElement);

        //   this.dynamicallyAddedStyle = styleElement;
      });
      this.grid.on('dragstop', (event) => {
        this.uiFieldDragStop = true;
      });
    }
  }

  addWidget(
    id: string,
    dropId: string,
    previousWidget: GridStackNode,
    newWidget: GridStackNode,
  ) {
    let data = [];
    let item: any = {};
    if (dropId == 'components') {
      data = NEW_COMPONENT_DATA[id];
      item = {
        data: data,
        action: 'create',
      };
    } else if (dropId == 'newFields') {
      data = NEW_FIELDS_DATA['0'];
      item = {
        data: data,
        action: 'create',
      };
    } else if (dropId == 'existingField') {
      console.log('inside existing field');

      let label = previousWidget.el?.getAttribute('label');
      let key = previousWidget.el?.getAttribute('key');
      let id = previousWidget.el?.getAttribute('field_id');
      item = {
        label,
        action: 'existingField',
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
      this.onEmptyCell(item, itemComponent, id, dropId);
    }
    this.setGridStackOptions();
  }

  uiFieldAutoResized(changedItems: any) {
    let gridNodes: GridStackWidget[] | GridStackOptions =
      this.grid.save() as GridStackWidget[];
    console.log('Grid Items from uiFieldAutoResized');
    let cols = 0;
    let numCols = 0;
    let nodeLayout: any = [];

    gridNodes.forEach((node: GridStackWidget, index) => {
      // console.log('These are grid items', node);
      let childCols: any = structuredClone(node.w) || 1;
      nodeLayout[index] = structuredClone(node);
      cols += childCols;
      numCols++;
      console.log('SOmethiNGGG', cols, numCols);
    });

    console.log('These are the results', cols, this.totalCols, numCols);

    if (cols < this.totalCols) {
      let distributeCols = Math.floor((this.totalCols - cols) / (numCols - 1));
      let leftOverCols = (this.totalCols - cols) % (numCols - 1);
      console.log('Number of columns in table', distributeCols, leftOverCols);
      gridNodes.forEach((node: GridStackWidget, index) => {
        console.log('These are grid items', node);

        if (index !== 0) {
          nodeLayout[index].w = nodeLayout[index].w + distributeCols;
          if (index > 1) {
            nodeLayout[index].x = nodeLayout[index].x + distributeCols;
          }
          if (index == nodeLayout.length - 1) {
            nodeLayout[index].w = nodeLayout[index].w + leftOverCols;
          }
        }
      });

      console.log('Resized layout is', nodeLayout);

      nodeLayout.forEach((node: any, index: number) => {
        if (this.columns !== undefined && this.columns[node.id] !== undefined) {
          let fields: FieldInterface = {};
          let fieldViews: FieldInterface = {};
          let extra = {};
          getBifurcatedDataFromField(
            flattenObj(this.columns[node.id]),
            fields,
            fieldViews,
            extra,
          );
          fieldViews = unflattenObject(fieldViews);

          if (fieldViews['1240'].layout !== undefined) {
            fieldViews['1240'].layout.x = node.x;
            fieldViews['1240'].layout.y = node.y;
            fieldViews['1240'].layout.rows = node.h || 1;
            fieldViews['1240'].layout.cols = node.w || 1;
          }

          if (this.columns[node.id].fieldviews_id != undefined) {
            const fieldViewData = {
              orgs_id: '00000002',
              departments_id: '00000001',
              users_id: '00000001',
              roles_id: '00000001',
              data: { view: { ...fieldViews } },
              source: 'fieldviews',
              // "viewMapId": "00000001",
              query: [['_id', 'in', [this.columns[node.id].fieldviews_id]]],
            };

            console.log('Updating this field', fieldViewData);

            if (this.columns[node.id].key !== 'check') {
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
                  if (index == nodeLayout.length - 1) {
                    this.commonService.changePage(0);
                    this.changedItems = [];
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
        }
      });
    } else {
      let itemKeys = Object.keys(changedItems);
      itemKeys.forEach((item: any, index: number) => {
        console.log('This is the item', item, this.columns);

        if (this.columns !== undefined && this.columns[item] !== undefined) {
          let fields: FieldInterface = {};
          let fieldViews: FieldInterface = {};
          let extra = {};
          getBifurcatedDataFromField(
            flattenObj(this.columns[item]),
            fields,
            fieldViews,
            extra,
          );
          fieldViews = unflattenObject(fieldViews);

          if (fieldViews['1240'].layout !== undefined) {
            fieldViews['1240'].layout.x = changedItems[item].x;
            fieldViews['1240'].layout.y = changedItems[item].y;
            fieldViews['1240'].layout.rows = changedItems[item].h || 1;
            fieldViews['1240'].layout.cols = changedItems[item].w || 1;
          }

          if (this.columns[item].fieldviews_id != undefined) {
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

            console.log('Updating this field', fieldViewData);
            if (this.columns[item].key !== 'check') {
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
                  if (index == itemKeys.length - 1) {
                    this.commonService.changePage(0);
                    this.changedItems = [];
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
        }
      });
    }
  }
  uiChanged(changedItems: any) {
    let changedKeys = Object.keys(changedItems);
    changedKeys.forEach((key: string) => {
      if (this.gridsterPolicy[key] != undefined) {
        let fields: FieldInterface = {};
        let fieldViews: FieldInterface = {};
        let extra = {};
        getBifurcatedDataFromField(
          flattenObj(this.gridsterPolicy[key]),
          fields,
          fieldViews,
          extra,
        );
        fieldViews = unflattenObject(fieldViews);
        if (fieldViews['1240'].layout !== undefined) {
          fieldViews['1240'].layout.x = changedItems[key].x;
          fieldViews['1240'].layout.y = changedItems[key].y;
          fieldViews['1240'].layout.rows = changedItems[key].h;
          fieldViews['1240'].layout.cols = changedItems[key].w;
        }
        if (this.gridsterPolicy[key].fieldviews_id != undefined) {
          const fieldViewData = {
            orgs_id: '00000002',
            // departments_id: '00000001',
            users_id: '00000001',
            roles_id: '00000001',
            data: { view: { ...fieldViews } },
            collection: 'fieldviews',
            // "viewMapId": "00000001",
            query: [['_id', 'in', [this.gridsterPolicy[key].fieldviews_id]]],
          };
          this.backendService
            .updateAPI(fieldViewData)
            .subscribe((fieldViewResult: any) => {
              console.log('!!response from updateApi', fieldViewResult);
            });
        }
      }
    });
  }

  setGridStackOptions() {
    this.rowOptions =
      this.unitOptions != undefined
        ? this.unitOptions
        : {
            staticGrid: false,
            handle: '.drag',
            animate: false,
            disableDrag: false,
            disableResize: true,
            cellHeight: 16,
            margin: 0,
            float: false,
            minRow: 10,
            acceptWidgets: true,
            draggable: {
              handle: '.drag',
              scroll: true,
            },
            // resizable: {
            //   handles: 'e, se, s, sw, w',
            // },
          };
  }

  ngAfterViewInit(): void {
    // this.calculateColumnWidth();
    console.log('Init is called');
    if (this.viewMapId == undefined) {
      this.viewMapId = Math.random().toString();
    }

    // this.initializeGridStack();
    // this.applyCustomColumnStyles(60);
  }

  ngOnDestroy() {
    this.selectedSubscription.unsubscribe();
    this.magicModeToggleSubscription.unsubscribe();
    // this.dragStartSubscription.unsubscribe();
    if (this.grid) {
      this.grid.destroy(false);
    }
  }

  ngOnChanges(changes: SimpleChanges): void {
    console.log('...inside change');

    console.log(
      'A change has happened',
      changes['gridsterPolicy'],
      this.gridsterElement,
    );
    if (changes['gridsterPolicy'] && this.gridsterPolicy) {
      console.log('A change has happened', changes);
      setTimeout(() => {
        this.initializeGridStack();
      }, 100);
    }
    // this.setGridsterOptions();
    this.setGridStackOptions();
  }

  callCta(item: FieldInterface) {
    const editMode = this.commonService.getEditMode();
    if (
      item['cta'] &&
      item?.cta['click'] &&
      item?.cta['click'].detail.url == 'toggleEditMode'
    ) {
      this.commonService.callCta(item);
    }

    if (!isNotPresent(item.cta) && !editMode) {
      this.commonService.callCta(item);
    }
  }

  selectItem(item: string, event: any, id: string = '') {
    event.stopPropagation();
    const presetElement = this.commonService.getSelectedElementKey();
    const element = document.getElementById(
      presetElement.key + presetElement.gridKey + 'ui',
    );
    if (!!element) {
      this.renderer.setStyle(element, 'border', 'none');
    }
    if (id == 'saved') {
      this.commonService.handleSelect({
        field: this.gridsterPolicy[item],
        action: 'deselect',
      });
    } else {
      if (this.magicModeEnabled) {
        if (!!item)
          this.commonService.setSelectedElement({
            key: item,
            grid: GRID_TYPES[0],
            gridKey: this.gridKey,
          });
      }
    }
  }

  //-----------draggable code experimentation
  onDragStart(event: any, item: FieldInterface) {
    if (item['action'] == undefined) item['action'] = 'create';
    item['gridKey'] = this.gridKey;
    event?.dataTransfer.setData('application/json', JSON.stringify(item));
    event.dataTransfer.dropEffect = 'move';
  }
  //-----------------------------------------

  onEmptyCell(item: any, itemComponent: any, id: any, dropId: any) {
    console.log('DROPPED item', item, itemComponent, id, dropId);
    let droppedElement = item;
    let action = droppedElement['action'];
    const keysInPolicy = Object.keys(this.gridsterPolicy);

    console.log('Action is', action, droppedElement, keysInPolicy);
    if (action === 'create' && droppedElement.data !== undefined) {
      // droppedElement = droppedElement['1240'];
      let fieldViews = droppedElement.data[1];
      let fields = droppedElement.data[0];

      // !SCREEN SIZE HARDCODED
      fieldViews['1240']['layout'].x = itemComponent.x;
      fieldViews['1240']['layout'].y = itemComponent.y;
      fieldViews['1240']['layout'].rows = itemComponent.rows;
      fieldViews['1240']['layout'].cols = itemComponent.cols;
      if (id == '12') {
        this.openNavDialog(fields, fieldViews, dropId);
      }
      console.log(
        '...input for creating fields',
        droppedElement.data,
        structuredClone(fields),
        structuredClone(fieldViews),
      );
      if (id == '0' || id == '3' || id == '1') {
        this.createFields(fields, fieldViews);
      }
    } else if (
      action === 'existingField' &&
      !keysInPolicy.includes(droppedElement.key)
    ) {
      droppedElement['1240'] = {
        layout: {},
      };
      droppedElement['1240']['layout'].x = itemComponent.x;
      droppedElement['1240']['layout'].y = itemComponent.y;
      droppedElement['1240']['layout'].rows = itemComponent.rows || 1;
      droppedElement['1240']['layout'].cols = itemComponent.cols || 1;

      console.log(
        'calling createExistingFieldViews',
        structuredClone(itemComponent),
        structuredClone(droppedElement),
      );

      this.createExistingFieldViews(itemComponent, droppedElement);
    } else {
      this.throwError('Cannot add same field twice');
    }
  }
  openNavDialog(
    fields: FieldInterface,
    fieldViews: FieldInterface,
    dropId: any,
  ) {
    const dialogRef = this.dialog.open(NavBarModalComponent, {
      height: '620px',
      width: '320px',
      data: { dropId },
    });
    dialogRef.afterClosed().subscribe((result) => {
      console.log('The dialog was closed', result);
      if (result) {
        this.createFields(fields, fieldViews);
      }
      this.commonService.changePage(0);
    });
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

  //calls API on change of position
  onPositionChanged(item: string) {
    if (this.magicModeEnabled) {
      let fields: FieldInterface = {};
      let fieldViews: FieldInterface = {};
      let extra = {};
      getBifurcatedDataFromField(
        flattenObj(this.gridsterPolicy[item]),
        fields,
        fieldViews,
        extra,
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
        query: [['_id', 'in', [this.gridsterPolicy[item].fieldviews_id]]],
      };

      if (this.gridsterPolicy[item].fieldviews_id != undefined) {
        this.backendService.updateAPI(fieldViewData).subscribe(
          (fieldViewResult: any) => {
            console.log(
              '!! response from updateAPI on position change',
              fieldViewResult,
            );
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
  }

  // This creates fields on drag and drop of new fields
  createFields(fields: FieldInterface, fieldViews: FieldInterface) {
    console.log(
      'creating new fields',
      structuredClone(fields),
      structuredClone(fieldViews),
    );

    const data = {
      orgs_id: '00000002',
      // departments_id: '00000001',
      users_id: '00000001',

      roles_id: '00000001',
      data: [fields],
      viewMapId: this.viewMapId.substring(0, 8),
      collection: 'fields',
      action: 1,
    };
    console.log('Create fields API called');

    this.backendService.write(data).subscribe(
      (result: any) => {
        console.log('!! response from write', result);
        this.newField = result.data[0].data._id;
        this.snackBar.openFromComponent(ToasterComponent, {
          duration: 5000,
          horizontalPosition: 'start',
          verticalPosition: 'bottom',
          data: {
            isSuccess: true,
            title: result.message,
          },
        });
        this.createFieldViews(fieldViews, result.data[0].data);
      },
      (error) => {
        console.log('!! error from write', error);
        this.snackBar.openFromComponent(ToasterComponent, {
          duration: 5000,
          horizontalPosition: 'start',
          verticalPosition: 'bottom',
          data: {
            isError: true,
            title: error.error.message,
          },
        });
        console.log('search error: ', error);
      },
    );
  }

  // This creates field views on drag and drop of existing fields
  createExistingFieldViews(itemComponent: any, item: any) {
    let fieldId: string = item._id;
    let fieldKey: string = item.key;

    //! CAN BE OPTIMIZED
    let fieldViews: FieldInterface = {
      valRepresentation: 31,
      label: item['1240'].label,
      '1240': {
        visibility: 1,
        layout: item['1240'].layout,
        theme: {
          'font-size': '12px !important',
          'font-weight': '400',
        },
      },
    };

    const data = {
      orgs_id: '00000002',
      // departments_id: '00000002',
      users_id: '00000001',
      roles_id: '00000001',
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

    this.backendService.write(data).subscribe(
      (result: any) => {
        console.log('!! response from write', result);
        let fieldviews_id = result.data[0].data._id;
        let viewMapObj: any = {
          key: fieldKey,
          fieldviews_id: result.data[0].data._id,
        };

        let fieldObj = {
          _id: fieldId,
        };
        //Use by shubham while adding navbar model
        // this.insertInViewMap(viewMapObj, field, result.data[0].data);
        this.insertInViewMapTemp(
          fieldId,
          fieldKey,
          viewMapObj.fieldviews_id,
          result.data[0].data,
          item,
        );

        // this.insertInViewMap(viewMapObj, fieldObj, result.data[0].data);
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
      (error) => {
        console.log('!! error from write', error);
        this.snackBar.openFromComponent(ToasterComponent, {
          duration: 5000,
          horizontalPosition: 'start',
          verticalPosition: 'bottom',
          data: {
            isError: true,
            title: error.error.message,
          },
        });
        console.log('search error: ', error);
      },
    );
  }

  // This creates field views on drag and drop of new fields
  createFieldViews(fieldViews: FieldInterface, field: FieldInterface) {
    let fieldId: string = field._id || '';
    let fieldKey: string = field.key || '';

    const data = {
      orgs_id: '00000002',
      // departments_id: '00000002',
      users_id: '00000001',
      roles_id: '00000001',
      action: 1,
      data: [
        {
          name: fieldId,
          fields_id: fieldId,
          view: fieldViews,
        },
      ],
      collection: 'fieldviews',
    };

    console.log(
      'before field view called',
      structuredClone(data),
      structuredClone(fieldViews),
      structuredClone(field),
    );

    this.backendService.write(data).subscribe(
      (result: any) => {
        console.log('!! response from write', result);
        let viewMapObj: any = {
          key: fieldKey,
          fieldviews_id: result.data[0].data._id,
        };
        //Use by shubham while adding navbar model
        // this.insertInViewMap(viewMapObj, field, result.data[0].data);
        this.insertInViewMapTemp(
          fieldId,
          fieldKey,
          viewMapObj.fieldviews_id,
          fieldViews,
          field,
        );

        console.log(
          'before insertInViewMapTemp',
          structuredClone(this.viewMap),
          structuredClone(this.viewMapId),
        );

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
      (error) => {
        console.log('!! error from write', error);
        this.snackBar.openFromComponent(ToasterComponent, {
          duration: 5000,
          horizontalPosition: 'start',
          verticalPosition: 'bottom',
          data: {
            isError: true,
            title: error.error.message,
          },
        });
        console.log('search error: ', error);
      },
    );
  }

  // This updates viewMap on drag and drop of new fields
  insertInViewMap(obj: any, field: FieldInterface, fieldView: FieldInterface) {
    let id: string = field._id || '';
    if (id !== '') {
      if (this.gridKey == 'header') {
        this.viewMap.header[id] = obj;
      } else if (this.gridKey == 'body') {
        this.viewMap.body[id] = obj;
      } else if (this.gridKey == 'footer') {
        this.viewMap.footer[id] = obj;
      } else if (this.gridKey == 'navBarBody') {
        this.viewMap.body[id] = obj;
      }
    }

    //! FOR ACCORDION COPY INSERTINTOVIEW FROM FORM
    //handle a case in if where the obj goes inside child
    // const data = {
    //   _id: '00000001',
    //   view: this.viewMap,
    // };

    const data = {
      orgs_id: '00000002',
      // departments_id: '00000001',
      users_id: '00000001',
      roles_id: '00000001',
      data: {
        view: structuredClone(this.viewMap),
      },
      collection: 'viewmaps',
      // "viewMapId": "00000001",
      query: [['_id', 'in', [this.viewMapId.substring(0, 8)]]],
    };
    this.backendService.updateAPI(data).subscribe(
      (result: any) => {
        console.log('!! response from updateAPI', result);

        this.listeningGridEvents = false;
        // this.initializeGridStack();
        this.commonService.changePage(0);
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
      (error) => {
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
        console.log('search error: ', error);
      },
    );

    let newField = {
      ...field,
      ...fieldView.view,
      fieldviews_id: fieldView._id,
    };
    newField = insertFieldViewsIntoScreenSize(newField);
    // ! SEVERE SCREEN SIZE HARDCODE
    if (isNotPresent(newField['1240'].visible)) {
      newField['1240'].visible = {
        isVisible: true,
      };
    }
    // ! ---------------------------

    this.gridsterPolicy[id] = newField;
    this.gridsterPolicy = structuredClone(this.gridsterPolicy);
    console.log('FIELD FOR HANDLESELECT ', newField, newField['1240']);

    const handleSelectField = {
      ...structuredClone(newField),
      ...newField['1240'],
    };
    this.commonService.handleSelect({
      field: handleSelectField,
      action: 'create',
    });
  }

  insertInViewMapTemp(
    fieldId: string,
    fieldKey: string,
    fieldviews_id: string,
    fieldViews: any,
    field: any,
  ) {
    console.log(
      'input data for insert in view map temp..',
      structuredClone(field),
      structuredClone(fieldViews),
      structuredClone(fieldviews_id),
      structuredClone(this.gridKey),
    );

    let id: string = fieldId || '';
    let insertObj = {
      fieldviews_id: fieldviews_id,
      key: fieldKey,
    };
    console.log('This is gridkey ', this.gridKey);
    //! DANGEROUS HARDCODED FOR LIST VIEW TABLE
    let bodyKeys = Object.keys(this.viewMap.body);
    if (
      this.viewMap.body[this.gridKey].childs !== undefined &&
      fieldId !== undefined
    ) {
      let child: any = this.viewMap.body[this.gridKey].childs;
      child[fieldId] = insertObj;
    }
    //handle a case in if where the obj goes inside child
    // const data = {
    //   _id: '00000001',
    //   view: this.viewMap,
    // };

    const data = {
      orgs_id: '00000002',
      // departments_id: '00000001',
      users_id: '00000001',
      roles_id: '00000001',
      data: {
        view: this.viewMap,
      },
      collection: 'viewmaps',
      // "viewMapId": "00000001",
      query: [['_id', 'in', [this.viewMapId]]],
    };

    console.log(
      'before update',
      structuredClone(this.viewMap),
      structuredClone(this.viewMapId),
    );

    this.backendService.updateAPI(data).subscribe(
      (result: any) => {
        this.commonService.changePage(0);
        this.commonService.setUpdate(this.viewMap);
        console.log('!! response from updateAPI....', result);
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
      (error) => {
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
        console.log('search error: ', error);
      },
    );

    let newField = {
      ...field,
      ...fieldViews.view,
      fieldviews_id: fieldviews_id,
    };
    console.log('newField..', structuredClone(newField));
    newField = insertFieldViewsIntoScreenSize(newField);
    console.log(
      'New field in ui builder ',
      structuredClone(newField),
      insertFieldViewsIntoScreenSize(newField),
    );
    // ! SEVERE SCREEN SIZE HARDCODE
    if (newField['1240'] && isNotPresent(newField['1240'].visible)) {
      newField['1240'].visible = {
        isVisible: true,
      };
    }
    console.log('New field in ui builder ', structuredClone(newField));
    // ! ---------------------------

    this.gridsterPolicy[id] = newField;
    this.gridsterPolicy = structuredClone(this.gridsterPolicy);
    console.log('FIELD FOR HANDLESELECT ', newField, newField['1240']);

    const handleSelectField = {
      ...structuredClone(newField),
      ...newField['1240'],
    };

    console.log('FIELD FOR HANDLESELECT', handleSelectField);

    this.commonService.handleSelect({
      field: handleSelectField,
      action: 'create',
    });
  }
}
