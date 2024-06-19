import { KeyValue, KeyValuePipe } from '@angular/common';
import {
  Component,
  Input,
  OnInit,
  Output,
  EventEmitter,
  ViewChild,
  OnChanges,
  SimpleChanges,
  HostListener,
  Renderer2,
} from '@angular/core';

import {
  AbstractControl,
  FormArray,
  FormBuilder,
  FormControl,
  ValidationErrors,
} from '@angular/forms';
import {
  CompactType,
  DisplayGrid,
  GridType,
  GridsterComponent,
  GridsterConfig,
  GridsterItem,
} from 'angular-gridster2';
import { Subscription } from 'rxjs';
import { BackendService } from 'src/app/core/commonServices/backend.service';
import { CommonService } from 'src/app/core/commonServices/common.service';
import {
  GRID_TYPES,
  VAL_REPRESENTATION,
} from 'src/app/utilities/constants/constants';
import {
  convertArrayToObject,
  flattenObj,
  getBifurcatedDataFromField,
  getPartialEditValue,
  insertFieldViewsIntoScreenSize,
  insertIntoViewMap,
  isNotPresent,
  mergeArrayOfObjects,
  unflattenObject,
} from 'src/app/utilities/helpers';
import FieldInterface from 'src/app/utilities/interfaces/field.interface';
import ViewMapInterface from 'src/app/utilities/interfaces/viewMap.interface';
import { ToasterComponent } from '../toaster/toaster.component';
import { MatSnackBar } from '@angular/material/snack-bar';
import GridTypeInterface from 'src/app/utilities/interfaces/gridType.interface';

@Component({
  selector: 'app-form-builder',
  templateUrl: './form-builder.component.html',
  styleUrls: ['./form-builder.component.scss'],
})
export class FormBuilderComponent implements OnInit, OnChanges {
  @Input() bgColor: string = 'transparent'; // background color of gridster
  @Input() isMagic: boolean = true; // whether magic mode is enabled or not
  @Input() gridKey!: number | string; // what is parent of formBuilder component
  @Input() element!: FieldInterface;
  @Input() viewMap!: ViewMapInterface;
  @Input() viewMapId: string = '00000002';
  @Input() dontHandleSelect: boolean = false;
  @ViewChild('gridsterForm') gridster!: GridsterComponent;
  oldValue: any;

  showHiddenElements: boolean = false;

  VAL_REPRESENTATION = VAL_REPRESENTATION; // ENUM containing all the valRepresentation
  screenSize: number = 1400; // screen size of window
  selectedItem: string = ''; // which item is selected in magic mode while editing
  magicModeEnabled: boolean = false; // whether magic mode is enabled
  @Input() gridsterOptions!: GridsterConfig; // options needed for gridster
  activeGridtserOption!: GridsterConfig;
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

  formTheme: any = {
    key: 'icon123',
    theme: {
      scale: 1,
      width: '16px',
      cursor: 'pointer',
    },
  };

  formSubmit: any = {
    '1240': {
      fValue: 'plus',
      layout: {
        x: 11,
        y: 0,
        rows: 2,
        cols: 1,
      },
      theme: {
        scale: 1,
        width: '16px',
        cursor: 'pointer',
      },
    },
    cta: {
      click: {
        type: 0,
        detail: {
          url: 'formSubmit',
        },
      },
    },
    valRepresentation: 7,
  };

  subscription!: Subscription;
  selectedSubscription!: Subscription;
  @Output() ctaEmitter: EventEmitter<FieldInterface> =
    new EventEmitter<FieldInterface>(); // Output EventEmitter for formBuilder used to emit to parent.
  fieldsFormArray!: FormArray<any>; //

  @Input() gridsterPolicy: { [key: string]: FieldInterface } = {};
  tempGridsterPolicy = this.gridsterPolicy;

