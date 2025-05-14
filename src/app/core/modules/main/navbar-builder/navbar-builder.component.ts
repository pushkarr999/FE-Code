import {
  isNotPresent,
  insertFieldViewsIntoScreenSize,
  unflattenObject,
  getBifurcatedDataFromField,
  flattenObj,
  removeFromViewMap,
  findFieldInPolicy,
  showAPIStatus,
  returnAPIStatus,
  findObjectWithValRepresentation,
  getObjectKeys,
} from './../../../../utilities/helpers';
import {
  Component,
  ElementRef,
  EventEmitter,
  Input,
  Output,
  Renderer2,
  RendererStyleFlags2,
  SimpleChanges,
  ViewChild,
} from '@angular/core';
import {
  ALLOWED_PLACEHOLDER,
  FILTER_FIELDS,
  GRID_TYPES,
  GROUPBY_FIELDS,
  NAVBAR_FIELDS,
  NEW_COMPONENT_DATA,
  NEW_FIELDS_DATA,
  NOT_ALLOWED_PLACEHOLDER,
  REV_TYPE_ENUM,
  REV_VAL_REPRESENTATION,
  UI_BUILDER_FIELDS,
  VAL_REPRESENTATION,
  VISIBILITY_ENUM,
} from 'src/app/utilities/constants/constants';
import {
  EnumInterface,
  IFilter,
} from 'src/app/utilities/interfaces/common.interface';
import FieldInterface from 'src/app/utilities/interfaces/field.interface';
import { GridsterConfig, GridsterComponent } from 'angular-gridster2';
import { CommonService } from 'src/app/core/commonServices/common.service';
import { ActivatedRoute, Router } from '@angular/router';
import BreadcrumbInterface from 'src/app/utilities/interfaces/breadcrumb.interface';
import { BackendService } from 'src/app/core/commonServices/backend.service';
import ViewMapInterface from 'src/app/utilities/interfaces/viewMap.interface';
import { ToasterComponent } from 'src/app/shared/atomicComponents/toaster/toaster.component';
import { MatSnackBar } from '@angular/material/snack-bar';
import GridTypeInterface from 'src/app/utilities/interfaces/gridType.interface';
import { Subscription, filter } from 'rxjs';
import {
  GridItemHTMLElement,
  GridStack,
  GridStackNode,
  GridStackOptions,
} from 'gridstack';
import { NavBarModalComponent } from 'src/app/shared/atomicComponents/navBarModal/navBarModal.component';
import { MatDialog } from '@angular/material/dialog';
import { AddRecourceModalComponent } from 'src/app/shared/atomicComponents/addResourceModal/add-resource-modal.component';
import { RelatedModalComponent } from 'src/app/shared/atomicComponents/relatedModal/relatedModal.component';
import { NewFieldModalComponent } from 'src/app/shared/atomicComponents/new-field-modal/new-field-modal.component';

@Component({
  selector: 'app-navbar-builder',
  templateUrl: './navbar-builder.component.html',
  styleUrls: ['./navbar-builder.component.scss']
})
export class NavbarBuilderComponent {





  /**
   * This component provides a rule engine that takes merged policy as an input and outputs the UI.
   */
  @Input() autoHeight: boolean = false;
  @Input() isListView: boolean = false;
  // @Input() id!: string;
  // @Input() inDashboard!: boolean;
  @Input() gridsterPolicy: { [key: string]: FieldInterface } = {};
  @Input() totalColumns: number = 1;
  @Input() gridKey: string = '';
  @Input() element!: FieldInterface;
  @Input() gridstackOptions!: GridStackOptions;
  @Input() inlinePadding: number = 0;
  // @Input() tabContainer: boolean = false;
  @Input() resourceId: string = '';
  @Input() canvasId: string = '';
  //signifies it inside magic modal
  @Input() inMagicModal: boolean = false;
  //signifies if it is inside table card
  // @Input() isInsideTableCard: boolean = false;
  @Input() matMenuElement: any;

  @Input() bgColor!: string;
  VAL_REPRESENTATION: EnumInterface = VAL_REPRESENTATION;
  REV_VAL_REPRESENTATION = REV_VAL_REPRESENTATION;
  // @Input() gridsterOptions!: GridsterConfig;
  @Input() viewMap!: ViewMapInterface;
  @Input() viewMapId!: string;
  @Input() viewMapType!: string;
  @Input() typeId!: string;
  // @Input() tableData!: { [key: string]: any };
  @Input() magicModeEnabled: boolean = false;
  @Input() inputValue!: any;
  // @Input() sfgData!: any;
  // @Input() columns!: { [key: string]: FieldInterface } | undefined;
  // @Input() unitOptions!: GridStackOptions;
  // @Input() isFilter: boolean = false;
  // @Input() isGroupBy: boolean = false;
  // @Input() isSaved: boolean = false;
  @Input() isMagic: boolean = false;
  // @Input() magicModal: string = '';
  @Input() sourceFieldView?: string = '';
  child: { [key: string]: FieldInterface } = {};
  @ViewChild('gridster') gridsterComponent!: GridsterComponent;
  // columnWidth!: number;
  // selectedSubscription!: Subscription;
  // widgetDragStartSubscription!: Subscription;
  // getAccordionEvent!: Subscription;
  // getHiddenElement!: Subscription;
  // widgetDeleteSubscription!: Subscription;
  // magicModeToggleSubscription!: Subscription;
  // getHandleAccordionDelete!: Subscription;
  // getHandleAccordionDrop!: Subscription;
  // dragStartSubscription!: Subscription;
  // widgetDragStopSubscription!: Subscription;
  // gridInitSubscription!: Subscription;
  // widgetDroppedSubscription!: Subscription;
  // applyFilterSubscription!: Subscription;
  // subscription!: Subscription;
  // changeTabHeightSubscription!: Subscription;
  activatedRouteSubscription!: Subscription;
  // tabChangeSubscription!: Subscription;
  // numberOfCols: number = 60;
  // uiFieldDragStop: boolean = false;
  // uiFieldResizeStop: boolean = false;
  // uiFieldDelete: boolean = false;
  // totalUpdateCallsAfterDrop: number = 0;
  // totalCols: number = 60;

  // resizeTimeout!: ReturnType<typeof setTimeout>;
  // viewId!: number;
  // screenSize: string = '1240';
  // changedItems: any = {};
  // selectedElement: string = '';
  // showHiddenElements: boolean = true;
  // gridInitialized: boolean = false;
  // dynamicallyAddedStyle!: any;
  // previousStateOfGrid: any;
  // uiFieldChangeDueToIncorrectDrop!: boolean;
  // uiFieldChangeDueToDrop: boolean = false;
  // uiFieldChangeDueToReorder: boolean = false;
  // uiFieldChangeDueToDelete!: boolean;
  // newField!: string;
  // gridItems: any;
  // modelWidgetDropped: boolean = false;
  collection!: string;
  // draggedItem: any;
  // numberOfChilds!: number;
  // //remove this logic when you calculate height of tab based on container
  // giveFullHeight: boolean = false;
  // keysWithOperators!: any;
  // onMouseOverToggle: boolean = false;
  // droppedElement: any;

  // //true if tab is dragged
  // isTabDragged: boolean = false;
  // tabAlreadyExists: boolean = false;
  // //element of ui-builder
  // uiBuilderGrid: any;

  // developerMode: boolean = false;
  // //stores the currentView
  // currentView: string = '';
  // updatedViewMap: any;
  // createdField: any;
  // createdFieldView: any;
  constructor(
    private commonService: CommonService,
    private router: Router,
    private backendService: BackendService,
    private snackBar: MatSnackBar,
    private renderer: Renderer2,
    private dialog: MatDialog,
    private activatedRoute: ActivatedRoute,
  ) {}

  field: FieldInterface = {
    key: 'key1',
    name: 'label1',
  };

  breadcrumb!: BreadcrumbInterface[];
  @Output() eventEmitter: EventEmitter<any> = new EventEmitter();
  // dialogFieldDropped!: boolean;
  // isChangeEvent: boolean = false;
  private eventHandlers = new Map<
    HTMLElement,
    { mouseover: any; mouseleave: any }
  >();


  sortedGridsterPolicy:  any = {};


  // sortGridsterPolicy() {
  //   // Step 1: Sort the object by the 'y' value inside each item
  //   const sortedGridsterPolicy = Object.keys(this.gridsterPolicy)
  //     .map(key => ({ key, value: this.gridsterPolicy[key] }))  // Convert object to array of key-value pairs
  //     .sort((a, b) => a.value["1240"]["layout"]["y"] - b.value["1240"]["layout"]["y"]);  // Sort by 'y' value
  
  //   // Step 2: Rebuild the object (if necessary)
  //   const rebuiltGridsterPolicy: any = {};
  //   sortedGridsterPolicy.forEach(item => {
  //     console.log('idawwad',item,item.value)
  //     rebuiltGridsterPolicy[item.key] = item.value;
  //   });
  
  //   console.log('rebuiltGridsterPolicy', structuredClone(rebuiltGridsterPolicy));
    
  //   // Return the rebuilt object (but you can also work with sortedGridsterPolicy array)
  //   this.sortedGridsterPolicy = rebuiltGridsterPolicy;
  // }



  sortGridsterPolicy(){
    const sortedGridsterPolicy:any = Object.keys(this.gridsterPolicy)
    .map(key => ({ key, value: this.gridsterPolicy[key] }))  // Convert object to array of key-value pairs
    .sort((a, b) => a.value["1240"]["layout"]["y"] - b.value["1240"]["layout"]["y"]);  // Sort by 'y' value

  console.log('sortedGridsterPolicy', sortedGridsterPolicy);
  this.sortedGridsterPolicy = sortedGridsterPolicy;
  }



