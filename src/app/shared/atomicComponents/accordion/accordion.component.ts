import {
  AfterViewInit,
  Component,
  EventEmitter,
  Input,
  NgZone,
  Output,
  Renderer2,
  SimpleChanges,
  ViewChild,
} from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { Router } from '@angular/router';
import { GridsterConfig } from 'angular-gridster2';
import {
  GridItemHTMLElement,
  GridStack,
  GridStackNode,
  GridStackOptions,
} from 'gridstack';
import { CommonService } from 'src/app/core/commonServices/common.service';
import {
  ACCORDION_FIELDS,
  ALLOWED_PLACEHOLDER,
  GRID_TYPES,
  keysToInsertInsideScreen,
  NAVBAR_FIELDS,
  NEW_COMPONENT_DATA,
  NEW_FIELDS_DATA,
  NOT_ALLOWED_PLACEHOLDER,
  VAL_REPRESENTATION,
  VISIBILITY_ENUM,
} from 'src/app/utilities/constants/constants';
import {
  insertIntoViewMap,
  isNotPresent,
  insertFieldViewsIntoScreenSize,
  getBifurcatedDataFromField,
  flattenObj,
  unflattenObject,
  removeFromViewMap,
  findFieldInPolicy,
  showAPIStatus,
  returnAPIStatus,
} from 'src/app/utilities/helpers';
import { EnumInterface } from 'src/app/utilities/interfaces/common.interface';
import FieldInterface from 'src/app/utilities/interfaces/field.interface';
import { ValOptionsComponent } from '../valOptions/valOptions.component';
import { BackendService } from 'src/app/core/commonServices/backend.service';
import { ToasterComponent } from '../toaster/toaster.component';
import { MatSnackBar } from '@angular/material/snack-bar';
import ViewMapInterface, {
  viewMapHelperInterface,
} from 'src/app/utilities/interfaces/viewMap.interface';
import { Subscription } from 'rxjs';
import GridTypeInterface from 'src/app/utilities/interfaces/gridType.interface';
import { NavBarModalComponent } from '../navBarModal/navBarModal.component';
import { AddRecourceModalComponent } from '../addResourceModal/add-resource-modal.component';

@Component({
  selector: 'app-accordion',
  templateUrl: './accordion.component.html',
  styleUrls: ['./accordion.component.scss'],
})
export class AccordionComponent implements AfterViewInit {
  @Input() element!: FieldInterface;
  @Input() gridsterPolicy!: { [key: string]: FieldInterface };
  @Input() child!: { [key: string]: FieldInterface };
  @Input() viewMapId: string = '';
  @Input() gridKey!: string; // what is parent of formBuilder component
  @Input() viewMap!: ViewMapInterface;
  @Input() gridFieldKey!: string;

  isLoading!: boolean;
  droppedFieldView: any; //dropped field view for change event
  updatedViewMap: any;
  accordionChangeDueToReorder: boolean = false;
  formFieldChangeDueToIncorrectDrop: boolean = false;

  accordionDropSubscription!: Subscription;
  accordionDeleteSubscription!: Subscription;
  changedItems: any = {};
  tempGridsterPolicy = this.gridsterPolicy;
  appIcon: FieldInterface = {};
  rowOptions: GridStackOptions = {
    animate: false,
    staticGrid: true,
    sizeToContent: true,
    handle: '.drag',
    disableDrag: false,
    disableResize: true,
    cellHeight: 32,
    margin: 0,
    float: false,
    minRow: 2,
    maxRow: 2,
    acceptWidgets: function (el) {
      let id = el.getAttribute('id') || '0';
      return id == 'newFields' || id == 'components' || id == 'existingField';
    },
    draggable: {
      handle: '.drag',
      scroll: true,
    },
    // resizable: {
    //   handles: 'e, se, s, sw, w',
    // },
  };
  VAL_REPRESENTATION: EnumInterface = VAL_REPRESENTATION;
  grid!: GridStack;
  expansionPanelIcon: FieldInterface = {
    key: 'expansionPanel',
    1240: {
      isVisible: true,
      fValue: 'downArrow2',
      theme: {
        height: '12px',
        width: '12px',
      },
    },
  };
  rows: number = 1;
  item = [
    { x: 0, y: 1, w: 12, h: 1, name: 'hello' },
    { x: 0, y: 2, w: 12, h: 1, name: 'hi' },
    { x: 0, y: 3, w: 12, h: 1, name: 'Sayonara' },
  ];
  magicModeEnabled: boolean = true;
  listeningGridEvents: boolean = false;
  newField: any;
  previousStateOfGrid: any;
  widgetDeleteSubscription!: Subscription;
  widgetDragStartSubscription!: Subscription;
  widgetDragStopSubscription!: Subscription;
  selectedSubscription!: Subscription;

  totalChangeEventsAfterAccordionDelete: number = 0;
  accordionChangeDueToDelete: boolean = false;
  accordionChangeDueToCreate: boolean = false;
  dynamicallyAddedStyle!: any;

  accordionChangeDueToIncorrectDrop: boolean = false;
  modelWidgetDropped: boolean = false;
  numberOfChilds!: number;
  onMouseOverToggle: boolean = false;
  accordionInitialzed = false;
  droppedElement: any;
  getMagicModeToggleSubscription!: Subscription;
  createdField!: any[];
  createdFieldView!: any[];
  getCtaListener!: Subscription;
  addingExistingField!: boolean;
  constructor(
    private commonService: CommonService,
    private renderer: Renderer2,
    private snackBar: MatSnackBar,
    private backendService: BackendService,
    private dialog: MatDialog,
    private router: Router,
    private ngZone: NgZone,
  ) {}

  private eventHandlers = new Map<
    HTMLElement,
    { mouseover: any; mouseleave: any }
  >();

  ngOnInit() {
    console.log('TESTT', this.element);
    console.log('CHILDDD', this.child);

    this.element.fValue = false;

    this.getCtaListener = this.commonService
      .getCtaListener()
      .subscribe((element: FieldInterface) => {
        if (element.cta && this.addingExistingField) {
          if (element.cta['click']?.type == 0) {
            this.ctaFunctionCaller(element);
          }
        }
      });

    if (this.child !== undefined && this.child !== null) {
      this.numberOfChilds = Object.keys(this.child).length;
      if (this.numberOfChilds > 0) {
        // for(let eachChild of Object.keys(this.child)){
        //   this.child[eachChild]['1240'].fIcon = '9j5%4$12@31';
        // }
      }
    } else {
      this.numberOfChilds = 0;
    }
    console.log('numberOfChilds', this.numberOfChilds);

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
          this.child,
        );
        if (
          this.magicModeEnabled &&
          elementKey.grid == GRID_TYPES[7] &&
          preSelectedElement.key !== elementKey.key &&
          elementKey.gridKey == this.gridKey &&
          this.child[elementKey.key] !== undefined
        ) {
          console.log('Inside first if');
          this.commonService.handleSelect({
            parentGrid: 'accordion',
            field: this.child[elementKey.key],
            action: 'edit',
          });
          setTimeout(() => {
            this.commonService.setSelectedElementKey(elementKey);
          }, 100);
          const element = document.getElementById(
            elementKey.key + this.gridKey + 'accordion',
          );
          // this.commonService.setMagicModeLoaderListener(true);
          if (element !== undefined)
            this.renderer.setStyle(element, 'border', '1px solid #30D5C8');
        }

        //This condition de-selects the element of different gridKey and select is in another
        if (
          preSelectedElement.key !== '' &&
          preSelectedElement.grid == GRID_TYPES[7] &&
          elementKey.grid !== GRID_TYPES[7] &&
          this.child[preSelectedElement.key] !== undefined
        ) {
          const element = document.getElementById(
            preSelectedElement.key + this.gridKey + 'accordion',
          );
          console.log('Inside third if', element);
          if (element !== undefined && element !== null)
            this.renderer.setStyle(element, 'border', 'none');
        }

        //This condition de-selects of the same grid
        if (
          preSelectedElement.key !== '' &&
          preSelectedElement.grid == GRID_TYPES[7] &&
          preSelectedElement.key !== elementKey.key &&
          this.child[preSelectedElement.key] !== undefined
        ) {
          const element = document.getElementById(
            preSelectedElement.key + this.gridKey + 'accordion',
          );

          console.log('Inside third if', element);
          if (element !== undefined && element !== null)
            this.renderer.setStyle(element, 'border', 'none');
        }

        //This condition de-selects selected element when selected element if clicked
        if (
          preSelectedElement.grid == GRID_TYPES[7] &&
          preSelectedElement.grid == elementKey.grid &&
          preSelectedElement.key == elementKey.key &&
          this.child[preSelectedElement.key] !== undefined
        ) {
          const element = document.getElementById(
            preSelectedElement.key + this.gridKey + 'accordion',
          );
          this.commonService.handleSelect({
            field: this.child[elementKey.key],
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
          preSelectedElement.grid == GRID_TYPES[7] &&
          elementKey.grid !== GRID_TYPES[7] &&
          this.gridsterPolicy[preSelectedElement.key] !== undefined &&
          elementKey.key == 'addTab'
        ) {
          const element = document.getElementById(
            preSelectedElement.key + this.gridKey + 'accordion',
          );
          // console.log('add tab if', element);
          if (element !== undefined && element !== null)
            this.renderer.setStyle(element, 'border', 'none');
        }
      });

