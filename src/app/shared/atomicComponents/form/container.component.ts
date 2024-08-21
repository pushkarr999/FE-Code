import {
  flattenObj,
  getBifurcatedDataFromField,
  insertFieldViewsIntoScreenSize,
  insertIntoViewMap,
  isNotPresent,
  removeFromViewMap,
  unflattenObject,
} from './../../../utilities/helpers';
import {
  Component,
  ElementRef,
  EventEmitter,
  HostListener,
  Input,
  NgZone,
  Output,
  Renderer2,
  SimpleChanges,
  ViewChild,
} from '@angular/core';
import {
  CompactType,
  DisplayGrid,
  GridType,
  GridsterComponent,
  GridsterConfig,
} from 'angular-gridster2';
import { CommonService } from 'src/app/core/commonServices/common.service';
import {
  CONTAINER_FIELDS,
  GRID_TYPES,
  NEW_COMPONENT_DATA,
  NEW_FIELDS_DATA,
  VAL_REPRESENTATION,
} from 'src/app/utilities/constants/constants';
import { EnumInterface } from 'src/app/utilities/interfaces/common.interface';
import FieldInterface from 'src/app/utilities/interfaces/field.interface';
import ViewMapInterface from 'src/app/utilities/interfaces/viewMap.interface';
import { ToasterComponent } from '../toaster/toaster.component';
import { BackendService } from 'src/app/core/commonServices/backend.service';
import { MatSnackBar } from '@angular/material/snack-bar';
import GridTypeInterface from 'src/app/utilities/interfaces/gridType.interface';
import { Subscription, debounceTime, fromEvent } from 'rxjs';
import {
  GridItemHTMLElement,
  GridStack,
  GridStackNode,
  GridStackOptions,
} from 'gridstack';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-container',
  templateUrl: './container.component.html',
  styleUrls: ['./container.component.scss'],
})
export class ContainerComponent {
  @Input() element!: any;
  child: { [key: string]: FieldInterface } = {};
  @Input() viewMap!: ViewMapInterface;
  magicModeEnabled!: boolean;
  VAL_REPRESENTATION: EnumInterface = VAL_REPRESENTATION;
  @ViewChild('gridsterContainer') gridster!: GridsterComponent;
  @Input() gridsterOptions!: GridsterConfig;
  @Input() viewMapId!: string;
  @Input() viewMapType!: string;
  @Input() gridKey!: string;
  @Input() gridFieldKey!: string;
  gridInitialized: boolean = false;
  activeGridsterOptions!: GridsterConfig;
  selectedSubscription!: Subscription;
  formDropSubscription!: Subscription;
  widgetDeleteSubscription!: Subscription;
  widgetDragStartSubscription!: Subscription;
  widgetDragStopSubscription!: Subscription;
  formDeleteSubscription!: Subscription;
  magicModeToggleSubscription!: Subscription;
  numberOfChilds!: number;
  onMouseOverToggle: boolean = false;

  containerGridster: any;
  listeningGridEvents: boolean = false;
  // Store a reference to the dynamically created style element
  dynamicallyAddedStyle!: any;
  previousStateOfGrid: any;
  containerFieldChangeDueToIncorrectDrop: boolean = false;
  containerFieldChangeDueMagicModeToggle: boolean = false;

  @Input() totalColumns: number = 2;
  grid!: GridStack;
  containerWidgets!: GridItemHTMLElement[];
  rowOptions: GridStackOptions = {
    animate: false,
    handle: '.drag',
    disableDrag: true,
    disableResize: true,
    cellHeight: 24,
    staticGrid: true,
    float: false,
    minRow: 10,
    acceptWidgets: function (el) {
      let id = el.getAttribute('id') || '0';
      return id == 'newFields' || id == 'components' || id == 'existingField';
    },
    draggable: {
      handle: '.drag',
      scroll: true,
    },
    //resizable: {
    // handles: 'e, se, s, sw, w',
    //},
  };