  ngOnInit(): void {

    this.sortGridsterPolicy()
    console.log('gridster policy in uibuilder init', this.gridsterPolicy);

    this.magicModeEnabled = this.commonService.getMagicMode();

    if (
      this.router.url.includes('magic=true') &&
      this.commonService.getMagicModeAccess() == true
    ) {
      this.magicModeEnabled = true;
    }


    if (
      this.gridKey == 'body' &&
      Object.keys(this.gridsterPolicy).length == 0
    ) {
      this.autoHeight = false;
    }

    if (
      this.router.url.includes('magic=true') &&
      this.commonService.getMagicModeAccess() == true
    ) {
      this.isMagic = true;
    }
    this.activatedRouteSubscription = this.activatedRoute.queryParams.subscribe(
      (params) => {
        if (params['collection'] != undefined) {
          this.collection = params['collection'];
        }
        if (this.router.url.includes('navbar?')) {
          this.collection = 'navbars';
        }

        // if (this.router.url.includes('list?')) {
        //   this.currentView = 'list';
        // } else if (this.router.url.includes('detail?')) {
        //   this.currentView = 'detail';
        // }
      },
    );
    // this.tabChangeSubscription = this.commonService
    //   .getTabChangeSubscription()
    //   .pipe(
    //     filter((element: string) => element === this.gridKey), // Filter based on the instance ID
    //   )
    //   .subscribe((element: string) => {
    //     // this.initializeGridStack();
    //     let gridElement = document.getElementById(
    //       this.element && this.element.key
    //         ? (this.element.key as string)
    //         : this.viewMapId,
    //     );

    //     const childKeys = Object.keys(this.gridsterPolicy);
    //     let totalRows = 0;
    //     childKeys.forEach((key) => {
    //       const childRows = this.gridsterPolicy[key]['1240'].layout.rows;
    //       totalRows += childRows;
    //     });

    //     this.renderer.setStyle(gridElement, 'height', `${totalRows * 16}px`);
    //     console.log('$reinit for tabchange ', this.gridsterPolicy);
    //   });

    // this.subscription = this.commonService
    //   .getCtaListener()
    //   .subscribe((element: FieldInterface) => {
    //     if (element.cta) {
    //       if (element.cta['click']?.type == 0) {
    //         this.ctaFunctionCaller(element);
    //       }
    //     }
    //   });

    // this.applyFilterSubscription = this.commonService
    //   .getApplyFilterListener()
    //   .subscribe(
    //     (keysWithOperators: {
    //       [key: string]: {
    //         filterAndGroupBy: string;
    //         completeQuery: string;
    //         saved_section: string;
    //         searchText: string;
    //         query: string;
    //         groupBy: string;
    //       };
    //     }) => {
    //       this.keysWithOperators =
    //         keysWithOperators[this.sourceFieldView as string];
    //     },
    //   );

    // this.setGridStackOptions();
    // this.viewId = Math.floor(1000 + Math.random() * 9000);//////?
    // const str = localStorage.getItem('breadcrumb');
    // this.getHiddenElement = this.commonService
    //   .getHiddenELementListener()
    //   .subscribe((hidden: boolean) => {
    //     this.showHiddenElements = true;
    //   });

    // this.getHandleAccordionDelete = this.commonService
    //   .getHandleAccordionDelete()
    //   .subscribe((accordion: string) => {
    //     let currentY = this.gridsterPolicy[accordion]['1240'].layout.y;
    //     let currentX = this.gridsterPolicy[accordion]['1240'].layout.x;
    //     let currentH = this.gridsterPolicy[accordion]['1240'].layout.rows;
    //     let gridKeys = Object.keys(this.gridsterPolicy);

    //     let changedKeys: any = {};
    //     changedKeys[accordion] = {
    //       x: currentX,
    //       y: currentY,
    //       w: 12,
    //       h: currentH - 1,
    //     };
    //     gridKeys.forEach((key: string) => {
    //       let y = this.gridsterPolicy[key]['1240'].layout.y;
    //       if (y > currentY) {
    //         let x = this.gridsterPolicy[key]['1240'].layout.x;
    //         let h = this.gridsterPolicy[key]['1240'].layout.h;
    //         changedKeys[key] = {
    //           x,
    //           y: y - 1,
    //           h,
    //           w: 12,
    //         };
    //       }
    //     });

    //     this.callUpdateAfterAccordionDrop(changedKeys);
    //   });

    // this.getHandleAccordionDrop = this.commonService
    //   .getHandleAccordionDrop()
    //   .subscribe((accordion: string) => {
    //     let currentY = this.gridsterPolicy[accordion]['1240'].layout.y;
    //     let currentX = this.gridsterPolicy[accordion]['1240'].layout.x;
    //     let currentH = this.gridsterPolicy[accordion]['1240'].layout.rows;
    //     let gridKeys = Object.keys(this.gridsterPolicy);

    //     let changedKeys: any = {};
    //     changedKeys[accordion] = {
    //       x: currentX,
    //       y: currentY,
    //       w: 12,
    //       h: currentH + 1,
    //     };
    //     gridKeys.forEach((key: string) => {
    //       if (
    //         this.gridsterPolicy &&
    //         this.gridsterPolicy[key] &&
    //         this.gridsterPolicy[key]['1240']
    //       ) {
    //         let y = this.gridsterPolicy[key]['1240'].layout.y;
    //         if (y > currentY) {
    //           let x = this.gridsterPolicy[key]['1240'].layout.x;
    //           let h = this.gridsterPolicy[key]['1240'].layout.h;
    //           changedKeys[key] = {
    //             x,
    //             y: y + 1,
    //             h,
    //             w: 12,
    //           };
    //         }
    //       }
    //     });

    //     this.callUpdateAfterAccordionDrop(changedKeys);
    //   });
    // this.getAccordionEvent = this.commonService
    //   .getAccordionOpenEvent()
    //   .subscribe((event: any) => {
    //     if (this.gridKey == 'navBarBody' && !this.magicModeEnabled) {
    //       this.handleAccordionToggle(event);
    //     }
    //   });
    // if (str != null) {
    //   this.breadcrumb = JSON.parse(str);
    // }

    // this.gridInitSubscription = this.commonService
    //   .getGridInitialized()
    //   .pipe(
    //     filter((element: string) => {
    //       return element == this.gridKey;
    //     }),
    //   )
    //   .subscribe((element: any) => {
    //     if (element == this.gridKey) {
    //       console.log('Set grid initialized');

    //       this.commonService.setGridInitialized('canvas-ui');
    //     }
    //   });

    // this.widgetDragStopSubscription = this.commonService
    //   .getWidgetDragStop()
    //   .subscribe((obj: any) => {
    //     console.log('DRAG START OF COLLECTION stopped drag', obj);
    //     // this.modelWidgetDropped = false;
    //     this.dialogFieldDropped = true;
    //     if (this.grid && this.grid.el)
    //       if (
    //         this.dynamicallyAddedStyle &&
    //         this.dynamicallyAddedStyle.parentNode === this.grid.el
    //       ) {
    //         this.uiFieldChangeDueToIncorrectDrop = false;
    //         this.renderer.removeChild(this.grid.el, this.dynamicallyAddedStyle);
    //         this.dynamicallyAddedStyle = null; // Reset reference
    //       }
    //     let element: any;
    //     let contentElement = obj.element?.querySelector('.grid-stack-content');
    //     let id: string = contentElement ? contentElement.id : '';
    //     let dropId = obj.element?.id || '';

    //     if (
    //       id == '1' &&
    //       dropId == 'components' &&
    //       (this.gridKey == 'body' || this.gridKey == 'genericBody')
    //     ) {
    //       console.log('Add This Tab');
    //       if (this.uiBuilderGrid) {
    //         //check if the dragstop event was fired within current ui-builder
    //         const rect = this.uiBuilderGrid.getBoundingClientRect();
    //         // Get the event's screen position
    //         const screenX = obj.event.screenX;
    //         const screenY = obj.event.screenY;

    //         // Convert the screen coordinates to the coordinates relative to the document
    //         const pageX = obj.event.pageX;
    //         const pageY = obj.event.pageY;

    //         // Check if the event coordinates are within the bounds of the element
    //         const isInside =
    //           pageX >= rect.left &&
    //           pageX <= rect.right &&
    //           pageY >= rect.top &&
    //           pageY <= rect.bottom;

    //         if (isInside && !this.tabAlreadyExists) {
    //           this.renderer.removeStyle(this.uiBuilderGrid, 'border');
    //           this.addTab(id, dropId);
    //         } else if (isInside && this.tabAlreadyExists) {
    //           this.renderer.removeStyle(this.uiBuilderGrid, 'border');
    //         }
    //       }
    //     }
    //     if (
    //       this.id == 'filters' ||
    //       this.id == 'groupBy' ||
    //       this.id == 'saved'
    //     ) {
    //       element = document.getElementById(this.element.key || '');
    //     } else {
    //       element = document.getElementById(this.viewMapId);
    //     }
    //     if (element) {
    //       // Remove all event listeners
    //       this.eventHandlers.forEach((handlers, element) => {
    //         element.removeEventListener('mouseover', handlers.mouseover);
    //         element.removeEventListener('mouseleave', handlers.mouseleave);
    //       });
    //       this.isTabDragged = false;

    //       if (this.unitOptions != undefined) {
    //         // this.grid.opts.acceptWidgets =
    //         //   this.unitOptions !== undefined
    //         //     ? this.unitOptions.acceptWidgets
    //         //     : false;
    //       } else {
    //         this.grid.opts.acceptWidgets =
    //           this.gridstackOptions !== undefined
    //             ? this.gridstackOptions.acceptWidgets
    //             : false;
    //       }
    //       // Clear the event handlers map
    //       this.eventHandlers.clear();
    //       console.log('Cleared event handlers');
    //     }
    //   });

    // this.widgetDragStartSubscription = this.commonService
    //   .getWidgetDragStart()
    //   .subscribe((obj: any) => {
    //     console.log('Widget drag start is here ', obj);
    //     this.dialogFieldDropped = true;
    //     let contentElement = obj.element.querySelector('.grid-stack-content');
    //     let id: string = contentElement
    //       ? contentElement.id.substring(0, 8)
    //       : '';
    //     const newClassName = 'grid-stack-placeholder';
    //     let newClassStyles = '';
    //     if (id == '12') {
    //       this.modelWidgetDropped = true;
    //     }

    //     let element: any = document.getElementById(
    //       this.element && this.element.key
    //         ? (this.element.key as string)
    //         : this.viewMapId,
    //     );
    //     if (element) {
    //       //Mouse over/leave event
    //       const mouseOverHandler = (event: MouseEvent) =>
    //         this.onMouseOver(event, element);
    //       const mouseLeaveHandler = (event: MouseEvent) =>
    //         this.onMouseLeave(event, element);

    //       element.addEventListener('mouseover', mouseOverHandler);
    //       element.addEventListener('mouseleave', mouseLeaveHandler);

    //       // Store the handlers to remove them later
    //       this.eventHandlers.set(element, {
    //         mouseover: mouseOverHandler,
    //         mouseleave: mouseLeaveHandler,
    //       });
    //     }

    //     let view = '';
    //     const str = this.router.url;
    //     const match = str.match(/\/([^?]+)\?/);

    //     if (match && match[1]) {
    //       view = match[1];
    //     }

    //     if (
    //       ((!!NAVBAR_FIELDS[obj.element.id] &&
    //         NAVBAR_FIELDS[obj.element.id] == true) ||
    //         (Array.isArray(NAVBAR_FIELDS[obj.element.id]) &&
    //           NAVBAR_FIELDS[obj.element.id].includes(id)) ||
    //         obj.element.gridstackNode.el?.getAttribute('id') == 'navBarBody') &&
    //       view == 'navbar'
    //     ) {
    //       // Observe changes in the child elements of the host element
    //       // Define a new CSS class

    //       newClassStyles = ALLOWED_PLACEHOLDER;
    //     } else if (
    //       ((UI_BUILDER_FIELDS[obj.element.id] &&
    //         !Array.isArray(UI_BUILDER_FIELDS[obj.element.id]) &&
    //         UI_BUILDER_FIELDS[obj.element.id] == true) ||
    //         (Array.isArray(UI_BUILDER_FIELDS[obj.element.id]) &&
    //           UI_BUILDER_FIELDS[obj.element.id].includes(id))) &&
    //       view == 'detail'
    //     ) {
    //       //restrictions for tab component
    //       if (id == '1') {
    //         let checkTabExists = false;
    //         for (let fieldID in this.gridsterPolicy) {
    //           if (
    //             VAL_REPRESENTATION[
    //               this.gridsterPolicy[fieldID][1240].valRepresentation
    //             ] == 'TABS'
    //           ) {
    //             checkTabExists = true;
    //           }
    //         }

    //         if (checkTabExists) {
    //           this.grid.opts.acceptWidgets = false;
    //           this.isTabDragged = true;
    //           this.tabAlreadyExists = true;
    //           this.uiBuilderGrid = document.getElementById(
    //             this.element && this.element.key
    //               ? this.element.key
    //               : this.viewMapId,
    //           );
    //         } else {
    //           this.isTabDragged = true;
    //           this.tabAlreadyExists = false;
    //           this.grid.opts.acceptWidgets = false;
    //           this.uiBuilderGrid = document.getElementById(
    //             this.element && this.element.key
    //               ? this.element.key
    //               : this.viewMapId,
    //           );
    //           // newClassStyles = ALLOWED_PLACEHOLDER;
    //         }
    //       } else {
    //         newClassStyles = ALLOWED_PLACEHOLDER;
    //       }
    //     } else if (
    //       obj.element.id == 'existingField' &&
    //       obj.element.gridstackNode.id
    //     ) {
    //       const fieldVIewId =
    //         obj.element.gridstackNode.el?.getAttribute('gs-id');
    //       const fieldId = obj.element.gridstackNode.el?.getAttribute('fieldId');

    //       if (fieldId && fieldVIewId) {
    //         const policy = this.commonService.getNavbarPolicy();
    //         // const field = policy['body'][fieldId];
    //         const field = findFieldInPolicy(policy['body'], fieldId);
    //         let fieldView: FieldInterface = {};
    //         getBifurcatedDataFromField(field, {}, fieldView, {});
    //         if (field?.fType == 12 || field.type == 21) {
    //           let newClassStyles = '';
    //           // const newClassName = 'grid-stack-placeholder';
    //           newClassStyles = ALLOWED_PLACEHOLDER;
    //         }
    //       }
    //     } else {
    //       this.uiFieldChangeDueToIncorrectDrop = true;
    //       newClassStyles = NOT_ALLOWED_PLACEHOLDER;
    //     }

    //     //!THIS SETS THE NODE WIDTH IN CASE OF DETAIL VIEW(Tab drag drop functionality)
    //     if (
    //       view == 'detail' &&
    //       obj.element.id == 'components' &&
    //       (id == '1' || id == '5')
    //     ) {
    //       let node: GridStackNode = obj.element.gridstackNode || {};
    //       node.w = 12;
    //     }
    //     // Create a <style> element and append it to the grid.el
    //     const styleElement = this.renderer.createElement('style');
    //     if (this.isGroupBy) {
    //       if (obj.element.id == 'newFields' && id != '15') {
    //         this.uiFieldChangeDueToIncorrectDrop = true;
    //         newClassStyles = NOT_ALLOWED_PLACEHOLDER;
    //       } else {
    //         this.uiFieldChangeDueToIncorrectDrop = false;
    //         newClassStyles = ALLOWED_PLACEHOLDER;
    //       }
    //       styleElement.innerHTML = `.group > .${newClassName} { ${newClassStyles} }`;
    //     } else if (this.isFilter) {
    //       if (
    //         obj.element.id == 'existingField' ||
    //         (obj.element.id == 'newFields' && id == '15') ||
    //         obj.element.id === 'groupBy'
    //       ) {
    //         this.uiFieldChangeDueToIncorrectDrop = true;
    //         newClassStyles = NOT_ALLOWED_PLACEHOLDER;
    //       } else {
    //         this.uiFieldChangeDueToIncorrectDrop = false;
    //         newClassStyles = ALLOWED_PLACEHOLDER;
    //       }
    //       styleElement.innerHTML = `.filter > .${newClassName} { ${newClassStyles} }`;
    //     } else {
    //       styleElement.innerHTML = `.uiBuilder > .${newClassName} { ${newClassStyles} }`;
    //     }

    //     // Create a <style> element and append it to the grid.el
    //     if (this.grid) this.renderer.appendChild(this.grid.el, styleElement);

    //     this.dynamicallyAddedStyle = styleElement;

    //     this.previousStateOfGrid = this.grid?.getGridItems().map((item) => ({
    //       x: item.getAttribute('gs-x'),
    //       y: item.getAttribute('gs-y'),
    //       el: item,
    //     }));
    //   });

    // this.widgetDeleteSubscription = this.commonService
    //   .getWidgetDeleted()
    //   // ! element does not have parentGridKey
    //   // .pipe(
    //   //   filter((element: any) => element.parentGridKey === this.gridKey) // Filter based on the instance ID
    //   // )
    //   .subscribe((element: any) => {
    //     this.dialogFieldDropped = false;
    //     if (this.grid && this.grid.opts) {
    //       let widgets: GridItemHTMLElement[] = this.grid.getGridItems();

    //       widgets.forEach((widget: any) => {
    //         if (widget.gridstackNode?.id == element.fieldviews_id) {
    //           this.uiFieldChangeDueToDelete = true;

    //           //handle a case where there are no change events
    //           let objectKeys = Object.keys(this.gridsterPolicy).sort((a, b) => {
    //             const valueA = this.gridsterPolicy[a][1240]?.layout.y;
    //             const valueB = this.gridsterPolicy[b][1240]?.layout.y;
    //             return valueA - valueB;
    //           });

    //           const userCredentials = this.commonService.getUserCredentials();
    //           let fieldType = element['fieldType'];
    //           let data = {};
    //           if (fieldType == 'fieldview') {
    //             data = {
    //               orgs_id: userCredentials.orgId,
    //               users_id: userCredentials.userId,
    //               roles_id: userCredentials.roleId,
    //               collection: 'fieldviews',
    //               // query: [
    //               //   ['_id', 'in', [element.fieldviews_id]],
    //               //   // more array can be added
    //               // ],
    //               resourceIds: [element.fieldviews_id],
    //             };
    //           } else if (fieldType == 'field') {
    //             data = {
    //               orgs_id: userCredentials.orgId,
    //               users_id: userCredentials.userId,
    //               roles_id: userCredentials.roleId,
    //               collection: 'fields',
    //               // query: [
    //               //   ['_id', 'in', [element._id]],
    //               //   // more array can be added
    //               // ],
    //               resourceIds: [element._id],
    //             };
    //           }
    //           this.backendService.delete(data).subscribe(
    //             (result) => {
    //               let removedFieldViewId = false;
    //               this.commonService.setFilterAndGroupByGridKey(this.gridKey);
    //               this.snackBar.openFromComponent(
    //                 ToasterComponent,
    //                 showAPIStatus(
    //                   result.data || [{ isSuccess: true }],
    //                   'Deleted Successfully',
    //                   'uibuilder',
    //                 ),
    //               );
    //               // this.completeViewMap = this.commonService.getCompleteViewMap();
    //               // this.getViewMap();
    //               if (this.viewMap != undefined) {
    //                 removedFieldViewId = removeFromViewMap(
    //                   this.viewMap['body'],
    //                   element.fieldviews_id,
    //                 );
    //                 if (this.viewMap['header'] && !removedFieldViewId) {
    //                   removedFieldViewId = removeFromViewMap(
    //                     this.viewMap['header'],
    //                     element.fieldviews_id,
    //                   );
    //                 }
    //                 if (this.viewMap['footer'] && !removedFieldViewId) {
    //                   removedFieldViewId = removeFromViewMap(
    //                     this.viewMap['footer'],
    //                     element.fieldviews_id,
    //                   );
    //                 }
    //               }

    //               if (removedFieldViewId) {
    //                 const userCredentials =
    //                   this.commonService.getUserCredentials();
    //                 let data = {
    //                   _id: this.viewMapId.substring(0, 8),
    //                   view: this.viewMap,
    //                 };
    //                 const viewMapToBeUpdated = {
    //                   orgs_id: userCredentials.orgId,
    //                   // departments_id: '00000001',
    //                   users_id: userCredentials.userId,
    //                   roles_id: userCredentials.roleId,
    //                   data: [data],
    //                   action: 1,
    //                   collection: 'viewmaps',
    //                   // "viewMapId": "00000001",
    //                   // query: [['_id', 'in', [this.viewMapId.substring(0, 8)]]],
    //                 };
    //                 // update viewMap
    //                 this.backendService.updateAPI(viewMapToBeUpdated).subscribe(
    //                   (result) => {
    //                     let apiResponse = returnAPIStatus(result.data);
    //                     if (apiResponse.success) {
    //                       console.log('!! response from updateAPI');
    //                       this.commonService.setCompleteViewMap(
    //                         result.data[0].data,
    //                       );
    //                       this.updatedViewMap = result.data[0].data;
    //                       // this.commonService.setUpdate(this.viewMap);

    //                       //call update policy of last element is deleted
    //                       if (
    //                         objectKeys.length > 0 &&
    //                         objectKeys[objectKeys.length - 1] == element._id
    //                       ) {
    //                         this.commonService.setUpdateDataInPolicyListener({
    //                           type: 'delete',
    //                           data: {
    //                             viewMap: this.updatedViewMap,
    //                             fieldViews: [],
    //                           },
    //                         });
    //                       }
    //                       this.isChangeEvent = true;
    //                       this.grid.removeWidget(widget, true, true);

    //                       // this.commonService.changePage(0);
    //                       // if (element._id == objectKeys[objectKeys.length - 1]) {
    //                       //   if (this.element._id)
    //                       //     this.commonService.setHandleFormDelete(
    //                       //       this.element._id
    //                       //     );
    //                       // }
    //                       // this.notifyMain();

    //                       this.snackBar.openFromComponent(
    //                         ToasterComponent,
    //                         showAPIStatus(
    //                           result.data || [{ isSuccess: true }],
    //                           result.message || result.body.message,
    //                           'Update',
    //                         ),
    //                       );
    //                     } else {
    //                       this.snackBar.openFromComponent(
    //                         ToasterComponent,
    //                         showAPIStatus(
    //                           [],
    //                           result.data[apiResponse.failedIndex || 0].message,
    //                           'Update',
    //                         ),
    //                       );
    //                     }
    //                   },
    //                   (error: any) => {
    //                     this.snackBar.openFromComponent(
    //                       ToasterComponent,
    //                       showAPIStatus([], 'Error from Update', 'Update'),
    //                     );
    //                   },
    //                 );
    //               }
    //             },
    //             (error: any) => {
    //               this.snackBar.openFromComponent(
    //                 ToasterComponent,
    //                 showAPIStatus([], error.error.message, 'uib'),
    //               );
    //             },
    //           );
    //         }
    //       });
    //     }
    //   });

    // this.magicModeToggleSubscription = this.commonService
    //   .getMagicModeToggle()
    //   .subscribe((element: { [key: string]: string | boolean }) => {
        // if (typeof element['isMagicEnabled'] == 'boolean') {
        //   this.magicModeEnabled = element['isMagicEnabled'];
        //   if (this.magicModeEnabled && !this.inMagicModal) {
        //     this.gridstackEventListeners();
        //   } else {
        //     // this.initializeGridStack()
        //     this.gridstackBlockEventListeners();
        //   }
        // }
      // });

    //This listener is for editing field and fieldView of selected element
    //only allow if it is not inside table card
    // if (!this.isInsideTableCard) {
    //   this.selectedSubscription = this.commonService
    //     .getSelectedElement()
    //     .pipe(
    //       filter((elementKey: GridTypeInterface) => {
    //         const preSelectedElement =
    //           this.commonService.getSelectedElementKey();

    //         const isMatchingKey =
    //           elementKey.gridKey === this.gridKey ||
    //           this.gridsterPolicy[preSelectedElement.key] !== undefined;

    //         return isMatchingKey; // Return true or false based on the condition
    //       }),
    //     )
    //     .subscribe((elementKey: GridTypeInterface) => {
    //       const preSelectedElement = this.commonService.getSelectedElementKey();

    //       if (
    //         this.magicModeEnabled &&
    //         elementKey.grid == GRID_TYPES[0] &&
    //         preSelectedElement.key !== elementKey.key &&
    //         elementKey.gridKey == this.gridKey &&
    //         this.gridsterPolicy[elementKey.key] !== undefined
    //       ) {
    //         this.commonService.handleSelect({
    //           field: this.gridsterPolicy[elementKey.key],
    //           parentGrid: 'ui',
    //           action: 'edit',
    //           type: this.isGroupBy ? 1 : 3, //? 1 because we have to hide fields tab
    //         }); // > SELECTED_ELEMENT_TYPE_ENUM for reference
    //         setTimeout(() => {
    //           this.commonService.setSelectedElementKey(elementKey);
    //         }, 100);
    //         const element = document.getElementById(
    //           elementKey.key + this.gridKey + 'ui',
    //         );
    //         // this.commonService.setMagicModeLoaderListener(true);
    //         if (element !== undefined) {
    //           this.renderer.setStyle(element, 'outline', '1px solid #30D5C8');

    //           if (
    //             this.gridsterPolicy[elementKey.key][1240].valRepresentation !=
    //             14
    //           )
    //             this.renderer.setStyle(element, 'outline-offset', '-1px');
    //         }
    //       }

    //       //This condition de-selects the element of different gridKey and select is in another
    //       if (
    //         preSelectedElement.key !== '' &&
    //         preSelectedElement.grid == GRID_TYPES[0] &&
    //         elementKey.grid !== GRID_TYPES[0] &&
    //         this.gridsterPolicy[preSelectedElement.key] !== undefined
    //       ) {
    //         const element = document.getElementById(
    //           preSelectedElement.key + this.gridKey + 'ui',
    //         );
    //         if (element !== undefined && element !== null) {
    //           this.renderer.removeStyle(element, 'outline-offset');
    //           this.renderer.removeStyle(element, 'outline');
    //         }
    //       }

    //       //This condition de-selects of the same grid
    //       if (
    //         preSelectedElement.key !== '' &&
    //         preSelectedElement.grid == GRID_TYPES[0] &&
    //         preSelectedElement.key !== elementKey.key &&
    //         this.gridsterPolicy[preSelectedElement.key] !== undefined
    //       ) {
    //         const element = document.getElementById(
    //           preSelectedElement.key + this.gridKey + 'ui',
    //         );

    //         if (element !== undefined && element !== null) {
    //           this.renderer.removeStyle(element, 'outline-offset');
    //           this.renderer.removeStyle(element, 'outline');
    //         }
    //       }

    //       //This condition de-selects selected element when selected element if clicked
    //       if (
    //         preSelectedElement.grid == GRID_TYPES[0] &&
    //         preSelectedElement.grid == elementKey.grid &&
    //         preSelectedElement.key == elementKey.key &&
    //         this.gridsterPolicy[preSelectedElement.key] !== undefined
    //       ) {
    //         const element = document.getElementById(
    //           preSelectedElement.key + this.gridKey + 'ui',
    //         );
    //         this.commonService.handleSelect({
    //           field: this.gridsterPolicy[elementKey.key],
    //           action: 'deselect',
    //         });
    //         setTimeout(() => {
    //           this.commonService.setSelectedElementKey({
    //             key: '',
    //             grid: '',
    //             gridKey: '',
    //           });
    //         }, 100);
    //         if (element !== undefined && element !== null) {
    //           this.renderer.removeStyle(element, 'outline-offset');
    //           this.renderer.removeStyle(element, 'outline');
    //         }
    //       }
    //       //this condition deselects item when add tab is clicked
    //       if (
    //         preSelectedElement.key !== '' &&
    //         preSelectedElement.grid == GRID_TYPES[0] &&
    //         elementKey.grid !== GRID_TYPES[0] &&
    //         this.gridsterPolicy[preSelectedElement.key] !== undefined &&
    //         elementKey.key == 'addTab'
    //       ) {
    //         const element = document.getElementById(
    //           preSelectedElement.key + this.gridKey + 'ui',
    //         );
    //         setTimeout(() => {
    //           this.commonService.setSelectedElementKey({
    //             key: '',
    //             grid: '',
    //             gridKey: '',
    //           });
    //         }, 100);
    //         if (element !== undefined && element !== null) {
    //           this.renderer.removeStyle(element, 'outline-offset');
    //           this.renderer.removeStyle(element, 'outline');
    //         }
    //       }
    //     });
    // }
    //! Code to handle dynamic height of tabs, need to implement when tabs are changing
    // this.changeTabHeightSubscription = this.commonService
    //   .getChangetabHeight()
    //   .subscribe((telement) => {
    //     if (this.gridKey === 'body' && !!telement) {
    //       this.changeTabHeight(telement);
    //     }
    //   });
  }