  setGridsterOptions() {
    // sets the gridster options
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
        enabled: this.magicModeEnabled && !this.dontHandleSelect,
      },
      resizable: {
        enabled: this.magicModeEnabled && !this.dontHandleSelect,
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
    this.activeGridtserOption = {
      emptyCellDropCallback: (item: any, itemComponent: any) => {
        this.onEmptyCellForm(item, itemComponent);
      },
      itemChangeCallback: (item: any, itemComponent: any) => {
        this.onPositionChanged(itemComponent.el?.id);
      },
      gridType: this.gridsterOptions.gridType,
      compactType: CompactType.CompactLeftAndUp,
      margin: this.gridsterOptions.margin,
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
        enabled: this.magicModeEnabled && !this.dontHandleSelect,
      },
      resizable: {
        enabled: this.magicModeEnabled && !this.dontHandleSelect,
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
      addEmptyRowsCount: 1,
    };
  }

  //---handles resize events to resize gridster of magic mode nav
  resizeTimeout!: ReturnType<typeof setTimeout>;
  @HostListener('window:resize', ['$event'])
  onResize(event: Event) {
    clearTimeout(this.resizeTimeout);
    this.resizeTimeout = setTimeout(() => {
      // this.gridster.$options.api.resize();

      this.setGridsterOptions();
    }, 500);
  }

  getObjectValues(obj: FieldInterface): any[] {
    // return policy as array
    if (obj != undefined) return Object.values(obj);
    else return [];
  }
  onPositionChanged(item: string) {
    if (
      this.magicModeEnabled &&
      !this.dontHandleSelect &&
      this.gridsterPolicy[item] != undefined
    ) {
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
      this.backendService.updateAPI(fieldViewData).subscribe(
        (fieldViewResult: any) => {
          console.log('!! response from updateAPI', fieldViewResult);
        },
        (error: any) => {
          console.log('!! error from updateAPI', error);
        }
      );
    }
  }
  constructor(
    private formBuilder: FormBuilder, // angular form builder used to create form.,
    private commonService: CommonService,
    private backendService: BackendService,
    private snackBar: MatSnackBar,
    private renderer: Renderer2
  ) {}