  formOptions: GridsterConfig = {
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
    minCols: 1,
    maxCols: 1,
    minRows: 1,
    maxRows: 10000,
    maxItemCols: 1,
    minItemCols: 1,
    maxItemRows: 100,
    minItemRows: 1,
    maxItemArea: 50000,
    minItemArea: 1,
    defaultItemCols: 1,
    defaultItemRows: 1,
    fixedColWidth: 20,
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

  collection!: string;
  constructor(
    private commonService: CommonService,
    private backendService: BackendService,
    private snackBar: MatSnackBar,
    private renderer: Renderer2,
    private activatedRoute: ActivatedRoute,
  ) {}

  private eventHandlers = new Map<
    HTMLElement,
    { mouseover: any; mouseleave: any }
  >();

  ngOnInit() {
    if (
      this.element['1240'].childs !== undefined &&
      this.element['1240'].childs !== null
    ) {
      this.numberOfChilds = Object.keys(this.element['1240'].childs).length;
    } else {
      this.numberOfChilds = 0;
    }
    console.log(this.element, 'empire', this.numberOfChilds);
    this.containerFieldChangeDueMagicModeToggle = false;
    // if (this.element.childs !== undefined)
    //   this.element = this.element.childs['1240'];
    // ! SOFT_CODE THIS LATER
    this.activatedRoute.queryParams.subscribe((params) => {
      if (params['collection'] != undefined) {
        this.collection = params['collection'];
      }
    });
    let keys: any = Object.keys(this.element);
    this.child = this.element['1240'].childs || {};
    console.log('View Map ID in container ', this.viewMapId);

    this.formDropSubscription = this.commonService
      .getHandleFormDrop()
      .subscribe((formKey: string) => {
        this.updateContainerOnFormDrop(formKey);
      });
    this.formDeleteSubscription = this.commonService
      .getHandleFormDelete()
      .subscribe((formKey: string) => {
        console.log('This is total form updates after delete', this.element);

        this.updateContainerOnFormDelete(formKey);
      });
    this.magicModeEnabled = this.commonService.getMagicMode();
    this.magicModeToggleSubscription = this.commonService
      .getMagicModeToggle()
      .subscribe((element: { [key: string]: string | boolean }) => {
        if (typeof element['isMagicEnabled'] == 'boolean')
          this.magicModeEnabled = element['isMagicEnabled'];
        this.updateGridItems();
        console.log('Magic Mode has been toggled');

        if (this.magicModeEnabled) {
          this.gridstackEventListeners();
        } else {
          this.gridstackBlockEventListeners();
          //remove borders if any
          let preSelectedElement = this.commonService.getSelectedElementKey();
          if (
            preSelectedElement.key !== '' &&
            preSelectedElement.grid == GRID_TYPES[4] &&
            this.element !== undefined
          ) {
            const element = document.getElementById(
              preSelectedElement.key + this.gridKey + 'container',
            );
            console.log('Inside third if', element);
            if (element !== undefined && element !== null)
              this.renderer.setStyle(element, 'border', 'none');
          }
        }
      });
    this.magicModeEnabled = this.commonService.getMagicMode();
    // this.setGridsterOptions();
    console.log('This is element in container', this.child);
    //This listener is for editing field and fieldView of selected element
    this.selectedSubscription = this.commonService
      .getSelectedElement()
      .subscribe((elementKey: GridTypeInterface) => {
        const preSelectedElement = this.commonService.getSelectedElementKey();
        console.log(
          'Selected Element',
          elementKey,
          preSelectedElement,
          this.child,
        );

        if (
          this.magicModeEnabled &&
          elementKey.grid == GRID_TYPES[4] &&
          preSelectedElement.key !== elementKey.key &&
          elementKey.gridKey == this.gridKey &&
          this.child[elementKey.key] !== undefined
        ) {
          console.log('Inside first if');
          this.commonService.handleSelect({
            field: this.child[elementKey.key],
            action: 'edit',
          });
          setTimeout(() => {
            this.commonService.setSelectedElementKey(elementKey);
          }, 100);
          const element = document.getElementById(
            elementKey.key + this.gridKey + 'container',
          );
          this.commonService.setMagicModeLoaderListener(true);
          if (element !== undefined)
            this.renderer.setStyle(element, 'border', '1px solid #30D5C8');
        }

        if (
          preSelectedElement.key !== '' &&
          preSelectedElement.grid == GRID_TYPES[4] &&
          elementKey.grid !== GRID_TYPES[4] &&
          this.child[preSelectedElement.key] !== undefined
        ) {
          const element = document.getElementById(
            preSelectedElement.key + this.gridKey + 'container',
          );
          console.log('Inside third if', element);
          if (element !== undefined && element !== null)
            this.renderer.setStyle(element, 'border', 'none');
        }
        // console.log('Before third if', preSelectedElement, this.gridsterPolicy);
        if (
          preSelectedElement.key !== '' &&
          preSelectedElement.grid == GRID_TYPES[4] &&
          preSelectedElement.key !== elementKey.key &&
          this.child[preSelectedElement.key] !== undefined
        ) {
          const element = document.getElementById(
            preSelectedElement.key + this.gridKey + 'container',
          );
          console.log('Inside third if', element);
          if (element !== undefined && element !== null)
            this.renderer.setStyle(element, 'border', 'none');
        }

        //This condition de-selects selected element when selected element if clicked
        if (
          preSelectedElement.grid == GRID_TYPES[4] &&
          preSelectedElement.grid == elementKey.grid &&
          preSelectedElement.key == elementKey.key &&
          this.child[preSelectedElement.key] !== undefined
        ) {
          const element = document.getElementById(
            preSelectedElement.key + this.gridKey + 'container',
          );
          this.commonService.handleSelect({
            field: this.child[preSelectedElement.key],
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
          preSelectedElement.grid == GRID_TYPES[4] &&
          elementKey.grid !== GRID_TYPES[4] &&
          elementKey.key == 'addTab'
        ) {
          const element = document.getElementById(
            preSelectedElement.key + this.gridKey + 'container',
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

    this.widgetDeleteSubscription = this.commonService
      .getWidgetDeleted()
      .subscribe((element: any) => {
        let widgets: GridItemHTMLElement[] = this.grid.getGridItems();

        widgets.forEach((widget: any) => {
          console.log(
            'This is deleted',
            widget,

            element.fieldviews_id,
          );
          console.log('This is the node', widget.gridstackNode.id);

          if (widget.gridstackNode.id == element.fieldviews_id) {
            console.log('This is matched fieldview', widget);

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

            this.commonService.setMagicModeLoaderListener(true);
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
                  const userCredentials =
                    this.commonService.getUserCredentials();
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
                      this.grid.removeWidget(widget);
                      this.commonService.setCompleteViewMap(result.data);
                      //delete space from container
                      console.log('deleting space from container : ', element);
                      this.onDeleteContainerItems(element._id);
                      this.commonService.changePage(0);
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
      });

    this.widgetDragStartSubscription = this.commonService
      .getWidgetDragStart()
      .subscribe((obj: any) => {
        let contentElement = obj.element.querySelector('.grid-stack-content');
        let id: string = contentElement
          ? contentElement.id.substring(0, 8)
          : '';
        let element: any = document.getElementById(this.element.key || '');

        console.log('Applying styles now', id, obj.element.id);
        const newClassName = 'grid-stack-placeholder';
        let newClassStyles = '';

        if (element) {
          //Mouse over/leave event
          const mouseOverHandler = (event: MouseEvent) =>
            this.onMouseOver(event, element);
          const mouseLeaveHandler = (event: MouseEvent) =>
            this.onMouseLeave(event, element);

          element.addEventListener('mouseover', mouseOverHandler);
          element.addEventListener('mouseleave', mouseLeaveHandler);

          // Store the handlers to remove them later
          this.eventHandlers.set(element, {
            mouseover: mouseOverHandler,
            mouseleave: mouseLeaveHandler,
          });
        }

        if (
          CONTAINER_FIELDS[obj.element.id] == true ||
          (typeof CONTAINER_FIELDS[obj.element.id] == 'object' &&
            CONTAINER_FIELDS[obj.element.id].includes(id))
        ) {
          // Define a new CSS class
          newClassStyles = `
            background: #E7F5E9;
            border: none;
          `;
        } else {
          this.containerFieldChangeDueToIncorrectDrop = true;
          newClassStyles = `
          background: #F5E7E7;
          border: none;

        `;
        }
        // Create a <style> element and append it to the grid.el
        const styleElement = this.renderer.createElement('style');
        styleElement.innerHTML = `.formContainer > .${newClassName} { ${newClassStyles} }`;

        console.log('This is the grid', this.grid.el);

        this.renderer.appendChild(this.grid.el, styleElement);

        this.dynamicallyAddedStyle = styleElement;

        this.previousStateOfGrid = this.grid.getGridItems().map((item) => ({
          x: item.getAttribute('gs-x'),
          y: item.getAttribute('gs-y'),
          h: item.getAttribute('gs-h'),
          w: item.getAttribute('gs-w'),
          el: item,
        }));
      });

    this.widgetDragStopSubscription = this.commonService
      .getWidgetDragStop()
      .subscribe((obj: any) => {
        if (
          this.dynamicallyAddedStyle &&
          this.dynamicallyAddedStyle.parentNode === this.grid.el
        ) {
          this.containerFieldChangeDueToIncorrectDrop = false;
          this.renderer.removeChild(this.grid.el, this.dynamicallyAddedStyle);
          this.dynamicallyAddedStyle = null; // Reset reference
        }

        let element: any = document.getElementById(this.element.key || '');
        if (element) {
          // Remove all event listeners
          this.eventHandlers.forEach((handlers, element) => {
            element.removeEventListener('mouseover', handlers.mouseover);
            element.removeEventListener('mouseleave', handlers.mouseleave);
          });

          // Clear the event handlers map
          this.eventHandlers.clear();
          console.log('Cleared event handlers');
        }

        if (
          this.dynamicallyAddedStyle &&
          this.dynamicallyAddedStyle.parentNode === this.grid.el
        ) {
          this.containerFieldChangeDueToIncorrectDrop = false;
          this.renderer.removeChild(this.grid.el, this.dynamicallyAddedStyle);
          this.dynamicallyAddedStyle = null; // Reset reference
        }
      });
  }

  ngOnChanges(changes: SimpleChanges) {
    console.log('changes in container');
    if (changes['element'] && this.child) {
      console.log('A change has happened', changes);
      setTimeout(() => {
        this.initializeGridStack();
      }, 100);
    }
  }

  ngOnDestroy() {
    if (this.selectedSubscription) this.selectedSubscription.unsubscribe();

    if (this.formDeleteSubscription) this.formDeleteSubscription.unsubscribe();

    if (this.widgetDeleteSubscription)
      this.widgetDeleteSubscription.unsubscribe();

    if (this.formDropSubscription) this.formDropSubscription.unsubscribe();

    if (this.magicModeToggleSubscription)
      this.magicModeToggleSubscription.unsubscribe();

    if (this.widgetDragStartSubscription)
      this.widgetDragStartSubscription.unsubscribe();

    if (this.widgetDragStopSubscription)
      this.widgetDragStopSubscription.unsubscribe();

    if (this.grid) {
      console.log('Blocking events destroying grids');

      this.grid.destroy(false);
    }
  }

  setGridStackOptions() {
    this.rowOptions = {
      animate: false,
      // sizeToContent: true,
      handle: '.drag',
      staticGrid: true,
      disableDrag: true,
      disableResize: true,
      cellHeight: 24,
      float: false,
      minRow: 10,
      acceptWidgets: function (el) {
        let id = el.getAttribute('id') || '0';
        return id == 'newFields' || id == 'components' || id == 'existingField';
      },
      draggable: {
        handle: '.drag',
        scroll: true,
      },
      //resizable: {
      // handles: 'e, se, s, sw, w',
      //},
    };
  }

  ngAfterViewInit() {
    setTimeout(() => {
      console.log('Init gridstack');

      // this.initializeGridStack();
    }, 100);
  }

  onMouseOver(event: MouseEvent, target: HTMLElement) {
    console.log('entered mouseover event');
    this.onMouseOverToggle = true;
  }

  onMouseLeave(event: MouseEvent, target: HTMLElement) {
    console.log('entered mouseleave event');
    this.onMouseOverToggle = false;
  }

  private initializeGridStack(): void {
    let element = document.getElementById(this.element.key);

    console.log('This is the gridstack', element);

    if (element) {
      if (this.grid) {
        this.grid.destroy(false); // Destroy the existing GridStack instance to reinitialize
      }
      this.rowOptions = {
        animate: false,
        handle: '.drag',
        staticGrid: false,
        disableDrag: this.magicModeEnabled ? false : true,
        disableResize: true,
        cellHeight: 24,
        minRow: 6,
        float: false,

        acceptWidgets: function (el) {
          let id = el.getAttribute('id') || '0';
          return (
            id == 'newFields' || id == 'components' || id == 'existingField'
          );
        },
        draggable: {
          handle: '.drag',
          scroll: true,
        },
        //resizable: {
        // handles: 'e, se, s, sw, w',
        //},
      };
      this.grid = GridStack.init(this.rowOptions, element);
      this.grid.column(2, 'none');

      this.containerWidgets = this.grid.getGridItems();
      this.gridInitialized = true;
      // this.renderer.setStyle(
      //   element,
      //   'background-size',
      //   `100px 62px, calc(${
      //     100 / (this.grid.getColumn() as number)
      //   }% + 0px) 100px, 20px 20px, 20px 20px`
      // );
      console.log('Initializing gridstack', this.grid);
      // if (this.magicModeEnabled && !this.listeningGridEvents) {
      //   setTimeout(() => {
      this.gridstackEventListeners();

      if (!this.magicModeEnabled) this.updateGridItems();
      //   }, 1000);
      // }
      // this.applyCustomColumnStyles(60);
    }
  }

  gridstackBlockEventListeners() {
    if (!this.magicModeEnabled && this.grid) {
      console.log('Blocking events');
      this.listeningGridEvents = false;
      this.grid.setStatic(true);
    }
  }

  gridstackEventListeners() {
    if (this.magicModeEnabled && this.grid && !this.listeningGridEvents) {
      console.log('Listening to events in container', this.grid);

      this.listeningGridEvents = true;
      this.grid.setStatic(false);

      this.grid.opts.disableDrag = false;

      this.grid.on('change', (event: Event, items: GridStackNode[]) => {
        let changedItems: any = {};
        items.forEach((item: any) => {
          console.log('This is change', item);
          let node: GridStackNode = item.el?.gridstackNode || {}; // {x, y, width, height, id, ....}
          let contentElement = item.el?.querySelector('.grid-stack-content');
          let id: string = contentElement
            ? contentElement.id.substring(0, 8)
            : '';
          changedItems[id] = node;
        });
        if (
          !this.containerFieldChangeDueToIncorrectDrop &&
          !this.containerFieldChangeDueMagicModeToggle
        ) {
          this.containerFieldChanged(changedItems);
        }
        console.log(
          'Changed Items in container',
          changedItems,
          this.containerFieldChangeDueMagicModeToggle,
        );
        setTimeout(() => {
          this.containerFieldChangeDueMagicModeToggle = false;
        }, 1000);
      });

      this.grid.on(
        'dropped',
        (
          event: Event,
          previousWidget: GridStackNode,
          newWidget: GridStackNode,
        ) => {
          let elementN: any = document.getElementById(this.element.key || '');
          console.log('Cleared event handlers', this.eventHandlers, elementN);
          if (elementN) {
            this.onMouseOverToggle = false;
            // Remove all event listeners
            this.eventHandlers.forEach((handlers, elementN) => {
              console.log('These are the events', handlers.mouseover);
              elementN.removeEventListener('mouseover', handlers.mouseover);
              elementN.removeEventListener('mouseleave', handlers.mouseleave);
            });
            if (previousWidget.el)
              this.commonService.setWidgetDragStop(event, previousWidget?.el);
            // Clear the event handlers map
            this.eventHandlers.clear();
          }

          //delete dropped widget
          let elementDelete: any = newWidget.el;
          this.grid.removeWidget(elementDelete);

          console.log('Listening to events in container dropped');
          let contentElement = previousWidget.el?.querySelector(
            '.grid-stack-content',
          );
          let id: string = contentElement ? contentElement.id : '';
          let dropId = previousWidget.el?.id || '';
          if (
            CONTAINER_FIELDS[dropId].includes(id) ||
            CONTAINER_FIELDS[dropId] == true
          ) {
            this.commonService.setWidgetDropped(previousWidget.el);
            let data = [];
            if (dropId == 'components') {
              data = NEW_COMPONENT_DATA[id];
              data[0].dbConfig.source = this.collection;
            } else if (dropId == 'newFields') {
              data = NEW_FIELDS_DATA[id];
              data[0].dbConfig.source = this.collection;
            }
            if (this.viewMapType !== undefined) {
              data[0]['typeId'] = [this.viewMapType];
            }
            let itemComponent = {
              x: newWidget.x,
              y: newWidget.y,
              cols: newWidget.w,
              rows: newWidget.h,
            };

            let item = {
              data: data,
              action: 'create',
            };

            if (data.length > 0) this.onEmptyCellContainer(item, itemComponent);
            console.log('Added widget in dropped grid:', newWidget);
          } else {
            console.log(
              'Ineligible item dropped onto grid; reverting...',
              this.previousStateOfGrid,
            );
            if (newWidget.el) {
              // this.grid.removeAll();
              this.grid.removeWidget(newWidget.el);
              // Re-add items from previous state
              this.previousStateOfGrid.forEach((item: any) => {
                console.log('Update is trying', item);

                this.grid.update(item.el, {
                  x: +item.x,
                  y: +item.y,
                  h: +item.h,
                  w: +item.w || 1,
                });
              });
              this.commonService.setWidgetDropped(previousWidget.el);
            }
          }
        },
      );
      this.grid.on('dragstart', (event: Event, el: GridItemHTMLElement) => {
        console.log('entered grid dragstart', event, el);

        let node: GridStackNode = el.gridstackNode || {};
        let newClassStyles = '';
        const newClassName = 'grid-stack-placeholder';
        newClassStyles = `
            background: #E7F5E9;
            border: none;
            height: 32px !important;
          `;
        const styleElement = this.renderer.createElement('style');
        styleElement.innerHTML = `.formContainer > .${newClassName} { ${newClassStyles} }`;

        console.log('This is the grid', this.grid.el);

        this.renderer.appendChild(this.grid.el, styleElement);

        this.dynamicallyAddedStyle = styleElement;
        // this.commonService.setWidgetDragStart(event, el);
      });
      this.grid.on('dragstop', (event: Event, el: GridItemHTMLElement) => {
        console.log('entered dragstop placeholder');
        if (
          this.dynamicallyAddedStyle &&
          this.dynamicallyAddedStyle.parentNode === this.grid.el
        ) {
          this.renderer.removeChild(this.grid.el, this.dynamicallyAddedStyle);
          this.dynamicallyAddedStyle = null; // Reset reference
        }
      });
    }
  }

  updateGridItems() {
    //this if will be satisfied only if we toggle and not when we refresh
    if (this.magicModeEnabled) {
      this.containerFieldChangeDueMagicModeToggle = true;
      this.grid.batchUpdate(true);
      this.containerWidgets.forEach((widget: GridItemHTMLElement) => {
        let x = widget.getAttribute('gs-x');
        let y: any = widget.getAttribute('gs-y');
        if (y !== null) {
          y = parseInt(y);
        }
        let h: any = widget.getAttribute('gs-h');
        if (h !== null) {
          h = parseInt(h);
        }
        console.log('Changed Items', widget, x, y);
        if (y == '0') {
          this.grid.update(widget, { h: h + 2 });
        } else {
          this.grid.update(widget, { h: h + 2, y: y + 2 });
        }
      });
      this.grid.batchUpdate(false);
    } else {
      this.containerFieldChangeDueMagicModeToggle = true;
      this.containerWidgets.forEach((widget: GridItemHTMLElement) => {
        let x = widget.getAttribute('gs-x');
        let y: any = widget.getAttribute('gs-y');
        if (y !== null) {
          y = parseInt(y);
        }
        let h: any = widget.getAttribute('gs-h');
        if (h !== null) {
          h = parseInt(h);
        }
        if (y == '0') {
          this.grid.update(widget, { h: h - 2 });
        } else {
          this.grid.update(widget, { h: h - 2, y: y - 2 });
        }
      });
    }
  }
  totalFormUpdates = 0;
  //This function updates the x manually of all forms beneath dropped form
  updateContainerOnFormDrop(formKey: string) {
    console.log('This is the key', this.child[formKey], formKey);

    if (this.child[formKey]) {
      let droppedFormLayout = this.child[formKey][1240].layout;
      let droppedFormX = droppedFormLayout.x;
      let droppedFormY = droppedFormLayout.y;

      let childKeys = Object.keys(this.child);

      childKeys.forEach((childKey: string) => {
        let childFormLayout = this.child[childKey][1240].layout;
        let childFormX = childFormLayout.x;
        let childFormY = childFormLayout.y;

        if (droppedFormX == childFormX && childFormY > droppedFormY) {
          this.totalFormUpdates++;
        }
      });

      if (this.totalFormUpdates == 0) {
        this.updateDroppedFormHeight(formKey);
      }

      childKeys.forEach((childKey: string) => {
        let childFormLayout = this.child[childKey][1240].layout;
        let childFormX = childFormLayout.x;
        let childFormY = childFormLayout.y;

        if (droppedFormX == childFormX && childFormY > droppedFormY) {
          let fields: FieldInterface = {};
          let fieldViews: FieldInterface = {};
          let extra = {};
          getBifurcatedDataFromField(
            flattenObj(this.child[childKey]),
            fields,
            fieldViews,
            extra,
          );
          fieldViews = unflattenObject(fieldViews);
          fieldViews[1240].layout.y += 2;
          const userCredentials = this.commonService.getUserCredentials();
          const fieldViewData = {
            orgs_id: userCredentials.orgId,
            // departments_id: '00000001',
            users_id: userCredentials.userId,
            roles_id: userCredentials.roleId,
            data: { view: { ...fieldViews } },
            collection: 'fieldviews',
            // "viewMapId": "00000001",
            query: [['_id', 'in', [this.child[childKey].fieldviews_id]]],
          };
          console.log('Update this form', fieldViewData);
          this.callUpdateFieldViewAPI(fieldViewData, formKey);
        }
      });
    }
  }

  totalFormUpdatesAfterDelete = 0;
  //This function updates the x manually of all forms beneath dropped form
  updateContainerOnFormDelete(formKey: string) {
    let droppedFormLayout = this.child[formKey][1240].layout;
    let droppedFormX = droppedFormLayout.x;
    let droppedFormY = droppedFormLayout.y;

    let childKeys = Object.keys(this.child);

    childKeys.forEach((childKey: string) => {
      let childFormLayout = this.child[childKey][1240].layout;
      let childFormX = childFormLayout.x;
      let childFormY = childFormLayout.y;

      if (droppedFormX == childFormX && childFormY > droppedFormY) {
        this.totalFormUpdatesAfterDelete++;
      }
    });

    console.log(
      'This is total form updates after delete',
      this.totalFormUpdatesAfterDelete,
    );

    if (this.totalFormUpdatesAfterDelete == 0) {
      this.updateDroppedFormHeightAfterDelete(formKey);
    }

    childKeys.forEach((childKey: string) => {
      let childFormLayout = this.child[childKey][1240].layout;
      let childFormX = childFormLayout.x;
      let childFormY = childFormLayout.y;

      if (droppedFormX == childFormX && childFormY > droppedFormY) {
        let fields: FieldInterface = {};
        let fieldViews: FieldInterface = {};
        let extra = {};
        getBifurcatedDataFromField(
          flattenObj(this.child[childKey]),
          fields,
          fieldViews,
          extra,
        );
        fieldViews = unflattenObject(fieldViews);
        fieldViews[1240].layout.y -= 2;
        const userCredentials = this.commonService.getUserCredentials();
        const fieldViewData = {
          orgs_id: userCredentials.orgId,
          // departments_id: '00000001',
          users_id: userCredentials.userId,
          roles_id: userCredentials.roleId,
          data: { view: { ...fieldViews } },
          collection: 'fieldviews',
          // "viewMapId": "00000001",
          query: [['_id', 'in', [this.child[childKey].fieldviews_id]]],
        };
        console.log('Update this form', fieldViewData);
        this.callUpdateFieldViewAPIAfterDelete(fieldViewData, formKey);
      }
    });
  }

  //This function increases the height of the form on which new element is dropped
  updateDroppedFormHeight(formKey: string) {
    let fields: FieldInterface = {};
    let fieldViews: FieldInterface = {};
    let extra = {};
    getBifurcatedDataFromField(
      flattenObj(this.child[formKey]),
      fields,
      fieldViews,
      extra,
    );
    fieldViews = unflattenObject(fieldViews);
    fieldViews[1240].layout.rows += 2;
    const userCredentials = this.commonService.getUserCredentials();
    const fieldViewData = {
      orgs_id: userCredentials.orgId,
      // departments_id: '00000001',
      users_id: userCredentials.userId,
      roles_id: userCredentials.roleId,
      data: { view: { ...fieldViews } },
      collection: 'fieldviews',
      // "viewMapId": "00000001",
      query: [['_id', 'in', [this.child[formKey].fieldviews_id]]],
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
        this.updateContainerHeight(3);
        console.log(
          'fieldView updated',
          fieldViewResult,
          this.totalFormUpdates,
        );
      },
      (error: any) => {
        console.log('!! error from updateAPI', error);
        this.commonService.setMagicModeLoaderListener(false);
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

  //This function increases the height of the form on which new element is deleted
  updateDroppedFormHeightAfterDelete(formKey: string) {
    let fields: FieldInterface = {};
    let fieldViews: FieldInterface = {};
    let extra = {};
    getBifurcatedDataFromField(
      flattenObj(this.child[formKey]),
      fields,
      fieldViews,
      extra,
    );
    fieldViews = unflattenObject(fieldViews);
    fieldViews[1240].layout.rows -= 2;
    const userCredentials = this.commonService.getUserCredentials();
    const fieldViewData = {
      orgs_id: userCredentials.orgId,
      // departments_id: '00000001',
      users_id: userCredentials.userId,
      roles_id: userCredentials.roleId,
      data: { view: { ...fieldViews } },
      collection: 'fieldviews',
      // "viewMapId": "00000001",
      query: [['_id', 'in', [this.child[formKey].fieldviews_id]]],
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
        this.updateContainerHeight(-3);
        this.commonService.changePage(0);
        console.log(
          'fieldView updated',
          fieldViewResult,
          this.totalFormUpdates,
        );
      },
      (error: any) => {
        console.log('!! error from updateAPI', error);
        this.commonService.setMagicModeLoaderListener(false);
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

  //This functions calls update API for fieldViews
  callUpdateFieldViewAPI(data: any, formKey: string) {
    this.backendService.updateAPI(data).subscribe(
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
        this.totalFormUpdates--;
        console.log(
          'fieldView updated',
          fieldViewResult,
          this.totalFormUpdates,
        );
        if (this.totalFormUpdates == 0) {
          this.updateDroppedFormHeight(formKey);
        }
      },
      (error: any) => {
        console.log('!! error from updateAPI', error);
        this.commonService.setMagicModeLoaderListener(false);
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

  //This functions calls update API for fieldViews after delete
  callUpdateFieldViewAPIAfterDelete(data: any, formKey: string) {
    this.backendService.updateAPI(data).subscribe(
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
        this.totalFormUpdatesAfterDelete--;
        console.log(
          'fieldView updated',
          fieldViewResult,
          this.totalFormUpdatesAfterDelete,
        );
        if (this.totalFormUpdatesAfterDelete == 0) {
          this.updateDroppedFormHeightAfterDelete(formKey);
        }
      },
      (error: any) => {
        console.log('!! error from updateAPI', error);
        this.commonService.setMagicModeLoaderListener(false);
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

  containerFieldChanged(changedItem: any) {
    let maxHeight: number;
    let maxHeight0: number = 0;
    let maxHeight1: number = 0;
    let allGridItems = this.grid.getGridItems().reduce(
      (acc, item) => {
        const gridItem = {
          x: parseInt(item.getAttribute('gs-x') || '1'),
          y: parseInt(item.getAttribute('gs-y') || '1'),
          h: parseInt(item.getAttribute('gs-h') || '1'),
          id: item.id,
          w: parseInt(item.getAttribute('gs-w') || '1'),
          el: item,
        };
        if (gridItem.id) acc[gridItem.id] = gridItem;
        return acc;
      },
      {} as { [key: string]: any },
    );

    console.log('These are all the grid items', allGridItems);

    let objectKeys0 = Object.keys(allGridItems)
      .filter((key) => allGridItems[key].x == 0) // Filter keys with layout.x === 0
      .sort((a, b) => {
        const valueA = allGridItems[a].y;
        const valueB = allGridItems[b].y;
        return valueA - valueB;
      });

    let objectKeys1 = Object.keys(allGridItems)
      .filter((key) => allGridItems[key].x == 1) // Filter keys with layout.x === 1
      .sort((a, b) => {
        const valueA = allGridItems[a].y;
        const valueB = allGridItems[b].y;
        return valueA - valueB;
      });

    //check if all the y are unique and they do no overlap
    let newPositions = {};
    let isOverLap = false;

    //make sure the first element has y of 0
    if (objectKeys0.length > 0) {
      let firstElementLayout = allGridItems[objectKeys0[0]];
      let firstElementChilds = this.child[objectKeys0[0]][1240].childs || {};
      let firstElementNumberOfChilds = Object.keys(firstElementChilds).length;
      let firstElementHeight = 2 * firstElementNumberOfChilds + 4;
      maxHeight0 += firstElementHeight;

      if (
        firstElementLayout.y != 0 ||
        firstElementLayout.h != firstElementHeight
      ) {
        isOverLap = true;
        this.child[objectKeys0[0]][1240].layout.y = 0;
        this.child[objectKeys0[0]][1240].layout.rows = firstElementHeight;
        console.log('This is first element of x0', firstElementHeight);

        changedItem[objectKeys0[0]] = {
          x: 0,
          y: 0,
          w: 1,
          h: firstElementHeight,
        };

        allGridItems[objectKeys0[0]].x = 0;
        allGridItems[objectKeys0[0]].y = 0;
        allGridItems[objectKeys0[0]].w = 1;
        allGridItems[objectKeys0[0]].h = firstElementHeight;
      }
      objectKeys0.forEach((key: string, ind) => {
        if (ind != 0) {
          let currentLayout = allGridItems[key];
          let previousLayout = allGridItems[objectKeys0[ind - 1]];
          let currentElementChilds =
            this.child[objectKeys0[ind]][1240].childs || {};
          let currentElementNumberOfChilds =
            Object.keys(currentElementChilds).length;
          let currentElementHeight = 2 * currentElementNumberOfChilds + 4;
          maxHeight0 += currentElementHeight;
          if (
            currentLayout.y != previousLayout.y + previousLayout.h ||
            currentLayout.h != currentElementHeight
          ) {
            isOverLap = true;
            this.child[key][1240].layout.y =
              previousLayout.y + previousLayout.h;
            this.child[key][1240].layout.rows = currentElementHeight;
            changedItem[objectKeys0[ind]] = {
              x: 0,
              y: previousLayout.y + previousLayout.h,
              w: 1,
              h: currentElementHeight,
            };

            allGridItems[objectKeys0[ind]].x = 0;
            allGridItems[objectKeys0[ind]].x =
              previousLayout.y + previousLayout.h;
            allGridItems[objectKeys0[ind]].w = 1;
            allGridItems[objectKeys0[ind]].h = currentElementHeight;
          }
        }
      });
    }

    //make sure the first element has y of 0
    if (objectKeys1.length > 0) {
      let firstElementLayout = allGridItems[objectKeys1[0]];
      let firstElementChilds = this.child[objectKeys1[0]][1240].childs || {};
      let firstElementNumberOfChilds = Object.keys(firstElementChilds).length;
      let firstElementHeight = 2 * firstElementNumberOfChilds + 4;
      maxHeight1 += firstElementHeight;
      if (
        firstElementLayout.y != 0 ||
        firstElementLayout.h != firstElementHeight
      ) {
        isOverLap = true;
        this.child[objectKeys1[0]][1240].layout.y = 0;
        this.child[objectKeys1[0]][1240].layout.rows = firstElementHeight;
        changedItem[objectKeys1[0]] = {
          x: 1,
          y: 0,
          w: 1,
          h: firstElementHeight,
        };

        allGridItems[objectKeys1[0]].x = 1;
        allGridItems[objectKeys1[0]].y = 0;
        allGridItems[objectKeys1[0]].w = 1;
        allGridItems[objectKeys1[0]].h = firstElementHeight;
      }
      objectKeys1.forEach((key: string, ind) => {
        if (ind != 0) {
          let currentLayout = allGridItems[key];
          let previousLayout = allGridItems[objectKeys1[ind - 1]];
          let currentElementChilds =
            this.child[objectKeys1[ind]][1240].childs || {};
          let currentElementNumberOfChilds =
            Object.keys(currentElementChilds).length;
          let currentElementHeight = 2 * currentElementNumberOfChilds + 4;
          maxHeight1 += currentElementHeight;
          if (
            currentLayout.y != previousLayout.y + previousLayout.h ||
            currentLayout.h != currentElementHeight
          ) {
            isOverLap = true;
            this.child[key][1240].layout.rows = currentElementHeight;
            this.child[key][1240].layout.y =
              previousLayout.y + previousLayout.h;
            changedItem[objectKeys1[ind]] = {
              x: 1,
              y: previousLayout.y + previousLayout.h,
              w: 1,
              h: currentElementHeight,
            };
            allGridItems[objectKeys1[ind]].x = 1;
            allGridItems[objectKeys1[ind]].x =
              previousLayout.y + previousLayout.h;
            allGridItems[objectKeys1[ind]].w = 1;
            allGridItems[objectKeys1[ind]].h = currentElementHeight;
          }
        }
      });
    }

    let changedKeys = Object.keys(changedItem);
    maxHeight = maxHeight0 >= maxHeight1 ? maxHeight0 : maxHeight1;

    console.log(
      'Change has happened in container',
      maxHeight0,
      maxHeight1,
      maxHeight,
      isOverLap,
      changedItem,
      this.child,
      objectKeys0,
      objectKeys1,
    );
    this.commonService.setMagicModeLoaderListener(true);
    changedKeys.forEach((key: string) => {
      if (this.child[key] !== undefined) {
        let fields: FieldInterface = {};
        let fieldViews: FieldInterface = {};
        let extra = {};
        getBifurcatedDataFromField(
          flattenObj(this.child[key]),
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

        if (this.child[key].fieldviews_id != undefined) {
          const userCredentials = this.commonService.getUserCredentials();
          const fieldViewData = {
            orgs_id: userCredentials.orgId,
            // departments_id: '00000001',
            users_id: userCredentials.userId,
            roles_id: userCredentials.roleId,
            data: { view: { ...fieldViews } },
            collection: 'fieldviews',
            // "viewMapId": "00000001",
            query: [['_id', 'in', [this.child[key].fieldviews_id]]],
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
              //increase/decrease the height of container when reordering
              console.log(maxHeight, 'maxheight');
              this.onChangeContainerItems(maxHeight);
              this.commonService.changePage(0);
              // this.onAddContainerItems(mainChangedItem)
              console.log('field updated', fieldViewResult);
            },
            (error: any) => {
              console.log('!! error from updateAPI', error);
              this.commonService.setMagicModeLoaderListener(false);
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

  onEmptyCellContainer(item: any, itemComponent: any) {
    const keysInPolicy = Object.keys(this.child);
    let action = item['action'];

    if (action === 'create' && item.data !== undefined) {
      // item = item['1240'];
      let fieldViews = item.data[1];
      let fields = item.data[0];

      // !SCREEN SIZE HARDCODED
      fieldViews['1240']['layout'].x = itemComponent.x;
      fieldViews['1240']['layout'].y = itemComponent.y;
      fieldViews['1240']['layout'].cols = itemComponent.cols;
      fieldViews['1240']['layout'].rows = 4;
      this.createFields(fields, fieldViews);
    } else if (
      action === 'existingField' &&
      !keysInPolicy.includes(item['1240'].key)
    ) {
      item['1240']['layout'].x = itemComponent.x;
      item['1240']['layout'].y = itemComponent.y;

      this.createExistingFieldViews(itemComponent, item);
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
  // This creates fields on drag and drop of new fields
  createFields(fields: FieldInterface, fieldViews: FieldInterface) {
    const userCredentials = this.commonService.getUserCredentials();
    const data = {
      orgs_id: userCredentials.orgId,
      // departments_id: '00000001',
      users_id: userCredentials.userId,
      roles_id: userCredentials.roleId,
      data: [fields],
      action: 1,
      typeId: '',
      viewMapId: this.viewMapId.substring(0, 8),
      collection: 'fields',
    };
    this.commonService.setMagicModeLoaderListener(true);
    console.log('data of create fields', data, this.gridKey);
    this.backendService.write(data).subscribe(
      (result: any) => {
        console.log('!! response from write', result);
        this.createFieldViews(fieldViews, result.data[0].data); //! ONLY HANDLING FOR SINGLE CREATE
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
        this.commonService.setMagicModeLoaderListener(false);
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
        },
      },
    };

    const userCredentials = this.commonService.getUserCredentials();
    const data = {
      orgs_id: userCredentials.orgId,
      // departments_id: '00000001',
      users_id: userCredentials.userId,
      roles_id: userCredentials.roleId,
      data: {
        name: fieldId,
        fields_id: fieldId,
        view: fieldViews,
      },
      source: 'fieldviews',
    };

    this.backendService.write(data).subscribe(
      (result: any) => {
        console.log('!! response from write', result);
        let fieldviews_id = result.savedData._id;
        let viewMapObj: any = {
          key: fieldKey,
          fieldviews_id: result.savedData._id,
        };

        let fieldObj = {
          _id: fieldId,
        };

        this.insertInViewMap(viewMapObj, fieldObj, result.savedData);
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
      },
    );
  }

  // This creates field views on drag and drop of new fields
  createFieldViews(fieldViews: FieldInterface, field: FieldInterface) {
    let fieldId: string = field._id || '';
    let fieldKey: string = field.key || '';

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

    this.backendService.write(data).subscribe(
      (result: any) => {
        console.log('!! response from write', result);
        let viewMapObj: any = {
          key: fieldKey,
          fieldviews_id: result.data[0].data._id,
        };

        this.insertInViewMap(viewMapObj, field, result.data[0].data);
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
        this.commonService.setMagicModeLoaderListener(false);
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
      }
    }

    insertIntoViewMap(this.viewMap['body'], this.gridFieldKey, obj, id);
    //handle a case in if where the obj goes inside child
    // const data = {
    //   _id: '00000001',
    //   view: this.viewMap,
    // };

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
        console.log('!! response from updateAPI', result);
        this.commonService.setCompleteViewMap(result.data);
        this.commonService.setViewDetails(result.data.view, result.data._id);
        this.child[id] = newField;
        this.child = structuredClone(this.child);
        let floatingWindow = structuredClone(newField);
        floatingWindow['fieldviews_id'] = fieldView._id;
        this.commonService.handleSelect({
          field: floatingWindow,
          action: 'create',
        });
        // this.commonService.setHandleContainerDrop(this.element._id || '');
        console.log('approaching update height', obj);

        this.onAddContainerItems(id);
        // this.updateContainerHeight();

        this.commonService.changePage(0);
        // window.dispatchEvent(new Event('resize'));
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
        this.commonService.setMagicModeLoaderListener(false);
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

    let newField = { ...field, ...fieldView.view };
    newField = insertFieldViewsIntoScreenSize(newField);
    // ! SEVERE SCREEN SIZE HARDCODE
    if (isNotPresent(newField['1240'].visible)) {
      newField['1240'].visible = {
        isVisible: true,
      };
    }
    // ! ---------------------------
  }

  //this function increases the height of the container on adding new items based on the heights and position of contents
  onAddContainerItems(field_id: string) {
    console.log('bro This is the key', field_id);
    if (this.child[field_id]) {
      console.log('entered child');
      let droppedItemrow = this.child[field_id][1240].layout.rows;
      console.log('entered child', droppedItemrow);
      let droppedItemLayout = this.child[field_id][1240].layout;
      let droppedItemX = droppedItemLayout.x;
      let droppedItemY = droppedItemLayout.y;

      let childKeys = Object.keys(this.child);
      let maxHeightX1: number = 0;
      let maxHeightX2: number = 0;

      childKeys.forEach((childKey: string) => {
        let childFormLayout = this.child[childKey][1240].layout;
        let childFormRows = childFormLayout.rows;
        let childFormX = childFormLayout.x;
        if (childFormX == 0) {
          maxHeightX1 += childFormRows;
        }
        if (childFormX == 1) {
          maxHeightX2 += childFormRows;
        }
        console.log(maxHeightX1, maxHeightX2, 'onmaxheights here');
      });

      if (droppedItemX == 0) {
        console.log(
          'inside iffff x0',
          maxHeightX1,
          droppedItemrow,
          maxHeightX2,
        );
        if (maxHeightX1 - droppedItemrow >= maxHeightX2) {
          this.updateContainerHeight(droppedItemrow + 2);
          console.log('updated height x1: ', maxHeightX1);
        } else if (
          maxHeightX1 - droppedItemrow < maxHeightX2 &&
          maxHeightX1 - maxHeightX2 > 0
        ) {
          this.updateContainerHeight(maxHeightX1 - maxHeightX2 + 1);
          console.log(
            'dropping in x0, extra excess height:',
            maxHeightX1 + droppedItemrow - maxHeightX2,
          );
        }
      }

      if (droppedItemX == 1) {
        console.log(
          'inside iffff x1',
          maxHeightX2 - droppedItemrow,
          droppedItemrow,
          maxHeightX1,
        );
        if (maxHeightX2 - droppedItemrow >= maxHeightX1) {
          this.updateContainerHeight(droppedItemrow + 2);
          console.log('updated height x2: ', maxHeightX2 - droppedItemrow);
        } else if (
          maxHeightX2 - droppedItemrow < maxHeightX1 &&
          maxHeightX2 - maxHeightX1 > 0
        ) {
          this.updateContainerHeight(maxHeightX2 - maxHeightX1 + 1);
          console.log(
            'dropping in x1, extra excess height:',
            maxHeightX2 - maxHeightX1,
          );
        }
        // this.updateContainerHeight(2)
      }
    }
  }

  //this function decreases the height of the container on deleting items based on the heights and position of contents
  onDeleteContainerItems(field_id: string) {
    console.log('bro This is the key', field_id);
    if (this.child[field_id]) {
      console.log('entered child');
      let droppedItemrow = this.child[field_id][1240].layout.rows;
      console.log('entered child', droppedItemrow);
      let droppedItemLayout = this.child[field_id][1240].layout;
      let droppedItemX = droppedItemLayout.x;
      let droppedItemY = droppedItemLayout.y;

      let childKeys = Object.keys(this.child);
      let maxHeightX1: number = 0;
      let maxHeightX2: number = 0;

      childKeys.forEach((childKey: string) => {
        let childFormLayout = this.child[childKey][1240].layout;
        let childFormRows = childFormLayout.rows;
        let childFormX = childFormLayout.x;
        if (childFormX == 0) {
          maxHeightX1 += childFormRows;
        }
        if (childFormX == 1) {
          maxHeightX2 += childFormRows;
        }
        console.log(maxHeightX1, maxHeightX2, 'onmaxheights here');
      });

      if (droppedItemX == 0) {
        console.log(
          'inside iffff x0',
          maxHeightX1,
          droppedItemrow,
          maxHeightX2,
        );
        if (maxHeightX1 - droppedItemrow >= maxHeightX2) {
          this.updateContainerHeight(-(droppedItemrow + 2));
          console.log('updated height x1: ', maxHeightX1);
        } else if (
          maxHeightX1 - droppedItemrow < maxHeightX2 &&
          maxHeightX1 - maxHeightX2 > 0
        ) {
          this.updateContainerHeight(-(maxHeightX1 - maxHeightX2 + 1));
          console.log(
            'dropping in x0, extra excess height:',
            maxHeightX1 + droppedItemrow - maxHeightX2,
          );
        }
      }

      if (droppedItemX == 1) {
        console.log(
          'inside iffff x1',
          maxHeightX2 - droppedItemrow,
          droppedItemrow,
          maxHeightX1,
        );
        if (maxHeightX2 - droppedItemrow >= maxHeightX1) {
          this.updateContainerHeight(-(droppedItemrow + 2));
          console.log('updated height x2: ', maxHeightX2 - droppedItemrow);
        } else if (
          maxHeightX2 - droppedItemrow < maxHeightX1 &&
          maxHeightX2 - maxHeightX1 > 0
        ) {
          this.updateContainerHeight(-(maxHeightX2 - maxHeightX1 + 1));
          console.log(
            'dropping in x1, extra excess height:',
            maxHeightX2 - maxHeightX1,
          );
        }
        // this.updateContainerHeight(2)
      }
    }
  }

  onChangeContainerItems(maxHeight: number) {
    let fields: FieldInterface = {};
    let fieldViews: FieldInterface = {};
    let extra = {};
    getBifurcatedDataFromField(
      flattenObj(this.element),
      fields,
      fieldViews,
      extra,
    );
    fieldViews = unflattenObject(fieldViews);
    let containerHeight = fieldViews[1240].layout.rows;
    let conversion = 1.5 * maxHeight + 3;
    if (conversion - containerHeight != 0) {
      console.log(
        maxHeight,
        containerHeight,
        'should change height by:',
        conversion - containerHeight,
        'con',
        conversion,
      );
      this.updateContainerHeight(conversion - containerHeight);
    }
  }

  //This function increases the height of the container in which new element is dropped
  updateContainerHeight(height: number) {
    console.log('updating container height by :', height);
    let fields: FieldInterface = {};
    let fieldViews: FieldInterface = {};
    let extra = {};
    getBifurcatedDataFromField(
      flattenObj(this.element),
      fields,
      fieldViews,
      extra,
    );
    fieldViews = unflattenObject(fieldViews);
    fieldViews[1240].layout.rows += height;
    const userCredentials = this.commonService.getUserCredentials();
    const fieldViewData = {
      orgs_id: userCredentials.orgId,
      // departments_id: '00000001',
      users_id: userCredentials.userId,
      roles_id: userCredentials.roleId,
      data: { view: { ...fieldViews } },
      collection: 'fieldviews',
      // "viewMapId": "00000001",
      query: [['_id', 'in', [this.element.fieldviews_id]]],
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
        // this.commonService.changePage(0);
        console.log(
          'fieldView updated',
          fieldViewResult,
          this.totalFormUpdates,
        );
      },
      (error: any) => {
        console.log('!! error from updateAPI', error);
        this.commonService.setMagicModeLoaderListener(false);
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

  updateContainerHeightAfterDelete() {
    let fields: FieldInterface = {};
    let fieldViews: FieldInterface = {};
    let extra = {};
    console.log(fieldViews, 'fieldviews');
    getBifurcatedDataFromField(
      flattenObj(this.element),
      fields,
      fieldViews,
      extra,
    );
    fieldViews = unflattenObject(fieldViews);
    fieldViews[1240].layout.rows -= 2;
    console.log(fieldViews, 'fieldviews');

    const userCredentials = this.commonService.getUserCredentials();
    const fieldViewData = {
      orgs_id: userCredentials.orgId,
      // departments_id: '00000001',
      users_id: userCredentials.userId,
      roles_id: userCredentials.roleId,
      data: { view: { ...fieldViews } },
      collection: 'fieldviews',
      // "viewMapId": "00000001",
      query: [['_id', 'in', [this.element.fieldviews_id]]],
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
        this.commonService.changePage(0);
        console.log(
          'fieldView updated',
          fieldViewResult,
          this.totalFormUpdates,
        );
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

  onPositionChangedContainer(item: string) {
    if (this.magicModeEnabled) {
      let fields: FieldInterface = {};
      let fieldViews: FieldInterface = {};
      let extra = {};
      getBifurcatedDataFromField(
        flattenObj(this.child[item]),
        fields,
        fieldViews,
        extra,
      );
      fields = unflattenObject(fields);
      fieldViews = unflattenObject(fieldViews);
      extra = unflattenObject(extra);

      const userCredentials = this.commonService.getUserCredentials();
      const fieldViewData = {
        orgs_id: userCredentials.orgId,
        // departments_id: '00000001',
        users_id: userCredentials.userId,
        roles_id: userCredentials.roleId,
        data: { view: { ...fieldViews } },
        source: 'fieldviews',
        // "viewMapId": "00000001",
        query: [['_id', 'in', [this.child[item].fieldviews_id]]],
      };
      this.backendService.updateAPI(fieldViewData).subscribe(
        (fieldViewResult: any) => {
          console.log('!! response from updateAPI', fieldViewResult);
        },
        (error: any) => {
          console.log('!! error from updateAPI', error);
        },
      );
    }
  }

  formDragOver(field: string) {
    console.log('this is the child', this.child, field);
    if (field !== undefined) this.child[field]['1240'].layout.rows += 1;
    this.child = { ...this.child };
  }

  selectItem(item: any, event: any): void {
    event.stopPropagation();
    if (this.magicModeEnabled) {
      if (item !== undefined)
        this.commonService.setSelectedElement({
          key: item,
          grid: GRID_TYPES[4],
          gridKey: this.gridKey,
        });
    }
  }
}
