import {
  Component,
  Inject,
  OnInit,
  AfterViewInit,
  ViewChild,
  ElementRef,
} from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import {
  DisplayGrid,
  GridType,
  CompactType,
  GridsterConfig,
} from 'angular-gridster2';
import { BackendService } from 'src/app/core/commonServices/backend.service';
import { CommonService } from 'src/app/core/commonServices/common.service';
import { VAL_REPRESENTATION } from 'src/app/utilities/constants/constants';
import { isNotPresent } from 'src/app/utilities/helpers';
import FieldInterface from 'src/app/utilities/interfaces/field.interface';

@Component({
  selector: 'app-popup',
  templateUrl: './popup.component.html',
  styleUrls: ['./popup.component.scss'],
})
export class PopupComponent implements OnInit, AfterViewInit {
  constructor(
    @Inject(MAT_DIALOG_DATA) public elementData: any,
    public dialogRef: MatDialogRef<PopupComponent>,
    private commonService: CommonService,
    private backendService: BackendService
  ) {}
  noOfColumns: number = 30;
  fixedRowHeight: number = 16;
  headerFooterRowHeight: number = 40;

  inputValue = this.elementData.theme;
  currentInputValue = structuredClone(this.inputValue);
  title = this.elementData.key;
  buttonLabel = this.elementData.buttonLabel;
  buttonIcon = this.elementData.buttonIcon;

  @ViewChild('popupContainer') popupContainer!: ElementRef;
  bodyPolicy: { [key: string]: any } = this.elementData.modalPolicy;
  headerPolicy: { [key: string]: any } = {
    layout: {
      x: 0,
      y: 0,
      rows: 20,
      cols: 20,
    },
    theme: {
      color: 'red',
    },
    visible: {
      isVisible: true,
      condition: {
        dependentField: [],
        expr: '',
      },
    },
    valRepresentation: 28,
    fIcon: 'edit theme',
    label: this.title,
    cta: {
      click: {
        type: 1,
        detail: {
          url: '',
          view: '',
          data: {
            params: {
              collection: '',
            },
          },
        },
      },
    },
    visibility: 1,
    canEdit: false,
    key: 'devicesSidebarLink',
    _id: '00000303',
    fieldviews_id: '00001303',
    stroke: false,
    // TEXT2: {
    //   valRepresentation: 0,
    //   visible: {
    //     isVisible: true,
    //   },
    //   layout: {
    //     x: 0,
    //     y: 0,
    //     rows: 1,
    //     cols: 2,
    //   },
    //   label: 'Text',
    //   key: 'Text123',
    //   theme: {
    //     display: 'flex',
    //     'align-items': 'center',
    //     height: '100%',
    //   },
    // },
    // "close": {
    //   valRepresentation: 7,
    //   isVisible: {
    //     '1400': true
    //   },
    //   fValue:'modalcross',
    //   layout:{
    //     x:8,
    //     y:0,
    //     rows:1,
    //     cols:2
    //   },
    //   key: 'close'
    //    }
  };
  footerPolicy: { [key: string]: any } = {
    layout: {
      x: 0,
      y: 4,
      rows: 2,
      cols: 1,
    },
    theme: this.elementData.buttonStyle,
    // theme: {
    //   'background-color': '#282B2E',
    //   color: 'red',
    //   'margin-right': '1rem',
    // },
    visible: {
      isVisible: true,
      condition: {
        dependentField: [],
        expr: '',
      },
    },
    valRepresentation: 2,
    fIcon: this.buttonIcon,
    label: this.buttonLabel,
    cta: {
      click: {
        type: 0,
        detail: {
          url: '',
          view: '',
        },
      },
    },
    visibility: 1,
    canEdit: false,
    key: 'reportsSidebarLink',
    _id: '00000302',
    fieldviews_id: '00001302',
    stroke: false,
  };