  // grid!: GridStack;
  // listeningGridEvents: boolean = false;
  // rowOptions: GridStackOptions = {
  //   staticGrid: true,
  //   disableDrag: true,
  //   disableResize: true,
  //   animate: false,
  //   handle: '.drag',
  //   cellHeight: 16,
  //   margin: 0,
  //   float: false,
  //   minRow: 10,
  //   acceptWidgets: true,
  //   draggable: {
  //     handle: '.drag',
  //     scroll: true,
  //   },
  //   // resizable: {
  //   //   handles: 'e, se, s, sw, w',
  //   // },
  // };

  // @ViewChild('gridster', { static: true }) gridsterElement!: ElementRef;

  // private initializeGridStack(): void {
  //   let element = document.getElementById(
  //     this.element && this.element.key
  //       ? (this.element.key as string)
  //       : this.viewMapId,
  //   );

  //   if (element) {
  //     const selectedElement = this.commonService.getSelectedElementKey();
  //     console.log('This is the gridstack', selectedElement);
  //     if (this.gridKey == selectedElement.gridKey) {
  //       this.commonService.handleSelect({
  //         field: this.gridsterPolicy[selectedElement.key],
  //         action: 'edit',
  //         parentGrid: selectedElement?.grid,
  //         type: this.isGroupBy ? 1 : 3, //? 1 because we have to hide fields tab
  //       }); // > SELECTED_ELEMENT_TYPE_ENUM for reference
  //       this.commonService.setSelectedElementKey(selectedElement);

  //       const element = document.getElementById(
  //         selectedElement.key + this.gridKey + 'ui',
  //       );
  //       // this.commonService.setMagicModeLoaderListener(true);
  //       if (
  //         element !== undefined &&
  //         element !== null &&
  //         this.magicModeEnabled
  //       ) {
  //         this.renderer.setStyle(element, 'outline', '1px solid #30D5C8');

  //         if (
  //           this.gridsterPolicy[selectedElement.key][1240].valRepresentation !=
  //           14
  //         )
  //           this.renderer.setStyle(element, 'outline-offset', '-1px');
  //       }
  //     }

  //     if (this.grid) {
  //       this.grid.destroy(false); // Destroy the existing GridStack instance to reinitialize
  //     }

  //     if (this.unitOptions !== undefined) {
  //       //! Don't know why acceptWidgets are changed due to which existing filter can drop in groupby and vice-versa
  //       // this.unitOptions.acceptWidgets = this.isMagic;
  //     }
  //     this.rowOptions =
  //       this.unitOptions != undefined
  //         ? this.unitOptions
  //         : {
  //             staticGrid:
  //               this.gridstackOptions != undefined
  //                 ? this.gridstackOptions.staticGrid
  //                 : false,
  //             handle: '.drag',
  //             animate: false,
  //             disableDrag:
  //               this.magicModeEnabled && !this.tabContainer ? false : true,
  //             disableResize: true,
  //             column:
  //               this.gridstackOptions !== undefined
  //                 ? this.gridstackOptions.column
  //                 : 12,
  //             cellHeight:
  //               this.gridstackOptions !== undefined
  //                 ? this.gridstackOptions.cellHeight
  //                 : 16,
  //             margin: 0,
  //             float:
  //               this.gridstackOptions?.float == undefined
  //                 ? false
  //                 : this.gridstackOptions?.float,
  //             minRow: 1,
  //             maxRow: 1000,
  //             acceptWidgets: this.isMagic
  //               ? this.gridstackOptions !== undefined
  //                 ? this.gridstackOptions.acceptWidgets
  //                 : false
  //               : false,

  //             draggable: {
  //               handle: '.drag',
  //               scroll: true,
  //             },
  //             // resizable: {
  //             //   handles: 'e, se, s, sw, w',
  //             // },
  //           };

  //     // console.log("THIS IS THE OPTIONS",structuredClone(this.unitOptions),structuredClone(this.rowOptions));

  //     this.grid = GridStack.init(this.rowOptions, element);

  //     this.grid.column(this.totalColumns, 'none');

  //     this.gridInitialized = true;
  //     this.gridItems = this.grid.getGridItems().reduce(
  //       (acc, item) => {
  //         const gridItem = {
  //           x: parseInt(item.getAttribute('gs-x') || '1'),
  //           y: parseInt(item.getAttribute('gs-y') || '1'),
  //           h: item.getAttribute('gs-h'),
  //           id: item.getAttribute('gs-id'),
  //           w: parseInt(item.getAttribute('gs-w') || '1'),
  //           el: item,
  //         };
  //         if (gridItem.id) acc[gridItem.id] = gridItem;
  //         return acc;
  //       },
  //       {} as { [key: string]: any },
  //     );
  //     // this.renderer.setStyle(
  //     //   element,
  //     //   'background-size',
  //     //   `100px 62px, calc(${
  //     //     100 / (this.grid.getColumn() as number)
  //     //   }% + 0px) 100px, 20px 20px, 20px 20px`
  //     // );

  //     this.gridstackEventListeners();

  //     //for loader
  //     if (this.isFilter || this.isGroupBy || this.isSaved) {
  //       this.commonService.setGridInitialized('search');
  //     }
  //     // this.applyCustomColumnStyles(60);
  //   }
  // }

  // elementHighlightFunction() {}

  // handleAccordionToggle(event: any) {
  //   const { id, action } = event;

  //   // Helper function to find the item by ID recursively
  //   function findItemById(policy: any, targetId: string): any {
  //     for (let key in policy) {
  //       if (policy[key]._id === targetId) {
  //         return policy[key];
  //       }

  //       if (policy[key].childs) {
  //         const childResult = findItemById(policy[key].childs, targetId);
  //         if (childResult) return childResult;
  //       }
  //     }
  //     return null;
  //   }

  //   // Helper function to update Y positions of first-level elements
  //   function updateYPositionsFirstLevel(
  //     policy: any,
  //     baseY: number,
  //     deltaY: number,
  //   ) {
  //     for (let key in policy) {
  //       if (policy[key]['1240'].layout.y > baseY) {
  //         policy[key]['1240'].layout.y += deltaY;
  //       }
  //     }
  //   }

  //   // Find the target item
  //   const targetItem = findItemById(this.gridsterPolicy, id);

  //   if (targetItem) {
  //     let numberOfChildren = targetItem.childs
  //       ? Object.keys(targetItem.childs).length
  //       : 0;
  //     numberOfChildren = numberOfChildren == 0 ? 1 : numberOfChildren;
  //     const extraRows = this.magicModeEnabled ? 1 : 0;
  //     const totalRows = 1 + numberOfChildren + extraRows;
  //     const rowDifference = totalRows - targetItem['1240'].layout?.rows;

  //     if (action === 'open' && numberOfChildren > 0) {
  //       // Update rows and height
  //       targetItem['1240'].layout.rows = totalRows;
  //       targetItem['1240'].layout.h = totalRows;

  //       // Adjust Y positions of first-level elements
  //       updateYPositionsFirstLevel(
  //         this.gridsterPolicy,
  //         targetItem['1240'].layout.y,
  //         rowDifference,
  //       );
  //     } else if (action === 'close') {
  //       // Reset to 1 row and height
  //       const rowsToRemove = targetItem['1240'].layout.rows - 1;
  //       targetItem['1240'].layout.rows = 1;
  //       targetItem['1240'].layout.h = 1;

  //       // Adjust Y positions of first-level elements
  //       updateYPositionsFirstLevel(
  //         this.gridsterPolicy,
  //         targetItem['1240'].layout.y,
  //         -rowsToRemove,
  //       );
  //     }
  //   }
  //   // return gridsterPolicy;
  // // }

  // // gridstackBlockEventListeners() {
  // //   if (!this.magicModeEnabled && this.grid) {
  // //     console.log('Blocking events');
  // //     this.grid.setStatic(true);
  // //     this.grid.opts.disableDrag = true;
  // //     this.listeningGridEvents = false;
  // //   }
  // // }

  // // gridstackEventListeners() {
  // //   // console.log('This is init', this.grid.el);

  // //   if (this.magicModeEnabled && this.grid) {
  // //     this.listeningGridEvents = true;

  // //     this.grid.opts.disableDrag =
  // //       this.isFilter || this.isGroupBy || !!this.rowOptions.staticGrid
  // //         ? true
  // //         : false;
  // //     // this.grid.opts.disableDrag = false;
  // //     // this.grid.movable('.grid-stack-item', true);

  // //     // this.grid.opts.disableResize = false;
  // //     // this.grid.resizable('.grid-stack-item', true);

  // //     this.grid.on('change', (event: Event, items: GridStackNode[]) => {
  // //       let changedItems: any = {};
  // //       const previousGridKey = this.commonService.getFilterAndGroupByGridKey();

  // //       if (
  // //         previousGridKey == this.gridKey ||
  // //         this.gridKey == 'navBarBody' ||
  // //         this.gridKey == 'genericBody' ||
  // //         (this.dialogFieldDropped &&
  // //           (this.id == 'filters' || this.id == 'groupBy'))
  // //       ) {
  // //         items.forEach((item: GridStackNode) => {
  // //           let node: GridStackNode = item.el?.gridstackNode || {};
  // //           let contentElement = item.el?.querySelector('.grid-stack-content');
  // //           let id: string = contentElement
  // //             ? contentElement.id.substring(0, 8)
  // //             : '';
  // //           changedItems[id] = node;
  // //         });
  // //         this.changedItems = { ...this.changedItems, ...changedItems };
  // //         console.log('Change has triggered ', items, this.grid.opts);
  // //         if (
  // //           !this.uiFieldChangeDueToIncorrectDrop &&
  // //           !this.dialogFieldDropped &&
  // //           this.isChangeEvent &&
  // //           this.magicModeEnabled
  // //         ) {
  // //           this.uiChanged(changedItems);
  // //           this.isChangeEvent = false;
  // //         }
  // //       }

  // //       this.isChangeEvent = false;
  // //     });

  // //     this.grid.on(
  // //       'dropped',
  // //       (
  // //         event: Event,
  // //         previousWidget: GridStackNode,
  // //         newWidget: GridStackNode,
  // //       ) => {
  // //         let element: any;

  // //         console.log('Dropped a widget');

  // //         element = document.getElementById(
  // //           this.element && this.element.key
  // //             ? (this.element.key as string)
  // //             : this.viewMapId,
  // //         );

  // //         if (element) {
  // //           // Remove all event listeners
  // //           this.onMouseOverToggle = false;
  // //           this.eventHandlers.forEach((handlers, element) => {
  // //             element.removeEventListener('mouseover', handlers.mouseover);
  // //             element.removeEventListener('mouseleave', handlers.mouseleave);
  // //           });

  // //           // Clear the event handlers map
  // //           this.eventHandlers.clear();
  // //           if (previousWidget.el)
  // //             this.commonService.setWidgetDragStop(event, previousWidget?.el);

  // //           if (this.uiBuilderGrid) {
  // //             this.renderer.removeStyle(this.uiBuilderGrid, 'border');
  // //           }
  // //         }

  // //         //delete dropped widget
  // //         let elementDelete: any = newWidget.el;
  // //         this.grid.removeWidget(elementDelete, true, false);

  // //         // this.commonService.setWidgetDropped(previousWidget.el);
  // //         let contentElement = previousWidget.el?.querySelector(
  // //           '.grid-stack-content',
  // //         );
  // //         let id: string = contentElement ? contentElement.id : '';
  // //         let dropId = previousWidget.el?.id || '';

  // //         const fieldVIewId = newWidget.el?.getAttribute('gs-id');
  // //         const fieldId = newWidget.el?.getAttribute('fieldId');
  // //         const fieldKey = newWidget.el?.getAttribute('fieldKey');

  // //         let view = '';
  // //         const str = this.router.url;
  // //         const match = str.match(/\/([^?]+)\?/);

  // //         if (match && match[1]) {
  // //           view = match[1];
  // //         }

  // //         // return;
  // //         //for nav view
  // //         if (fieldId && fieldVIewId && view == 'navbar') {
  // //           this.modelWidgetDropped = true;
  // //           const policy = this.commonService.getNavbarPolicy();
  // //           const field: any = findFieldInPolicy(policy['body'], fieldId);
  // //           let fieldView: FieldInterface = {};
  // //           getBifurcatedDataFromField(field, {}, fieldView, {});
  // //           // ! DO THIS FOR ALL SCREEN SIZE

