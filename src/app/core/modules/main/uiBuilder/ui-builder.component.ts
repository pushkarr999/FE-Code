import {
  isNotPresent,
  insertFieldViewsIntoScreenSize,
  getRecursiveFvalue,
  unflattenObject,
  getBifurcatedDataFromField,
  flattenObj,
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
  GRID_TYPES,
  NEW_COMPONENT_DATA,
  NEW_FIELDS_DATA,
  NEW_FILTER_DATA,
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
} from 'gridstack';
import { GridstackComponent } from 'gridstack/dist/angular';

@Component({
  selector: 'app-ui-builder',
  templateUrl: './ui-builder.component.html',
  styleUrls: ['./ui-builder.component.scss'],
})
export class UiBuilderComponent {
  /**
   * This component provides a rule engine that takes merged policy as an input and outputs the UI.
   */

  @Input() gridsterPolicy: { [key: string]: FieldInterface } = {};
  @Input() totalColumns: number = 1;
  @Input() gridKey: string = '';
  @Input() bgColor!: string;
  VAL_REPRESENTATION: EnumInterface = VAL_REPRESENTATION;
  @Input() gridsterOptions!: GridsterConfig;
  @Input() viewMap!: ViewMapInterface;
  @Input() viewMapId!: string;
  @Input() tableData!: { [key: string]: any };
  @Input() magicModeEnabled: boolean = false;
  @Input() inputValue!: any;
  @Input() unitOptions!: GridStackOptions;

  isMagic: boolean = false;
  @ViewChild('gridster') gridsterComponent!: GridsterComponent;
  columnWidth!: number;
  selectedSubscription!: Subscription;
  numberOfCols: number = 60;
  resizeTimeout!: ReturnType<typeof setTimeout>;
  viewId!: number;
  screenSize: string = '1240';
  selectedElement: string = '';
  // containerOptions: GridsterConfig = {
  //   gridType: GridType.VerticalFixed,
  //   compactType: CompactType.CompactLeft,
  //   margin: 32,
  //   outerMargin: true,
  //   outerMarginTop: null,
  //   outerMarginRight: null,
  //   outerMarginBottom: null,
  //   outerMarginLeft: null,
  //   useTransformPositioning: true,
  //   mobileBreakpoint: 200,
  //   minCols: 2,
  //   maxCols: 2,
  //   minRows: 1,
  //   maxRows: 1000,
  //   maxItemCols: 2,
  //   minItemCols: 1,
  //   maxItemRows: 100,
  //   minItemRows: 1,
  //   maxItemArea: 50000,
  //   minItemArea: 1,
  //   defaultItemCols: 1,
  //   defaultItemRows: 1,
  //   fixedRowHeight: 16,
  //   keepFixedHeightInMobile: false,
  //   keepFixedWidthInMobile: false,
  //   scrollSensitivity: 10,
  //   scrollSpeed: 20,
  //   enableEmptyCellClick: false,
  //   enableEmptyCellContextMenu: true,
  //   enableEmptyCellDrop: true,
  //   enableOccupiedCellDrop: true,
  //   enableEmptyCellDrag: false,
  //   emptyCellDragMaxCols: 50,
  //   emptyCellDragMaxRows: 50,
  //   ignoreMarginInRow: false,
  //   draggable: {
  //     enabled: false,
  //   },
  //   resizable: {
  //     enabled: false,
  //     handles: {
  //       s: false,
  //       e: true,
  //       n: false,
  //       w: false,
  //       se: false,
  //       ne: false,
  //       sw: false,
  //       nw: false,
  //     },
  //   },
  //   swap: true,
  //   pushItems: true,
  //   disablePushOnDrag: false,
  //   disablePushOnResize: false,
  //   pushDirections: { north: true, east: true, south: true, west: true },
  //   pushResizeItems: false,
  //   displayGrid: DisplayGrid.Always,
  //   disableWindowResize: false,
  //   disableWarnings: false,
  //   scrollToNewItems: false,
  // };

  constructor(
    private commonService: CommonService,
    private router: Router,
    private backendService: BackendService,
    private snackBar: MatSnackBar,
    private renderer: Renderer2
  ) {}

  field: FieldInterface = {
    key: 'key1',
    label: 'label1',
  };

  breadcrumb!: BreadcrumbInterface[];

  ngOnInit(): void {
    this.setGridStackOptions();
    this.viewId = Math.floor(1000 + Math.random() * 9000);
    const str = localStorage.getItem('breadcrumb');

    if (str != null) {
      this.breadcrumb = JSON.parse(str);
    }
    this.magicModeEnabled=this.commonService.getMagicMode();

    this.commonService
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
          this.gridsterPolicy
        );
        if (
          this.magicModeEnabled &&
          elementKey.grid == GRID_TYPES[0] &&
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
          const element = document.getElementById(elementKey.key + 'ui');
          if (element !== undefined)
            this.renderer.setStyle(element, 'border', '1px solid #326EE9');
        }