  headerAndFooterGridsterOptions: GridsterConfig = {
    gridType: GridType.Fixed,
    compactType: CompactType.None,
    margin: 0,
    outerMargin: true,
    outerMarginTop: null,
    outerMarginRight: null,
    outerMarginBottom: null,
    outerMarginLeft: null,
    useTransformPositioning: true,
    mobileBreakpoint: 2,
    minCols: this.noOfColumns,
    maxCols: this.noOfColumns,
    minRows: 1,
    maxRows: 1,
    maxItemCols: this.noOfColumns,
    minItemCols: 1,
    maxItemRows: 100,
    minItemRows: 1,
    maxItemArea: 50000,
    minItemArea: 1,
    defaultItemCols: 1,
    defaultItemRows: 1,
    fixedRowHeight: this.headerFooterRowHeight,
    fixedColWidth: 10,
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
    displayGrid: DisplayGrid.OnDragAndResize,
    disableWindowResize: false,
    disableWarnings: false,
    scrollToNewItems: false,
  };
  bodyGridsterOptions: GridsterConfig = {
    gridType: GridType.Fixed,
    compactType: CompactType.None,
    margin: 0,
    outerMargin: true,
    outerMarginTop: null,
    outerMarginRight: null,
    outerMarginBottom: null,
    outerMarginLeft: null,
    useTransformPositioning: true,
    mobileBreakpoint: 2,
    minCols: 10,
    maxCols: 10,
    minRows: 1,
    maxRows: 1,
    maxItemCols: 10,
    minItemCols: 1,
    maxItemRows: 100,
    minItemRows: 1,
    maxItemArea: 50000,
    minItemArea: 1,
    defaultItemCols: 1,
    defaultItemRows: 1,
    fixedRowHeight: 8,
    fixedColWidth: 48,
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
  // bodyGridsterOptions: GridsterConfig = {// copied from navbar
  //   gridType: GridType.VerticalFixed,
  //   compactType: CompactType.None,
  //   margin: 0,
  //   outerMargin: true,
  //   outerMarginTop: null,
  //   outerMarginRight: null,
  //   outerMarginBottom: null,
  //   outerMarginLeft: null,
  //   useTransformPositioning: true,
  //   mobileBreakpoint: 2,
  //   minCols: 1,
  //   maxCols: 1,
  //   minRows: 1,
  //   maxRows: 300,
  //   maxItemCols: 1,
  //   minItemCols: 1,
  //   maxItemRows: 100,
  //   minItemRows: 1,
  //   maxItemArea: 500,
  //   minItemArea: 1,
  //   defaultItemCols: 1,
  //   defaultItemRows: 1,
  //   fixedRowHeight: 16,
  //   fixedColWidth: 60,
  //   keepFixedHeightInMobile: false,
  //   keepFixedWidthInMobile: false,
  //   scrollSensitivity: 10,
  //   scrollSpeed: 20,
  //   enableEmptyCellClick: false,
  //   enableEmptyCellContextMenu: true,
  //   enableEmptyCellDrop: false,
  //   enableEmptyCellDrag: false,
  //   emptyCellDragMaxCols: 50,
  //   emptyCellDragMaxRows: 50,
  //   ignoreMarginInRow: false,
  //   draggable: {
  //     enabled: false,
  //   },
  //   resizable: {
  //     enabled: false,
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

  ngOnInit(): void {
    console.log('element data in pop up component', this.headerPolicy);
  }
  ngAfterViewInit(): void {
    setTimeout(() => {
      const screenWidth = this.popupContainer?.nativeElement?.offsetWidth;
      const screenHeight =
        this.popupContainer?.nativeElement?.offsetHeight - 80;
      const columnWidth = screenWidth / this.noOfColumns;
      const noOfRows = screenHeight / this.fixedRowHeight;

      this.setHeaderOptions(columnWidth);
      this.setBodyOptions(noOfRows, columnWidth);
      this.headerPolicy = structuredClone(this.headerPolicy);
      this.bodyPolicy = structuredClone(this.bodyPolicy);
      this.footerPolicy = structuredClone(this.footerPolicy);
    }, 20);
    // if(this.popupContainer.nativeElement&& this.popupContainer.nativeElement.offsetWidth){

    //   }
  }

  setHeaderOptions(colWidth: number) {
    this.headerAndFooterGridsterOptions = {
      gridType: GridType.Fixed,
      compactType: CompactType.None,
      margin: 0,
      outerMargin: true,
      outerMarginTop: null,
      outerMarginRight: null,
      outerMarginBottom: null,
      outerMarginLeft: null,
      useTransformPositioning: true,
      mobileBreakpoint: 2,
      minCols: this.noOfColumns,
      maxCols: this.noOfColumns,
      minRows: 1,
      maxRows: 1,
      maxItemCols: this.noOfColumns,
      minItemCols: 1,
      maxItemRows: 100,
      minItemRows: 1,
      maxItemArea: 50000,
      minItemArea: 1,
      defaultItemCols: 1,
      defaultItemRows: 1,
      fixedRowHeight: this.headerFooterRowHeight,
      fixedColWidth: colWidth,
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
      displayGrid: DisplayGrid.OnDragAndResize,
      disableWindowResize: false,
      disableWarnings: false,
      scrollToNewItems: false,
    };
  }
  setBodyOptions(noOfRows: number, colWidth: number) {
    this.bodyGridsterOptions = {
      gridType: GridType.Fixed,
      compactType: CompactType.None,
      margin: 0,
      outerMargin: true,
      outerMarginTop: null,
      outerMarginRight: null,
      outerMarginBottom: null,
      outerMarginLeft: null,
      useTransformPositioning: true,
      mobileBreakpoint: 2,
      minCols: this.noOfColumns,
      maxCols: this.noOfColumns,
      minRows: noOfRows,
      maxRows: noOfRows,
      maxItemCols: this.noOfColumns,
      minItemCols: 1,
      maxItemRows: 100,
      minItemRows: 1,
      maxItemArea: 50000,
      minItemArea: 1,
      defaultItemCols: 1,
      defaultItemRows: 1,
      fixedRowHeight: this.fixedRowHeight,
      fixedColWidth: colWidth,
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
        enabled: false,
      },
      resizable: {
        enabled: false,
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
  }

  action() {
    console.log('footer policy ..', this.footerPolicy);

    console.log('>>>>>>>>', this.bodyPolicy);

    if (this.elementData.elementType == 6) {
      // save
      let newCode = this.bodyPolicy['00000123'].fValue;
      console.log('updated code', newCode);

      // this.commonService.setCodeUpdate(JSON.stringify(newCode));
      this.commonService.setCodeUpdate(newCode);
    } else if (this.elementData.elementType == 7) {
      // delete
      this.dialogRef.close(this.elementData.type);
      console.log('delete modal opened');
      this.dialogRef.close('delete')

      // const fieldViewToBeDeleted = {
      //   orgs_id: '00000002',
      //   departments_id: '00000001',
      //   users_id: '00000001',
      //   roles_id: '00000011',
      //   collection: 'fields',
      //   query: [
      //     ['_id', 'in', [this.elementData.selectedElement._id]],
      //     // more array can be added
      //   ],
      // };

      // delete fieldviews
      //   this.backendService.delete(fieldViewToBeDeleted).subscribe(
      //     (result) => {
      //       console.log('!! response from delete', result);
      //       this.activeTabIndex = 0;
      //       this.selectTab(this.activeTabIndex, false);
      //       this.commonService.changePage(0);
      //       let removedFieldViewId = false;
      //       this.snackBar.openFromComponent(ToasterComponent, {
      //         duration: 5000,
      //         horizontalPosition: 'start',
      //         verticalPosition: 'bottom',
      //         data: {
      //           isSuccess: true,
      //           title: 'Deleted Successfully',
      //         },
      //       });
      //     },
      //     (error: any) => {
      //       console.log('!! error from delete', error);
      //       this.snackBar.openFromComponent(ToasterComponent, {
      //         duration: 5000,
      //         horizontalPosition: 'start',
      //         verticalPosition: 'bottom',
      //         data: {
      //           isError: true,
      //           title: error.error.message,
      //         },
      //       });
      //     }
      //   );
    }
  }

  close() {
    console.log('close called..');

    this.dialogRef.close();
  }

  callCta(item: FieldInterface) {
    const editMode = this.commonService.getEditMode();
    if (item['cta'] && item?.cta['click']) {
      this.commonService.callCta(item);
    }

    if (!isNotPresent(item.cta) && !editMode) {
      this.commonService.callCta(item);
    }
  }
}