  // //           fieldView['1240'].layout = {
  // //             x: 0,
  // //             y: newWidget.y,
  // //             cols: 12,
  // //             rows: 1,
  // //           };

  // //           // return;
  // //           // ! DO THIS FOR ALL SCREEN SIZE

  // //           // // if (isNotPresent(field.childs)) {
  // //           this.updateFieldView(fieldView, fieldVIewId);
  // //           let viewMapObj: any = {
  // //             key: fieldKey,
  // //             fieldviews_id: fieldVIewId,
  // //           };
  // //           removeFromViewMap(this.viewMap['body'], fieldVIewId);
  // //           removeFromViewMap(this.gridsterPolicy, fieldVIewId);
  // //           this.gridsterPolicy = structuredClone(this.gridsterPolicy);
  // //           this.insertInViewMap(
  // //             viewMapObj,
  // //             { _id: fieldId },
  // //             { fieldviews_id: fieldVIewId, _id: fieldVIewId },
  // //             'existingFields',
  // //           );
  // //           // }
  // //         }
  // //         //! DO THIS ACCORDING TO VIEW
  // //         else if (
  // //           !this.isGroupBy &&
  // //           !this.isFilter &&
  // //           !!NAVBAR_FIELDS[dropId] &&
  // //           ((typeof NAVBAR_FIELDS[dropId] == 'boolean' &&
  // //             NAVBAR_FIELDS[dropId] == true) ||
  // //             (typeof NAVBAR_FIELDS[dropId] != 'boolean' &&
  // //               NAVBAR_FIELDS[dropId].includes(id))) &&
  // //           view == 'navbar'
  // //         ) {
  // //           this.addWidget(id, dropId, previousWidget, newWidget, view);
  // //         } else if (
  // //           this.isFilter &&
  // //           !!FILTER_FIELDS[dropId] &&
  // //           Array.isArray(FILTER_FIELDS[dropId]) &&
  // //           FILTER_FIELDS[dropId].includes(id) &&
  // //           view == 'search'
  // //         ) {
  // //           //Add Widget
  // //           this.addWidget(id, dropId, previousWidget, newWidget);
  // //         } else if (
  // //           this.isGroupBy &&
  // //           Array.isArray(GROUPBY_FIELDS[dropId]) &&
  // //           GROUPBY_FIELDS[dropId].includes(id) &&
  // //           view == 'search'
  // //         ) {
  // //           // Add Widget
  // //           this.addWidget(id, dropId, previousWidget, newWidget);
  // //         } else if (
  // //           !!UI_BUILDER_FIELDS[dropId] &&
  // //           Array.isArray(UI_BUILDER_FIELDS[dropId]) &&
  // //           UI_BUILDER_FIELDS[dropId].includes(id) &&
  // //           view == 'detail'
  // //         ) {
  // //           //Add Widget
  // //           if (id == '6' && dropId == 'newFields') {
  // //             console.log('Add This Table');
  // //             this.addTable(id, dropId, newWidget);
  // //           }
  // //         } else {
  // //           if (newWidget.el) {
  // //             this.grid.batchUpdate(true);
  // //             this.grid.removeAll();

  // //             // Re-add items from previous state
  // //             this.previousStateOfGrid.forEach((item: any) => {
  // //               this.grid.addWidget(item.el, { x: item.x, y: item.y });
  // //             });
  // //             this.grid.batchUpdate(false);
  // //           }
  // //         }
  // //         this.commonService.setWidgetDropped(previousWidget.el);
  // //       },
  // //     );

  // //     this.grid.on('dragstart', (event, item) => {
  // //       console.log('entered grid dragstart', item);

  // //       let node: GridStackNode = item.gridstackNode || {};
  // //       let newClassStyles = '';
  // //       const newClassName = 'grid-stack-placeholder';
  // //       newClassStyles = ALLOWED_PLACEHOLDER;
  // //       const styleElement = this.renderer.createElement('style');
  // //       if (this.isGroupBy) {
  // //         this.dialogFieldDropped = false;
  // //         this.uiFieldChangeDueToIncorrectDrop = false;
  // //         newClassStyles = ALLOWED_PLACEHOLDER;
  // //         styleElement.innerHTML = `.group > .${newClassName} { ${newClassStyles} }`;
  // //       } else if (this.isFilter) {
  // //         this.uiFieldChangeDueToIncorrectDrop = false;
  // //         this.dialogFieldDropped = false;
  // //         newClassStyles = ALLOWED_PLACEHOLDER;
  // //         styleElement.innerHTML = `.filter > .${newClassName} { ${newClassStyles} }`;
  // //       }
  // //       //this is for navbar re-order
  // //       else if (this.router.url.includes('navbar?')) {
  // //         console.log('now present in navbar');

  // //         this.uiFieldChangeDueToIncorrectDrop = false;
  // //         this.dialogFieldDropped = false;
  // //         newClassStyles = ALLOWED_PLACEHOLDER;
  // //         styleElement.innerHTML = `.uiBuilder > .${newClassName} { ${newClassStyles} }`;
  // //       } else {
  // //         styleElement.innerHTML = `.uiBuilder > .${newClassName} { ${newClassStyles} }`;
  // //       }

  // //       this.renderer.appendChild(this.grid.el, styleElement);

  // //       this.dynamicallyAddedStyle = styleElement;
  // //       this.uiFieldChangeDueToReorder = true;
  // //       this.commonService.setFilterAndGroupByGridKey(this.gridKey);
  // //       if (!this.modelWidgetDropped) this.isChangeEvent = true;

  // //       //-----------------KEEP THIS COMMENTED
  // //       // this.commonService.setWidgetDragStart(event, item);
  // //     });

  // //     this.grid.on('dragstop', (event: any, item) => {
  // //       this.uiFieldDragStop = true;
  // //       console.log('entered dragstop placeholder');
  // //       setTimeout(() => {
  // //         this.uiFieldChangeDueToReorder = false;
  // //       }, 1000);
  // //       if (
  // //         this.dynamicallyAddedStyle &&
  // //         this.dynamicallyAddedStyle.parentNode === this.grid.el
  // //       ) {
  // //         this.renderer.removeChild(this.grid.el, this.dynamicallyAddedStyle);
  // //         this.dynamicallyAddedStyle = null; // Reset reference
  // //       }

  // //       const gridItem = {
  // //         x: parseInt(item.getAttribute('gs-x') || '1'),
  // //         y: parseInt(item.getAttribute('gs-y') || '1'),
  // //         w: parseInt(item.getAttribute('gs-w') || '1'),
  // //         h: parseInt(item.getAttribute('gs-h') || '1'),
  // //         id: item.querySelector('.grid-stack-content')?.id.substring(0, 8),
  // //       };
  // //       for (let allgriditem in this.gridsterPolicy) {
  // //         if (allgriditem == gridItem.id) {
  // //           if (this.gridsterPolicy[allgriditem]['1240'].layout.y == gridItem.y)
  // //             this.isChangeEvent = false;
  // //         }
  // //       }
  // //       // this.commonService.setWidgetDragStop(event, item);
  // //     });
  // //   }
  // // }

  // // addWidget(
  // //   inputId: string,
  // //   dropId: string,
  // //   previousWidget: GridStackNode,
  // //   newWidget: GridStackNode,
  // //   view?: string,
  // // ) {
  // //   let data = [];
  // //   let item: any = {};
  // //   let shouldAdd = true;
  // //   if (dropId == 'components') {
  // //     data = NEW_COMPONENT_DATA[inputId];
  // //     data[0].dbConfig.source = this.collection;
  // //     if (this.viewMapType !== undefined) {
  // //       data[0]['typeId'] = [this.viewMapType];
  // //     }
  // //     item = {
  // //       data: data,
  // //       action: 'create',
  // //     };
  // //   } else if (dropId == 'newFields') {
  // //     if (inputId != '15') {
  // //       data = NEW_FIELDS_DATA[inputId];
  // //       data[0].dbConfig.source = this.collection;
  // //       if (this.viewMapType !== undefined) {
  // //         data[0]['typeId'] = [this.viewMapType];
  // //       }
  // //       item = {
  // //         data: data,
  // //         action: 'create',
  // //       };
  // //     } else {
  // //       data = structuredClone(NEW_FIELDS_DATA[inputId][0]);
  // //       data['collection'] = this.collection;
  // //       data['type']='addExistingField'
  // //       data['isFieldList'] = true;
  // //       data['layout'] = {
  // //         x: newWidget.x,
  // //         y: newWidget.y,
  // //         cols: newWidget.w,
  // //         rows: newWidget.h,
  // //       };
  // //       data['gridKey'] = this.gridKey;

  // //       const openDialog = this.dialog.open(AddRecourceModalComponent, {
  // //         height: '75vh',
  // //         width: '60vw',
  // //         data: { ...data, presentIds: getObjectKeys(this.gridsterPolicy) },
  // //       });
  // //     }
  // //   }
  // //   // } else if (dropId == 'existingField') {
  // //   //   console.log('inside existing field ', inputId, this.gridsterPolicy);
  // //   //   const fieldIdKeys = Object.keys(this.gridsterPolicy);
  // //   //   if (fieldIdKeys.length > 0 && fieldIdKeys.includes(inputId)) {
  // //   //     this.showToaster('Field already exists ', { isError: true });
  // //   //     shouldAdd = false;
  // //   //     return;
  // //   //   } else {
  // //   //     let name = previousWidget.el?.getAttribute('name');
  // //   //     let key = previousWidget.el?.getAttribute('key');
  // //   //     let id = previousWidget.el?.getAttribute('field_id');
  // //   //     item = {
  // //   //       name,
  // //   //       action: 'existingField',
  // //   //       key,
  // //   //       _id: id,
  // //   //       field_id: id,
  // //   //     };
  // //   //   }
  // //   // }
  // //   let itemComponent = {
  // //     x: newWidget.x,
  // //     y: newWidget.y,
  // //     cols: newWidget.w,
  // //     rows: newWidget.h,
  // //   };
  // //   if (
  // //     this.gridKey == 'navBarBody' &&
  // //     item['action'] == 'existingField' &&
  // //     inputId != '15'
  // //   ) {
  // //     let fieldViews = {
  // //       isVisible: true,
  // //       allowedView: ['1', '2', '3'],
  // //       '1240': {
  // //         defaultView: 1,
  // //         valRepresentation: 3,
  // //         visible: {
  // //           isVisible: true,
  // //         },
  // //         isVisible: true,
  // //         layout: {
  // //           rows: 1,
  // //           cols: 1,
  // //         },
  // //         fIcon: 'devices',
  // //         theme: {
  // //           color: 'var(--body-regular)',
  // //           display: 'flex !important',
  // //           'align-items': 'center !important',
  // //           'justify-content': 'flex-start !important',
  // //           'padding-left': '0.5rem',
  // //           gap: '0.5rem',
  // //         },
  // //       },
  // //     };
  // //     let key = previousWidget.el?.getAttribute('key') as string;
  // //     let id = previousWidget.el?.getAttribute('field_id') as string;
  // //     this.dialogFieldDropped = false;
  // //     this.createFieldViews(fieldViews, { _id: id, key: key });
  // //   } else if (
  // //     (data.length > 0 || item.key !== undefined) &&
  // //     shouldAdd &&
  // //     inputId != '15'
  // //   ) {
  // //     console.log('DEFAULT FIELVIEW OnEmptyCell ', this.gridKey);

  // //     //calling new field modal and injecting name and key into item and continuing usual flow in afterclosed

  // //     this.openNewFieldDialog(item, itemComponent, inputId, dropId, view);
  // //     // this.onEmptyCell(item, itemComponent, inputId, dropId);
  // //   }
  // //   this.setGridStackOptions();
  // // }

  // // openNewFieldDialog(
  // //   item: any,
  // //   itemComponent: any,
  // //   inputId: string,
  // //   dropId: string,
  // //   view?: string,
  // // ): void {
  // //   if (view != 'navbar' || (view == 'navbar' && dropId == 'components' && (inputId == '3' || inputId == '6'))) {
  // //     const openDialog = this.dialog.open(NewFieldModalComponent, {
  // //       height: inputId == '5' || inputId == '16' ? '323px' : '248px',
  // //       width: '320px',
  // //       data: {
  // //         id: inputId,
  // //         item: item,
  // //         // view:view
  // //       },
  // //     });

  // //     openDialog.afterClosed().subscribe((result) => {
  // //       this.dialogFieldDropped = false;
  // //       if (result != null || result != undefined) {
  // //         // this.dialogFieldDropped = false
  // //         let updatedItem = result.item;
  // //         this.uiFieldChangeDueToDrop = true;
  // //         this.onEmptyCell(updatedItem, itemComponent, inputId, dropId);
  // //         // this.onEmptyCell(updatedItem, layout, id, type)
  // //       }
  // //     });
  // //   } else {
  // //     this.uiFieldChangeDueToDrop = true;
  // //     this.onEmptyCell(item, itemComponent, inputId, dropId);
  // //   }
  // // }

  // // //This function is responsible for creating a new table
  // // addTable(inputId: string, dropId: string, droppedWidget: any) {
  // //   if (dropId == 'newFields' && inputId == '6') {
  // //     const dialogRef = this.dialog.open(RelatedModalComponent, {
  // //       height: '539px',
  // //       width: '320px',
  // //       data: { buttonId: inputId },
  // //     });

  // //     let fieldData = [
  // //       {
  // //         fType: 6,
  // //         valueType: 8,
  // //         relation: {},
  // //         dbConfig: {
  // //           source: this.collection,
  // //           idex: false,
  // //           dbType: 0,
  // //         },
  // //       },
  // //       {
  // //         fType: 0,
  // //         valueType: 0,
  // //         dbConfig: {
  // //           source: this.collection,
  // //           idex: false,
  // //           dbType: 0,
  // //         },
  // //       },
  // //     ];

  // //     fieldData.forEach((data: any) => {
  // //       if (this.viewMapType !== undefined) data['typeId'] = [this.viewMapType];
  // //       else data['typeId'] = ['00000000'];
  // //     });

  // //     dialogRef.afterClosed().subscribe((result) => {
  // //       if (
  // //         result?.buttonId &&
  // //         result.buttonId != undefined &&
  // //         result.buttonId != null &&
  // //         result?.object &&
  // //         result?.object != undefined &&
  // //         result?.object != null
  // //       ) {
  // //         if (result.buttonId == '6') {
  // //           const relations = {
  // //             source: result.object['dbConfig.source'].key,
  // //             queryKey: result.object.key,
  // //             projectionKey: 'name',
  // //             localKey: '_id',
  // //           };
  // //           fieldData[0] = { ...fieldData[0], relation: relations };
  // //         }

  // //         const userCredentials = this.commonService.getUserCredentials();
  // //         const apiData: any = {
  // //           orgs_id: userCredentials.orgId,
  // //           action: 1,
  // //           users_id: userCredentials.userId,
  // //           roles_id: userCredentials.roleId,
  // //           data: fieldData,
  // //           viewMapId: this.viewMapId.substring(0, 8),
  // //           collection: 'fields',
  // //         };

  // //         this.commonService.setMagicModeLoaderListener(true);
  // //         this.createFieldsForTabAndTable(apiData, 'table', droppedWidget);
  // //       }
  // //     });
  // //   }
  // // }

  // // //This function is responsible for creating a new tab
  // // addTab(inputId: string, dropId: string) {
  // //   if (dropId == 'components' && inputId == '1') {
  // //     console.log('This is the addTab', dropId, inputId);

  // //     //calling new fields modal to inject name and key and continue usual flow in afterclose
  // //     let item = {
  // //       action: 'create',
  // //       data: [{}], // array with one empty object
  // //     };

  // //     const openDialog = this.dialog.open(NewFieldModalComponent, {
  // //       // height: (inputId == '5' || inputId == '16') ? '323px' : '248px',
  // //       height: '248px',
  // //       width: '320px',
  // //       data: {
  // //         id: inputId,
  // //         item: item,
  // //         componentType: 'tab',
  // //         // view:view
  // //       },
  // //     });

  // //     openDialog.afterClosed().subscribe((result) => {
  // //       console.log('afterclose of newfieldmodal', result);
  // //       this.dialogFieldDropped = false;
  // //       if (result != null || result != undefined) {
  // //         // let updatedItem = result.item;
  // //         // this.onEmptyCell(updatedItem, itemComponent, inputId, dropId);
  // //         // this.onEmptyCell(updatedItem, layout, id, type)
  // //         const fieldName = result.item.data[0].name;
  // //         const fieldkey = result.item.data[0].key;
  // //         console.log('finaldata', fieldName, fieldkey);
  // //         //   }
  // //         // })

  // //         let fieldData = [
  // //           {
  // //             fType: 101,
  // //             dbConfig: {
  // //               source: this.collection,
  // //               idex: false,
  // //               dbType: 0,
  // //             },
  // //           },
  // //           {
  // //             fType: 102,
  // //             dbConfig: {
  // //               source: this.collection,
  // //               idex: false,
  // //               dbType: 0,
  // //             },
  // //             name: fieldName,
  // //             key: fieldkey,
  // //           },
  // //           {
  // //             fType: 104,

