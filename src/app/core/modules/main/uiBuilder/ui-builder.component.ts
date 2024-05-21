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
  SimpleChanges,
  ViewChild,
} from '@angular/core';
import { VAL_REPRESENTATION } from 'src/app/utilities/constants/constants';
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
  gridsterActiveOptions!: GridsterConfig;
  @Input() tableData!: { [key: string]: any };
  @Input() magicModeEnabled: boolean = false;

  isMagic: boolean = false;
  @ViewChild('gridster') gridsterComponent!: GridsterComponent;
  columnWidth!: number;
  numberOfCols: number = 60;
  selectedItem!: FieldInterface | null;
  resizeTimeout!: ReturnType<typeof setTimeout>;
  viewId!: number;
  screenSize: string = '1240';
  constructor(
    private commonService: CommonService,
    private router: Router,
    private backendService: BackendService
  ) {
    console.log('isMagic', this.isMagic);
  }

  field: FieldInterface = {
    key: 'key1',
    label: 'label1',
  };
  onResized() {
    window.dispatchEvent(new Event('resize'));
    console.log('// this.adjustNameGap( itemComponent)');
  }

  @HostListener('window:resize', ['$event'])
  windowResized() {
    this.onResized();
  }

  breadcrumb!: BreadcrumbInterface[];

  ngOnInit(): void {
    this.viewId = Math.floor(1000 + Math.random() * 9000);
    const str = localStorage.getItem('breadcrumb');

    console.log('>>>>>', this.gridsterPolicy);

    if (str != null) {
      this.breadcrumb = JSON.parse(str);
    }

    console.log('>>>>>>', this.breadcrumb);

    this.commonService
      .getMagicModeToggle()
      .subscribe((element: { [key: string]: string | boolean }) => {
        if (typeof element['isMagicEnabled'] == 'boolean')
          this.magicModeEnabled = element['isMagicEnabled'];
      });
  }

  ngAfterViewInit(): void {
    this.calculateColumnWidth();
  }

  ngOnChanges(changes: SimpleChanges): void {
    console.log('changes have occurred', changes);
    this.setGridsterOptions();
  }

  @HostListener('window:resize', ['$event'])
  onResize(event: Event) {
    clearTimeout(this.resizeTimeout);
    this.resizeTimeout = setTimeout(() => {
      // this.windowWidth = window.innerWidth;
      this.calculateColumnWidth();
      console.log('window width changed', window.innerWidth);
    }, 500);
  }

  setGridsterOptions() {
    console.log('SETTING GRIDSTER options');
    this.gridsterActiveOptions = {
      emptyCellDropCallback: (item: any, itemComponent: any) => {
        console.log('EMPTY CELL DROP CALLBACK');
        this.onEmptyCell(item, itemComponent);
      },
      itemChangeCallback: (item: any, itemComponent: any) => {
        console.log('ITEM CALLED', item, itemComponent);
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
      console.log('Column Width:', this.columnWidth, this.gridsterPolicy);
    }
  }
  callCta(item: FieldInterface) {
    console.log('Clicked Item', item);
    if (!isNotPresent(item.cta)) {
      this.commonService.callCta(item);
    }
    if (this.magicModeEnabled) {
      this.commonService.handleSelect(item);
    }
  }

  //-----------draggable code experimentation
  onDragStart(event: any, item: FieldInterface) {
    item['action'] = 'create';
    item['gridKey'] = this.gridKey;
    event?.dataTransfer.setData('application/json', JSON.stringify(item));
    event.dataTransfer.dropEffect = 'move';
    console.log('drag started', item);
  }
  //-----------------------------------------

  onEmptyCell(item: any, itemComponent: any) {
    let droppedElement = JSON.parse(
      item.dataTransfer.getData('application/json')
    );
    droppedElement = droppedElement['1240'];
    console.log('Dropped ELement', droppedElement, this.gridKey);
    if (droppedElement.data !== undefined) {
      let fieldViews = droppedElement.data[1];
      let fields = droppedElement.data[0];

      // !SCREEN SIZE HARDCODED
      fieldViews['1240']['layout'].x = itemComponent.x;
      fieldViews['1240']['layout'].y = itemComponent.y;

      // this.createFields(fields, fieldViews);

      // this.gridsterPolicy['header']['ABC'] = fieldViews;
      console.log('Dropped', this.gridKey);
    }
  }
  onPositionChanged(item: string) {
    if (this.magicModeEnabled) {
      console.log('ITEM CHANGE', item);
      console.log('CHANGED ITEM ', this.gridsterPolicy[item]);
      console.log('GRDISTER POLICY SET ', this.gridsterPolicy);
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

      getBifurcatedDataFromField(extra, {}, fieldViews, {});
      console.log(
        'BIFURCATED FIELDS ',
        this.gridsterPolicy[item],
        fields,
        'FIELDVIEWS ',
        fieldViews,
        extra
      );
      const fieldViewData = {
        orgs_id: '00000002',
        departments_id: '00000001',
        users_id: '00000001',
        roles_id: '00000001',
        data: { view: fieldViews },
        source: 'fieldviews',
        // "viewMapId": "00000001",
        query: [['_id', 'in', [this.gridsterPolicy[item].fieldviews_id]]],
      };
      console.log('fieldviewsDATA ', fieldViews);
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

  createFields(fields: FieldInterface, fieldViews: FieldInterface) {
    const data = {
      orgs_id: '00000002',
      departments_id: '00000001',
      users_id: '00000001',
      roles_id: '00000001',
      data: fields,
      viewMapId: '00000001',
      source: 'fields',
    };

    this.backendService.write(data).subscribe(
      (result: any) => {
        console.log('result of fields', result);
        this.createFieldViews(fieldViews, result.savedData);
      },
      (err) => {
        console.log('search error: ', err);
      }
    );
  }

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
        console.log('result of fieldViews', result);
        let viewMapObj: any = {
          key: fieldKey,
          fieldviews_id: result.savedData._id,
        };

        this.insertInViewMap(viewMapObj, field, result.savedData);
      },
      (err) => {
        console.log('search error: ', err);
      }
    );
  }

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
    const data = {
      _id: '00000001',
      view: this.viewMap,
    };
    this.backendService.update(data).subscribe(
      (result: any) => {
        console.log('result of update viewMap', result);
      },
      (err) => {
        console.log('search error: ', err);
      }
    );

    let newField = { ...field, ...fieldView.view };
    newField = insertFieldViewsIntoScreenSize(newField);
    this.gridsterPolicy[id] = newField;
    console.log(
      'Updated Policy',
      this.gridsterPolicy,
      field,
      fieldView,
      newField
    );
  }
}