    this.getMagicModeToggleSubscription = this.commonService
      .getMagicModeToggle()
      .subscribe((mode) => {
        this.magicModeEnabled = mode['isMagicEnabled'] as boolean;
      });
    this.widgetDragStopSubscription = this.commonService
      .getWidgetDragStop()
      .subscribe((obj: any) => {
        // this.modelWidgetDropped = false;
        if (
          this.dynamicallyAddedStyle &&
          this.dynamicallyAddedStyle.parentNode === this.grid.el
        ) {
          this.accordionChangeDueToIncorrectDrop = false;
          this.renderer.removeChild(this.grid.el, this.dynamicallyAddedStyle);
          this.dynamicallyAddedStyle = null; // Reset reference
        }

        let element: any = document.getElementById(this.element._id || '');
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
      });

    this.widgetDragStartSubscription = this.commonService
      .getWidgetDragStart()
      .subscribe((obj: any) => {
        let contentElement = obj.element.querySelector('.grid-stack-content');
        let id: string = contentElement
          ? contentElement.id.substring(0, 8)
          : '';
        let element: any = document.getElementById(this.element._id || '');

        console.log('Applying styles now', id, obj.element.id);
        const newClassName = 'grid-stack-placeholder';
        let newClassStyles = '';
        if (id == '12' || id == '15') {
          this.modelWidgetDropped = true;
        }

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

        // check for girdkey in all other components while adding placeholder

        if (
          ACCORDION_FIELDS[obj.element.id] == true ||
          ACCORDION_FIELDS[obj.element.id]?.includes(id)
        ) {
          // Define a new CSS class
          newClassStyles = ALLOWED_PLACEHOLDER;
        } else if (obj.element.gridstackNode.el) {
          // Observe changes in the child elements of the host element
          const fieldVIewId =
            obj.element.gridstackNode.el?.getAttribute('gs-id');
          const fieldId = obj.element.gridstackNode.el?.getAttribute('fieldId');
          console.log('DROPPED ID ', obj, fieldId, fieldVIewId);

          if (fieldId && fieldVIewId) {
            const policy = this.commonService.getNavbarPolicy();
            // const field = policy['body'][fieldId];
            const field = findFieldInPolicy(policy['body'], fieldId);
            let fieldView: FieldInterface = {};
            getBifurcatedDataFromField(field, {}, fieldView, {});
            console.log(
              'acccDROPPED ID ',
              fieldId,
              fieldVIewId,
              this.gridKey,
              policy,
              field,
              fieldView,
            );
            if (field?.fType == 12) {
              let newClassStyles = '';
              // const newClassName = 'grid-stack-placeholder';
              newClassStyles =
                ALLOWED_PLACEHOLDER +
                `
                  height: 32px !important;
                  width:100% !important;
                  position: absolute !important;
                  left: 0 !important;
                `;
              const styleElement = this.renderer.createElement('style');
              styleElement.innerHTML = `.accordion > .${newClassName} { ${newClassStyles} }`;
              console.log('This is the grid', this.grid.el);

              this.renderer.appendChild(this.grid.el, styleElement);

              this.dynamicallyAddedStyle = styleElement;
            }
          }
        } else {
          this.accordionChangeDueToIncorrectDrop = true;
          newClassStyles = NOT_ALLOWED_PLACEHOLDER;
        }
        // Create a <style> element and append it to the grid.el
        const styleElement = this.renderer.createElement('style');
        styleElement.innerHTML = `.accordion > .${newClassName} { ${newClassStyles} }`;
        if (this.grid) {
          this.renderer.appendChild(this.grid.el, styleElement);

          this.dynamicallyAddedStyle = styleElement;

          this.previousStateOfGrid = this.grid.getGridItems().map((item) => ({
            x: item.getAttribute('gs-x'),
            y: item.getAttribute('gs-y'),
            el: item,
          }));
        }
      });

    // this.child=this.element['1240'].childs||{}
    console.log('Accordion element ', this.element);
    console.log('Accordion gridstack ', this.gridsterPolicy);
    setTimeout(() => {
      if (
        this.router.url.includes('magic=true') &&
        this.commonService.getMagicModeAccess() == true
      ) {
        this.magicModeEnabled = true;
      } else {
        this.magicModeEnabled = false;
      }
      // this.initializeGrisStack();
      if (!this.magicModeEnabled) {
        this.expansionPanelClosed();
      }
      if (this.magicModeEnabled) {
        // this.gridstackEventListeners();
      } else {
        this.gridstackBlockEventListeners();
        // setTimeout(() => {
        //   if(this.element._id)
        //   this.commonService.setAccordionOpenEvent(this.element._id, 'close')
        // }, 100);
        console.log('CLOSING ACCORDION');
        // setTimeout(() => {
        // this.expansionPanelClosed();
        // }, 200);
      }
    }, 100);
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
            this.accordionChangeDueToDelete = true;

            //handle a case where there are no change events
            let objectKeys = Object.keys(this.child).sort((a, b) => {
              const valueA = this.child[a][1240].layout.y;
              const valueB = this.child[b][1240].layout.y;
              return valueA - valueB;
            });

            let fieldType = element['fieldType'];