  // //             dbConfig: {
  // //               source: this.collection,
  // //               idex: false,
  // //               dbType: 0,
  // //             },
  // //           },
  // //         ];

  // //         fieldData.forEach((data: any) => {
  // //           if (this.viewMapType !== undefined)
  // //             data['typeId'] = [this.viewMapType];
  // //           else data['typeId'] = ['00000000'];
  // //         });
  // //         //!FIX THIS LATER
  // //         // if (this.viewMapType !== undefined) {
  // //         //   fieldData.forEach((data: any) => {
  // //         //     data['typeId'] = this.viewMapType;
  // //         //   });
  // //         // }

  // //         const userCredentials = this.commonService.getUserCredentials();
  // //         const apiData: any = {
  // //           orgs_id: userCredentials.orgId,
  // //           action: 1,
  // //           users_id: userCredentials.userId,
  // //           roles_id: userCredentials.roleId,
  // //           data: fieldData,
  // //           viewMapId: this.viewMapId.substring(0, 8),
  // //           collection: 'fields',
  // //         };

  // //         this.commonService.setMagicModeLoaderListener(true);
  // //         this.createFieldsForTabAndTable(apiData, 'tab', '');
  // //       }
  // //     });
  // //   }

  // //   this.setGridStackOptions();
  // // }

  // // createFieldsForTabAndTable(
  // //   apiData: any,
  // //   component: string,
  // //   droppedWidget: any,
  // // ) {
  // //   this.backendService.write(apiData).subscribe(
  // //     (result: any) => {
  // //       let apiResponse = returnAPIStatus(result.data);
  // //       if (apiResponse.success) {
  // //         if (result.data != undefined) {
  // //           this.snackBar.openFromComponent(
  // //             ToasterComponent,
  // //             showAPIStatus(
  // //               result.data || [{ isSuccess: true }],
  // //               result.message,
  // //               'Create',
  // //             ),
  // //           );

  // //           if (component == 'tab') this.createFieldViewsForTab(result.data);
  // //           else if (component == 'table')
  // //             this.createFieldViewsForTable(result.data, droppedWidget);
  // //         } else if ('error' in result) {
  // //           this.commonService.setMagicModeLoaderListener(false);
  // //           this.snackBar.openFromComponent(
  // //             ToasterComponent,
  // //             showAPIStatus(
  // //               [],
  // //               result.data[apiResponse.failedIndex || 0].message,
  // //             ),
  // //           );
  // //         }
  // //       } else {
  // //         this.commonService.setMagicModeLoaderListener(false);
  // //         this.snackBar.openFromComponent(
  // //           ToasterComponent,
  // //           showAPIStatus(
  // //             [],
  // //             result.data[apiResponse.failedIndex || 0].message,
  // //           ),
  // //         );
  // //       }
  // //     },
  // //     (err) => {
  // //       this.commonService.setMagicModeLoaderListener(false);
  // //     },
  // //   );
  // // }

  // // createFieldViewsForTable(apiResult: any, droppedWidget: any) {
  // //   let fieldViewData: any = [];
  // //   //Only proceed if all 3 fields are created
  // //   if (apiResult.length == 2) {
  // //     apiResult.forEach((data: any) => {
  // //       if (data.data) {
  // //         //this is a tab
  // //         if (data.data.fType == 6) {
  // //           let viewObject = {
  // //             '1240': {
  // //               elementType: 3,
  // //               layout: {
  // //                 x: 0,
  // //                 y: droppedWidget.y,
  // //                 rows: 10,
  // //                 cols: 12,
  // //               },
  // //               theme: {
  // //                 'font-size': '12px !important',
  // //                 'font-weight': '500',
  // //                 color: '#6C757D',
  // //               },
  // //               valRepresentation: 4,
  // //               isVisible: true,
  // //             },
  // //           };
  // //           fieldViewData.push({
  // //             fields_id: data.data._id,
  // //             name: data.data._id,
  // //             view: viewObject,
  // //           });
  // //         } else if (data.data.fType == 0) {
  // //           let viewObject = {
  // //             '1240': {
  // //               layout: {
  // //                 x: 0,
  // //                 y: 0,
  // //                 rows: 1,
  // //                 cols: 3,
  // //               },
  // //               isVisible: true,
  // //               valRepresentation: 6,
  // //             },
  // //           };
  // //           fieldViewData.push({
  // //             fields_id: data.data._id,
  // //             name: data.data._id,
  // //             view: viewObject,
  // //           });
  // //         }
  // //       }
  // //     });

  // //     //further ensure if all fields are created
  // //     if (fieldViewData.length == 2) {
  // //       const userCredentials = this.commonService.getUserCredentials();

  // //       const fieldViewApiData = {
  // //         orgs_id: userCredentials.orgId,
  // //         // departments_id: '00000001',
  // //         users_id: userCredentials.userId,
  // //         roles_id: userCredentials.roleId,
  // //         action: 1,
  // //         data: fieldViewData,
  // //         collection: 'fieldviews',
  // //       };

  // //       this.backendService.write(fieldViewApiData).subscribe(
  // //         (result) => {
  // //           let apiResponse = returnAPIStatus(result.data);
  // //           if (apiResponse.success) {
  // //             this.droppedElement = {
  // //               x: result.data[0].data.view['1240'].layout.x,
  // //               y: result.data[0].data.view['1240'].layout.y,
  // //               w: result.data[0].data.view['1240'].layout.cols,
  // //               h: result.data[0].data.view['1240'].layout.rows,
  // //               id: result.data[0].data.fields_id,
  // //             };

  // //             this.insertTableIntoViewMap(result.data, apiResult);
  // //           } else {
  // //             this.commonService.setMagicModeLoaderListener(false);
  // //             this.snackBar.openFromComponent(
  // //               ToasterComponent,
  // //               showAPIStatus(
  // //                 [],
  // //                 result.data[apiResponse.failedIndex || 0].message,
  // //               ),
  // //             );
  // //           }
  // //         },
  // //         (error) => {
  // //           this.commonService.setMagicModeLoaderListener(false);
  // //         },
  // //       );
  // //     }
  // //   }
  // // }

  // // createFieldViewsForTab(apiResult: any) {
  // //   let fieldViewData: any = [];
  // //   //Only proceed if all 3 fields are created
  // //   if (apiResult.length == 3) {
  // //     let layout = this.calculateLayoutForTab();
  // //     apiResult.forEach((data: any) => {
  // //       if (data.data) {
  // //         //this is a tab
  // //         if (data.data.fType == 101) {
  // //           let viewObject = {
  // //             '1240': {
  // //               elementType: 3,
  // //               layout: layout,
  // //               theme: {
  // //                 'font-weight': '400',
  // //                 color: '#5B6885',
  // //                 height: '80vh !important',
  // //               },
  // //               valRepresentation: 15,
  // //               isVisible: true,
  // //             },
  // //           };
  // //           fieldViewData.push({
  // //             fields_id: data.data._id,
  // //             name: data.data._id,
  // //             view: viewObject,
  // //           });
  // //         } else if (data.data.fType == 102) {
  // //           let viewObject = {
  // //             '1240': {
  // //               layout: {
  // //                 x: 0,
  // //                 y: 0,
  // //                 rows: 1,
  // //                 cols: 1,
  // //               },
  // //               valRepresentation: 15,
  // //               isVisible: true,
  // //             },
  // //           };
  // //           fieldViewData.push({
  // //             fields_id: data.data._id,
  // //             name: data.data._id,
  // //             view: viewObject,
  // //           });
  // //         } else if (data.data.fType == 104) {
  // //           let viewObject = {
  // //             '1240': {
  // //               layout: {
  // //                 x: 0,
  // //                 y: 1,
  // //                 rows: 48,
  // //                 cols: 60,
  // //               },
  // //               valRepresentation: 26,
  // //               isVisible: true,
  // //             },
  // //           };
  // //           fieldViewData.push({
  // //             fields_id: data.data._id,
  // //             name: data.data._id,
  // //             view: viewObject,
  // //           });
  // //         }
  // //       }
  // //     });

  // //     //further ensure if all fields are created
  // //     if (fieldViewData.length == 3) {
  // //       const userCredentials = this.commonService.getUserCredentials();

  // //       const fieldViewApiData = {
  // //         orgs_id: userCredentials.orgId,
  // //         // departments_id: '00000001',
  // //         users_id: userCredentials.userId,
  // //         roles_id: userCredentials.roleId,
  // //         action: 1,
  // //         data: fieldViewData,
  // //         collection: 'fieldviews',
  // //       };

  // //       this.backendService.write(fieldViewApiData).subscribe(
  // //         (result) => {
  // //           let apiResponse = returnAPIStatus(result.data);
  // //           if (apiResponse.success) {
  // //             this.droppedElement = {
  // //               x: result.data[0].data.view['1240'].layout.x,
  // //               y: result.data[0].data.view['1240'].layout.y,
  // //               w: result.data[0].data.view['1240'].layout.cols,
  // //               h: result.data[0].data.view['1240'].layout.rows,
  // //               id: result.data[0].data.fields_id,
  // //             };

  // //             this.insertTabIntoViewMap(result.data, apiResult);
  // //           } else {
  // //             this.commonService.setMagicModeLoaderListener(false);
  // //             this.snackBar.openFromComponent(
  // //               ToasterComponent,
  // //               showAPIStatus(
  // //                 [],
  // //                 result.data[apiResponse.failedIndex || 0].message,
  // //               ),
  // //             );
  // //           }
  // //         },
  // //         (error) => {
  // //           this.commonService.setMagicModeLoaderListener(false);
  // //         },
  // //       );
  // //     }
  // //   }
  // // }

  // // //should optimize this later
  // // insertTableIntoViewMap(fieldViewData: any, fieldData: any) {
  // //   //ensure if all field views are created
  // //   if (fieldViewData.length == 2 && fieldData.length == 2) {
  // //     let tableField = fieldData.filter((data: any) => data.data.fType == 6);
  // //     let checkBoxField = fieldData.filter((data: any) => data.data.fType == 0);
  // //     let tableFieldId = '';
  // //     let checkBoxFieldId = '';
  // //     let containerFieldId = '';
  // //     if (tableField.length > 0) {
  // //       tableFieldId = tableField[0].data['_id'];
  // //     }

  // //     if (checkBoxField.length > 0) {
  // //       checkBoxFieldId = checkBoxField[0].data['_id'];
  // //     }

  // //     if (tableFieldId && checkBoxFieldId) {
  // //       let tableFieldView = fieldViewData.filter(
  // //         (data: any) => data.data.fields_id == tableFieldId,
  // //       );

  // //       let checkBoxFieldView = fieldViewData.filter(
  // //         (data: any) => data.data.fields_id == checkBoxFieldId,
  // //       );

  // //       //only allow if table is dropped on body for now
  // //       if (
  // //         (this.gridKey == 'body' || this.gridKey == 'genericBody') &&
  // //         tableFieldView.length > 0 &&
  // //         checkBoxFieldView.length > 0
  // //       ) {
  // //         let viewMap: any = structuredClone(this.viewMap);
  // //         viewMap.body[tableFieldId] = {
  // //           fieldviews_id: tableFieldView[0].data['_id'],
  // //           key: tableField[0].data.key,
  // //           elementType: 0,
  // //           childs: {},
  // //         };

  // //         viewMap.body[tableFieldId].childs[checkBoxFieldId] = {
  // //           fieldviews_id: checkBoxFieldView[0].data['_id'],
  // //           key: checkBoxField[0].data.key,
  // //           childs: {},
  // //         };

  // //         const userCredentials = this.commonService.getUserCredentials();
  // //         const data = {
  // //           orgs_id: userCredentials.orgId,
  // //           // departments_id: '00000001',
  // //           users_id: userCredentials.userId,
  // //           roles_id: userCredentials.roleId,
  // //           action: 1,
  // //           data: [
  // //             {
  // //               view: viewMap,
  // //               _id: this.viewMapId.substring(0, 8),
  // //             },
  // //           ],
  // //           collection: 'viewmaps',
  // //         };
  // //         this.backendService.updateAPI(data).subscribe(
  // //           (result: any) => {
  // //             //------------------------insert into gridsterPolicy
  // //             let apiResponse = returnAPIStatus(result.data);
  // //             if (apiResponse.success) {
  // //               let newField = {
  // //                 ...tableField[0].data,
  // //                 ...tableFieldView[0].data.view,
  // //                 fieldviews_id: tableFieldView[0].data._id,
  // //               };
  // //               newField = insertFieldViewsIntoScreenSize(newField);
  // //               // ! SEVERE SCREEN SIZE HARDCODE
  // //               if (
  // //                 newField['1240'] &&
  // //                 isNotPresent(newField['1240'].isVisible)
  // //               ) {
  // //                 newField['1240'].isVisible = true;
  // //               }
  // //               this.gridsterPolicy[tableField[0].data._id] = newField;
  // //               this.gridsterPolicy = structuredClone(this.gridsterPolicy);

  // //               //-----------------------------------------------
  // //               // this.uiChanged(this.changedItems)

  // //               this.commonService.changePage(0);

  // //               this.snackBar.openFromComponent(
  // //                 ToasterComponent,
  // //                 showAPIStatus(
  // //                   result.data || [{ isSuccess: true }],
  // //                   result.message,
  // //                   'Update',
  // //                 ),
  // //               );
  // //             } else {
  // //               this.commonService.setMagicModeLoaderListener(false);
  // //               this.snackBar.openFromComponent(
  // //                 ToasterComponent,
  // //                 showAPIStatus(
  // //                   [],
  // //                   result.data[apiResponse.failedIndex || 0].message,
  // //                 ),
  // //               );
  // //             }
  // //           },
  // //           (err) => {
  // //             this.commonService.setMagicModeLoaderListener(false);
  // //             this.snackBar.openFromComponent(
  // //               ToasterComponent,
  // //               showAPIStatus([], err.error.message),
  // //             );
  // //           },
  // //         );
  // //       }
  // //     }
  // //   }
  // // }

  // // insertTabIntoViewMap(fieldViewData: any, fieldData: any) {
  // //   //ensure if all field views are created
  // //   if (fieldViewData.length == 3 && fieldData.length == 3) {
  // //     let tabField = fieldData.filter((data: any) => data.data.fType == 101);
  // //     let singleTabField = fieldData.filter(
  // //       (data: any) => data.data.fType == 102,
  // //     );
  // //     let containerField = fieldData.filter(
  // //       (data: any) => data.data.fType == 104,
  // //     );
  // //     let tabFieldId = '';
  // //     let singleTabFieldId = '';
  // //     let containerFieldId = '';
  // //     if (tabField.length > 0) {
  // //       tabFieldId = tabField[0].data['_id'];
  // //     }

  // //     if (singleTabField.length > 0) {
  // //       singleTabFieldId = singleTabField[0].data['_id'];
  // //     }

  // //     if (containerField.length > 0) {
  // //       containerFieldId = containerField[0].data['_id'];
  // //     }
  // //     if (tabFieldId && singleTabFieldId && containerFieldId) {
  // //       let tabFieldView = fieldViewData.filter(
  // //         (data: any) => data.data.fields_id == tabFieldId,
  // //       );

  // //       let singleTabFieldView = fieldViewData.filter(
  // //         (data: any) => data.data.fields_id == singleTabFieldId,
  // //       );

  // //       let containerFieldView = fieldViewData.filter(
  // //         (data: any) => data.data.fields_id == containerFieldId,
  // //       );

  // //       //only allow if tab is dropped on body for now
  // //       if (
  // //         (this.gridKey == 'body' || this.gridKey == 'genericBody') &&
  // //         tabFieldView.length > 0 &&
  // //         singleTabFieldView.length > 0 &&
  // //         containerFieldView.length > 0
  // //       ) {
  // //         let viewMap: any = structuredClone(this.viewMap);
  // //         viewMap.body[tabFieldId] = {
  // //           fieldviews_id: tabFieldView[0].data['_id'],
  // //           key: tabField[0].data.key,
  // //           childs: {},
  // //         };

  // //         viewMap.body[tabFieldId].childs[singleTabFieldId] = {
  // //           fieldviews_id: singleTabFieldView[0].data['_id'],
  // //           key: singleTabField[0].data.key,
  // //           childs: {},
  // //         };

  // //         viewMap.body[tabFieldId].childs[singleTabFieldId].childs[
  // //           containerFieldId
  // //         ] = {
  // //           fieldviews_id: containerFieldView[0].data['_id'],
  // //           key: containerField[0].data.key,
  // //           childs: {},
  // //         };