        //This condition de-selects the element of different gridKey and select is in another
        if (
          preSelectedElement.key !== '' &&
          preSelectedElement.grid == GRID_TYPES[0] &&
          elementKey.grid !== GRID_TYPES[0] &&
          this.gridsterPolicy[preSelectedElement.key] !== undefined
        ) {
          const element = document.getElementById(
            preSelectedElement.key + 'ui'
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
            preSelectedElement.key + 'ui'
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
            preSelectedElement.key + 'ui'
          );
          this.commonService.handleSelect({
            field: this.gridsterPolicy[elementKey.key],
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

  grid!: GridStack;
  listeningGridEvents: boolean = false;
  rowOptions: GridStackOptions = {
    animate: false,
    handle: '.drag',
    disableDrag: false,
    disableResize: false,
    cellHeight: 16,
    margin: 0,
    float: true,
    minRow: 10,
    acceptWidgets: true,
    draggable: {
      handle: '.drag',
      scroll: true,
    },
    resizable: {
      handles: 'e, se, s, sw, w',
    },
  };

  @ViewChild('gridster', { static: true }) gridsterElement!: ElementRef;

  private initializeGridStack(): void {
    let element = document.getElementById(this.viewMapId);

    console.log('This is the gridstack', element);

    if (element) {
      if (this.grid) {
        this.grid.destroy(false); // Destroy the existing GridStack instance to reinitialize
      }
      console.log('Initialising gridstack', this.totalColumns);

      this.grid = GridStack.init(this.rowOptions, element);
      this.grid.column(this.totalColumns, 'none');
      // this.renderer.setStyle(
      //   element,
      //   'background-size',
      //   `100px 62px, calc(${
      //     100 / (this.grid.getColumn() as number)
      //   }% + 0px) 100px, 20px 20px, 20px 20px`
      // );
      // if (this.magicModeEnabled && !this.listeningGridEvents) {
      this.gridstackEventListeners();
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
    console.log("asdfghjkl", this.magicModeEnabled , this.grid , !this.listeningGridEvents);
    
    if (this.magicModeEnabled && this.grid && !this.listeningGridEvents) {
      this.listeningGridEvents = true;
      // this.grid.setStatic(false);

      // this.grid.opts.disableDrag = false;
      // this.grid.movable('.grid-stack-item', true);

      // this.grid.opts.disableResize = false;
      // this.grid.resizable('.grid-stack-item', true);

      this.grid.on('change', (event: Event, items: GridStackNode[]) => {
        items.forEach((item: any) => {
          console.log('This is change', item);
        });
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
        }
      });

      this.grid.on(
        'dropped',
        (
          event: Event,
          previousWidget: GridStackNode,
          newWidget: GridStackNode
        ) => {
          console.log("...inside ui builder", structuredClone(this.gridsterPolicy), this.gridKey, previousWidget, newWidget);
          
          this.commonService.setWidgetDropped(previousWidget.el);
          let contentElement = previousWidget.el?.querySelector(
            '.grid-stack-content'
          );
          let id: string = contentElement ? contentElement.id : '';
          let dropId = previousWidget.el?.id;

          let data = [];
          if (dropId == 'components') {
            data = NEW_COMPONENT_DATA[id];
          } else if (dropId == 'newFields') {
            data = NEW_FILTER_DATA[id];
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

          if (data.length > 0) this.onEmptyCell(item, itemComponent);
          console.log('Removed widget that was dragged out of grid:', id);
          console.log('Added widget in dropped grid:', previousWidget.el?.id);
        }
      );
    }
  }

  setGridStackOptions() {
    this.rowOptions = {
      handle: '.drag',
      animate: false,
      disableDrag: false,
      disableResize: false,
      cellHeight: 16,
      margin: 0,
      float: false,
      minRow: 10,
      acceptWidgets: true,
      draggable: {
        handle: '.drag',
        scroll: true,
      },
      resizable: {
        handles: 'e, se, s, sw, w',
      },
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
    if (this.grid) {
      this.grid.destroy(false);
    }
  }

  ngOnChanges(changes: SimpleChanges): void {
    console.log(
      'A change has happened',
      changes['gridsterPolicy'],
      this.gridsterElement
    );
    if (changes['gridsterPolicy'] && this.gridsterPolicy) {
      console.log('A change has happened', changes);
      setTimeout(() => {
        this.initializeGridStack();
      }, 900);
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

  selectItem(item: string, event: any) {
    event.stopPropagation();

    if (this.magicModeEnabled) {
      if (item !== undefined)
        this.commonService.setSelectedElement({
          key: item,
          grid: GRID_TYPES[0],
        });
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

  onEmptyCell(item: any, itemComponent: any) {
    console.log('DROPPED item', item, itemComponent);
    let droppedElement = item;
    let action = droppedElement['action'];
    const keysInPolicy = Object.keys(this.gridsterPolicy);

    console.log('Action is', action, droppedElement);
    if (action === 'create' && droppedElement.data !== undefined) {
      // droppedElement = droppedElement['1240'];
      let fieldViews = droppedElement.data[1];
      let fields = droppedElement.data[0];

      // !SCREEN SIZE HARDCODED
      fieldViews['1240']['layout'].x = itemComponent.x;
      fieldViews['1240']['layout'].y = itemComponent.y;

      console.log(
        '...input for creating fields',
        structuredClone(fields),
        structuredClone(fieldViews)
      );

      this.createFields(fields, fieldViews);
    } else if (
      action === 'existingField' &&
      !keysInPolicy.includes(droppedElement['1240'].key)
    ) {
      droppedElement['1240']['layout'].x = itemComponent.x;
      droppedElement['1240']['layout'].y = itemComponent.y;

      this.createExistingFieldViews(itemComponent, droppedElement);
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
        query: [['_id', 'in', [this.gridsterPolicy[item].fieldviews_id]]],
      };

      if (this.gridsterPolicy[item].fieldviews_id != undefined) {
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
          }
        );
      }
    }
  }

  // This creates fields on drag and drop of new fields
  createFields(fields: FieldInterface, fieldViews: FieldInterface) {
    const data = {
      orgs_id: '00000002',
      departments_id: '00000001',
      users_id: '00000001',

      roles_id: '00000001',
      data: fields,
      viewMapId: '00000009',
      source: 'fields',
    };

    this.backendService.write(data).subscribe(
      (result: any) => {
        console.log('!! response from write', result);
        this.snackBar.openFromComponent(ToasterComponent, {
          duration: 5000,
          horizontalPosition: 'start',
          verticalPosition: 'bottom',
          data: {
            isSuccess: true,
            title: result.message,
          },
        });
        this.createFieldViews(fieldViews, result.savedData);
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
      }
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
      canEdit: item['1240'].canEdit,
      '1240': {
        layout: item['1240'].layout,
        theme: {
          'font-size': '12px !important',
          'font-weight': '400',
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
        console.log('search error: ', error);
      }
    );
  }

  // This creates field views on drag and drop of new fields
  createFieldViews(fieldViews: FieldInterface, field: FieldInterface) {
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
        console.log('!! response from write', result);
        let viewMapObj: any = {
          key: fieldKey,
          fieldviews_id: result.savedData._id,
        };

        console.log("before insertInViewMapTemp", structuredClone(this.viewMap), structuredClone(this.viewMapId));

        this.insertInViewMapTemp(
          fieldId,
          fieldKey,
          viewMapObj.fieldviews_id,
          fieldViews,
          field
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
      }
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

    //handle a case in if where the obj goes inside child
    // const data = {
    //   _id: '00000001',
    //   view: this.viewMap,
    // };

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
      query: [['_id', 'in', ['00000009']]],
    };
    this.backendService.updateAPI(data).subscribe(
      (result: any) => {
        console.log('!! response from updateAPI..', result);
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
      }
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
    field: any
  ) {

    console.log("input data for insert in view map temp..", structuredClone(field), structuredClone(fieldViews), structuredClone(fieldviews_id));
    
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
      departments_id: '00000001',
      users_id: '00000001',
      roles_id: '00000001',
      data: {
        view: this.viewMap,
      },
      source: 'viewmaps',
      // "viewMapId": "00000001",
      query: [['_id', 'in', ['00000009']]],
    };

    console.log("after insertInViewMapTemp", structuredClone(this.viewMap), structuredClone(this.viewMapId));
    
    this.backendService.updateAPI(data).subscribe(
      (result: any) => {
          this.commonService.changePage(0);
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
      }
    );

    let newField = {
      ...field,
      ...fieldViews.view,
      fieldviews_id: fieldViews._id,
    };
    console.log("newField..", structuredClone(newField), )
    newField = insertFieldViewsIntoScreenSize(newField);
    console.log('New field in ui builder ', structuredClone(newField), insertFieldViewsIntoScreenSize(newField));
    // ! SEVERE SCREEN SIZE HARDCODE
    if (isNotPresent(newField['1240'].visible)) {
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
    this.commonService.handleSelect({
      field: handleSelectField,
      action: 'create',
    });
  }
}
