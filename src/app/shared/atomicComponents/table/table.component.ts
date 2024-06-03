import {
  flattenObj,
  flattenObject2,
  getBifurcatedDataFromField,
  unflattenObject,
} from './../../../utilities/helpers';
import { AfterViewInit, Component, Input, OnChanges, SimpleChanges } from '@angular/core';
import { MatTableDataSource } from '@angular/material/table';
import {
  CompactType,
  DisplayGrid,
  GridType,
  GridsterConfig,
} from 'angular-gridster2';
import { BackendService } from 'src/app/core/commonServices/backend.service';
import { CommonService } from 'src/app/core/commonServices/common.service';
import { VAL_REPRESENTATION } from 'src/app/utilities/constants/constants';
import EnumInterface from 'src/app/utilities/interfaces/common.interface';
import FieldInterface from 'src/app/utilities/interfaces/field.interface';
import ViewMapInterface from 'src/app/utilities/interfaces/viewMap.interface';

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

  hoverTimeout!: any;
  selectAllCheckBox: boolean = false;
  callResize = false
  lastColumn!: FieldInterface | undefined

  @Input() columnWidth!: number;
  @Input() viewMap!: ViewMapInterface;
  @Input() viewMapId!: string;
  @Input() columnData!: { [key: string]: any };
  @Input() printHeader!: boolean;
  @Input() element!: FieldInterface;
  @Input() columns!: { [key: string]: FieldInterface } | undefined;
  cloneColumns!: { [key: string]: FieldInterface } | undefined;
  resizeTimeout!: ReturnType<typeof setTimeout>;
  @Input() gridsterTableOptions: GridsterConfig = {
    emptyCellDropCallback: (item: any, itemComponent: any) => {
      this.onEmptyCell(item, itemComponent);
    },
    itemChangeCallback: (item: any, itemComponent: any) => {
      this.onColumnChanged(itemComponent.el?.id, item);
    },
    itemResizeCallback: (item: any, itemComponent: any) => {
        // if(!this.magicModeEnabled)
           this.onResizeChanged(item, itemComponent);
    },
    gridType: GridType.Fixed,
    compactType: CompactType.CompactLeft,
    margin: 0,
    outerMargin: true,
    outerMarginTop: null,
    outerMarginRight: null,
    outerMarginBottom: null,
    outerMarginLeft: null,
    useTransformPositioning: true,
    mobileBreakpoint: 200,
    minCols: 30,
    maxCols: 100,
    minRows: 1,
    maxRows: 1,
    maxItemCols: 60,
    minItemCols: 1,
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

  constructor(
    private commonService: CommonService,
    private backendService: BackendService
  ) {}

  ngOnInit() {
    this.cloneColumns = structuredClone(this.columns);
    this.lastColumn = this.columns![Object.keys(this.columns as { [key: string]: FieldInterface })[0]] 
    this.magicModeEnabled = this.commonService.getMagicMode();
    this.setGridsterOptions();

    this.commonService
      .getMagicModeToggle()
      .subscribe((element: { [key: string]: string | boolean }) => {
        if (typeof element['isMagicEnabled'] == 'boolean')
          this.magicModeEnabled = element['isMagicEnabled'];
        console.log('Changes on table', this.magicModeEnabled);
        this.lastColumn = undefined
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
    if (this.columnWidth > 0)
      this.gridsterTableOptions.fixedColWidth = this.columnWidth;
    this.gridsterTableOptions.minCols = this.element.layout?.cols || 60;
    this.gridsterTableOptions.maxCols = 100;
    // console.log("Last column before ", this.lastColumn)
    // this.getLastColumn()
    // console.log("Last column after ", this.lastColumn)
  }
  ngAfterViewInit(): void {
    console.log("Last column before ", this.lastColumn)
    this.getLastColumn()
    console.log("Last column after ", this.lastColumn)
  }

  getLastColumn(){
    for(let col in this.columns){
      if(this.lastColumn){
        if(this.columns[col]["1240"]["layout"]["x"] > this.lastColumn!["1240"]["layout"]["x"]){
          this.lastColumn = this.columns[col]
        }
      }else{
        this.lastColumn = this.columns![Object.keys(this.columns as { [key: string]: FieldInterface })[0]]
      }
    }
  }

  setGridsterOptions() {
    this.gridsterTableOptions = {
      emptyCellDropCallback: (item: any, itemComponent: any) => {
        this.onEmptyCell(item, itemComponent);
      },
      itemChangeCallback: (item: any, itemComponent: any) => {
        this.onColumnChanged(itemComponent.el?.id, item);
      },
      itemResizeCallback: (item: any, itemComponent: any) => {
        console.log("Item component ", itemComponent)
        // console.log("Item resize condition ", this.callResize, " Id ", itemComponent.el?.id == this.lastColumn!["_id"])
        if(this.callResize || (this.lastColumn && itemComponent.el?.id == this.lastColumn["_id"])) this.onResizeChanged(itemComponent.el?.id, itemComponent);
      },
      gridType: GridType.Fixed,
      compactType: CompactType.CompactLeftAndUp,
      margin: 0,
      outerMargin: true,
      outerMarginTop: null,
      outerMarginRight: null,
      outerMarginBottom: null,
      outerMarginLeft: null,
      useTransformPositioning: true,
      mobileBreakpoint: 200,
      minCols: 30,
      maxCols: 100,
      minRows: 1,
      maxRows: 1,
      maxItemCols: 60,
      minItemCols: 1,
      maxItemRows: 100,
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
    this.gridsterTableOptions.fixedColWidth = this.columnWidth;
    this.setGridsterOptions();
    console.log(
      'This is the new table data',
      this.columnData,
      changes,
      this.columnWidth,
      this.element
    );
    let cols = 0;
    if (this.element.childs !== undefined) {
      let childKeys = Object.keys(this.element.childs);
      childKeys.forEach((key: string) => {
        if (this.element.childs !== undefined) {
          let childCols: any = this.element.childs[key].layout?.cols;
          cols += childCols;
        }
      });
    }
    this.childWidth = cols * this.columnWidth;
    if (changes['columnData']) {
      this.dataSource = new MatTableDataSource<any>(this.columnData['data']);
      this.dataType = this.columnData['type'];
    }
  }

  callCta(column: FieldInterface, row: any, index: number) {
    const magicModeEnabled = this.commonService.getMagicMode();
    const editMode = this.commonService.getEditMode();
    console.log('editMode and magicMode', editMode, magicModeEnabled);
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

    let skipCols = 2;
    let x = itemComponent.x;
    let child: FieldInterface = {};

    // This resets the drag when we drop. The elements falls back into their space
    if (this.element.childs !== undefined) {
      let childKeys = Object.keys(this.element.childs);
      childKeys.forEach((key: string) => {
        if (this.element.childs !== undefined) {
          let childCols: any = this.element.childs[key]['1240'].layout?.cols;
          let childX: any = this.element.childs[key]['1240'].layout?.x;

          let colSpan = childCols + childX;
          console.log('Child Found', x, childX, colSpan);
          if (x > childX && x < colSpan) {
            child = this.element.childs[key];
          }
        }
      });
    }

    console.log('Child Found', child);

    //! PUSH ALL PROPERTIES IN FIELD_VIEW
    let apiChild = {
      theme: child['1240'].theme,
      layout: child['1240'].layout,
      valRepresentation: child['1240'].valRepresentation,
    };

    if (child['1240'].layout !== undefined) {
      child['1240'].layout.cols -= skipCols;
    }

    droppedElement['1240']['layout'].x = child['1240'].layout.x - skipCols;
    droppedElement['1240']['layout'].y = 0;
    droppedElement['1240']['layout'].rows = 1;
    droppedElement['1240']['layout'].cols = skipCols;

    const view: FieldInterface = {
      '1240': apiChild,
    };

    if (child['cta'] !== undefined) {
      view['cta'] = child['cta'];
    }

    const updatedFieldView = {
      orgs_id: '00000002',
      departments_id: '00000001',
      users_id: '00000001',
      roles_id: '00000001',
      data: {
        view: view,
      },
      source: 'fieldviews',
      // "viewMapId": "00000001",
      query: [['_id', 'in', [child['_id']]]],
    };

    console.log(
      'Dropped ELement In Table',
      itemComponent,
      droppedElement,
      this.element,
      this.viewMap
    );

    if (droppedElement['action'] == 'existingField')
      this.createFieldViews(itemComponent, droppedElement, updatedFieldView);
    else if (droppedElement['action'] == 'create') {
      droppedElement = droppedElement['1240'];
      let fieldViews = droppedElement.data[1];
      let fields = droppedElement.data[0];

      // !SCREEN SIZE HARDCODED
      fieldViews['1240']['layout'].x = child['1240'].layout.x - skipCols;
      fieldViews['1240']['layout'].y = 0;
      fieldViews['1240']['layout'].rows = 1;
      fieldViews['1240']['layout'].cols = skipCols;

      this.createFields(fields, fieldViews, updatedFieldView);
    }
  }

  //This is for existing fields
  createFieldViews(itemComponent: any, item: any, fieldView: any) {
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

        this.updateViewMap(
          fieldId,
          fieldKey,
          fieldviews_id,
          fieldView,
          fieldViews
        );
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
    fieldView: any,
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
          fieldView,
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
    this.callResize = false
  }

  updateCorrespondingFieldView(
    fieldView: any,
    fieldviews_id: string,
    fieldKey: string,
    fieldViews: any,
    fieldId: string
  ) {
    this.backendService.updateAPI(fieldView).subscribe(
      (result: any) => {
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
        console.log('result of update viewMap', result);
      },
      (err) => {
        console.log('search error: ', err);
      }
    );
  }

  createFields(
    fields: FieldInterface,
    fieldViews: FieldInterface,
    updatedFieldView: FieldInterface
  ) {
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
        this.createNewFieldViews(
          fieldViews,
          result.savedData,
          updatedFieldView
        );
      },
      (err) => {
        console.log('search error: ', err);
      }
    );
  }

  // This creates field views on drag and drop of new fields
  createNewFieldViews(
    fieldViews: FieldInterface,
    field: FieldInterface,
    updatedFieldView: FieldInterface
  ) {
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
        this.updateViewMap(
          fieldId,
          fieldKey,
          result.savedData._id,
          updatedFieldView,
          fieldViews
        );
        // this.insertInViewMap(viewMapObj, field, result.savedData);
      },
      (err) => {
        console.log('search error: ', err);
      }
    );
  }

  hoverFunction(column: FieldInterface, skipCols: number) {
    if (column['_id'] !== undefined && column['1240'].layout !== undefined) {
      console.log('Drag enter called', column, this.element);
      column['1240'].layout.x += skipCols;
      column['1240'].layout = { ...column['1240'].layout };
    }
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
    console.log('Item Resized', element['$item']);
    if (this.magicModeEnabled && this.columns !== undefined) {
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
      console.log('fieldviewsDATA Resized ', fieldViewData);
      this.backendService.updateAPI(fieldViewData).subscribe(
        (fieldViewResult: any) => {
          this.getLastColumn()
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
        this.callResize = true
        this.cloneColumns = structuredClone(this.columns);
        this.getLastColumn()
        console.log('Updated and new copy', this.cloneColumns, this.columns);
      }
    }, 20);
    console.log('Item changed', item, element);
  }

  onDrop() {
    console.log('This is a drop');
  }
}