  // //         const userCredentials = this.commonService.getUserCredentials();
  // //         const data = {
  // //           orgs_id: userCredentials.orgId,
  // //           // departments_id: '00000001',
  // //           users_id: userCredentials.userId,
  // //           roles_id: userCredentials.roleId,
  // //           action: 1,
  // //           data: [
  // //             {
  // //               view: viewMap,
  // //               _id: this.viewMapId.substring(0, 8),
  // //             },
  // //           ],
  // //           collection: 'viewmaps',
  // //         };
  // //         this.backendService.updateAPI(data).subscribe(
  // //           (result: any) => {
  // //             //------------------------insert into gridsterPolicy
  // //             let apiResponse = returnAPIStatus(result.data);
  // //             if (apiResponse.success) {
  // //               let newField = {
  // //                 ...tabField[0].data,
  // //                 ...tabFieldView[0].data.view,
  // //                 fieldviews_id: tabFieldView[0].data._id,
  // //               };
  // //               newField = insertFieldViewsIntoScreenSize(newField);
  // //               // ! SEVERE SCREEN SIZE HARDCODE
  // //               if (
  // //                 newField['1240'] &&
  // //                 isNotPresent(newField['1240'].isVisible)
  // //               ) {
  // //                 newField['1240'].isVisible = true;
  // //               }
  // //               this.gridsterPolicy[tabField[0].data._id] = newField;
  // //               this.gridsterPolicy = structuredClone(this.gridsterPolicy);

  // //               //-----------------------------------------------
  // //               this.uiChanged(this.changedItems);

  // //               this.commonService.changePage(0);

  // //               this.snackBar.openFromComponent(
  // //                 ToasterComponent,
  // //                 showAPIStatus(
  // //                   result.data || [{ isSuccess: true }],
  // //                   result.message,
  // //                   'Update',
  // //                 ),
  // //               );
  // //             } else {
  // //               this.commonService.setMagicModeLoaderListener(false);
  // //               this.snackBar.openFromComponent(
  // //                 ToasterComponent,
  // //                 showAPIStatus(
  // //                   [],
  // //                   result.data[apiResponse.failedIndex || 0].message,
  // //                 ),
  // //               );
  // //             }
  // //           },
  // //           (err) => {
  // //             this.commonService.setMagicModeLoaderListener(false);
  // //             this.snackBar.openFromComponent(
  // //               ToasterComponent,
  // //               showAPIStatus([], err.error.message),
  // //             );
  // //           },
  // //         );
  // //       }
  // //     }
  // //   }
  // // }

  // showToaster(message: string, data: any = { isSuccess: true }) {
  //   this.snackBar.openFromComponent(
  //     ToasterComponent,
  //     //   {
  //     //   duration: 5000,
  //     //   horizontalPosition: 'start',
  //     //   verticalPosition: 'bottom',
  //     //   data: {
  //     //     title: message,
  //     //     ...data,
  //     //   },
  //     // }
  //     showAPIStatus([], message),
  //   );
  // }

  // // updateFieldView(data: any, id: string) {
  // //   const userCredentials = this.commonService.getUserCredentials();
  // //   let viewData = {
  // //     _id: id,
  // //     view: { ...data },
  // //   };
  // //   const fieldViewData = {
  // //     orgs_id: userCredentials.orgId,
  // //     // departments_id: '00000001',
  // //     users_id: userCredentials.userId,
  // //     roles_id: userCredentials.roleId,
  // //     data: [viewData],
  // //     action: 1,
  // //     collection: 'fieldviews',
  // //     // "viewMapId": "00000001",
  // //     // query: [['_id', 'in', [id]]],
  // //   };
  // //   this.backendService.updateAPI(fieldViewData).subscribe(
  // //     (fieldViewResult: any) => {
  // //       let apiResponse = returnAPIStatus(fieldViewResult.data);
  // //       if (apiResponse.success) {
  // //         this.snackBar.openFromComponent(
  // //           ToasterComponent,
  // //           showAPIStatus(
  // //             fieldViewResult.data || [{ isSuccess: true }],
  // //             fieldViewResult.message || fieldViewResult.body.message,
  // //             'Update',
  // //           ),
  // //         );
  // //       } else {
  // //         this.commonService.setMagicModeLoaderListener(false);
  // //         this.snackBar.openFromComponent(
  // //           ToasterComponent,
  // //           showAPIStatus(
  // //             [],
  // //             fieldViewResult.data[apiResponse.failedIndex || 0].message,
  // //           ),
  // //         );
  // //       }
  // //     },
  // //     (error: any) => {
  // //       this.snackBar.openFromComponent(
  // //         ToasterComponent,
  // //         showAPIStatus([], error.error.message),
  // //       );
  // //     },
  // //   );
  // // }
  // // uiChanged(changedItems: any) {
  // //   let allGridItems = this.grid.getGridItems().reduce(
  // //     (acc, item) => {
  // //       const gridItem = {
  // //         x: parseInt(item.getAttribute('gs-x') || '1'),
  // //         y: parseInt(item.getAttribute('gs-y') || '1'),
  // //         h: parseInt(item.getAttribute('gs-h') || '1'),
  // //         id: item.querySelector('.grid-stack-content')?.id.substring(0, 8),
  // //         w: parseInt(item.getAttribute('gs-w') || '1'),
  // //       };
  // //       if (gridItem.id) acc[gridItem.id] = gridItem;
  // //       return acc;
  // //     },
  // //     {} as { [key: string]: any },
  // //   );

  // //   let objectKeys = Object.keys(allGridItems).sort((a, b) => {
  // //     const valueA = allGridItems[a].y;
  // //     const valueB = allGridItems[b].y;
  // //     return valueA - valueB;
  // //   });

  // //   //conditions for dropped element
  // //   if (!!this.droppedElement) {
  // //     objectKeys = objectKeys.filter(
  // //       (objKey) => objKey != this.droppedElement.id,
  // //     );
  // //     if (this.droppedElement.y === 0) {
  // //       objectKeys.unshift(this.droppedElement.id);
  // //     } else {
  // //       const index = objectKeys.findIndex(
  // //         (objKey) => allGridItems[objKey].y == this.droppedElement.y,
  // //       );

  // //       if (index != -1 && index != objectKeys.length) {
  // //         const slicedArray = objectKeys.slice(index);

  // //         objectKeys[index] = this.droppedElement.id;
  // //         objectKeys = [...objectKeys.slice(0, index + 1), ...slicedArray];
  // //       } else {
  // //         objectKeys.push(this.droppedElement.id);
  // //       }
  // //     }

  // //     if (allGridItems[this.droppedElement.id] == undefined) {
  // //       allGridItems[this.droppedElement.id] = this.droppedElement;
  // //     }
  // //   }

  // //   //check if all the y are unique and they do no overlap
  // //   let newPositions = {};
  // //   let isOverLap = false;

  // //   if (objectKeys.length > 0) {
  // //     //make sure the first element has y of 0
  // //     let firstElementLayout = allGridItems[objectKeys[0]];

  // //     let firstElementHeight = 1;

  // //     //height will not be 1 for tabs
  // //     if (this.gridsterPolicy[objectKeys[0]][1240].valRepresentation == 15) {
  // //       firstElementHeight = firstElementLayout.h;
  // //     }

  // //     if (
  // //       !isNotPresent(this.gridsterPolicy[objectKeys[0]][1240].childs) ||
  // //       this.gridsterPolicy[objectKeys[0]][1240].valRepresentation == 14
  // //     ) {
  // //       let firstElementChilds =
  // //         this.gridsterPolicy[objectKeys[0]][1240].childs || {};
  // //       let firstElementNumberOfChilds = Object.keys(firstElementChilds).length;
  // //       firstElementHeight = firstElementNumberOfChilds + 2;
  // //     }

  // //     if (
  // //       firstElementLayout.y != 0 ||
  // //       firstElementLayout.h != firstElementHeight
  // //     ) {
  // //       isOverLap = true;
  // //       this.gridsterPolicy[objectKeys[0]][1240].layout.y = 0;
  // //       this.gridsterPolicy[objectKeys[0]][1240].layout.rows =
  // //         firstElementHeight;
  // //       changedItems[objectKeys[0]] = {
  // //         x: 0,
  // //         y: 0,
  // //         w: 12,
  // //         h: firstElementHeight,
  // //       };
  // //       allGridItems[objectKeys[0]].x = 0;
  // //       allGridItems[objectKeys[0]].y = 0;
  // //       allGridItems[objectKeys[0]].w = 12;
  // //       allGridItems[objectKeys[0]].h = firstElementHeight;
  // //     }
  // //     objectKeys.forEach((key: string, ind) => {
  // //       if (ind != 0) {
  // //         let currentLayout = allGridItems[key];
  // //         let previousLayout = allGridItems[objectKeys[ind - 1]];
  // //         let currentElementHeight = allGridItems[key].h;

  // //         if (
  // //           (this.gridsterPolicy[objectKeys[ind]] &&
  // //             !isNotPresent(
  // //               this.gridsterPolicy[objectKeys[ind]][1240].childs,
  // //             )) ||
  // //           (this.gridsterPolicy[objectKeys[ind]] &&
  // //             this.gridsterPolicy[objectKeys[ind]][1240].valRepresentation ==
  // //               14)
  // //         ) {
  // //           let currentElementChilds =
  // //             this.gridsterPolicy[objectKeys[ind]][1240].childs || {};
  // //           let currentElementNumberOfChilds =
  // //             Object.keys(currentElementChilds).length;
  // //           currentElementHeight = currentElementNumberOfChilds + 2;
  // //         }

  // //         if (
  // //           currentLayout.y != previousLayout.y + previousLayout.h ||
  // //           currentLayout.h != currentElementHeight
  // //         ) {
  // //           isOverLap = true;
  // //           if (this.gridsterPolicy[key]) {
  // //             this.gridsterPolicy[key][1240].layout.y =
  // //               previousLayout.y + previousLayout.h;
  // //             this.gridsterPolicy[key][1240].layout.rows = currentElementHeight;
  // //           }
  // //           changedItems[objectKeys[ind]] = {
  // //             x: 0,
  // //             y: previousLayout.y + previousLayout.h,
  // //             w: 12,
  // //             h: currentElementHeight,
  // //           };
  // //           allGridItems[objectKeys[ind]].x = 0;
  // //           allGridItems[objectKeys[ind]].y =
  // //             previousLayout.y + previousLayout.h;
  // //           allGridItems[objectKeys[ind]].w = 12;
  // //           allGridItems[objectKeys[ind]].h = currentElementHeight;
  // //         }
  // //       }
  // //     });
  // //     // ! Restore logic till here
  // //     let changedKeys = Object.keys(changedItems);
  // //     this.commonService.setMagicModeLoaderListener(true);
  // //     let viewData: any = [];
  // //     changedKeys.forEach((key: string, index: number) => {
  // //       if (this.gridsterPolicy[key] != undefined) {
  // //         changedItems[key] = allGridItems[key];
  // //         let fields: FieldInterface = {};
  // //         let fieldViews: FieldInterface = {};
  // //         let extra = {};
  // //         getBifurcatedDataFromField(
  // //           flattenObj(this.gridsterPolicy[key]),
  // //           fields,
  // //           fieldViews,
  // //           extra,
  // //         );
  // //         fieldViews = unflattenObject(fieldViews);
  // //         if (fieldViews['1240'].layout !== undefined) {
  // //           fieldViews['1240'].layout.x = changedItems[key].x;
  // //           fieldViews['1240'].layout.y = changedItems[key].y;
  // //           fieldViews['1240'].layout.rows = changedItems[key].h || 1;
  // //           fieldViews['1240'].layout.cols = changedItems[key].w || 1;
  // //         }
  // //         if (this.gridsterPolicy[key].fieldviews_id != undefined) {
  // //           viewData.push({
  // //             _id: this.gridsterPolicy[key].fieldviews_id,
  // //             view: { ...fieldViews },
  // //           });
  // //         }
  // //       }
  // //     });

  // //     if (viewData.length > 0) {
  // //       const userCredentials = this.commonService.getUserCredentials();
  // //       const fieldViewData = {
  // //         orgs_id: userCredentials.orgId,
  // //         // departments_id: '00000001',
  // //         users_id: userCredentials.userId,
  // //         roles_id: userCredentials.roleId,
  // //         data: viewData,
  // //         action: 1,
  // //         collection: 'fieldviews',
  // //         // "viewMapId": "00000001",
  // //         // query: [['_id', 'in', [this.gridsterPolicy[key].fieldviews_id]]],
  // //       };
  // //       this.backendService.updateAPI(fieldViewData).subscribe(
  // //         (fieldViewResult: any) => {
  // //           let apiResponse = returnAPIStatus(fieldViewResult.data);
  // //           if (apiResponse.success) {
  // //             this.commonService.setMagicModeLoaderListener(false);

  // //             if (this.uiFieldChangeDueToReorder) {
  // //               this.uiFieldChangeDueToReorder = false;
  // //               this.commonService.setUpdateDataInPolicyListener({
  // //                 type: 'reorder',
  // //                 data: {
  // //                   update: fieldViewResult.data,
  // //                 },
  // //               });
  // //               this.commonService.setMagicModeLoaderListener(false);
  // //             }

  // //             if (this.uiFieldChangeDueToDrop) {
  // //               this.uiFieldChangeDueToDrop = false;
  // //               this.commonService.setUpdateDataInPolicyListener({
  // //                 type: 'create',
  // //                 data: {
  // //                   viewMap: this.updatedViewMap,
  // //                   fieldViews: this.createdFieldView,
  // //                   field: this.createdField,
  // //                   update: fieldViewResult.data,
  // //                 },
  // //               });
  // //               this.commonService.setMagicModeLoaderListener(false);
  // //             }

  // //             if (this.uiFieldChangeDueToDelete) {
  // //               this.uiFieldChangeDueToDelete = false;
  // //               this.commonService.setUpdateDataInPolicyListener({
  // //                 type: 'delete',
  // //                 data: {
  // //                   viewMap: this.updatedViewMap,
  // //                   fieldViews: fieldViewResult.data,
  // //                 },
  // //               });
  // //             }
  // //             this.snackBar.openFromComponent(
  // //               ToasterComponent,
  // //               showAPIStatus(
  // //                 fieldViewResult.data || [{ isSuccess: true }],
  // //                 fieldViewResult?.message,
  // //                 fieldViewResult?.body?.message,
  // //               ),
  // //             );
  // //           } else {
  // //             this.commonService.setMagicModeLoaderListener(false);
  // //             this.snackBar.openFromComponent(
  // //               ToasterComponent,
  // //               showAPIStatus(
  // //                 [],
  // //                 fieldViewResult.data[apiResponse.failedIndex || 0].message,
  // //               ),
  // //             );
  // //           }
  // //         },
  // //         (err: any) => {
  // //           this.commonService.setMagicModeLoaderListener(false);
  // //           this.snackBar.openFromComponent(
  // //             ToasterComponent,
  // //             showAPIStatus([], err.err.message),
  // //           );
  // //         },
  // //       );
  // //     }
  // //   }
  // //   // console.log('')

  // //   // this.hideUI=true;
  // //   // this.gridsterPolicy = structuredClone(this.gridsterPolicy);
  // // }

  // // setGridStackOptions() {
  // //   let policyKeys = Object.keys(this.gridsterPolicy);

  // //   this.rowOptions =
  // //     this.unitOptions != undefined
  // //       ? this.unitOptions
  // //       : {
  // //           staticGrid: false,
  // //           handle: '.drag',
  // //           animate: false,
  // //           disableDrag: this.magicModeEnabled ? false : true,
  // //           disableResize: true,
  // //           cellHeight:
  // //             this.gridstackOptions !== undefined
  // //               ? this.gridstackOptions.cellHeight
  // //               : 16,
  // //           margin: 0,
  // //           float: false,
  // //           minRow: 10,
  // //           acceptWidgets:
  // //             this.gridstackOptions !== undefined
  // //               ? this.gridstackOptions.acceptWidgets
  // //               : false,
  // //           draggable: {
  // //             handle: '.drag',
  // //             scroll: true,
  // //           },
  // //           // resizable: {
  // //           //   handles: 'e, se, s, sw, w',
  // //           // },
  // //         };
  // // }

  // ngAfterViewInit(): void {
  //   // this.calculateColumnWidth();
  //   if (this.viewMapId == undefined) {
  //     this.viewMapId = Math.random().toString(); //???????????????
  //   }
  //   // setTimeout(() => {
  //   //   if (this.gridKey === 'body') {
  //   //     const tabsKey = Object.keys(this.gridsterPolicy);
  //   //     if (tabsKey.length === 1) {
  //   //       const tabsPolicy = this.gridsterPolicy[tabsKey[0]];
  //   //       if (tabsPolicy.fType === REV_TYPE_ENUM['PARENT_TAB']) {
  //   //         //parent tabs
  //   //         if (!!tabsPolicy.childs) {
  //   //           const childTabs = Object.keys(
  //   //             tabsPolicy.childs as { [key: string]: FieldInterface },
  //   //           );
  //   //           if (childTabs.length > 0) {
  //   //             const subtabPolicy = tabsPolicy.childs[childTabs[0]];
  //   //             this.changeTabHeight(subtabPolicy);
  //   //           }
  //   //         }
  //   //       }
  //   //     }
  //   //   }
  //   // }, 500);

  //   // this.initializeGridStack();
  //   // this.applyCustomColumnStyles(60);
  // }

