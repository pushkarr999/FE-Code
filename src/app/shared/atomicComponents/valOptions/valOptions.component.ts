import {
  Component,
  Inject,
  OnInit,
  AfterViewInit,
  ViewChild,
  ElementRef,
  inject,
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
import { MatSnackBar } from '@angular/material/snack-bar';

import {
  CdkDragDrop,
  CdkDropList,
  CdkDragPreview,
  CdkDrag,
  CdkDragHandle,
  moveItemInArray,
} from '@angular/cdk/drag-drop';
import { ToasterComponent } from '../toaster/toaster.component';
import { Router } from '@angular/router';

@Component({
  selector: 'app-valOptions',
  templateUrl: './valOptions.component.html',
  styleUrls: ['./valOptions.component.scss'],
})
export class ValOptionsComponent implements OnInit, AfterViewInit {
  // elementData: any = {}
  constructor(
    private snackBar: MatSnackBar,
    private router: Router,
    @Inject(MAT_DIALOG_DATA) public elementData: any,
    public dialogRef: MatDialogRef<ValOptionsComponent>,
    private commonService: CommonService,
    private backendService: BackendService,
  ) {}

  labels: { id: number; label: string; key: string; edit: boolean }[] = [
    // { id:1, label: "Option 1", key:"hi", edit: false},
    // { id:2, label: "Option 2", key:"hi", edit: false},
    // { id:3, label: "Option 3", key:"hi", edit: false},
    // { id:4, label: 'Option 4', key: 'key4', edit: false },
    // { id:5, label: 'Option 5', key: 'key5', edit: false },
    // { id:6, label: 'Option 6', key: 'key6', edit: false },
    // { id:7, label: 'Option 7', key: 'key7', edit: false },
    // { id:8, label: 'Option 8', key: 'key8', edit: false },
    // { id:9, label: 'Option 9', key: 'key9', edit: false },
    // { id:10, label: 'Option 10', key: 'key10', edit: false },
    // { id:11, label: 'Option 11', key: 'key11', edit: false },
    // { id:12, label: 'Option 12', key: 'key12', edit: false },
  ];

  valueType: string = 'integer';
  isBodyLoading!: boolean;
  isLoading: Boolean = true;
  @ViewChild('scrollMe') private scrollMe!: ElementRef;
  inputBar: boolean = false;
  label: string = '';
  labelEdit: string = '';
  keyEdit: string = '';
  editMode: boolean = false;
  editCount = 0;
  currentEditLabel: any = [];
  isInvalidInput: boolean = false;
  invalidLabel: boolean = false;
  invalidEditLabel: boolean = false;
  invalidEditKey: boolean = false;
  magicModeEnabled: boolean = false;

  getViewMap(_id: string) {
    return;
  }

  // readonly dialogRef = inject(MatDialogRef<PopupComponent>);
  // readonly data = inject<DialogData>(MAT_DIALOG_DATA);

  onNoClick(): void {
    this.dialogRef.close();
  }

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
    key: 'devices',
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

  ngOnInit(): void {
    console.log('elementdata', this.elementData);
    //get labels from localstorage
    // const storedLabels = localStorage.getItem('labels');
    // if (storedLabels) {
    //   this.labels = JSON.parse(storedLabels);
    // }

    //setTimeout(() => {
    //  this.getViewMap('00000002');
    //}, 2000);
    // this.pageListener = this.commonService
    //   .getPageListener()
    //   .subscribe((data) => {
    //     this.viewMap = this.commonService.getViewDetails().viewMap;
    //     this.viewMapId = this.commonService.getViewDetails().viewMapId;
    //     console.log('get page listener ', data);
    //     this.getViewMap('00000002');
    //   });
    if (this.router.url.includes('magic=true')) {
      this.magicModeEnabled = true;
    } else {
      this.magicModeEnabled = false;
    }
    const exisitingLabels: Array<{
      label: string;
      id: number;
      key: string;
      edit: boolean;
    }> = [];

    if (
      this.elementData != undefined &&
      this.elementData.valOptions != undefined
    ) {
      for (
        let valOpt = 0;
        valOpt < this.elementData?.valOptions.length;
        valOpt++
      ) {
        if (Object.keys(this.elementData.valOptions[valOpt]).length != 0) {
          exisitingLabels.push({
            id: valOpt + 1, // Assign a count-numbered id starting from 1
            label: this.elementData.valOptions[valOpt].label, // Keep the existing label
            key: this.elementData.valOptions[valOpt].key, // Keep the existing key
            edit: false, // Add the edit property with value false
          });
        }
      }
    }
    // const exisitingLabels = this.elementData.valOptions?.map(
    //   (item: { label: string; key: string }, index: number) => {
    //     // if (Object.keys(item).length != 0) {
    //     return {
    //       id: index + 1, // Assign a count-numbered id starting from 1
    //       label: item.label, // Keep the existing label
    //       key: item.key, // Keep the existing key
    //       edit: false, // Add the edit property with value false
    //     };
    //     // }
    //   }
    // );
    this.labels = exisitingLabels ? exisitingLabels : [];
    console.log(
      'element data in pop up component',
      exisitingLabels,
      this.labels,
    );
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
    this.currentEditLabel.edit = false;
    this.editMode = false;
    this.editCount = 0;

    if (this.valueType == 'string') {
    }
    if (this.valueType == 'integer') {
    }
    if (this.valueType == 'boolean') {
    }
    // localStorage.setItem('labels', JSON.stringify(this.labels));
    if (this.labels.length > 0) {
      this.commonService.setCodeUpdate(this.labels);
      this.dialogRef.close({
        labels: this.labels,
        action: this.elementData.action,
      });
    } else {
      this.isInvalidInput = this.label.trim() === '' && this.labels.length == 0;
      console.log('Modal cant be empty!!');
      this.snackBar.openFromComponent(ToasterComponent, {
        duration: 5000,
        horizontalPosition: 'start',
        verticalPosition: 'bottom',
        data: {
          isError: true,
          title: 'Empty Label',
          message:
            'You need to enter a label in the field or else it cannot be added in the selection.',
          source: 'valOptions',
        },
      });
    }

    console.log('>>>>>>>>', this.bodyPolicy);

    // console.log('footer policy ..', this.footerPolicy);

    // console.log('>>>>>>>>', this.bodyPolicy);

    // if (this.elementData.elementType == 6) {
    //   // save

    //   let newCode = this.bodyPolicy['00000123'].fValue;
    //   console.log('updated code', newCode);

    //   this.dialogRef.close();
    //   // this.commonService.setCodeUpdate(JSON.stringify(newCode));
    //   this.commonService.setCodeUpdate(newCode);
    // } else if (this.elementData.elementType == 7) {
    //   // delete
    //   this.dialogRef.close(this.elementData.type);
    // }
  }

  addLabel(label: any) {
    if (label != null) {
      const newLabel = {
        id: this.labels.length + 1,
        label: this.label,
        key: this.label,
      };
      const index = this.labels.findIndex((e) => e.id === label.id);
      console.log('hello' + this.labels[index].label);
      let excludingSelf = this.labels.filter((item) => item.key !== label.key);

      if (
        excludingSelf.some((item) => {
          const labelString = item.label != null ? String(item.label) : '';
          return (
            labelString.toLowerCase() === String(this.labelEdit).toLowerCase()
          );
        }) ||
        excludingSelf.some((item) => {
          const keyString = item.key != null ? String(item.key) : '';
          return (
            keyString.toLowerCase() === String(this.labelEdit).toLowerCase()
          );
        })
      ) {
        this.invalidEditLabel = true;
        this.invalidEditKey = false;
        console.log(
          'duplcate edit label, editlabel flag: ',
          this.invalidEditLabel,
        );
        this.snackBar.openFromComponent(ToasterComponent, {
          duration: 5000,
          horizontalPosition: 'start',
          verticalPosition: 'bottom',
          data: {
            isError: true,
            title: 'Name already exists',
            message:
              'This name is already used by a option. Try giving the option a different name.',
            source: 'valOptions',
          },
        });
      } else if (
        excludingSelf.some((item) => {
          const keyString = item.key != null ? String(item.key) : '';
          return keyString.toLowerCase() === String(this.keyEdit).toLowerCase();
        }) ||
        excludingSelf.some((item) => {
          const labelString = item.label != null ? String(item.label) : '';
          console.log('labelString', labelString);
          return (
            labelString.toLowerCase() === String(this.keyEdit).toLowerCase()
          );
        })
      ) {
        console.log('duplicate edit key');
        this.invalidEditKey = true;
        this.invalidEditLabel = false;
        this.snackBar.openFromComponent(ToasterComponent, {
          duration: 5000,
          horizontalPosition: 'start',
          verticalPosition: 'bottom',
          data: {
            isError: true,
            title: 'Key already exists',
            message:
              'This key is already used by a option. Try giving the option a different key.',
            source: 'valOptions',
          },
        });
      } else {
        console.log('no duplicates found');
        this.invalidEditLabel = false;
        this.invalidEditKey = false;
        this.labels[index] = {
          ...label,
          label: this.labelEdit,
          key: this.keyEdit,
          edit: false,
        };
        // edit logic
        console.log(label);
        this.editCount = 0;
        this.editMode = false;
        label.edit = false;
      }
    }
    if (this.label.trim() !== '') {
      // for (const item of this.labels) {
      //   if (item.label == this.label) {
      //     console.log(item.label,this.label)
      //   }
      // }
      console.log('Labels on add Label ', this.labels);
      console.log('Labels in some');

      if (
        this.labels.some((item) => {
          const labelString = item.label != null ? String(item.label) : '';
          return labelString.toLowerCase() === String(this.label).toLowerCase();
        })
      ) {
        console.log('duplicate inputlabel matching label');
        this.invalidLabel = true;
        this.snackBar.openFromComponent(ToasterComponent, {
          duration: 5000,
          horizontalPosition: 'start',
          verticalPosition: 'bottom',
          data: {
            isError: true,
            title: 'Name already exists',
            message:
              'This name is already used by a option. Try giving the option a different name.',
            source: 'valOptions',
          },
        });
      } else if (
        this.labels.some((item) => {
          const keyString = item.key != null ? String(item.key) : '';
          return keyString.toLowerCase() === String(this.label).toLowerCase();
        })
      ) {
        console.log('duplicate inputlabel matching key');
        this.invalidLabel = true;
        this.snackBar.openFromComponent(ToasterComponent, {
          duration: 5000,
          horizontalPosition: 'start',
          verticalPosition: 'bottom',
          data: {
            isError: true,
            title: 'Key already exists',
            message:
              'This key is already used by a option. Try giving the option a different key.',
            source: 'valOptions',
          },
        });
      } else {
        console.log('no duplicate labels or keys found while adding new label');
        const newLabel = {
          id: this.labels.length + 1,
          label: this.label,
          key: this.label,
          edit: false,
        };
        this.labels.push(newLabel);
        this.label = ''; // Clear input field after adding label
        this.isInvalidInput = false;
        this.invalidLabel = false;
        setTimeout(() => this.scrollToBottom(), 0);
      }
    }
  }

  deleteLabel(id: number) {
    this.labels = this.labels.filter((label) => label.id !== id);
  }

  editLabel(label: any) {
    console.log(this.editCount);
    this.label = '';
    this.currentEditLabel = label;
    label.edit = true;
    this.editMode = true;
    this.editCount++;
    if (this.editCount > 1) {
      this.labelEdit = label.label;
      this.keyEdit = label.key;
      for (const item of this.labels) {
        if (item.edit && item.id != label.id) {
          item.edit = false;
        }
      }
      label.edit = true;
      this.editMode = true;
      --this.editCount;
    }
    if (this.editCount > 1) {
      label.edit = false;
    } else {
      this.labelEdit = label.label;
      this.keyEdit = label.key;
    }
  }

  drop(
    event: CdkDragDrop<
      { id: number; label: string; key: string; edit: boolean }[]
    >,
  ) {
    moveItemInArray(this.labels, event.previousIndex, event.currentIndex);
  }

  scrollToBottom() {
    try {
      // console.log(this.scrollMe.nativeElement.scrollTop,":top  height: ", this.scrollMe.nativeElement.scrollHeight)
      this.scrollMe.nativeElement.scrollTop =
        this.scrollMe.nativeElement.scrollHeight;
    } catch (err) {
      console.error('Error scrolling to bottom:', err);
    }
  }
  clickInput() {
    this.inputBar = true;
    this.currentEditLabel.edit = false;
    this.editMode = false;
    this.editCount = 0;
    console.log('inputboxclicked!');
  }

  close() {
    console.log('close called..');
    this.dialogRef.close();
  }

  cancel(label: any) {
    if (label == null) {
      this.label = '';
    } else {
      label.edit = false;
      this.editMode = false;
    }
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
