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
  VAL_REPRESENTATION,
} from 'src/app/utilities/constants/constants';
import EnumInterface from 'src/app/utilities/interfaces/common.interface';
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
  @Input() gridKey: string = '';
  @Input() bgColor!: string;
  VAL_REPRESENTATION: EnumInterface = VAL_REPRESENTATION;
  @Input() gridsterOptions!: GridsterConfig;
  @Input() viewMap!: ViewMapInterface;
  @Input() viewMapId!: string;
  gridsterActiveOptions!: GridsterConfig;
  @Input() tableData!: { [key: string]: any };
  @Input() magicModeEnabled: boolean = false;
  @Input() inputValue!: any;

  isMagic: boolean = false;
  @ViewChild('gridster') gridsterComponent!: GridsterComponent;
  columnWidth!: number;
  selectedSubscription!: Subscription;
  numberOfCols: number = 60;
  resizeTimeout!: ReturnType<typeof setTimeout>;
  viewId!: number;
  screenSize: string = '1240';
  selectedElement: string = '';
  containerOptions: GridsterConfig = {
    gridType: GridType.VerticalFixed,
    compactType: CompactType.CompactLeft,
    margin: 32,
    outerMargin: true,
    outerMarginTop: null,
    outerMarginRight: null,
    outerMarginBottom: null,
    outerMarginLeft: null,
    useTransformPositioning: true,
    mobileBreakpoint: 200,
    minCols: 2,
    maxCols: 2,
    minRows: 1,
    maxRows: 1000,
    maxItemCols: 2,
    minItemCols: 1,
    maxItemRows: 100,
    minItemRows: 1,
    maxItemArea: 50000,
    minItemArea: 1,
    defaultItemCols: 1,
    defaultItemRows: 1,
    fixedRowHeight: 16,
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
    this.viewId = Math.floor(1000 + Math.random() * 9000);
    const str = localStorage.getItem('breadcrumb');

    if (str != null) {
      this.breadcrumb = JSON.parse(str);
    }

    this.commonService
      .getMagicModeToggle()
      .subscribe((element: { [key: string]: string | boolean }) => {
        if (typeof element['isMagicEnabled'] == 'boolean')
          this.magicModeEnabled = element['isMagicEnabled'];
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

  ngAfterViewInit(): void {
    this.calculateColumnWidth();
  }

  ngOnDestroy() {
    this.selectedSubscription.unsubscribe();
  }

  ngOnChanges(changes: SimpleChanges): void {
    this.setGridsterOptions();
  }

  @HostListener('window:resize', ['$event'])
  onResize(event: Event) {
    clearTimeout(this.resizeTimeout);
    this.resizeTimeout = setTimeout(() => {
      // this.windowWidth = window.innerWidth;
      this.setGridsterOptions();
      this.calculateColumnWidth();
    }, 500);
  }

  setGridsterOptions() {
    this.containerOptions = {
      gridType: GridType.VerticalFixed,
      compactType: CompactType.CompactLeft,
      margin: 32,
      outerMargin: true,
      outerMarginTop: null,
      outerMarginRight: null,
      outerMarginBottom: null,
      outerMarginLeft: null,
      useTransformPositioning: true,
      mobileBreakpoint: 200,
      minCols: 2,
      maxCols: 2,
      minRows: 1,
      maxRows: 1000,
      maxItemCols: 2,
      minItemCols: 1,
      maxItemRows: 100,
      minItemRows: 1,
      maxItemArea: 50000,
      minItemArea: 1,
      defaultItemCols: 1,
      defaultItemRows: 1,
      fixedRowHeight: 16,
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
    this.containerOptions = structuredClone(this.containerOptions);
    this.gridsterActiveOptions = {
      emptyCellDropCallback: (item: any, itemComponent: any) => {
        this.onEmptyCell(item, itemComponent);
      },
      itemChangeCallback: (item: any, itemComponent: any) => {
        this.onPositionChanged(itemComponent.el?.id);
      },
      gridType: this.gridsterOptions.gridType,
      compactType: CompactType.None,
      margin: 0,
      outerMargin: true,
      outerMarginTop: null,
      outerMarginRight: null,
      outerMarginBottom: null,
      outerMarginLeft: null,
      useTransformPositioning: true,
      mobileBreakpoint: this.gridsterOptions.mobileBreakpoint,
      minCols: this.gridsterOptions.minCols,
      maxCols: this.gridsterOptions.maxCols,
      minRows: this.gridsterOptions.minRows,
      maxRows: this.gridsterOptions.maxRows,
      maxItemCols: this.gridsterOptions.maxItemCols,
      minItemCols: this.gridsterOptions.minItemCols,
      maxItemRows: 100,
      minItemRows: 1,
      maxItemArea: 50000,
      minItemArea: 1,
      defaultItemCols: 1,
      defaultItemRows: 1,
      fixedRowHeight: this.gridsterOptions.fixedRowHeight,
      fixedColWidth: this.gridsterOptions.fixedColWidth,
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
        enabled: this.gridsterOptions.draggable?.enabled,
      },
      resizable: {
        enabled: this.gridsterOptions.resizable?.enabled,
      },
      swap: true,
      pushItems: true,
      disablePushOnDrag: false,
      disablePushOnResize: false,
      pushDirections: { north: true, east: true, south: true, west: true },
      pushResizeItems: false,
      displayGrid: DisplayGrid.OnDragAndResize,
      disableWindowResize: false,
      disableWarnings: false,
      scrollToNewItems: false,
    };
  }

  calculateColumnWidth() {
    if (this.gridsterComponent) {
      const gridsterWidth = this.gridsterComponent.el.clientWidth;
      this.columnWidth = gridsterWidth / this.numberOfCols;
      // this.setGridsterOptions();
      if (this.gridKey == 'header') {
        this.commonService.setBreadCrumbMargin(this.columnWidth * 1);
      }
    }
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
    let droppedElement = JSON.parse(
      item.dataTransfer.getData('application/json')
    );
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
      viewMapId: this.viewMapId,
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

        this.insertInViewMap(viewMapObj, field, result.savedData);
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
      query: [['_id', 'in', [this.viewMapId]]],
    };
    this.backendService.updateAPI(data).subscribe(
      (result: any) => {
        console.log('!! response from updateAPI', result);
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
}