  // onMouseOver(event: MouseEvent, target: HTMLElement) {
  //   this.onMouseOverToggle = true;
  //   if (
  //     this.isTabDragged &&
  //     !this.tabAlreadyExists &&
  //     this.uiBuilderGrid &&
  //     (this.gridKey == 'genericBody' || this.gridKey == 'body')
  //   ) {
  //     this.renderer.setStyle(this.uiBuilderGrid, 'border', '3px solid #30D5C8');
  //   } else if (
  //     this.isTabDragged &&
  //     this.tabAlreadyExists &&
  //     this.uiBuilderGrid &&
  //     (this.gridKey == 'genericBody' || this.gridKey == 'body')
  //   ) {
  //     this.renderer.setStyle(this.uiBuilderGrid, 'border', '3px solid red');
  //   }
  // }

  // onMouseLeave(event: MouseEvent, target: HTMLElement) {
  //   this.onMouseOverToggle = false;
  //   if (
  //     this.isTabDragged &&
  //     this.uiBuilderGrid &&
  //     (this.gridKey == 'genericBody' || this.gridKey == 'body')
  //   ) {
  //     this.renderer.removeStyle(this.uiBuilderGrid, 'border');
  //   }
  // }

  ngOnDestroy() {
    this.activatedRouteSubscription?.unsubscribe();
    // if (this.gridInitSubscription) this.gridInitSubscription.unsubscribe();
    // if (this.widgetDeleteSubscription)
    //   this.widgetDeleteSubscription.unsubscribe();
    // if (this.widgetDragStartSubscription)
    //   this.widgetDragStartSubscription.unsubscribe();
    // if (this.widgetDragStopSubscription)
    //   this.widgetDragStopSubscription.unsubscribe();
    // if (this.applyFilterSubscription)
    //   this.applyFilterSubscription.unsubscribe();
    // if (this.selectedSubscription) this.selectedSubscription.unsubscribe();
    // if (this.magicModeToggleSubscription)
    //   this.magicModeToggleSubscription.unsubscribe();
    // if (this.getHandleAccordionDelete)
    //   this.getHandleAccordionDelete.unsubscribe();
    // if (this.getHandleAccordionDrop) this.getHandleAccordionDrop.unsubscribe();
    // if (this.getAccordionEvent) this.getAccordionEvent.unsubscribe();
    // if (this.getHiddenElement) this.getHiddenElement.unsubscribe();
    // if (this.changeTabHeightSubscription)
    //   this.changeTabHeightSubscription.unsubscribe();
    // if (this.subscription) this.subscription.unsubscribe();
    // if (this.grid) {
    //   this.grid.destroy(true);
    // }
    // if (this.tabChangeSubscription) {
    //   this.tabChangeSubscription.unsubscribe();
    // }
  }

  // ngOnChanges(changes: SimpleChanges): void {
  //   if (this.gridsterPolicy !== undefined && this.gridsterPolicy !== null) {
  //     let objectKeys = Object.keys(this.gridsterPolicy);
  //     this.numberOfChilds = Object.keys(this.gridsterPolicy).length;

  //     //this logic currently is for detail view body only
  //     if (this.gridKey == 'body') {
  //       objectKeys.forEach((key: string) => {
  //         if (
  //           this.gridsterPolicy[key]['1240']?.valRepresentation ==
  //           REV_VAL_REPRESENTATION['TABS']
  //         ) {
  //           this.giveFullHeight = true;
  //         }
  //       });
  //     }
  //   } else {
  //     this.numberOfChilds = 0;
  //     this.giveFullHeight = true;
  //   }

  //   if (changes['gridsterPolicy'] && this.gridsterPolicy) {
  //     // console.log("THERE ARE CHANGES IN POLICY");

  //     if (
  //       this.gridKey == 'body' &&
  //       Object.keys(this.gridsterPolicy).length == 0
  //     ) {
  //       this.autoHeight = false;
  //     } else if (
  //       this.gridKey == 'body' &&
  //       Object.keys(this.gridsterPolicy).length > 0
  //     ) {
  //       this.autoHeight = true;
  //     }
  //     setTimeout(() => {
  //       this.initializeGridStack();
  //     }, 100);
  //   }
  //   // this.setGridsterOptions();
  //   this.setGridStackOptions();
  // }

  // callCta(item: FieldInterface) {
  //   if (
  //     item['cta'] &&
  //     item?.cta['click'] &&
  //     item?.cta['click'].detail.url == 'toggleEditMode'
  //   ) {
  //     this.commonService.callCta(item);
  //   }

  //   if (
  //     !isNotPresent(item.cta) &&
  //     (!this.magicModeEnabled || this.inMagicModal)
  //   ) {
  //     this.commonService.callCta(item);
  //   }
  // }