  ngOnInit(): void {
    this.magicModeEnabled = this.commonService.getMagicMode();
    this.calculate(window.innerWidth);
    this.setGridsterOptions();
    // this.gridsterPolicy=ele
    this.addControls();
    this.commonService
      .getHiddenELementListener()
      .subscribe((state: boolean) => {
        this.showHiddenElements = state;
      });
    this.subscription = this.commonService
      .getCtaListener()
      .subscribe((element: FieldInterface) => {
        if (element.cta) {
          if (element.cta['click']?.type == 0) {
            this.ctaFunctionCaller(element);
          }
        }
      });
    this.commonService
      .getMagicModeToggle()
      .subscribe((element: { [key: string]: string | boolean }) => {
        if (typeof element['isMagicEnabled'] == 'boolean')
          this.magicModeEnabled = element['isMagicEnabled'];
        // this.gridster.$options.api.resize();[]
        // this.setGridsterOptions();
      });
    this['tempGridsterPolicy'] = structuredClone(this.gridsterPolicy);
    this.getMaxY();

    //this emits event for every value change for global save
    this.fieldsFormArray.valueChanges.subscribe((value) => {
      if (this.element.key !== undefined) {
        const newValue = mergeArrayOfObjects(structuredClone(value));
        const oldValue = mergeArrayOfObjects(this.oldValue);
        const returnValue = getPartialEditValue(newValue, oldValue);
        if (Object.keys(returnValue).length > 0)
          this.commonService.pushGlobalSave(returnValue, this.element.key);
      }
    });

    //This listener is for editing field and fieldView of selected element
    this.selectedSubscription = this.commonService
      .getSelectedElement()
      .subscribe((elementKey: GridTypeInterface) => {
        const preSelectedElement = this.commonService.getSelectedElementKey();
        console.log(
          '$Selected Element',
          elementKey,
          preSelectedElement,
          this.gridsterPolicy,
          this.gridsterPolicy[elementKey.key],
          this.element.label
        );

        console.log(
          'SELECTED ELEMENT in this grid ',
          elementKey.grid == GRID_TYPES[1],
          elementKey.grid,
          GRID_TYPES[1],
          this.gridsterPolicy[elementKey.key]
        );
        if (
          this.magicModeEnabled &&
          elementKey.grid == GRID_TYPES[1] &&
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
          const element = document.getElementById(elementKey.key + 'form');
          if (element !== undefined)
            this.renderer.setStyle(element, 'border', '1px solid #326EE9');
        }

        if (
          preSelectedElement.key !== '' &&
          preSelectedElement.grid == GRID_TYPES[1] &&
          elementKey.grid !== GRID_TYPES[1] &&
          this.gridsterPolicy[preSelectedElement.key] !== undefined
        ) {
          const element = document.getElementById(
            preSelectedElement.key + 'form'
          );
          console.log('Inside third if', element);
          if (element !== undefined && element !== null)
            this.renderer.setStyle(element, 'border', 'none');
        }
        // console.log('Before third if', preSelectedElement, this.gridsterPolicy);
        if (
          preSelectedElement.key !== '' &&
          preSelectedElement.grid == GRID_TYPES[1] &&
          preSelectedElement.key !== elementKey.key &&
          this.gridsterPolicy[preSelectedElement.key] !== undefined
        ) {
          const element = document.getElementById(
            preSelectedElement.key + 'form'
          );
          console.log('Inside third if', element);
          if (element !== undefined && element !== null)
            this.renderer.setStyle(element, 'border', 'none');
        }

        //This condition de-selects selected element when selected element if clicked
        if (
          preSelectedElement.grid == GRID_TYPES[1] &&
          preSelectedElement.grid == elementKey.grid &&
          preSelectedElement.key == elementKey.key &&
          this.gridsterPolicy[preSelectedElement.key] !== undefined
        ) {
          const element = document.getElementById(
            preSelectedElement.key + 'form'
          );
          this.commonService.handleSelect({
            field: this.gridsterPolicy[preSelectedElement.key],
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
    this.subscription.unsubscribe();
    this.selectedSubscription.unsubscribe();
    if (this.element !== undefined && this.element.key !== undefined)
      this.commonService.deleteGlobalSave(this.element.key);
  }

  ctaFunctionCaller(element: FieldInterface) {
    if (element.cta) {
      if (element.cta['click'].detail?.url) {
        const functionName: string = element.cta['click'].detail?.url;

        switch (functionName) {
          case 'formSubmit':
            this.onSubmit(element);
            break;
        }
      }
    }
  }
  ngOnChanges(changes: SimpleChanges): void {
    // this.calculate(window.innerWidth);
    this.setGridsterOptions();
    // // this.gridsterPolicy=ele
    this.addControls();
  }
  addControls() {
    // function which adds controls to form.
    this.fieldsFormArray = this.formBuilder.array([]);

    for (const gridKey in this.gridsterPolicy) {
      const item: FieldInterface = this.gridsterPolicy[gridKey];

      const tempFormGroup = this.addFormGroup(item);
      this.fieldsFormArray.push(tempFormGroup);
    }
    this.oldValue = structuredClone(this.fieldsFormArray.value || {});
  }

  childArray: any; //! mostly deprecated
  getChildsArray(
    //! mostly deprecated
    key: any,
    parentIdx: number,
    childIndex: number,
    childKey: any
  ) {
    let childGroup = this.fieldsFormArray.controls[parentIdx].get(key);

    this.childArray = childGroup;

    return childGroup;
  }

  onLayoutChange(item: any, itemComponent: any) {}

  onEmptyCellForm(item: any, itemComponent: any) {
    let droppedElement = JSON.parse(
      item.dataTransfer.getData('application/json')
    );
    console.log('gridsterPolicy on Add ', this.gridsterPolicy, droppedElement);
    const keysInPolicy = Object.keys(this.gridsterPolicy || {});

    let action = droppedElement['action'];

    console.log('existing fieldview to be created ', itemComponent);
    if (action === 'create' && droppedElement.data !== undefined) {
      // droppedElement = droppedElement['1240'];
      let fieldViews = droppedElement.data[1];
      let fields = droppedElement.data[0];

      // !SCREEN SIZE HARDCODED
      fieldViews['1240']['layout'].x = itemComponent.x;
      fieldViews['1240']['layout'].y = itemComponent.y;
      fieldViews['1240']['layout'].cols = 1;
      fieldViews['1240']['layout'].rows = 2;
      fieldViews['1240']['canEdit'] = true;
      this.createFields(fields, fieldViews);
    } else if (
      action === 'existingField' &&
      !keysInPolicy.includes(droppedElement._id)
    ) {
      if (droppedElement['layout'] == undefined) {
        droppedElement = { ...droppedElement, layout: {} };
      }
      droppedElement['layout'].x = 0;
      droppedElement['layout'].y = itemComponent.y;
      droppedElement['layout'].cols = 1;
      droppedElement['layout'].rows = 1;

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
        this.createFieldViews(fieldViews, result.savedData);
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
      }
    );
  }

  // This creates field views on drag and drop of existing fields
  createExistingFieldViews(itemComponent: any, item: any) {
    let fieldId: string = item.key;
    let fieldKey: string = item.field_key;

    //! CAN BE OPTIMIZED
    let fieldViews: FieldInterface = {
      valRepresentation: 0,
      label: item.label,
      '1240': {
        valRepresentation: 0,

        layout: item.layout,
        theme: {
          'font-size': '12px !important',
          'font-weight': '400',
        },
        canEdit: true,
      },
    };

    const data = {
      orgs_id: '00000001',
      departments_id: '00000002',
      users_id: '00000001',
      roles_id: '00000001',
      data: {
        name: fieldId,
        fields_id: item._id,
        view: fieldViews,
      },
      source: 'fieldviews',
    };

    this.backendService.write(data).subscribe(
      (result: any) => {
        console.log('!! response from write', result, item);
        let fieldviews_id = result.savedData._id;
        let viewMapObj: any = {
          key: item.key,
          fieldviews_id: result.savedData._id,
        };

        let fieldObj = {
          _id: item.field_id,
          field_id: item.field_id,
        };

        this.insertInViewMap(
          viewMapObj,
          fieldObj,
          result.savedData,
          'existingField'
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
      }
    );
  }

  // This updates viewMap on drag and drop of new fields
  insertInViewMap(
    obj: any,
    field: FieldInterface,
    fieldView: FieldInterface,
    action: string = 'create'
  ) {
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

    insertIntoViewMap(this.viewMap['body'], this.gridKey, obj, id);

    //handle a case in if where the obj goes inside child
    // const data = {
    //   _id: '00000001',
    //   view: this.viewMap,
    // };

    console.log('View Map ID ', this.viewMapId);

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
    let newField = { ...field, ...fieldView.view };
    newField = insertFieldViewsIntoScreenSize(newField);
    // ! SEVERE SCREEN SIZE HARDCODE
    if (isNotPresent(newField['1240'].visible)) {
      newField['1240'].visible = {
        isVisible: true,
      };
    }
    this.backendService.updateAPI(data).subscribe(
      (result: any) => {
        console.log('!! response from updateAPI', result);
        this.commonService.setViewDetails(result.data.view, result.data._id);
        this.updateForm();
        this.updateFormElement();
        if (this.gridsterPolicy !== undefined) {
          this.gridsterPolicy[id] = newField;
          this.gridsterPolicy = structuredClone(this.gridsterPolicy);
          this.addControls();
        } else {
          this.gridsterPolicy = {};
          this.gridsterPolicy[id] = newField;
          this.gridsterPolicy = structuredClone(this.gridsterPolicy);
          this.addControls();
        }
        console.log('Gridster Policy after update ', this.gridsterPolicy);
        console.log('Element after update ', this.element);
        this.tempGridsterPolicy = structuredClone(this.gridsterPolicy);
        let floatingWindow = structuredClone(newField);
        floatingWindow['fieldviews_id'] = fieldView._id;
        console.log('floatinwdiwnwow fuekd ', floatingWindow, newField);
        window.dispatchEvent(new Event('resize'));

        this.commonService.handleSelect({
          field: floatingWindow,
          action: action, // can be existingField
        });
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
      }
    );

    // ! ---------------------------
  }

  updateForm() {
    for (let gridP in this.gridsterPolicy) {
      if (
        this.gridsterPolicy[gridP]['1240'].layout.y !=
        this.tempGridsterPolicy[gridP]['1240'].layout.y
      ) {
        this.onPositionChanged(gridP);
      }
    }
  }

  updateFormElement() {
    const fieldViewData = {
      orgs_id: '00000002',
      departments_id: '00000001',
      users_id: '00000001',
      roles_id: '00000001',
      data: {
        view: {
          '1240': {
            valRepresentation: this.element['1240'].valRepresentation,
            canEdit: this.element['1240'].canEdit,
            layout: {
              ...this.element['1240'].layout,
              rows: this.element['1240'].layout.rows + 2,
            },
          },
        },
      },
      source: 'fieldviews',
      // "viewMapId": "00000001",
      query: [['_id', 'in', [this.element.fieldviews_id]]],
    };
    this.backendService.updateAPI(fieldViewData).subscribe(
      (fieldViewResult: any) => {
        console.log('!! response from updateAPI form element', fieldViewResult);
        this.element['1240'].layout = {
          ...this.element['1240'].layout,
          rows: this.element['1240'].layout.rows + 2,
        };
      },
      (error: any) => {
        console.log('!! error from updateAPI', error);
      }
    );
  }

  selectItem(item: any, event: any): void {
    // function called when clicked on element in magic mode.
    // Toggle the selected state of the item

    // event.stopPropagation();
    // if (
    //   this.magicModeEnabled &&
    //   !this.dontHandleSelect &&
    //   this.selectedItem == ''
    // ) {
    //   console.log('Selected form', item);
    //   this.commonService.handleSelect({ field: item, action: 'edit' });
    //   const column = document.getElementById(item.key);
    //   this.renderer.setStyle(column, 'border', '1px solid #326EE9');
    //   this.selectedItem = item.key;
    // } else {
    //   const column = document.getElementById(item.key);
    //   this.renderer.setStyle(column, 'border', 'none');
    //   this.selectedItem = '';
    // }
    console.log('Calling Set', item);
    event.stopPropagation();
    if (this.magicModeEnabled) {
      if (item !== undefined)
        this.commonService.setSelectedElement({
          key: item,
          grid: GRID_TYPES[1],
        });
    }
  }

  recursiveSetFkeys(element: any) {
    // recursively sets key to random .
    if (!isNotPresent(element.key)) {
      element['key'] =
        VAL_REPRESENTATION[element.valRepresentation] +
        Math.floor(1000 + Math.random() * 9000);
      element['fId'] =
        VAL_REPRESENTATION[element.valRepresentation] +
        Math.floor(1000 + Math.random() * 9000);
    }
    if (element.hasOwnProperty('childs')) {
      let childs = Object.keys(element.childs);
      childs.forEach((child: any) => {
        this.recursiveSetFkeys(child);
      });
    }
    // if (element.hasOwnProperty('data')) {
    //   let data = Object.keys(element.data);
    //   data.forEach((child: any) => {
    //     this.recursiveSetFkeys(element.data[child]);
    //   });
    // }
  }

  calculate(width: number) {
    //  calculate the screen width.
    // if (width >= TABLET_SCREEN) {
    //   this.screenSize = LAPTOP_SCREEN;
    // } else if (width > MOBILE_SCREEN) {
    //   this.screenSize = TABLET_SCREEN;
    // } else {
    //   this.screenSize = MOBILE_SCREEN;
    // }
  }

  addFormGroup(item: any) {
    //> returns formGroup object to be added to the form.
    let returnGroup: any;
    // item = item['1240'];
    switch (item.valueType) {
      case 0:
        returnGroup = this.formBuilder.group({
          [item.key]: new FormControl(
            { value: item.fValue, disabled: !item?.canEdit },
            [this.booleanValidator]
          ),
        });
        break;
      case 3:
        returnGroup = this.formBuilder.group({
          [item.key]: new FormControl(
            { value: item.fValue, disabled: !item?.canEdit },
            [this.integerValidator]
          ),
        });
        break;
      case 5:
        returnGroup = this.formBuilder.group({
          [item.key]: new FormControl(
            { value: item.fValue, disabled: !item?.canEdit },
            [this.shortTextValidator]
          ),
        });
        break;
      case 6:
        returnGroup = this.formBuilder.group({
          [item.key]: new FormControl(
            { value: item.fValue, disabled: !item?.canEdit },
            [this.longTextValidator]
          ),
        });
        break;
      default:
        returnGroup = this.formBuilder.group({
          [item.key]: new FormControl(
            {
              value: item.fValue,
              disabled: !item?.canEdit,
            },
            []
          ),
        });
        break;
    }
    return returnGroup;
  }

  //> different validators

  shortText(control: AbstractControl): ValidationErrors | null {
    let valid;
    if (
      control.value &&
      control.value.length <= 3 &&
      control.value.length >= 1
    ) {
      valid = true;
    }
    return valid ? null : { customError: 'min 1 and max 3' };
  }

  shortTextValidator(control: AbstractControl): ValidationErrors | null {
    let valid;
    if (
      control.value &&
      control.value.length <= 25 &&
      control.value.length >= 3
    ) {
      valid = true;
    }
    return valid ? null : { customError: 'minimum 3 max 25' };
  }

  booleanValidator(control: AbstractControl): ValidationErrors | null {
    const valid = typeof control.value === 'boolean';
    return valid ? null : { customError: 'Must be either true or false' };
  }
  integerValidator(control: AbstractControl): ValidationErrors | null {
    const numberRegex = /^[0-9]+$/;
    const valid = numberRegex.test(control.value);
    return valid ? null : { customError: 'Should be an integer value' };
  }
  longTextValidator(control: AbstractControl): ValidationErrors | null {
    let valid;
    if (
      control.value &&
      control.value.length >= 2 &&
      control.value.length <= 250
    ) {
      valid = true;
    }
    return valid ? null : { customError: 'minimum 2 max 250' };
  }

  //>  returns the error for the field.

  getErrors(control: any, errorKey: string) {
    return control.controls[errorKey]?.errors?.customError;
  }

  // function called when form is submitted
  onSubmit(item: FieldInterface) {
    item = structuredClone(item);
    const editMode = this.commonService.getEditMode();
    const newValue = mergeArrayOfObjects(
      structuredClone(this.fieldsFormArray.value)
    );
    const oldValue = mergeArrayOfObjects(this.oldValue);
    const returnValue = getPartialEditValue(newValue, oldValue);

    item.fValue = returnValue;

    //! HARDCODE CHANGE AFTERWARDS
    item.cta = {
      click: {
        type: 0,
        detail: {
          url: 'updateAPI',
        },
      },
    };
    if (
      !isNotPresent(item.fValue) &&
      Object.keys(item.fValue).length > 0 &&
      !editMode
    ) {
      this.commonService.callCta(item);
    }
    this.fieldsFormArray.markAllAsTouched();
  }

  changePosition($event: Event, item: FieldInterface) {
    console.log('Form event ', $event);
    console.log('Form item ', structuredClone(item));
    console.log('Form gridster policy ', this.gridsterPolicy);

    for (let gridP in this.tempGridsterPolicy) {
      if (
        this.gridsterPolicy[gridP]['1240'].layout.y >= item['1240'].layout.y
      ) {
        this.gridsterPolicy[gridP]['1240'].layout = {
          ...this.tempGridsterPolicy[gridP]['1240'].layout,
          y: this.tempGridsterPolicy[gridP]['1240'].layout.y + 2,
        };
        console.log('ID ', gridP, ' Gridster policy ', {
          ...this.tempGridsterPolicy[gridP]['1240'].layout,
          y: this.tempGridsterPolicy[gridP]['1240'].layout.y + 2,
        });
      } else if (
        this.gridsterPolicy[gridP]['1240'].layout.y !=
        this.tempGridsterPolicy[gridP]['1240'].layout.y
      ) {
        this.gridsterPolicy[gridP]['1240'].layout =
          this.tempGridsterPolicy[gridP]['1240'].layout;
        console.log(
          'else ID ',
          gridP,
          ' Gridster policy ',
          this.gridsterPolicy[gridP]['1240'].layout
        );
      }
      // else{
      //   this.gridsterPolicy[gridP]["1240"].layout = {...this.gridsterPolicy[gridP]["1240"].layout, y:this.gridsterPolicy[gridP]["1240"].layout.y - 1}
      // }
    }
    console.log('Temp gridster policy ', this.tempGridsterPolicy);
  }

  getMaxY() {
    let y = 0;
    let row = 0;
    for (let gridP in this.gridsterPolicy) {
      if (this.gridsterPolicy[gridP]['1240'].layout.y > y) {
        y = this.gridsterPolicy[gridP]['1240'].layout.y;
        row += this.gridsterPolicy[gridP]['1240'].layout.rows;
      }
    }
    console.log(
      'Element ID ',
      this.element._id,
      'Value of Y ',
      y,
      ' Value of rows ',
      row
    );
  }
}