            const userCredentials = this.commonService.getUserCredentials();
            let data = {};
            if (fieldType == 'fieldview') {
              data = {
                orgs_id: userCredentials.orgId,
                users_id: userCredentials.userId,
                roles_id: userCredentials.roleId,
                collection: 'fieldviews',
                // query: [
                //   ['_id', 'in', [element.fieldviews_id]],
                //   // more array can be added
                // ],
                resourceIds: [element.fieldviews_id],
              };
            } else if (fieldType == 'field') {
              data = {
                orgs_id: userCredentials.orgId,
                users_id: userCredentials.userId,
                roles_id: userCredentials.roleId,
                collection: 'fields',
                // query: [
                //   ['_id', 'in', [element._id]],
                //   // more array can be added
                // ],
                resourceIds: [element._id],
              };
            }
            this.commonService.setMagicModeLoaderListener(true);
            this.backendService.delete(data).subscribe(
              (result) => {
                console.log('!! response from delete', result);
                let removedFieldViewId = false;
                this.snackBar.openFromComponent(
                  ToasterComponent,
                  showAPIStatus(
                    result.data || [{ isSuccess: true }],
                    'Deleted Successfully',
                    'Delete',
                  ),
                );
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
                    action: 1,
                    data: [
                      {
                        view: this.viewMap,
                        _id: this.viewMapId.substring(0, 8),
                      },
                    ],
                    collection: 'viewmaps',
                    // "viewMapId": "00000001",
                    // query: [['_id', 'in', [this.viewMapId.substring(0, 8)]]],
                  };
                  // update viewMap
                  this.backendService.updateAPI(viewMapToBeUpdated).subscribe(
                    (result) => {
                      let apiResponse = returnAPIStatus(result.data);
                      if (apiResponse.success) {
                        this.updatedViewMap = result.data[0].data;

                        console.log(
                          '!! response from updateAPI',
                          result,
                          element._id,
                          objectKeys,
                        );
                        this.commonService.setCompleteViewMap(
                          result.data[0].data,
                        );
                        this.grid.removeWidget(widget);
                        if (element._id == objectKeys[objectKeys.length - 1]) {
                          // if (this.element._id)
                          // this.commonService.setHandleAccordionDelete(
                          //   this.element._id
                          // );
                        }
                        if (this.accordionChangeDueToDelete) {
                          console.log(
                            'Accordion change due to delete',
                            this.accordionChangeDueToDelete,
                            this.element._id,
                          );
                          // this.totalChangeEventsAfterAccordionDelete--;
                          // if (this.totalChangeEventsAfterAccordionDelete == 0) {
                          this.accordionChangeDueToDelete = false;

                          if (this.element._id) {
                            this.commonService.setUpdateDataInPolicyListener({
                              type: 'delete',
                              data: {
                                viewMap: this.updatedViewMap,
                                fieldViews: [],
                              },
                            });
                            this.commonService.setMagicModeLoaderListener(
                              false,
                            );

                            //   }
                            // }
                          }
                        }
                        // this.notifyMain();
                        this.snackBar.openFromComponent(
                          ToasterComponent,
                          showAPIStatus(
                            result.data || [{ isSuccess: true }],
                            result.message || result.body.message,
                            'Update',
                          ),
                        );
                      } else {
                        this.snackBar.openFromComponent(
                          ToasterComponent,
                          showAPIStatus(
                            [],
                            result.data[apiResponse.failedIndex || 0].message,
                          ),
                        );
                      }
                    },
                    (error: any) => {
                      console.log('!! error from updateAPI', error);
                      this.snackBar.openFromComponent(
                        ToasterComponent,
                        showAPIStatus([], ''),
                      );
                    },
                  );
                }
              },
              (error: any) => {
                console.log('!! error from delete', error);
                this.snackBar.openFromComponent(
                  ToasterComponent,
                  showAPIStatus([], error.error.message, 'Delete'),
                );
              },
            );
          }
        });
      });

    console.log('Element in accordion', this.element);
    // Test code
    // this.element.fIcon = 'devices';
    // this.element.name = 'Default Label';

    if (
      this.router.url.includes('magic=true') &&
      this.commonService.getMagicModeAccess() == true
    ) {
      this.magicModeEnabled = true;
    } else {
      this.magicModeEnabled = false;
    }
    this.appIcon = {
      1240: {
        isVisible: true,
        fValue: this.element.fIcon,
        theme: {
          height: '16px',
          width: '16px',
          // stroke:'#495057 !important',
          // fill:'#495057 !important',
        },
      },
      key: 'icon' + this.element.key,
    };
  }

  ngAfterViewInit(): void {
    setTimeout(() => {
      // this.initializeGrisStack();
    }, 100);

    //! WE CAN REMOVE THIS

    this.ngZone.runOutsideAngular(() => {
      setTimeout(() => {
        this.ngZone.run(() => {
          this.accordionInitialzed = true;
        });
      }, 0);
    });
  }
  ngOnChanges(changes: SimpleChanges) {
    if (changes['element'] && this.child) {
      setTimeout(() => {
        console.log('accordion changes', this.child, this.element);
        this.isLoading = true;
        // this.child = structuredClone(this.child);
        setTimeout(() => {
          this.isLoading = false;
        }, 2000);
        this.initializeGrisStack();
      }, 100);
    }
  }

  onMouseOver(event: MouseEvent, target: HTMLElement) {
    // console.log('entered mouseover event');
    this.onMouseOverToggle = true;
  }

  onMouseLeave(event: MouseEvent, target: HTMLElement) {
    // console.log('entered mouseleave event');
    this.onMouseOverToggle = false;
  }

  private initializeGrisStack(): void {
    let element = document.getElementById(this.element._id || '');
    console.log('Element in initialize gridstack ', element, this.element._id);
    if (element) {
      console.log('This is the gridstack', this.grid);
      if (this.grid) {
        this.grid.destroy(false); // Destroy the existing GridStack instance to reinitialize
      }
      let policyKeys = Object.keys(this.child ? this.child : {});
      console.log('Policy keys object ', policyKeys);
      let rowOptions: GridStackOptions = {
        staticGrid: false,
        animate: false,
        handle: '.drag',
        disableDrag: false,
        disableResize: true,
        cellHeight: 44, // !THIS IS IN USE
        margin: 0,
        minRow: policyKeys.length + 1,
        maxRow: policyKeys.length + 1,
        float: false,
        // acceptWidgets: true,
        acceptWidgets: function (el) {
          let id = el.getAttribute('id') || '0';
          let contentElement = el.querySelector('.grid-stack-content');
          let gridId: string = contentElement ? contentElement.id : '';
          console.log('contentElement ', contentElement);
          const valRep = contentElement?.getAttribute('valRep');
          //   // const field = policy['body'][fieldId];
          // const field = findFieldInPolicy(policy['body'], fieldId as string);
          // valRep == '67' ||
          return valRep == '3' || id == 'newFields' || id == 'existingField';
        },
        draggable: {
          handle: '.drag',
          scroll: true,
        },
        resizable: {
          handles: 'e, se, s, sw, w',
        },
      };

      if (!this.magicModeEnabled) {
        console.log('ROW: magic mode');
        // ACCORDION SHOULD NOT HAVE EMPTY ROW IN USER MODE
        rowOptions.minRow = this.calculateMinRows(this.child);
        rowOptions.maxRow = policyKeys.length;
      }
      this.grid = GridStack.init(rowOptions, element);
      console.log('ELEMENT IN ACCORDION grid', this.grid);
      this.gridstackEventListeners();
    }
  }
  ngOnDestroy() {
    this.getCtaListener?.unsubscribe();
    if (this.widgetDragStopSubscription)
      this.widgetDragStopSubscription.unsubscribe();
    if (this.widgetDragStartSubscription)
      this.widgetDragStartSubscription.unsubscribe();
    if (this.getMagicModeToggleSubscription)
      this.getMagicModeToggleSubscription.unsubscribe();
    if (this.widgetDeleteSubscription)
      this.widgetDeleteSubscription.unsubscribe();
    if (this.selectedSubscription) this.selectedSubscription.unsubscribe();
  }
  setGridStackOptions() {
    let policyKeys = Object.keys(this.child);
    this.rowOptions = {
      animate: false,
      handle: '.drag',
      staticGrid: true,
      disableDrag: false,
      disableResize: true,
      cellHeight: 32,
      margin: 0,
      minRow: policyKeys.length + 1,
      maxRow: policyKeys.length + 1,
      float: false,
      acceptWidgets: function (el) {
        let id = el.getAttribute('id') || '0';
        return id == 'newFields' || id == 'components' || id == 'existingField';
      },
      draggable: {
        handle: '.drag',
        scroll: true,
      },
      // resizable: {
      //   handles: 'e, se, s, sw, w',
      // },
    };
    if (!this.magicModeEnabled) {
      console.log('ROW: magic mode');
      // ACCORDION SHOULD NOT HAVE EMPTY ROW IN USER MODE
      this.rowOptions.minRow = policyKeys.length;
      this.rowOptions.maxRow = policyKeys.length;

      console.log('ROW: magic mode', this.rowOptions.minRow);
    }
    // this.initializeGridStack();
  }

  gridstackEventListeners() {
    if (this.magicModeEnabled && this.grid) {
      console.log('Listening to events in accordion');
      this.listeningGridEvents = true;
      this.grid.setStatic(false);

      this.grid.opts.disableDrag = false;
      // this.grid.disable(false); // ! COULD NOT DRAG MODELS BEACUSE OF THIS

      this.grid.on('change', (event: Event, items: GridStackNode[]) => {
        console.log('This is the changed item accordion ', items);
        let changedItems: any = {};
        items.forEach((item: GridStackNode) => {
          console.log('This is change', item);

          let node: GridStackNode = item.el?.gridstackNode || {}; // {x, y, width, height, id, ....}
          let contentElement = item.el?.querySelector('.grid-stack-content');
          let id: string = contentElement
            ? contentElement.id.substring(0, 8)
            : '';
          changedItems[id] = node;
        });
        console.log('These are changed items', changedItems);
        if (this.accordionChangeDueToDelete) {
          // this.totalChangeEventsAfterAccordionDelete =
          //   Object.keys(changedItems).length;
        }
        this.changedItems = { ...this.changedItems, ...changedItems };

        if (
          !this.accordionChangeDueToIncorrectDrop &&
          !this.modelWidgetDropped
        ) {
          this.accordionChanged(changedItems);
        }
      });

      this.grid.on(
        'dropped',
        (
          event: Event,
          previousWidget: GridStackNode,
          newWidget: GridStackNode,
        ) => {
          this.modelWidgetDropped = true;
          let elementN: any = document.getElementById(this.element._id || '');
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

          console.log(
            'This is dropped in accordion',
            previousWidget.el,
            previousWidget.el?.getAttribute('gs-id'),
            ACCORDION_FIELDS,
          );
          const fieldVIewId = newWidget.el?.getAttribute('gs-id');
          const fieldId = newWidget.el?.getAttribute('fieldId');
          const fieldKey = newWidget.el?.getAttribute('fieldKey');
          console.log('DROPPED ID ', newWidget.el, fieldId, fieldVIewId);

          this.commonService.setWidgetDropped(previousWidget.el);

          console.log('All grid items', this.grid.save());
          let contentElement = previousWidget.el?.querySelector(
            '.grid-stack-content',
          );
          let id: string = contentElement ? contentElement.id : '';
          let dropId = previousWidget.el?.id || '';
          if (fieldId && fieldVIewId) {
            const policy = this.commonService.getNavbarPolicy();
            // const field = policy['body'][fieldId];
            const field = findFieldInPolicy(policy['body'], fieldId);
            let fieldView: FieldInterface = {};
            getBifurcatedDataFromField(field, {}, fieldView, {});
            console.log(
              'DROPPED ID ',
              fieldId,
              fieldVIewId,
              // this.gridKey,
              policy,
              field,
              fieldView,
            );
            // ! DO THIS FOR ALL SCREEN SIZE
            fieldView['1240'].layout = {
              x: 0,
              y: newWidget.y,
              cols: 12,
              rows: 1,
            };
            if (isNotPresent(field.childs)) {
              this.droppedElement = fieldView;
              this.createdFieldView = [
                { data: { view: { ...fieldView }, _id: fieldVIewId } },
              ];
              this.updateFieldView(fieldView, fieldVIewId);
              let viewMapObj: any = {
                key: fieldKey,
                fieldviews_id: fieldVIewId,
              };
              removeFromViewMap(this.viewMap['body'], fieldVIewId);
              this.insertInViewMap(
                viewMapObj,
                { _id: fieldId },
                { fieldviews_id: fieldVIewId, _id: fieldVIewId },
                'existinFields',
              );
            }
          } else if (
            ACCORDION_FIELDS[dropId] &&
            (ACCORDION_FIELDS[dropId].includes(id) ||
              ACCORDION_FIELDS[dropId] == true)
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
              data = NEW_FIELDS_DATA[id];
              item = {
                data: data,
                action: 'create',
              };
            } else if (dropId == 'existingField') {
              let name = previousWidget.el?.getAttribute('name');
              let key = previousWidget.el?.getAttribute('key');
              let id = previousWidget.el?.getAttribute('field_id');
              item = {
                name,
                action: 'existingFields',
                key,
                _id: id,
                field_id: id,
              };
            }

            let layout = {
              x: 0,
              y: newWidget.y,
              cols: 12,
              rows: 1,
            };
            console.log('dropped ', item, dropId, data);
            // return;

            if (data.length > 0 || item.key != undefined)
              this.onEmptyCell(item, layout, id);
            this.setGridStackOptions();
          } else {
            console.log('Ineligible item dropped onto grid; reverting...');
            if (newWidget.el) {
              this.grid.removeAll();

              // Re-add items from previous state
              this.previousStateOfGrid.forEach((item: any) => {
                this.grid.addWidget(item.el, {
                  x: item.x,
                  y: item.y,
                  w: item.cols,
                });
              });
              this.commonService.setWidgetDropped(previousWidget.el);
            }
          }
        },
      );
      this.grid.on('dragstart', (event: Event, el: GridItemHTMLElement) => {
        console.log('entered grid dragstart', event);
        this.accordionChangeDueToReorder = true;
        this.formFieldChangeDueToIncorrectDrop = false;

        this.commonService.setWidgetDragStart(event, el);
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
        setTimeout(() => {
          this.accordionChangeDueToReorder = false;
        }, 5000);
        this.commonService.setWidgetDragStop(event, el);
      });
    }
  }
  updateFieldView(data: any, id: string) {
    const userCredentials = this.commonService.getUserCredentials();
    const fieldViewData = {
      orgs_id: userCredentials.orgId,
      // departments_id: '00000001',
      users_id: userCredentials.userId,
      action: 1,
      roles_id: userCredentials.roleId,
      data: [{ view: { ...data }, _id: id }],
      collection: 'fieldviews',
      // "viewMapId": "00000001",
      // query: [['_id', 'in', [id]]],
    };
    this.backendService.updateAPI(fieldViewData).subscribe(
      (fieldViewResult: any) => {
        console.log('!! response from updateAPI', fieldViewResult);
        this.createdFieldView = fieldViewResult.data;
        this.snackBar.openFromComponent(
          ToasterComponent,
          showAPIStatus(
            fieldViewResult.data || [{ isSuccess: true }],
            fieldViewResult.message,
          ),
        );
      },
      (error: any) => {
        console.log('!! error from updateAPI', error);
        this.snackBar.openFromComponent(
          ToasterComponent,
          showAPIStatus([], ''),
        );
        console.log('error while updating', error);
      },
    );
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
        let typeVar = result.type == 'yes' ? true : false;
        let dbTypeVar = result.type == 'yes' ? 1 : 0;
        const userCredentials = this.commonService.getUserCredentials();
        const data = {
          orgs_id: userCredentials.orgId,
          users_id: userCredentials.userId,
          roles_id: userCredentials.roleId,
          name: result.name,
          key: result.key,
          dbType: dbTypeVar,
          collectionType: typeVar,
          primaryKey: result.foreignKey,
          // viewMapId: this.viewMapId.substring(0, 8),
        };
        this.createSchema(data, fieldViews);
        // this.createFields(fields, fieldViews);
      }
      // this.commonService.changePage(0);
    });
  }

  createSchema(data: any, fieldViews: any) {
    // const data = {
    //   orgs_id: '00000002',
    //   users_id: '00000001',
    //   roles_id: '00000001',
    //   name: '',
    //   key: '',
    //   primaryKey: '',
    //   dbType: '',
    //   collctionType: '',

    //   // viewMapId: this.viewMapId.substring(0, 8),
    // };
    console.log('Create Schema API called');
    this.commonService.setMagicModeLoaderListener(true);
    this.backendService.createSchema(data).subscribe(
      (result: any) => {
        console.log('!! response from write', result);
        this.accordionChangeDueToCreate = true;
        this.snackBar.openFromComponent(
          ToasterComponent,
          showAPIStatus(
            result.data || [{ isSuccess: true }],
            result.message,
            'create',
          ),
        );
        this.createdField = [];
        for (let field of result.result.modal) {
          this.createdField.push({
            data: field,
          });
        }
        // let fields_id=result.result.modal[0]._id;
        // fieldViews={...fieldViews,fields_id: fields_id}
        console.log('FIELDVIEW IN CREATEFIELDVIEW', fieldViews);
        this.createFieldViews(fieldViews, result.result.modal[0]);
      },
      (error) => {
        console.log('!! error from write', error);
        this.commonService.setMagicModeLoaderListener(false);
        this.snackBar.openFromComponent(
          ToasterComponent,
          showAPIStatus([], error.error.message, 'create'),
        );
        console.log('search error: ', error);
      },
    );
  }
  gridstackBlockEventListeners() {
    if (!this.magicModeEnabled && this.grid) {
      console.log('Blocking events');
      this.listeningGridEvents = false;
      // this.grid.setStatic(true);
      this.grid.opts.disableDrag = true;
    }
  }
  updateAccordionOnDrop(formKey: string) {
    let droppedFormLayout = this.child[formKey][1240].layout;
    let droppedFormY = droppedFormLayout.y;
    let childKeys = Object.keys(this.child);
    childKeys.forEach((childKey: string) => {
      let childFormLayout = this.child[childKey][1240].layout;
      let childFormY = childFormLayout.y;

      if (childFormY > droppedFormY) {
        // this.totalFormUpdates++;
      }
    });
  }
  openDialog(
    fields: FieldInterface,
    fieldViews: FieldInterface,
    action: string,
  ): void {
    console.log('fields', fields, fieldViews, action);
    let data = [];
    data = structuredClone(NEW_FIELDS_DATA[15][0]);
    data['collection'] = 'navbars';
    data['type'] = 'addExistingField';
    data['isFieldList'] = true;
    data['layout'] = {
      x: fields['1240'].layout.x,
      y: fields['1240'].layout.y,
      cols: fields['1240'].layout.cols,
      rows: fields['1240'].layout.rows,
    };
    data['gridKey'] = this.gridKey;
    this.addingExistingField = true;
    this.accordionChangeDueToCreate = true;
    const dialogRef = this.dialog.open(AddRecourceModalComponent, {
      height: '80vh',
      width: '60vw',
      data: data,
    });

    dialogRef.afterClosed().subscribe((result) => {
      setTimeout(() => {
        this.addingExistingField = false;
        // this.accordionChangeDueToCreate = false;
      }, 500);
      // this.createFields(fields, fieldViews);
      return;
      console.log(result, 'bro this is the action for modal');

      if (result.action.action == 'create') {
        console.log(result.action, 'bro this is the action for modal');
        const valOptions = result.labels.map(
          (r: { id: number; label: string; key: string; edit: boolean }) => ({
            label: r.label,
            key: r.key,
          }),
        );
        console.log('Fields ', fields, 'fieldViews', fieldViews);
        console.log(valOptions, 'The valoptions dialog was closed');
        fields = { ...fields, valueOptions: valOptions };
        this.createFields(fields, fieldViews);
      }
    });
  }
  accordionChanged(changedItem: any) {
    console.log(
      'This is the changed item accordion',
      this.accordionChangeDueToDelete,
      this.accordionChangeDueToIncorrectDrop,
      this.modelWidgetDropped,
      this.accordionChangeDueToCreate,
      changedItem,
      this.droppedElement,
    );
    let changedKeys = Object.keys(changedItem);

    let allGridItems = this.grid.getGridItems().reduce(
      (acc, item) => {
        const gridItems = {
          x: parseInt(item.getAttribute('gs-x') || '1'),
          y: parseInt(item.getAttribute('gs-y') || '1'),
          h: parseInt(item.getAttribute('gs-h') || '1'),
          w: parseInt(item.getAttribute('gs-h') || '1'),
          id: item.querySelector('.grid-stack-content')?.id.substring(0, 8),
        };
        if (gridItems.id) acc[gridItems.id] = gridItems;
        return acc;
      },
      {} as { [key: string]: any },
    );
    console.log('This is the changed item accordion ', allGridItems);
    let objectKeys = Object.keys(allGridItems).sort((a, b) => {
      const valueA = allGridItems[a].y;
      const valueB = allGridItems[b].y;
      return valueA - valueB;
    });

    console.log(
      'These are objects accordion ',
      structuredClone(allGridItems),
      ' sorted key ',
      objectKeys,
      this.droppedElement,
    );

    if (!!this.droppedElement) {
      objectKeys = objectKeys.filter(
        (objKey) => objKey != this.droppedElement.id,
      );
      if (this.droppedElement.y === 0) {
        objectKeys.unshift(this.droppedElement.id);
      } else {
        const index = objectKeys.findIndex(
          (objKey) => allGridItems[objKey].y == this.droppedElement.y,
        );
        console.log(
          'These are object Index of same element ',
          index,
          ' object length ',
          objectKeys.length,
        );
        if (index != -1 && index != objectKeys.length) {
          const slicedArray = objectKeys.slice(index);
          console.log(
            'These are object Index of same element sliceArray ',
            slicedArray,
          );
          objectKeys[index] = this.droppedElement.id;
          objectKeys = [...objectKeys.slice(0, index + 1), ...slicedArray];
        } else {
          objectKeys.push(this.droppedElement.id);
        }
      }

      if (allGridItems[this.droppedElement.id] == undefined) {
        allGridItems[this.droppedElement.id] = this.droppedElement;
      }
    }

    let isOverLap = false;
    if (objectKeys.length > 0) {
      let firstElementLayout = allGridItems[objectKeys[0]];
      let firstElementHeight = 1;
      // if (
      //   !isNotPresent(this.gridsterPolicy.[objectKeys[0]][1240].childs) ||
      //   this.gridsterPolicy[objectKeys[0]][1240].valRepresentation == 14
      // ) {
      //   let firstElementChilds =
      //     this.gridsterPolicy[objectKeys[0]][1240].childs || {};
      //   let firstElementNumberOfChilds = Object.keys(firstElementChilds).length;
      //   firstElementHeight = firstElementNumberOfChilds + 2;
      // }

      // if (
      //   (firstElementLayout.y != 0 ||
      //     firstElementLayout.h != firstElementHeight) &&
      //   (
      //     this.gridsterPolicy[this.element._id as string]['childs'] as {
      //       [key: string]: FieldInterface;
      //     }
      //   )[objectKeys[0]]
      // ) {
      //   isOverLap = true;
      //   (
      //     this.gridsterPolicy[this.element._id as string]['childs'] as {
      //       [key: string]: FieldInterface;
      //     }
      //   )[objectKeys[0]][1240].layout.y = 0;
      //   (
      //     this.gridsterPolicy[this.element._id as string]['childs'] as {
      //       [key: string]: FieldInterface;
      //     }
      //   )[objectKeys[0]][1240].layout.rows = firstElementHeight;
      //   changedItem[objectKeys[0]] = {
      //     x: 0,
      //     y: 0,
      //     w: 12,
      //     h: firstElementHeight,
      //   };
      //   allGridItems[objectKeys[0]].x = 0;
      //   allGridItems[objectKeys[0]].y = 0;
      //   allGridItems[objectKeys[0]].w = 12;
      //   allGridItems[objectKeys[0]].h = firstElementHeight;
      // }
      // objectKeys.forEach((key: string, ind) => {
      //   if (ind != 0) {
      //     let currentLayout = allGridItems[key];
      //     let previousLayout = allGridItems[objectKeys[ind - 1]];
      //     let currentElementHeight = 1;

      //     // if (
      //     //   (this.gridsterPolicy[objectKeys[ind]] &&
      //     //     !isNotPresent(
      //     //       this.gridsterPolicy[objectKeys[ind]][1240].childs
      //     //     )) ||
      //     //   (this.gridsterPolicy[objectKeys[ind]] &&
      //     //     this.gridsterPolicy[objectKeys[ind]][1240].valRepresentation ==
      //     //       14)
      //     // ) {
      //     //   let currentElementChilds =
      //     //     this.gridsterPolicy[objectKeys[ind]][1240].childs || {};
      //     //   let currentElementNumberOfChilds =
      //     //     Object.keys(currentElementChilds).length;
      //     //   currentElementHeight = currentElementNumberOfChilds + 2;
      //     // }

      //     if (
      //       currentLayout.y != previousLayout.y + previousLayout.h ||
      //       currentLayout.h != currentElementHeight
      //     ) {
      //       isOverLap = true;
      //       if (
      //         (
      //           this.gridsterPolicy[this.element._id as string]['childs'] as {
      //             [key: string]: FieldInterface;
      //           }
      //         )[key]
      //       ) {
      //         (
      //           this.gridsterPolicy[this.element._id as string]['childs'] as {
      //             [key: string]: FieldInterface;
      //           }
      //         )[key][1240].layout.y = previousLayout.y + previousLayout.h;
      //         (
      //           this.gridsterPolicy[this.element._id as string]['childs'] as {
      //             [key: string]: FieldInterface;
      //           }
      //         )[key][1240].layout.rows = currentElementHeight;
      //       }
      //       changedItem[objectKeys[ind]] = {
      //         x: 0,
      //         y: previousLayout.y + previousLayout.h,
      //         w: 12,
      //         h: currentElementHeight,
      //       };
      //       allGridItems[objectKeys[ind]].x = 0;
      //       allGridItems[objectKeys[ind]].y =
      //         previousLayout.y + previousLayout.h;
      //       allGridItems[objectKeys[ind]].w = 12;
      //       allGridItems[objectKeys[ind]].h = currentElementHeight;
      //     }
      //     console.log('ELSE CHILD LAYOUT ', allGridItems[key]);
      //   }
      // });
      let currentH = 0;
      objectKeys.forEach((key: string, ind) => {
        if (
          this.droppedElement?.y <= currentH &&
          this.droppedElement.id != key
        ) {
          allGridItems[objectKeys[ind]].y++;
        }
        currentH += allGridItems[objectKeys[ind]].h;
      });
      console.log(
        'This is the changed item accordion',
        changedItem,
        changedKeys,
      );
      let changedData: any = [];
      //use changedkeys to make fieldview data to update (stored in changedData)
      this.droppedFieldView = {};
      changedKeys.forEach((key: string, ind: number) => {
        console.log('Accordion changed event ', key, this.child[key]);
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
          console.log(
            'This is the changed item accordion ',
            structuredClone(fieldViews),
          );
          if (this.child[key].fieldviews_id != undefined) {
            changedData.push({
              view: { ...fieldViews },
              _id: this.child[key].fieldviews_id,
            });
          }
          //console.log('This is the changed fieldview', fieldViews);
        }
      });

      //call update
      if (changedData.length > 0) {
        // if (!this.accordionChangeDueToCreate) {
        this.commonService.setMagicModeLoaderListener(true);
        // }
        const userCredentials = this.commonService.getUserCredentials();
        const fieldViewData = {
          orgs_id: userCredentials.orgId,
          users_id: userCredentials.userId,
          roles_id: userCredentials.roleId,
          action: 1,
          data: changedData,
          collection: 'fieldviews',
          // "viewMapId": "00000001",
          // query: [['_id', 'in', [this.child[key].fieldviews_id]]],
        };

        this.backendService.updateAPI(fieldViewData).subscribe(
          (fieldViewResult: any) => {
            //console.log('!! response from updateAPI', fieldViewResult);
            let apiResponse = returnAPIStatus(fieldViewResult.data);
            if (apiResponse.success) {
              // if (!this.dialogFieldDropped) {
              this.snackBar.openFromComponent(
                ToasterComponent,
                showAPIStatus(
                  fieldViewResult.data || [{ isSuccess: true }],
                  fieldViewResult.message,
                  'update',
                ),
              );
              // }
              console.log(
                'Accordion change due to reorder',
                structuredClone(this.accordionChangeDueToReorder),
                this.element._id,
              );
              //on sucess, update policy based on action
              // if (!this.accordionChangeDueToReorder) {
              //   this.accordionChangeDueToReorder = false;
              //   console.log(
              //     'Accordion change due to reorder',
              //     structuredClone(this.accordionChangeDueToReorder),
              //     this.element._id,
              //   );
              //   this.commonService.setUpdateDataInPolicyListener({
              //     type: 'reorder',
              //     data: {
              //       update: fieldViewResult.data,
              //     },
              //     source: 'accordion'
              //   });
              //   this.commonService.setMagicModeLoaderListener(false);
              // } else
              if (this.accordionChangeDueToDelete) {
                console.log(
                  'Accordion change due to delete',
                  this.accordionChangeDueToDelete,
                  this.element._id,
                );
                // this.totalChangeEventsAfterAccordionDelete--;
                // if (this.totalChangeEventsAfterAccordionDelete == 0) {
                this.accordionChangeDueToDelete = false;

                if (this.element._id) {
                  this.commonService.setUpdateDataInPolicyListener({
                    type: 'delete',
                    data: {
                      viewMap: this.updatedViewMap,
                      fieldViews: fieldViewResult.data,
                    },
                  });
                  this.commonService.setMagicModeLoaderListener(false);

                  //   }
                  // }
                }
              } else if (this.accordionChangeDueToCreate) {
                this.accordionChangeDueToCreate = false;
                this.commonService.setUpdateDataInPolicyListener({
                  type: 'create',
                  data: {
                    // viewMap: this.updatedViewMap,
                    fieldViews: this.createdFieldView,
                    viewMap: this.updatedViewMap,
                    // fieldViews: this.createdFieldView,
                    field: this.createdField,
                    update: fieldViewResult.data || [],
                  },
                });
                this.commonService.setMagicModeLoaderListener(false);
              } else {
                this.accordionChangeDueToReorder = false;
                console.log(
                  'Accordion change due to reorder',
                  structuredClone(this.accordionChangeDueToReorder),
                  this.element._id,
                );
                this.commonService.setUpdateDataInPolicyListener({
                  type: 'reorder',
                  data: {
                    update: fieldViewResult.data,
                  },
                  source: 'accordion',
                });
                this.commonService.setMagicModeLoaderListener(false);
              }
              console.log('field updated', fieldViewResult);
              // this.commonService.setMagicModeLoaderListener(false);
            } else {
              this.commonService.setMagicModeLoaderListener(false);
              this.snackBar.openFromComponent(
                ToasterComponent,
                showAPIStatus(
                  [],
                  fieldViewData.data[apiResponse.failedIndex || 0].message,
                  'Update',
                ),
              );
            }
          },
          (error: any) => {
            this.commonService.setMagicModeLoaderListener(false);

            // if (!this.dialogFieldDropped) {
            this.snackBar.openFromComponent(
              ToasterComponent,
              showAPIStatus([], error.error.message),
            );
            // }
          },
        );
      } else if (this.accordionChangeDueToCreate) {
        this.accordionChangeDueToCreate = false;
        this.commonService.setUpdateDataInPolicyListener({
          type: 'create',
          data: {
            // viewMap: this.updatedViewMap,
            fieldViews: this.createdFieldView,
            viewMap: this.updatedViewMap,
            // fieldViews: this.createdFieldView,
            field: this.createdField,
            update: [],
          },
        });
        this.commonService.setMagicModeLoaderListener(false);
      }

      // return
      // changedKeys.forEach((key: string) => {
      //   console.log('Accordion changed event ', key);
      //   console.log('Accordion change event gridster ', this.gridsterPolicy);
      //   if (this.child[key] !== undefined) {
      //     changedItem[key] = allGridItems[key];
      //     let fields: FieldInterface = {};
      //     let fieldViews: FieldInterface = {};
      //     let extra = {};
      //     getBifurcatedDataFromField(
      //       flattenObj(this.child[key]),
      //       fields,
      //       fieldViews,
      //       extra,
      //     );
      //     fieldViews = unflattenObject(fieldViews);

      //     if (fieldViews['1240'].layout !== undefined) {
      //       fieldViews['1240'].layout.x = changedItem[key].x;
      //       fieldViews['1240'].layout.y = changedItem[key].y;
      //       fieldViews['1240'].layout.rows = changedItem[key].h;
      //       fieldViews['1240'].layout.cols = changedItem[key].w;
      //     }
      //     console.log('Gridster polic key ', this.child[key]);
      //     if (this.child[key].fieldviews_id != undefined) {
      //       const userCredentials = this.commonService.getUserCredentials();
      //       const fieldViewData = {
      //         orgs_id: userCredentials.orgId,
      //         // departments_id: '00000001',
      //         users_id: userCredentials.userId,
      //         roles_id: userCredentials.roleId,
      //         data: [{ view: { ...fieldViews } ,_id:this.child[key].fieldviews_id}],
      //         action: 1,
      //         collection: 'fieldviews',
      //         // "viewMapId": "00000001",
      //         // query: [['_id', 'in', [this.child[key].fieldviews_id]]],
      //       };
      //       // this.commonService.setMagicModeLoaderListener(true);
      //       this.backendService.updateAPI(fieldViewData).subscribe(
      //         (fieldViewResult: any) => {
      //           console.log('!! response from updateAPI', fieldViewResult);
      //           this.snackBar.openFromComponent(
      //             ToasterComponent,
      //             showAPIStatus(
      //               fieldViewResult.data || [{ isSuccess: true }],
      //               fieldViewResult.message,
      //               'Update',
      //             ),
      //           );
      //           if (this.accordionChangeDueToDelete) {
      //             this.totalChangeEventsAfterAccordionDelete--;
      //             if (this.totalChangeEventsAfterAccordionDelete == 0) {
      //               this.accordionChangeDueToDelete = false;
      //               if (this.element._id) {
      //                 this.commonService.setHandleAccordionDelete(
      //                   this.element._id,
      //                 );
      //                 this.commonService.setMagicModeLoaderListener(false);
      //                 console.log('Change form now');
      //               }
      //             }
      //           }
      //           console.log('field updated', fieldViewResult);
      //         },
      //         (error: any) => {
      //           console.log('!! error from updateAPI', error);
      //           this.commonService.setMagicModeLoaderListener(false);
      //           this.snackBar.openFromComponent(
      //             ToasterComponent,
      //             showAPIStatus([], error.error.message, 'Update'),
      //           );
      //           console.log('error while updating', error);
      //         },
      //       );
      //     }
      //     console.log('This is the changed fieldview', fieldViews);
      //   }
      // });
    }
  }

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
      collection: 'fieldviews',
      action: 1,
    };
    if (field.fType == 12) {
      data.data[0].view = {
        ...data.data[0].view,
        cta: {
          click: {
            type: 1,
            detail: {
              url: '',
              view: 'list',
              data: {
                params: {
                  collection: field.key,
                },
              },
            },
          },
        },
      };
    }
    this.backendService.write(data).subscribe(
      (result: any) => {
        console.log('!! response from write', result);
        let viewMapObj: any = {
          key: fieldKey,
          fieldviews_id: result.data[0].data._id,
        };
        this.createdFieldView = [];
        for (let field of result.data) {
          this.createdFieldView.push(field);
        }
        this.droppedElement = {
          x: result.data[0].data.view['1240'].layout.x,
          y: result.data[0].data.view['1240'].layout.y,
          w: result.data[0].data.view['1240'].layout.cols,
          h: result.data[0].data.view['1240'].layout.rows,
          id: result.data[0].data.fields_id,
        };

        this.insertInViewMap(viewMapObj, field, result.data[0].data);
        this.snackBar.openFromComponent(
          ToasterComponent,
          showAPIStatus(
            result.data || [{ isSuccess: true }],
            result.message,
            'Create',
          ),
        );
      },
      (error) => {
        console.log('!! error from write', error);
        this.commonService.setMagicModeLoaderListener(false);
        this.snackBar.openFromComponent(
          ToasterComponent,
          showAPIStatus([], error.error.message, 'Create'),
        );
      },
    );
  }
  insertInViewMap(
    obj: any,
    field: FieldInterface,
    fieldView: FieldInterface,
    action: string = 'create',
    multiObj?: any,
  ) {
    let id: string = field._id || '';
    console.log(
      'VIEWMAPPPP',
      this.viewMap,
      this.gridKey,
      this.gridFieldKey,
      obj,
      id,
      multiObj,
    );
    if (id !== '' && isNotPresent(multiObj)) {
      if (this.gridKey == 'header') {
        this.viewMap.header[id] = obj;
      } else if (this.gridKey == 'body') {
        this.viewMap.body[id] = obj;
      } else if (this.gridKey == 'footer') {
        this.viewMap.footer[id] = obj;
      }
    }
    console.log(
      '$structuec clone',
      structuredClone(this.viewMap.body[this.element['_id'] as string]),
    );
    if (multiObj) {
      multiObj.fieldviews.forEach((fV: any) => {
        const field = multiObj.fields.find((fieldSingle: any) => {
          return fieldSingle.data._id == fV.data.fields_id;
        });
        const viewMapObj = {
          key: field.data.key,
          fieldviews_id: fV.data._id,
        };
        console.log('MUTLIONJ ', fV, field, viewMapObj);
        (this.viewMap.body[this.element['_id'] as string] as any).childs[
          field.data._id
        ] = viewMapObj as any;
      });
    }
    console.log(
      '$structuec clone',
      structuredClone(this.viewMap.body[this.element['_id'] as string]),
    );
    if (isNotPresent(multiObj))
      insertIntoViewMap(this.viewMap['body'], this.gridFieldKey, obj, id);

    //handle a case in if where the obj goes inside child
    // const data = {
    //   _id: '00000001',
    //   view: this.viewMap,
    // };

    console.log('View Map ID ', this.viewMapId);
    const userCredentials = this.commonService.getUserCredentials();
    const data = {
      orgs_id: userCredentials.orgId,
      // departments_id: '00000001',
      users_id: userCredentials.userId,
      roles_id: userCredentials.roleId,
      action: 1,
      data: [
        {
          view: this.viewMap,
          _id: this.viewMapId.substring(0, 8),
        },
      ],
      collection: 'viewmaps',
      // "viewMapId": "00000001",
      // query: [['_id', 'in', [this.viewMapId.substring(0, 8)]]],
      // query: `_id in '${this.viewMapId.substring(0, 8)}'`,
    };
    let newField = { ...field, ...fieldView.view };
    newField = insertFieldViewsIntoScreenSize(newField);
    // ! SEVERE SCREEN SIZE HARDCODE
    // if (isNotPresent(newField['1240']?.visible)) {
    //   newField['1240'].visible = {
    //     isVisible: true,
    //   };
    // }
    // return;
    this.backendService.updateAPI(data).subscribe(
      (result: any) => {
        let apiResponse = returnAPIStatus(result.data);
        if (apiResponse.success) {
          this.updatedViewMap = result.data[0].data;

          console.log('!! response from updateAPI', result);
          this.commonService.setViewDetails(result.data.view, result.data._id);
          console.log('Gridster Policy after update ', this.gridsterPolicy);
          console.log('Element after update ', this.element);
          // this.tempGridsterPolicy = structuredClone(this.gridsterPolicy);
          // let floatingWindow = structuredClone(newField);
          // floatingWindow['fieldviews_id'] = fieldView._id;
          // window.dispatchEvent(new Event('resize'));
          // this.gridsterPolicy[this.element._id as string].childs = {
          //   ...this.gridsterPolicy[this.element._id as string].childs,
          //   [newField._id as string]: newField,
          // };
          // this.gridsterPolicy[this.element._id as string]['1240'].childs = {
          //   ...this.gridsterPolicy[this.element._id as string]['1240'].childs,
          //   [newField._id as string]: newField,
          // };
          // this.commonService.handleSelect({
          //   field: floatingWindow,
          //   action: action, // can be existingField
          // });
          // this.commonService.setHandleAccordionDrop(this.element._id || '');
          // this.commonService.changePage(0);
          this.commonService.setMagicModeLoaderListener(false);
          this.setGridStackOptions();
          console.log(
            '  CHECKING FLAGS',
            structuredClone(this.accordionChangeDueToIncorrectDrop),
            ' modelWidgetDropped ',
            structuredClone(this.modelWidgetDropped),
            structuredClone(this.accordionChangeDueToCreate),
          );
          if (
            (!this.accordionChangeDueToIncorrectDrop &&
              this.modelWidgetDropped &&
              (this.accordionChangeDueToReorder ||
                this.accordionChangeDueToDelete)) ||
            (Object.keys(this.changedItems).length !== 0 &&
              (this.accordionChangeDueToReorder ||
                this.accordionChangeDueToDelete ||
                this.accordionChangeDueToCreate))
          ) {
            this.modelWidgetDropped = false;
            this.accordionChanged(this.changedItems);
          }
          // else {
          else if (this.accordionChangeDueToCreate) {
            this.accordionChangeDueToCreate = false;
            this.commonService.setUpdateDataInPolicyListener({
              type: 'create',
              data: {
                fieldViews: this.createdFieldView || [],
                viewMap: this.updatedViewMap,
                field: this.createdField || [],
                update: [],
              },
            });
            this.commonService.setMagicModeLoaderListener(false);
          } else {
            // console.log("")
            this.commonService.setUpdateDataInPolicyListener({
              type: 'interchange',
              data: {
                fieldViews: this.createdFieldView || [],
                viewMap: this.updatedViewMap,
                field: this.createdField || [],
                update: [],
              },
            });
            this.commonService.setMagicModeLoaderListener(false);
          }
          this.snackBar.openFromComponent(
            ToasterComponent,
            showAPIStatus(
              result.data || [{ isSuccess: true }],
              result.message,
              'Update',
            ),
          );
        } else {
          this.commonService.setMagicModeLoaderListener(false);
          this.snackBar.openFromComponent(
            ToasterComponent,
            showAPIStatus(
              [],
              result.data[apiResponse.failedIndex || 0].message,
              'Update',
            ),
          );
        }
      },
      (error) => {
        console.log('!! error from updateAPI', error);
        this.commonService.setMagicModeLoaderListener(false);
        this.snackBar.openFromComponent(
          ToasterComponent,
          showAPIStatus([], error.error.message, 'Update'),
        );
      },
    );

    // ! ---------------------------
  }
  selectItem(item: string, event: any) {
    event.stopPropagation();
    console.log('Select triggered inside accordion');

    if (this.magicModeEnabled) {
      if (item !== undefined)
        this.commonService.setSelectedElement({
          key: item,
          grid: GRID_TYPES[7],
          gridKey: this.gridKey,
        });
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
    this.commonService.setMagicModeLoaderListener(true);
    this.backendService.write(data).subscribe(
      (result: any) => {
        console.log('!! response from write', result);
        this.createFieldViews(fieldViews, result.data[0].data);
        this.snackBar.openFromComponent(
          ToasterComponent,
          showAPIStatus(
            result.data || [{ isSuccess: true }],
            result.message,
            'Create',
          ),
        );
      },
      (error) => {
        console.log('!! error from write', error);
        this.commonService.setMagicModeLoaderListener(false);
        this.snackBar.openFromComponent(
          ToasterComponent,
          showAPIStatus([], error.error.message, 'Create'),
        );
      },
    );
  }
  onEmptyCell(item: any, itemComponent: any, id: string) {
    const keysInPolicy = Object.keys(
      structuredClone(this.gridsterPolicy) || {},
    );

    let action = item['action'];

    console.log('existing fieldview to be created ', itemComponent, item, id);
    if (action === 'create' && item.data !== undefined) {
      // droppedElement = droppedElement['1240'];
      let fieldViews = item.data[1];
      let fields = item.data[0];
      if (id != '15') {
        // !SCREEN SIZE HARDCODED
        fieldViews['1240']['layout'].x = itemComponent.x;
        fieldViews['1240']['layout'].y = itemComponent.y;
        fieldViews['1240']['layout'].cols = itemComponent.cols;
        fieldViews['1240']['layout'].rows = itemComponent.rows;
        fieldViews['1240']['isVisible'] = true;
        fieldViews['1240']['visibility'] =
          VISIBILITY_ENUM['LABEL_WITH_COLON_AND_VALUE'];
      }
      console.log(item, id, 'thisisitemman');
      if (id == '12') {
        this.openNavDialog(fields, fieldViews, id);
      } else if (id == '5' || id == '16' || id == '15') {
        fields['1240'].layout = itemComponent;
        this.openDialog(fields, fieldViews, item.action);
      } else {
        this.createFields(fields, fieldViews);
      }
    } else if (
      action === 'existingField' &&
      (!keysInPolicy.includes(item._id) || isNotPresent(item._id))
    ) {
      if (item['layout'] == undefined) {
        item = { ...item, layout: {} };
      }
      item['layout'].x = itemComponent.x;
      item['layout'].y = itemComponent.y;
      item['layout'].cols = itemComponent.cols;
      item['layout'].rows = itemComponent.rows;
      item['visibility'] = VISIBILITY_ENUM['LABEL_WITH_COLON_AND_VALUE'];

      this.createExistingFieldViews(itemComponent, item);
    } else {
      this.throwError('Cannot add same field twice');
    }
  }
  throwError(message: string) {
    this.snackBar.openFromComponent(
      ToasterComponent,
      showAPIStatus([], message),
    );
  }
  ctaFunctionCaller(element: FieldInterface) {
    if (element.cta) {
      if (element.cta['click'].detail?.url) {
        const functionName: string = element.cta['click'].detail?.url;

        switch (functionName) {
          case 'addExistingField':
            this.addExistingField(element);
            break;
        }
      }
    }
  }
  addExistingField(element: any) {
    let cta = element.cta;
    let gridKey = cta?.click?.detail?.gridKey;
    let layout = cta?.click?.detail?.layout;
    console.log('$addExistinf  ', element);
    if (gridKey == this.gridKey) {
      let data = cta?.click?.detail?.data;
      let item = {
        name: data.name,
        action: 'existingField',
        key: data.key,
        _id: data._id,
        field_id: data._id,
        'relation.source': data?.['relation.source']?.['key'],
      };
      console.log('data in relation source', data);
      // let fields: any = {};
      const keys = [];
      let fields = this.commonService.getNavbarFieldsData();
      for (let field of data) {
        // fields[field.key] = 1;
        keys.push(field.key);
      }
      // fields['_id'] = 1;
      // fields['name'] = 1;
      // fields['query'] = `key in ['${keys.join(',')}']`;
      // let r;
      // const userCredentials = this.commonService.getUserCredentials();
      //
      // let readData = {
      // orgs_id: userCredentials.orgId,
      // users_id: userCredentials.userId,
      // roles_id: userCredentials.roleId,
      // fields: fields,
      // fieldViews: [],
      // collection: 'fields',
      // };

      //read api to insert in policy
      // this.backendService.readv4(readData).subscribe(
      //   (result: any) => {
      this.createdField = [];
      for (let field of fields) {
        if (keys.includes(field.key))
          this.createdField.push({
            data: field,
          });
      }
      this.accordionChangeDueToCreate = true;
      this.onEmptyCell(item, layout, '15'); //!UNCOMMENT
      //   },
      //   (error) => {
      //     console.log('!! error from read');
      //     this.commonService.setMagicModeLoaderListener(false);
      //   }
      // );

      // this.onEmptyCellTable(item, layout);
      // this.fieldDropped = true;
    }
  }
  // createExistingFieldViews(itemComponent: any, item: any) {
  //   let fieldId: string = item.key;
  //   let fieldKey: string = item.field_key;

  //   //! CAN BE OPTIMIZED
  //   let fieldViews: FieldInterface = {
  //     valRepresentation: 0,
  //     name: item.name,
  //     '1240': {
  //       valRepresentation: 0,

  //       layout: item.layout,
  //       theme: {
  //         // 'font-size': '12px !important',
  //         'font-weight': '400',
  //       },
  //       isVisible: true,
  //     },
  //   };

  //   const userCredentials = this.commonService.getUserCredentials();
  //   const data = {
  //     orgs_id: userCredentials.orgId,
  //     // departments_id: '00000002',
  //     users_id: userCredentials.userId,
  //     roles_id: userCredentials.roleId,
  //     data: [
  //       {
  //         name: fieldId,
  //         fields_id: item._id,
  //         view: fieldViews,
  //       },
  //     ],
  //     action: 1,
  //     collection: 'fieldviews',
  //   };

  //   this.backendService.write(data).subscribe(
  //     (result: any) => {
  //       console.log('!! response from write', result, item);
  //       let fieldviews_id = result.savedData._id;
  //       let viewMapObj: any = {
  //         key: item.key,
  //         fieldviews_id: result.savedData._id,
  //       };

  //       let fieldObj = {
  //         _id: item.field_id,
  //         field_id: item.field_id,
  //       };

  //       this.droppedElement = {
  //         x: result.data[0].data.view['1240'].layout.x,
  //         y: result.data[0].data.view['1240'].layout.y,
  //         w: result.data[0].data.view['1240'].layout.cols,
  //         h: result.data[0].data.view['1240'].layout.rows,
  //         id: result.data[0].data.fields_id,
  //       };

  //       this.insertInViewMap(
  //         viewMapObj,
  //         fieldObj,
  //         result.savedData,
  //         'existingField'
  //       );
  //       this.snackBar.openFromComponent(
  //         ToasterComponent,
  //         showAPIStatus(
  //           result.data || [{ isSuccess: true }],
  //           result.message,
  //           'Create'
  //         )
  //       );
  //     },
  //     (error) => {
  //       console.log('!! error from write', error);
  //       this.snackBar.openFromComponent(
  //         ToasterComponent,
  //         showAPIStatus([], error.error.message, 'Create')
  //       );
  //     }
  //   );
  // }
  createExistingFieldViews(itemComponent: any, item: any) {
    let fieldId: string = item._id;
    let fieldKey: string = item.key;
    let navbarFields = this.commonService.getNavbarFields();
    let id: any;
    for (const obj in navbarFields) {
      if (item?.['relation.source'] == obj) {
        id = navbarFields[obj];
      }
    }
    console.log(
      'logging navbarfields',
      item,
      id,
      navbarFields,
      this.createdField,
    );
    let fieldViews: any = [];
    this.createdField.forEach((field: any) => {
      const view = {
        valRepresentation: 3,
        name: field.data.name,
        // canEdit: item['1240'].canEdit,
        '1240': {
          fIcon: 'devices',
          visibility: VISIBILITY_ENUM['LABEL_WITH_COLON_AND_VALUE'],
          layout: structuredClone(item.layout || item['1240'].layout),
          theme: {
            // 'font-size': '12px !important',
            'font-weight': '400',
          },
          isVisible: true,
        },
        cta: {
          click: {
            type: 1,
            detail: {
              url: '',
              view: 'list',
              data: {
                params: {
                  collection: {
                    key: field.data?.relation?.source,
                    _id: field.data._id,
                  },
                },
              },
            },
          },
        },
      };
      console.log('$EXISTING FIELVIEW ', view, field.data);
      view[1240].layout.y += 1;
      view[1240].isVisible = true;
      fieldViews.push({
        name: field.data.name,
        fields_id: field.data._id,
        view: view,
      });
    });
    //! CAN BE OPTIMIZED
    // let fieldViews: FieldInterface = {
    //   valRepresentation: this.gridKey == 'navBarBody' ? 3 : 31,
    //   name: item['1240'].name,
    //   // canEdit: item['1240'].canEdit,
    //   '1240': {
    //     fIcon: this.gridKey == 'navBarBody' ? 'devices' : '',
    //     visibility: VISIBILITY_ENUM['LABEL_WITH_COLON_AND_VALUE'],
    //     layout: item['1240'].layout,
    //     theme: {
    //       // 'font-size': '12px !important',
    //       'font-weight': '400',
    //     },
    //     isVisible: true,
    //   },
    //   cta: {
    //     click: {
    //       type: 1,
    //       detail: {
    //         url: '',
    //         view: 'list',
    //         data: {
    //           params: {
    //             collection: {
    //               key: item?.['relation.source'],
    //               _id: id,
    //             },
    //           },
    //         },
    //       },
    //     },
    //   },
    // };
    // return;
    const userCredentials = this.commonService.getUserCredentials();
    const data = {
      orgs_id: userCredentials.orgId,
      // departments_id: '00000001',
      users_id: userCredentials.userId,
      roles_id: userCredentials.roleId,
      data: fieldViews,
      action: 1,
      collection: 'fieldviews',
    };

    this.droppedFieldView = {};
    this.droppedFieldView = fieldViews;
    this.commonService.setMagicModeLoaderListener(true);

    this.backendService.write(data).subscribe(
      (result: any) => {
        let apiResponse = returnAPIStatus(result.data);
        if (apiResponse.success) {
          let fieldviews_id = result.data[0].data._id;
          let viewMapObj: any = {
            key: fieldKey,
            fieldviews_id: result.data[0].data._id,
          };

          let fieldObj = {
            _id: fieldId,
          };

          this.droppedElement = {
            x: result.data[0].data.view['1240'].layout.x,
            y: result.data[0].data.view['1240'].layout.y,
            w: result.data[0].data.view['1240'].layout.cols,
            h: result.data[0].data.view['1240'].layout.rows,
            id: result.data[0].data.fields_id,
          };
          this.createdFieldView = result.data;
          this.insertInViewMap(viewMapObj, fieldObj, result.data[0].data, '', {
            fields: this.createdField,
            fieldviews: this.createdFieldView,
          });
          this.snackBar.openFromComponent(
            ToasterComponent,
            showAPIStatus(
              result.data || [{ isSuccess: true }],
              result.message || result.body.message,
              'write',
            ),
          );
        } else {
          this.snackBar.openFromComponent(
            ToasterComponent,
            showAPIStatus(
              [],
              result.data[apiResponse.failedIndex || 0].message,
              'Create',
            ),
          );
        }
      },
      (error) => {
        this.snackBar.openFromComponent(
          ToasterComponent,
          showAPIStatus([], error.error.message, 'write'),
        );
      },
    );
  }

  childExists() {
    const flag = !this.child || Object.keys(this.child).length == 0;
    console.log('Child exists', flag);
    return flag;
  }

  openPanel(event: Event) {
    event.stopPropagation();
    let isChildSelected = false;
    for (let ch in this.child) {
      if (this.child[ch]['1240'].selected) isChildSelected = true;
    }
    this.element.fValue = !this.element.fValue;
    // this.element.selected = this.element.fValue
    //   ? this.element.selected
    //     ? true
    //     : true
    //   : isChildSelected
    //     ? true
    //     : false;
    // this.appIcon.selected = this.element.fValue
    //   ? this.element.selected
    //     ? true
    //     : true
    //   : isChildSelected
    //     ? true
    //     : false;
  }

  callCta(item: FieldInterface) {
    console.log('Clicked Item', item);
    if (!isNotPresent(item.cta) && !this.magicModeEnabled) {
      this.commonService.callCta(item);
    }
  }

  expansionPanelOpened() {
    console.log('ExpansionPanelOpened', this.element);
    // this.element.selected = true;
    // setTimeout(() => {
    //   if (!this.magicModeEnabled) this.initializeGrisStack();
    // }, 100);
    if (this.element._id)
      this.commonService.setAccordionOpenEvent(this.element._id, 'open');
  }

  expansionPanelClosed() {
    if (this.accordionInitialzed) {
      console.log('ExpansionPanelClosed', structuredClone(this.element));
      // this.element.selected = false;
      this.element.fValue = false;
      console.log('ExpansionPanelClosed after', structuredClone(this.element));
      if (this.element._id)
        this.commonService.setAccordionOpenEvent(this.element._id, 'close');
    }
  }

  trackByFieldViewId(index: number, item: any): any {
    // Assuming each item has a unique fieldviews_id or key
    return item.value.fieldviews_id || item.key;
  }

  calculateMinRows(policy: any) {
    let minRows = 0;
    let policyKeys = Object.keys(policy);
    for (let field of policyKeys) {
      let fieldLayout = policy[field]['1240'].layout;
      if (policy[field]?.['1240']?.isVisible) {
        minRows += 1;
      }
    }
    console.log('Minimum Rows', minRows);
    return minRows;
  }

  getObjectValues(obj: FieldInterface): any[] {
    // return policy as array
    if (obj != undefined) return Object.values(obj);
    else return [];
  }
}