  selectItem(item: string, id: string = '', event?: any) {
    // if (event != undefined && !this.isInsideTableCard) event.stopPropagation();
    const presetElement = this.commonService.getSelectedElementKey();
    const element = document.getElementById(
      presetElement.key + presetElement.gridKey + 'ui',
    );
    if (!!element) {
      this.renderer.setStyle(element, 'border', 'none');
    }
    if (id == 'saved') {
      // this.commonService.setSelectedElement({});
      // this.commonService.setSelectedElementKey({
      //   key: '',
      //   grid: GRID_TYPES[0],
      //   gridKey: this.gridKey,
      // });
      // this.commonService.handleSelect({
      //   field: this.gridsterPolicy[item],
      //   action: 'deselect',
      // });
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

  // //-----------draggable code experimentation
  // onDragStart(event: any, item: FieldInterface) {
  //   if (item['action'] == undefined) item['action'] = 'create';
  //   item['gridKey'] = this.gridKey;
  //   event?.dataTransfer.setData('application/json', JSON.stringify(item));
  //   event.dataTransfer.dropEffect = 'move';
  // }
  // //-----------------------------------------

  // onEmptyCell(item: any, itemComponent: any, id: any, dropId: any) {
  //   console.log('DROPPED item', item);
  //   let droppedElement = item;
  //   this.uiFieldChangeDueToDrop = true;
  //   let action = droppedElement['action'];
  //   const keysInPolicy = Object.keys(this.gridsterPolicy);

  //   if (action === 'create' && droppedElement.data !== undefined) {
  //     // droppedElement = droppedElement['1240'];
  //     let fieldViews = droppedElement.data[1];
  //     let fields = droppedElement.data[0];

  //     // !SCREEN SIZE HARDCODED
  //     fieldViews['1240']['layout'].x = itemComponent.x;
  //     fieldViews['1240']['layout'].y = itemComponent.y;
  //     fieldViews['1240']['layout'].rows = itemComponent.rows;
  //     fieldViews['1240']['layout'].cols = itemComponent.cols;
  //     fieldViews['1240']['isVisible'] = true;
  //     fieldViews['1240']['visibility'] =
  //       VISIBILITY_ENUM['LABEL_WITH_COLON_AND_VALUE'];
  //     if (id == '3' && dropId == 'components') {
  //       fieldViews['1240']['layout'].rows = 2;
  //     }
  //     if (id == '12') {
  //       this.openNavDialog(fields, fieldViews, dropId);
  //     } else {
  //       this.commonService.setMagicModeLoaderListener(true);
  //       this.createFields(fields, fieldViews);
  //     }
  //   } else if (
  //     action === 'existingField' &&
  //     !keysInPolicy.includes(
  //       droppedElement['1240'] != undefined
  //         ? droppedElement['1240'].field_id
  //         : droppedElement.field_id,
  //     )
  //   ) {
  //     droppedElement['1240'] = {
  //       layout: {},
  //     };
  //     droppedElement['1240']['layout'].x = itemComponent.x;
  //     droppedElement['1240']['layout'].y = itemComponent.y;
  //     droppedElement['1240']['layout'].rows = itemComponent.rows || 1;
  //     droppedElement['1240']['layout'].cols = itemComponent.cols || 1;
  //     droppedElement['1240'].isVisible = true;
  //     droppedElement['1240']['visibility'] =
  //       VISIBILITY_ENUM['LABEL_WITH_COLON_AND_VALUE'];
  //     this.commonService.setMagicModeLoaderListener(true);
  //     this.createExistingFieldViews(itemComponent, droppedElement);
  //   } else {
  //     this.throwError('Cannot add same field twice');
  //   }
  // }
  // openNavDialog(
  //   fields: FieldInterface,
  //   fieldViews: FieldInterface,
  //   dropId: any,
  // ) {
  //   const dialogRef = this.dialog.open(NavBarModalComponent, {
  //     height: '620px',
  //     width: '320px',
  //     data: { dropId },
  //   });
  //   dialogRef.afterClosed().subscribe((result) => {
  //     if (result) {
  //       let typeVar = result.type == 'yes' ? true : false;
  //       // let typeVar=result.type
  //       let dbTypeVar = result.databaseType == 'application' ? 0 : 1;
  //       // let dbTypeVar=result.databaseType
  //       const userCredentials = this.commonService.getUserCredentials();
  //       let data = {};
  //       if (isNotPresent(result.isExisting)) {
  //         data = {
  //           orgs_id: userCredentials.orgId,
  //           users_id: userCredentials.userId,
  //           roles_id: userCredentials.roleId,
  //           name: result.name,
  //           key: result.key,
  //           dbType: dbTypeVar,
  //           collectionType: typeVar,
  //           primaryKey: result.foreignKey,
  //           // viewMapId: this.viewMapId.substring(0, 8),
  //         };
  //         // this.commonService.setMagicModeLoaderListener(true);
  //       } else if (!isNotPresent(result.isExisting)) {
  //         data = {
  //           orgs_id: userCredentials.orgId,
  //           users_id: userCredentials.userId,
  //           roles_id: userCredentials.roleId,
  //           name: result.name,
  //           key: result.key,
  //           source: result.source,
  //         };
  //       }
  //       this.commonService.setMagicModeLoaderListener(true);

  //       this.createSchema(data, fieldViews);

  //       // this.createFields(fields, fieldViews);
  //       // this.commonService.changePage(0);
  //     }
  //   });
  // }
  // throwError(message: string) {
  //   this.snackBar.openFromComponent(
  //     ToasterComponent,
  //     showAPIStatus([], message),
  //   );
  // }

  // // This creates fields on drag and drop of new fields
  // createFields(fields: FieldInterface, fieldViews: FieldInterface) {
  //   const userCredentials = this.commonService.getUserCredentials();
  //   const data = {
  //     orgs_id: userCredentials.orgId,
  //     // departments_id: '00000001',
  //     users_id: userCredentials.userId,
  //     roles_id: userCredentials.roleId,
  //     data: [fields],
  //     viewMapId: this.viewMapId.substring(0, 8),
  //     collection: 'fields',
  //     action: 1,
  //   };
  //   console.log('Create fields API called');

  //   this.backendService.write(data).subscribe(
  //     (result: any) => {
  //       let apiResponse = returnAPIStatus(result.data);
  //       if (apiResponse.success) {
  //         this.createdField = result.data;
  //         this.newField = result.data[0].data._id;

  //         this.snackBar.openFromComponent(
  //           ToasterComponent,
  //           showAPIStatus(
  //             result.data || [{ isSuccess: true }],
  //             result.message || result.body.message,
  //             'write',
  //           ),
  //         );
  //         this.createFieldViews(fieldViews, result.data[0].data);
  //       } else {
  //         this.commonService.setMagicModeLoaderListener(false);
  //         this.snackBar.openFromComponent(
  //           ToasterComponent,
  //           showAPIStatus(
  //             [],
  //             result.data[apiResponse.failedIndex || 0].message,
  //           ),
  //         );
  //       }
  //     },
  //     (error) => {
  //       this.commonService.setMagicModeLoaderListener(false);
  //       this.snackBar.openFromComponent(
  //         ToasterComponent,
  //         showAPIStatus([], error.error.message, 'write'),
  //       );
  //     },
  //   );
  // }

  // createSchema(data: any, fieldViews: any) {
  //   // const data = {
  //   //   orgs_id: '00000002',
  //   //   users_id: '00000001',
  //   //   roles_id: '00000001',
  //   //   name: '',
  //   //   key: '',
  //   //   primaryKey: '',
  //   //   dbType: '',
  //   //   collctionType: '',

  //   //   // viewMapId: this.viewMapId.substring(0, 8),
  //   // };

  //   this.backendService.createSchema(data).subscribe(
  //     (result: any) => {
  //       console.log('!! response from write', result);

  //       //in case of type 12 set navbar field
  //       let navbarFields = this.commonService.getNavbarFields();
  //       result.result.modal.forEach((field: any) => {
  //         navbarFields[field.key] = field._id;
  //       });

  //       this.createdField = result.result.modal;
  //       this.commonService.setNavbarFields(navbarFields);
  //       //-----------------------------------------
  //       this.snackBar.openFromComponent(
  //         ToasterComponent,
  //         showAPIStatus(
  //           result.data || [{ isSuccess: true }],
  //           result.message || result.body.message,
  //           'create',
  //         ),
  //       );
  //       if (this.magicModeEnabled) {
  //         if (result.result.modal._id)
  //           setTimeout(() => {
  //             this.commonService.setSelectedElement({
  //               key: result.result.modal._id,
  //               grid: GRID_TYPES[0],
  //               gridKey: this.gridKey,
  //             });
  //           }, 4000);
  //       }
  //       // let fields_id=result.result.modal[0]._id;
  //       // fieldViews={...fieldViews,fields_id: fields_id}
  //       let modalField = {};
  //       let collectionKey = data.key.toLowerCase();
  //       if (!collectionKey.endsWith('s')) {
  //         collectionKey = collectionKey + 's';
  //       }
  //       if (Array.isArray(result.result.modal)) {
  //         result?.result?.modal?.forEach((modal: FieldInterface) => {
  //           console.log('modalField: ', data, modal);

  //           if (modal.key == collectionKey) {
  //             modalField = modal;
  //           }
  //         });
  //       } else if (
  //         result.result.modal &&
  //         result.result.modal.key === collectionKey
  //       ) {
  //         // If modal is a single object
  //         console.log('modalField: ', data, result.result.modal);
  //         modalField = result.result.modal;
  //       }
  //       console.log('modalField: ', modalField);

  //       this.createFieldViews(fieldViews, modalField, data);
  //     },
  //     (error) => {
  //       this.commonService.setMagicModeLoaderListener(false);
  //       this.snackBar.openFromComponent(
  //         ToasterComponent,
  //         showAPIStatus([], error.error.message, 'write'),
  //       );
  //     },
  //   );
  // }
  // // This creates field views on drag and drop of existing fields
  // createExistingFieldViews(itemComponent: any, item: any) {
  //   let fieldId: string = item._id;
  //   let fieldKey: string = item.key;
  //   let navbarFields = this.commonService.getNavbarFields();
  //   let id: any;
  //   for (const obj in navbarFields) {
  //     if (item?.['relation.source'] == obj) {
  //       id = navbarFields[obj];
  //     }
  //   }
  //   console.log('logging navbarfields', item, id, navbarFields);

  //   //! CAN BE OPTIMIZED
  //   let fieldViews: FieldInterface = {
  //     valRepresentation: this.gridKey == 'navBarBody' ? 3 : 31,
  //     name: item['1240'].name,
  //     // canEdit: item['1240'].canEdit,
  //     '1240': {
  //       fIcon: this.gridKey == 'navBarBody' ? 'devices' : '',
  //       visibility: VISIBILITY_ENUM['LABEL_WITH_COLON_AND_VALUE'],
  //       layout: item['1240'].layout,
  //       theme: {
  //         // 'font-size': '12px !important',
  //         'font-weight': '400',
  //       },
  //       isVisible: true,
  //     },
  //     cta: {
  //       click: {
  //         type: 1,
  //         detail: {
  //           url: '',
  //           view: 'list',
  //           data: {
  //             params: {
  //               collection: {
  //                 key: item?.['relation.source'],
  //                 _id: id,
  //               },
  //             },
  //           },
  //         },
  //       },
  //     },
  //   };
  //   const userCredentials = this.commonService.getUserCredentials();
  //   const data = {
  //     orgs_id: userCredentials.orgId,
  //     // departments_id: '00000001',
  //     users_id: userCredentials.userId,
  //     roles_id: userCredentials.roleId,
  //     data: [
  //       {
  //         name: fieldId,
  //         fields_id: fieldId,
  //         view: fieldViews,
  //       },
  //     ],
  //     action: 1,
  //     collection: 'fieldviews',
  //   };

  //   this.backendService.write(data).subscribe(
  //     (result: any) => {
  //       let apiResponse = returnAPIStatus(result.data);
  //       if (apiResponse.success) {
  //         let fieldviews_id = result.data[0].data._id;
  //         let viewMapObj: any = {
  //           key: fieldKey,
  //           fieldviews_id: result.data[0].data._id,
  //         };

  //         let fieldObj = {
  //           _id: fieldId,
  //         };

  //         this.droppedElement = {
  //           x: result.data[0].data.view['1240'].layout.x,
  //           y: result.data[0].data.view['1240'].layout.y,
  //           w: result.data[0].data.view['1240'].layout.cols,
  //           h: result.data[0].data.view['1240'].layout.rows,
  //           id: result.data[0].data.fields_id,
  //         };
  //         this.createdFieldView = result.data;
  //         this.insertInViewMap(viewMapObj, fieldObj, result.data[0].data);
  //         this.snackBar.openFromComponent(
  //           ToasterComponent,
  //           showAPIStatus(
  //             result.data || [{ isSuccess: true }],
  //             result.message || result.body.message,
  //             'write',
  //           ),
  //         );
  //       } else {
  //         this.snackBar.openFromComponent(
  //           ToasterComponent,
  //           showAPIStatus(
  //             [],
  //             result.data[apiResponse.failedIndex || 0].message,
  //             'Create',
  //           ),
  //         );
  //       }
  //     },
  //     (error) => {
  //       this.snackBar.openFromComponent(
  //         ToasterComponent,
  //         showAPIStatus([], error.error.message, 'write'),
  //       );
  //     },
  //   );
  // }

  // // This creates field views on drag and drop of new fields
  // createFieldViews(
  //   fieldViews: FieldInterface,
  //   field: FieldInterface,
  //   existingdata?: any,
  // ) {
  //   let fieldId: string = field._id || '';
  //   let fieldKey: string = field.key || '';

  //   const userCredentials = this.commonService.getUserCredentials();
  //   const data = {
  //     orgs_id: userCredentials.orgId,
  //     // departments_id: '00000001',
  //     users_id: userCredentials.userId,
  //     roles_id: userCredentials.roleId,
  //     action: 1,
  //     data: [
  //       {
  //         name: fieldId,
  //         fields_id: fieldId,
  //         view: fieldViews,
  //       },
  //     ],
  //     collection: 'fieldviews',
  //   };

  //   if (field.fType == 12) {
  //     data.data[0].view = {
  //       ...data.data[0].view,
  //       cta: {
  //         click: {
  //           type: 1,
  //           detail: {
  //             url: '',
  //             view: 'list',
  //             data: {
  //               params: {
  //                 collection: { _id: field._id, key: field.key },
  //               },
  //             },
  //           },
  //         },
  //       },
  //     };
  //   } else if (field.fType == 21 && existingdata) {
  //     let widgetField = this.commonService.getNavbarFields();
  //     let id: any;
  //     for (const obj in widgetField) {
  //       if (existingdata.source == obj) {
  //         id = widgetField[obj];
  //       }
  //     }
  //     data.data[0].view = {
  //       ...data.data[0].view,
  //       cta: {
  //         click: {
  //           type: 1,
  //           detail: {
  //             url: '',
  //             view: 'list',
  //             data: {
  //               params: {
  //                 collection: { _id: id, key: existingdata.source },
  //               },
  //             },
  //           },
  //         },
  //       },
  //     };
  //   }

  //   this.backendService.write(data).subscribe(
  //     (result: any) => {
  //       let apiResponse = returnAPIStatus(result.data);
  //       if (apiResponse.success) {
  //         let viewMapObj: any = {
  //           key: fieldKey,
  //           fieldviews_id: result.data[0].data._id,
  //         };
  //         this.createdFieldView = result.data;
  //         //Use by shubham while adding navbar model
  //         this.droppedElement = {
  //           x: result.data[0].data.view['1240'].layout.x,
  //           y: result.data[0].data.view['1240'].layout.y,
  //           w: result.data[0].data.view['1240'].layout.cols,
  //           h: result.data[0].data.view['1240'].layout.rows,
  //           id: result.data[0].data.fields_id,
  //         };
  //         this.insertInViewMap(viewMapObj, field, result.data[0].data);
  //         // this.insertInViewMapTemp(
  //         //   fieldId,
  //         //   fieldKey,
  //         //   viewMapObj.fieldviews_id,
  //         //   fieldViews,
  //         //   field,
  //         // );

  //         this.snackBar.openFromComponent(
  //           ToasterComponent,
  //           showAPIStatus(
  //             result.data || [{ isSuccess: true }],
  //             result.message || result.body.message,
  //             'write',
  //           ),
  //         );
  //       } else {
  //         this.commonService.setMagicModeLoaderListener(false);
  //         this.snackBar.openFromComponent(
  //           ToasterComponent,
  //           showAPIStatus(
  //             [],
  //             result.data[apiResponse.failedIndex || 0].message,
  //             'Create',
  //           ),
  //         );
  //       }
  //     },
  //     (error) => {
  //       this.commonService.setMagicModeLoaderListener(false);
  //       this.snackBar.openFromComponent(
  //         ToasterComponent,
  //         showAPIStatus([], error.error.message, 'write'),
  //       );
  //     },
  //   );
  // }

  // // This updates viewMap on drag and drop of new fields
  // insertInViewMap(
  //   obj: any,
  //   field: FieldInterface,
  //   fieldView: FieldInterface,
  //   action?: string,
  // ) {
  //   let id: string = field._id || '';

  //   if (id !== '') {
  //     if (this.gridKey == 'header') {
  //       this.viewMap.header[id] = obj;
  //     } else if (this.gridKey == 'body') {
  //       this.viewMap.body[id] = obj;
  //     } else if (this.gridKey == 'footer') {
  //       this.viewMap.footer[id] = obj;
  //     } else if (this.gridKey == 'navBarBody') {
  //       this.viewMap.body[id] = obj;
  //     } else if (
  //       this.viewMap.body[this.gridKey] !== undefined &&
  //       id !== undefined
  //     ) {
  //       if (isNotPresent(this.viewMap.body[this.gridKey].childs)) {
  //         this.viewMap.body[this.gridKey].childs = {};
  //       }
  //       let child: any = this.viewMap.body[this.gridKey].childs;
  //       child[id] = obj;
  //     }
  //   }

  //   //! FOR ACCORDION COPY INSERTINTOVIEW FROM FORM
  //   //handle a case in if where the obj goes inside child
  //   // const data = {
  //   //   _id: '00000001',
  //   //   view: this.viewMap,
  //   // };

  //   const userCredentials = this.commonService.getUserCredentials();
  //   const data = {
  //     orgs_id: userCredentials.orgId,
  //     // departments_id: '00000001',
  //     users_id: userCredentials.userId,
  //     roles_id: userCredentials.roleId,
  //     data: [
  //       {
  //         view: structuredClone(this.viewMap),
  //         _id: this.viewMapId.substring(0, 8),
  //       },
  //     ],
  //     action: 1,
  //     collection: 'viewmaps',
  //     // "viewMapId": "00000001",
  //     // query: [['_id', 'in', [this.viewMapId.substring(0, 8)]]],
  //   };
  //   this.backendService.updateAPI(data).subscribe(
  //     (result: any) => {
  //       let apiResponse = returnAPIStatus(result.data);
  //       if (apiResponse.success) {
  //         this.updatedViewMap = result.data[0].data;

  //         console.log('THESE ARE THE CHANGED ITEMS', this.changedItems);
  //         this.commonService.setSelectedElementKey({
  //           key: id,
  //           grid: GRID_TYPES[0],
  //           gridKey: this.gridKey,
  //         });
  //         if (Object.keys(this.changedItems).length > 0) {
  //           this.uiChanged(this.changedItems);
  //         } else {
  //           this.uiFieldChangeDueToDrop = false;
  //           this.commonService.setUpdateDataInPolicyListener({
  //             type: 'create',
  //             data: {
  //               viewMap: this.updatedViewMap,
  //               fieldViews: this.createdFieldView,
  //               field: this.createdField,
  //               update: [],
  //             },
  //           });
  //           this.commonService.setMagicModeLoaderListener(false);
  //         }
  //         this.listeningGridEvents = false;
  //         // this.initializeGridStack();
  //         // this.commonService.changePage(0);
  //         this.commonService.setMagicModeLoaderListener(false);
  //         // this.commonService.setUpdate(this.viewMap);
  //         // if (
  //         //   !this.uiFieldChangeDueToIncorrectDrop &&
  //         //   this.modelWidgetDropped
  //         // ) {
  //         //   this.modelWidgetDropped = false;
  //         //   this.uiChanged(this.changedItems);
  //         // }
  //         this.snackBar.openFromComponent(
  //           ToasterComponent,
  //           showAPIStatus(
  //             result.data || [{ isSuccess: true }],
  //             result.message,
  //             'Update',
  //           ),
  //         );
  //       } else {
  //         this.commonService.setMagicModeLoaderListener(false);
  //         this.snackBar.openFromComponent(
  //           ToasterComponent,
  //           showAPIStatus(
  //             [],
  //             result.data[apiResponse.failedIndex || 0].message,
  //             'Update',
  //           ),
  //         );
  //       }
  //     },
  //     (error) => {
  //       this.commonService.setMagicModeLoaderListener(false);
  //       this.snackBar.openFromComponent(
  //         ToasterComponent,
  //         showAPIStatus([], error.error.message),
  //       );
  //     },
  //   );

  //   let newField = {
  //     ...field,
  //     ...fieldView.view,
  //     fieldviews_id: fieldView._id,
  //   };
  //   newField = insertFieldViewsIntoScreenSize(newField);
  //   // ! SEVERE SCREEN SIZE HARDCODE
  //   if (newField['1240'] && isNotPresent(newField['1240'].isVisible)) {
  //     newField['1240'].isVisible = true;
  //   }
  //   // ! ---------------------------

  //   this.gridsterPolicy[id] = newField;
  //   this.gridsterPolicy = structuredClone(this.gridsterPolicy);

  //   const handleSelectField = {
  //     ...structuredClone(newField),
  //     ...newField['1240'],
  //   };
  //   this.commonService.handleSelect({
  //     field: handleSelectField,
  //     action: action ? action : 'create',
  //     type: 3, //? 1 because we have to hide fields tab
  //   }); // > SELECTED_ELEMENT_TYPE_ENUM for reference
  // }

  // callUpdateAfterAccordionDrop(changedKeys: any) {
  //   let keys = Object.keys(changedKeys);
  //   let viewData: any = [];
  //   keys.forEach((key: string, index: number) => {
  //     if (
  //       this.gridsterPolicy !== undefined &&
  //       this.gridsterPolicy[key] !== undefined
  //     ) {
  //       let fields: FieldInterface = {};
  //       let fieldViews: FieldInterface = {};
  //       let extra = {};
  //       getBifurcatedDataFromField(
  //         flattenObj(this.gridsterPolicy[key]),
  //         fields,
  //         fieldViews,
  //         extra,
  //       );
  //       fieldViews = unflattenObject(fieldViews);

  //       if (fieldViews['1240'].layout !== undefined) {
  //         fieldViews['1240'].layout.x = changedKeys[key].x;
  //         fieldViews['1240'].layout.y = changedKeys[key].y;
  //         fieldViews['1240'].layout.rows = changedKeys[key].h;
  //         fieldViews['1240'].layout.cols = changedKeys[key].w;
  //       }

  //       if (this.gridsterPolicy[key].fieldviews_id != undefined) {
  //         viewData.push({
  //           _id: this.gridsterPolicy[key].fieldviews_id,
  //           view: { ...fieldViews },
  //         });
  //       }
  //     }
  //   });

  //   if (viewData.length > 0) {
  //     const userCredentials = this.commonService.getUserCredentials();
  //     const fieldViewData = {
  //       orgs_id: userCredentials.orgId,
  //       // departments_id: '00000001',
  //       users_id: userCredentials.userId,
  //       roles_id: userCredentials.roleId,
  //       data: viewData,
  //       action: 1,
  //       collection: 'fieldviews',
  //       // "viewMapId": "00000001",
  //     };

  //     this.backendService.updateAPI(fieldViewData).subscribe(
  //       (fieldViewResult: any) => {
  //         let apiResponse = returnAPIStatus(fieldViewResult.data);
  //         if (apiResponse.success) {
  //           this.snackBar.openFromComponent(
  //             ToasterComponent,
  //             showAPIStatus(
  //               fieldViewResult.data || [{ isSuccess: true }],
  //               fieldViewResult.message || fieldViewResult.body.message,
  //               'Update',
  //             ),
  //           );
  //           this.commonService.changePage(0);
  //         } else {
  //           this.snackBar.openFromComponent(
  //             ToasterComponent,
  //             showAPIStatus(
  //               [],
  //               fieldViewResult.data[apiResponse.failedIndex || 0].message,
  //               'Update',
  //             ),
  //           );
  //         }
  //       },
  //       (error: any) => {
  //         this.snackBar.openFromComponent(
  //           ToasterComponent,
  //           showAPIStatus([], ''),
  //         );
  //       },
  //     );
  //   }
  // }

  // trackByFieldViewId(index: number, item: any): any {
  //   // Assuming each item has a unique fieldviews_id or key
  //   return item.value.fieldviews_id || item.key;
  // }

  // changeTabHeight(telement: FieldInterface) {
  //   if (this.element) {
  //     let docEl = document.getElementById(this.element.key as string);
  //     if (!!docEl) {
  //       if (!!telement.childs) {
  //         const childKey = Object.keys(telement.childs);
  //         if (childKey.length == 1) {
  //           let containerRow =
  //             telement.childs[childKey[0]][1240].layout.rows + 5;

  //           if (containerRow < 6) {
  //             containerRow = 10;
  //           }
  //           const tabHeight = containerRow * 16 + 5; //16 is cell height of gridstack
  //           this.renderer.setStyle(
  //             docEl,
  //             'height',
  //             `${tabHeight}px`,
  //             RendererStyleFlags2.Important,
  //           );
  //         }
  //       }
  //     }
  //   } else {
  //     let docEl = document.getElementById(this.viewMapId);
  //     if (!!docEl) {
  //       if (!!telement.childs) {
  //         const childKey = Object.keys(telement.childs);
  //         if (childKey.length == 1) {
  //           let containerRow =
  //             telement.childs[childKey[0]][1240]?.layout?.rows + 5;

  //           if (containerRow < 6) {
  //             containerRow = 10;
  //           }
  //           const tabHeight = containerRow * 16; //16 is cell height of gridstack

  //           this.renderer.setStyle(
  //             docEl,
  //             'height',
  //             `${tabHeight}px`,
  //             RendererStyleFlags2.Important,
  //           );
  //         }
  //       }
  //     }
  //   }
  // }

  // ctaFunctionCaller(element: FieldInterface) {
  //   if (element.cta) {
  //     if (element.cta['click'].detail?.url) {
  //       const functionName: string = element.cta['click'].detail?.url;

  //       switch (functionName) {
  //         case 'addExistingField':
  //           this.addExistingField(element);
  //           break;
  //       }
  //     }
  //   }
  // }

  // addExistingField(element: any) {
  //   let cta = element.cta;
  //   let gridKey = cta?.click?.detail?.gridKey;
  //   let layout = cta?.click?.detail?.layout;

  //   if (gridKey == this.gridKey) {
  //     let data = cta?.click?.detail?.data;
  //     let item = {
  //       name: data.name,
  //       action: 'existingField',
  //       key: data.key,
  //       _id: data._id,
  //       field_id: data._id,
  //       'relation.source': data?.['relation.source']?.['key'],
  //     };
  //     console.log('data in relation source', data);

  //     const userCredentials = this.commonService.getUserCredentials();

  //     let readData = {
  //       orgs_id: userCredentials.orgId,
  //       users_id: userCredentials.userId,
  //       roles_id: userCredentials.roleId,
  //       fields: { [data.key as string]: 1 },
  //       fieldViews: [],
  //       collection: this.collection,
  //     };

  //     //read api to insert in policy
  //     this.backendService.readv4(readData).subscribe(
  //       (result: any) => {
  //         this.createdField = [];
  //         for (let field of result.result.fields) {
  //           this.createdField.push({
  //             data: field,
  //           });
  //         }
  //         this.onEmptyCell(item, layout, '15', 'existingField');
  //       },
  //       (error) => {
  //         console.log('!! error from read');
  //         this.commonService.setMagicModeLoaderListener(false);
  //       },
  //     );

  //     // this.onEmptyCellTable(item, layout);
  //     // this.fieldDropped = true;
  //   }
  // }

  // //tooltip for developer mode
  // getTooltipContent(column: any): string {
  //   return `
  //     ${column.key},
  //     ${column.value.fieldviews_id},
  //     ${this.viewMapId.substring(0, 8)}
  //   `;
  // }

  // //emit event
  onButtonClick(event: Event) {
    this.eventEmitter.emit(event);
  }



  //calculates layout for tab according to existing policy
  // calculateLayoutForTab() {
  //   if (this.gridsterPolicy) {
  //     let keys = Object.keys(this.gridsterPolicy);
  //     if (keys.length > 0) {
  //       let totalY = 0;
  //       for (let key of keys) {
  //         totalY += this.gridsterPolicy[key]['1240']?.layout.y;
  //       }
  //       return {
  //         x: 0,
  //         y: totalY + 1,
  //         rows: 20,
  //         cols: 12,
  //       };
  //     } else {
  //       return {
  //         x: 0,
  //         y: 0,
  //         rows: 20,
  //         cols: 12,
  //       };
  //     }
  //   } else {
  //     return {
  //       x: 0,
  //       y: 0,
  //       rows: 20,
  //       cols: 12,
  //     };
  //   }
  // }
}
