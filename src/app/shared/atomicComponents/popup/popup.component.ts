import {
  Component,
  Inject,
  OnInit,
  AfterViewInit,
  ViewChild,
  ElementRef
} from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import {
  DisplayGrid,
  GridType,
  CompactType,
  GridsterConfig
} from 'angular-gridster2';
import { BackendService } from 'src/app/core/commonServices/backend.service';
import { CommonService } from 'src/app/core/commonServices/common.service';
import {
  VAL_REPRESENTATION,
  REV_VAL_REPRESENTATION,
  CONTAINER_BREAKPOINT
} from 'src/app/utilities/constants/constants';
import { isNotPresent, showAPIStatus } from 'src/app/utilities/helpers';
import FieldInterface from 'src/app/utilities/interfaces/field.interface';
import { ToasterComponent } from '../toaster/toaster.component';
import { MatSnackBar } from '@angular/material/snack-bar';
import { SocketService } from 'src/app/core/realTimeService/socketService';
import { MAT_BOTTOM_SHEET_DATA } from '@angular/material/bottom-sheet';
import { CdkDragEnd, CdkDragMove } from '@angular/cdk/drag-drop';

declare var require: any;
const AlloyFinger = require('alloyfinger');
@Component({
  selector: 'app-popup',
  templateUrl: './popup.component.html',
  styleUrls: ['./popup.component.scss']
})
export class PopupComponent implements OnInit, AfterViewInit {
  isMobile = window.innerWidth <= CONTAINER_BREAKPOINT;
  isLoading!: boolean;

  // public elementData: any;
  dialogContainer: any;
  constructor(
    private hostElement: ElementRef,
    @Inject(MAT_DIALOG_DATA) public elementData: any,
    // @Optional() @Inject(MAT_BOTTOM_SHEET_DATA) private sheetData: any,
    public dialogRef: MatDialogRef<PopupComponent>,
    private snackBar: MatSnackBar,
    private commonService: CommonService,
    private backendService: BackendService,
    private socketService: SocketService
  ) {}
  noOfColumns: number = 30;
  fixedRowHeight: number = 16;
  headerFooterRowHeight: number = 40;
  magicModeEnabled: boolean = false;
  inMagicModal: boolean = this.elementData.inMagicModal;
  inputValue = this.elementData.theme;
  currentInputValue = structuredClone(this.inputValue);
  // title = this.elementData?.selectedElement?.name && this.elementData.key=="Change theme"?this.elementData?.selectedElement?.name + ' Theme':this.elementData?.selectedElement?.name?this.elementData?.selectedElement?.name:this.elementData?.key
  title: string = '';
  buttonLabel = this.elementData.buttonLabel;
  buttonIcon = this.elementData.buttonIcon;
  @ViewChild('popupContainer') popupContainer!: ElementRef;
  bodyPolicy: { [key: string]: any } = this.elementData.modalPolicy;
  headerPolicy: { [key: string]: any } = {
    layout: {
      x: 2,
      y: 2,
      rows: 20,
      cols: 20
    },
    theme: {
      color: 'white !important',
      'font-weight': '600',
      cursor: 'default'
    },
    visible: {
      isVisible: true,
      condition: {
        dependentField: [],
        expr: ''
      }
    },
    valRepresentation: 28,
    fIcon: 'edit theme',
    name: this.title,
    cta: {
      click: {
        type: 1,
        detail: {
          url: '',
          view: '',
          data: {
            params: {
              collection: ''
            }
          }
        }
      }
    },
    visibility: 1,
    edit: { isEditable: true },
    key: 'devices',
    _id: '00000303',
    fieldviews_id: '00001303',
    stroke: false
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
  headerPolicyUC: { [key: string]: any } = {
    layout: {
      x: 2,
      y: 2,
      rows: 20,
      cols: 20
    },
    theme: {
      color: '#354669 !important',
      'font-weight': '500',
      cursor: 'default',
      'font-size': '14px !important'
    },
    visible: {
      isVisible: true,
      condition: {
        dependentField: [],
        expr: ''
      }
    },
    valRepresentation: 28,
    fIcon: 'edit theme',
    name: this.title,
    cta: {
      click: {
        type: 1,
        detail: {
          url: '',
          view: '',
          data: {
            params: {
              collection: ''
            }
          }
        }
      }
    },
    '1240': { isVisible: true },
    visibility: 1,
    edit: { isEditable: true },
    key: 'devices',
    _id: '00000303',
    fieldviews_id: '00001303',
    stroke: false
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

  closePolicy: { [key: string]: any } = {
    theme: {
      color: '#6C757D',
      '--button-background-color': '#EAF1F8',
      '--button-hover-color': '#DEE2E6',
      '--button-click-color': '#CED4DA',
      '--button-disabled-color': '#636363'
    },
    // theme: {
    //   'background-color': '#282B2E',
    //   color: 'red',
    //   'margin-right': '1rem',
    // },
    valRepresentation: 2,
    fIcon: 'modalcross',
    name: '',
    visibility: 1,
    edit: { isEditable: true },
    stroke: false,
    elementType: 11
  };
  closePolicyUC: { [key: string]: any } = {
    '1240': {
      theme: {
        color: '#6C757D',
        // '--button-background-color': '#EAF1F8',
        '--button-hover-color': '#DEE2E6',
        '--button-click-color': '#CED4DA',
        '--button-disabled-color': '#636363',
        width: '20px !important',
        height: '20px !important'
      },
      // theme: {
      //   'background-color': '#282B2E',
      //   color: 'red',
      //   'margin-right': '1rem',
      // },
      isVisible: true,
      valRepresentation: 2,
      fIcon: 'modalcross',
      name: '',
      visibility: 1,
      edit: { isEditable: true },
      stroke: false,
      elementType: 11
    },
    edit: { isEditable: true },
    name: ''
  };

  footerPolicy: { [key: string]: any } = {
    edit: { isEditable: true },
    key: 'reportsSidebarLink',
    _id: '00000302',
    fieldviews_id: '00001302',
    name: this.buttonLabel,
    '1240': {
      layout: {
        x: 0,
        y: 4,
        rows: 2,
        cols: 1
      },
      theme: this.elementData.buttonStyle,
      // theme: {
      //   'background-color': '#282B2E',
      //   color: 'red',
      //   'margin-right': '1rem',
      // },
      isVisible: true,
      visible: {
        isVisible: true,
        condition: {
          dependentField: [],
          expr: ''
        }
      },
      valRepresentation: 68,
      fIcon: this.buttonIcon,
      name: this.buttonLabel,
      cta: {
        click: {
          type: 0,
          detail: {
            url: '',
            view: ''
          }
        }
      },
      visibility: 1,
      edit: { isEditable: true },
      key: 'reportsSidebarLink',
      _id: '00000302',
      fieldviews_id: '00001302',
      stroke: false
    }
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
      enabled: true
    },
    resizable: {
      enabled: true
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
    scrollToNewItems: false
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
      enabled: true
    },
    resizable: {
      enabled: true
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
    scrollToNewItems: false
  };

  rowOptions = {
    animate: false,
    handle: '.drag',
    disableDrag: true,
    disableResize: true,
    cellHeight: 32,
    margin: 0,
    float: false,
    staticGrid: true,
    minRow: 1,
    // maxRow: 1000,
    acceptWidgets: false,
    draggable: {
      handle: '.drag',
      scroll: true
    }
  };
  onDragEnd(event: CdkDragEnd) {
    const distance = event.distance.y;

    if (distance > 150) {
      this.dialogRef.close();
    }
  }
  ngOnInit(): void {
    this.magicModeEnabled = this.commonService.getMagicMode();
    console.log('$popupComponent ', this.elementData, this.inMagicModal);
    this.elementData.theme = {
      'font-weight': 400,
      color: '#5B6885',
      cursor: 'pointer'
    };

    // "\"{\\nfont-weight: 400;\\ncolor: #5B6885;\\ncursor: pointer;\\n}\""
  }
  @ViewChild('popupBox', { static: true }) gestureBox!: ElementRef;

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
      this.headerPolicy['name'] = this.elementData.title;
      this.headerPolicyUC['name'] = this.elementData.title;
      this.bodyPolicy = structuredClone(this.bodyPolicy);
      this.footerPolicy = structuredClone(this.footerPolicy);
      this.dialogContainer = this.hostElement.nativeElement.closest(
        '.mat-mdc-dialog-container'
      );
    }, 20);
    setTimeout(() => {
      console.log('gestureBOX ', this.gestureBox);
      new AlloyFinger(this.gestureBox?.nativeElement, {
        swipe: (evt: any) => {
          // alert('swipe');
          if (evt.direction === 'Down') {
            // this.onSwipeDown();
            // alert('swipe down');
            this.dialogRef.close();
          }
        },
        tap: () => console.log('Tapped'),
        rotate: (evt: any) => console.log('Rotated ' + evt.angle)
      });
    }, 200);

    // if(this.popupContainer.nativeElement&& this.popupContainer.nativeElement.offsetWidth){

    //   }
  }

  onCronInputChange(value: string) {
    console.log('This is the value in popup', value);
    this.footerPolicy['edit']['isEditable'] = this.convertToCron(value);
  }

  convertToCron(value: any) {
    if (value && value != null) {
      const input = value?.toLowerCase().trim().replace(/\s+/g, ' ');

      const dayMap: Record<string, string> = {
        sunday: '0',
        monday: '1',
        tuesday: '2',
        wednesday: '3',
        thursday: '4',
        friday: '5',
        saturday: '6'
      };

      const shortDayMap: Record<string, number> = {
        sun: 0,
        mon: 1,
        tue: 2,
        wed: 3,
        thu: 4,
        fri: 5,
        sat: 6
      };

      const to24Hour = (hour: number, ampm?: string): number => {
        if (!ampm) return hour;
        if (ampm === 'pm' && hour < 12) return hour + 12;
        if (ampm === 'am' && hour === 12) return 0;
        return hour;
      };

      let minute = '0',
        hour = '0',
        dayOfMonth = '*',
        month = '*',
        dayOfWeek = '*';

      let match: RegExpMatchArray | null;

      match = input.match(/^every (\d+)(st|nd|rd|th)? minute of (the )?hour$/);
      if (match) {
        return true;
      }
      match = input.match(/^every (\d+)(st|nd|rd|th)? (minute|min)s?$/);
      if (match) {
        return true;
      }

      match = input.match(/^every (\d+)(st|nd|rd|th)? (hour|hr|hrs)$/);
      if (match) {
        return true;
      }

      match = input.match(/^every hour$/);
      if (match) {
        return true;
      }

      match = input.match(/^every minute$/);
      if (match) {
        return true;
      }

      match = input.match(/^every day$/);
      if (match) {
        return true;
      }

      match = input.match(/^every month$/);
      if (match) {
        return true;
      }

      match = input.match(/^every day at (\d{1,2})(:(\d{2}))? ?(am|pm)?$/);
      if (match) {
        hour = to24Hour(+match[1], match[4]).toString();
        minute = match[3] || '0';

        return true;
      }

      match = input.match(
        /^every day between (\d{1,2}) ?(am|pm)? to (\d{1,2}) ?(am|pm)?$/
      );
      if (match) {
        const start = to24Hour(+match[1], match[2]);
        const end = to24Hour(+match[3], match[4]);

        return true;
      }

      match = input.match(
        /^every weekday between (\d{1,2}) ?(am|pm)? to (\d{1,2}) ?(am|pm)?$/
      );
      if (match) {
        const start = to24Hour(+match[1], match[2]);
        const end = to24Hour(+match[3], match[4]);

        return true;
      }
      match = input.match(
        /^every weekend between (\d{1,2}) ?(am|pm)? to (\d{1,2}) ?(am|pm)?$/
      );
      console.log('timeMatch ', match, input);
      if (match) {
        const start = to24Hour(+match[1], match[2]);
        const end = to24Hour(+match[3], match[4]);

        return true;
      }

      match = input.match(
        /^every hour between (\d{1,2})(am|pm)? to (\d{1,2})(am|pm)?$/
      );
      if (match) {
        const start = to24Hour(+match[1], match[2]);
        const end = to24Hour(+match[3], match[4]);

        return true;
      }

      match = input.match(/^every weekday$/);
      if (match) {
        return true;
      }

      match = input.match(/^every weekday at (\d{1,2})(:(\d{2}))? ?(am|pm)?$/);
      if (match) {
        hour = to24Hour(+match[1], match[4]).toString();
        minute = match[3] || '0';

        return true;
      }

      match = input.match(/^every weekend at (\d{1,2})(:(\d{2}))? ?(am|pm)?$/);
      if (match) {
        hour = to24Hour(+match[1], match[4]).toString();
        minute = match[3] || '0';

        return true;
      }

      match = input.match(
        /^every (mon|tue|wed|thu|fri|sat|sun)(,\s*(mon|tue|wed|thu|fri|sat|sun))* at (\d{1,2})(:(\d{2}))? ?(am|pm)?$/
      );
      if (match) {
        const days =
          input
            .match(/(mon|tue|wed|thu|fri|sat|sun)/g)
            ?.map((d: string | number) => shortDayMap[d])
            .join(',') ?? '*';
        const timeMatch = input.match(/(\d{1,2})(:(\d{2}))? ?(am|pm)?$/);
        if (timeMatch) {
          hour = to24Hour(+timeMatch[1], timeMatch[4]).toString();
          minute = timeMatch[3] || '0';
        }

        return true;
      }

      match = input.match(
        /^every (\w+)(?:day)? at (\d{1,2})(:(\d{2}))? ?(am|pm)?$/
      );
      if (match) {
        const dow = dayMap[match[1]] ?? shortDayMap[match[1]];
        if (dow !== undefined) {
          dayOfWeek = dow;
          hour = to24Hour(+match[2], match[5]).toString();
          minute = match[4] || '0';

          return true;
        }
      }

      match = input.match(
        /^every (\d{1,2})(st|nd|rd|th)? of (month)( at (\d{1,2})(:(\d{2}))? ?(am|pm)?)?$/
      );
      if (match) {
        dayOfMonth = match[1];
        if (match[5]) {
          hour = to24Hour(+match[5], match[8]).toString();
          minute = match[7] || '0';
        }

        return true;
      }

      match = input.match(
        /^every last day of the month at (\d{1,2})(:(\d{2}))? ?(am|pm)?$/
      );
      if (match) {
        hour = to24Hour(+match[1], match[4]).toString();
        minute = match[3] || '0';

        return true;
      }
      match = input.match(
        /^every (\d{1,2})(st|nd|rd|th) of the month at (\d{1,2})(:(\d{2}))?\s*(am|pm)?$/
      );
      if (match) {
        console.log(
          '/^every (d{1,2})(st|nd|rd|th) of the month at (d{1,2})(:(d{2}))?s*(am|pm)?$/ ',
          match
        );
        hour = to24Hour(+match[3], match[6]).toString();
        minute = match[5] || '0';
        let date = match[1] || '*';

        return true;
      }

      return false;
    } else {
      return true;
    }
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
        enabled: true
      },
      resizable: {
        enabled: true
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
      scrollToNewItems: false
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
        enabled: false
      },
      resizable: {
        enabled: false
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
      scrollToNewItems: false
    };
  }
  cssStringToJson(styleString: string): string {
    // Remove the surrounding curly braces and trim any leading/trailing whitespace
    styleString = styleString?.replace(/^\{|\}$/g, '').trim();

    // Split the input string by semicolons to get individual style properties
    const styleArray = styleString.split(';');

    // Initialize an empty object to hold the style properties
    const styleObject: any = {};

    // Iterate over the styleArray to process each property
    styleArray.forEach((style) => {
      // Split each property by the colon to separate key and value
      const [key, value] = style.split(':');

      // Check if key and value exist to avoid adding empty properties
      if (key && value) {
        // Trim whitespace from key and value
        const trimmedKey: string = key.trim();
        let trimmedValue: string = value.trim();

        // Handle important flag by splitting and reconstructing the value
        const importantFlag = trimmedValue.includes('!important');
        trimmedValue = trimmedValue.replace('!important', '').trim();

        // Add back the !important flag if it was present
        trimmedValue = `${trimmedValue}${importantFlag ? ' !important' : ''}`;

        // Add the key-value pair to the styleObject
        styleObject[trimmedKey] = trimmedValue;
      }
    });

    // Return the object as a JSON string
    return JSON.stringify(styleObject);
  }

  action() {
    if (this.elementData.elementType == 6) {
      // save

      let newCode = this.bodyPolicy['00000123'].fValue;
      let id = this.commonService.getResourceID();
      if (this.elementData.apiData.key.includes('magicModal')) {
        id = this.commonService.getMagicModalData().resourceId;
      }
      // if (
      //   this.elementData.valRepresentation ===
      //   REV_VAL_REPRESENTATION['CSS_EDITOR']
      // ) {
      //   newCode = this.cssStringToJson(newCode);

      //   newCode = JSON.parse(newCode);
      // }
      if (this.elementData?.apiData && this.elementData.apiData != undefined) {
        const userCredentials = this.commonService.getUserCredentials();
        let fieldData: any = [];
        if (
          this.magicModeEnabled &&
          this.elementData.valRepresentation ==
            REV_VAL_REPRESENTATION['CSS_EDITOR'] &&
          this.elementData.apiData.key == '1240.theme'
        ) {
          newCode = this.cssStringToJson(newCode);

          newCode = JSON.parse(newCode);

          console.log('DATA FOR NAVBAR CSS EDITOR', typeof newCode);
          this.commonService.setCodeUpdate(newCode);

          this.commonService.setDatainMagicNavbar(
            this.elementData.key,
            newCode,
            'update'
          );
          this.dialogRef?.close();
          return;
        } else {
          console.log(
            'NEW CODE BEFORE PARSE',
            structuredClone(newCode),
            typeof structuredClone(newCode)
          );

          let value;

          if (
            this.elementData.valRepresentation ===
            REV_VAL_REPRESENTATION['CODE_EDITOR']
          ) {
            if (typeof newCode != 'string') value = JSON.stringify(newCode);
            else {
              value = newCode;
            }
          } else if (
            this.elementData.valRepresentation ===
            REV_VAL_REPRESENTATION['CSS_EDITOR']
          ) {
            if (typeof newCode != 'string') value = JSON.stringify(newCode);
            else {
              value = newCode;
            }
            console.log('Value for newCOde', value);
          } else if (typeof newCode === 'string') {
            value = JSON.parse(newCode);
          } else {
            value = newCode;
          }

          fieldData = [
            {
              [this.elementData.apiData.key.includes('magicModal')
                ? this.elementData.apiData.key.replace('magicModal', '')
                : this.elementData.apiData.key]: value,
              _id: id
            }
          ];

          console.log(
            'NEW CODE BEFORE PARSE',
            structuredClone(newCode),
            typeof structuredClone(newCode)
          );
        }
        let data: any = {
          orgs_id: userCredentials.orgId,
          // departments_id: '00000001',
          users_id: userCredentials.userId,
          roles_id: userCredentials.roleId,
          data: fieldData,
          collection: this.elementData.apiData.collection,
          action: 1
        };
        let navbarFieldsData = this.commonService.getNavbarFieldsData();
        const collectionField = navbarFieldsData.find((field) => {
          return field.key == this.elementData.apiData.collection;
        });
        console.log(
          'LOGGING COLLECTION FIELDS DATA FOR POPUP',
          collectionField
        );
        if (
          this.elementData?.apiData?.typeId != null &&
          collectionField &&
          collectionField.dbConfig?.collectionType == true
        ) {
          data = {
            ...data,
            typeId: this.elementData?.apiData?.typeId + ''
          };
        }
        if (this.elementData.viewmapId != null) {
          data = {
            ...data,
            viewMapId: parseInt(
              this.elementData?.viewmapId ? this.elementData?.viewmapId : ''
            )
              .toString()
              .padStart(8, '0')
          };
        }
        console.log(
          'On save of popup',
          this.elementData,
          data,
          typeof structuredClone(newCode),
          structuredClone(newCode),
          this.inputValue,
          typeof this.inputValue
        );
        if (
          (this.inputValue == undefined ||
            Object.entries(this.inputValue).length == 0) &&
          (newCode == undefined || newCode == '')
        ) {
          console.log(
            'NEW CODE AND OLD CODE',
            typeof newCode,
            newCode,
            typeof this.inputValue,
            this.inputValue
          );
          this.dialogRef?.close();
          this.commonService.setCodeUpdate(newCode);
        }
        // else if (
        //   (typeof this.inputValue === 'string' && this.inputValue.trim() !== '') || // Not an empty string
        //   (typeof this.inputValue === 'object' && this.inputValue !== null && Object.keys(this.inputValue).length > 0)
        // ) {
        //   if (newCode === undefined || newCode === null || newCode === '') {
        //     this.dialogRef.close();
        //   }
        // }
        else if (
          ((typeof this.inputValue === 'string' &&
            this.inputValue.trim() !== '') || // Not an empty string
            (typeof this.inputValue === 'object' &&
              this.inputValue !== null &&
              Object.keys(this.inputValue).length > 0)) &&
          typeof newCode === 'string' // Not an empty object
        ) {
          if (newCode === undefined || newCode === null) {
            this.dialogRef?.close();
          } else if (typeof newCode === 'string') {
            let isDifferent = false;

            try {
              // Attempt to parse inputValue and newCode if they are valid JSON
              const parsedInputValue = JSON.parse(
                JSON.stringify(this.inputValue)
              );
              const parsedNewCode = JSON.parse(newCode);
              console.log(
                'NEW CODE AND OLD CODE',
                typeof newCode,
                newCode,
                typeof this.inputValue,
                this.inputValue,
                isDifferent
              );

              // Compare the parsed objects
              isDifferent =
                JSON.stringify(parsedInputValue) !==
                JSON.stringify(parsedNewCode);
            } catch (e) {
              // Fallback to string/object comparison if parsing fails (e.g., functions present)
              if (
                typeof newCode === 'string' &&
                typeof this.inputValue === 'string'
              ) {
                isDifferent = newCode !== this.inputValue;
              } else if (
                typeof newCode === 'object' &&
                typeof this.inputValue === 'object'
              ) {
                isDifferent =
                  JSON.stringify(newCode) !== JSON.stringify(this.inputValue);
              } else if (
                typeof newCode === 'string' &&
                typeof this.inputValue === 'object'
              ) {
                isDifferent = newCode !== JSON.stringify(this.inputValue);
              } else if (
                typeof newCode == 'object' &&
                typeof this.inputValue == 'string'
              ) {
                isDifferent = JSON.stringify(newCode) !== this.inputValue;
              }
            }

            if (isDifferent) {
              this.backendService.updateAPI(data).subscribe(
                (result: any) => {
                  this.snackBar.openFromComponent(
                    ToasterComponent,
                    showAPIStatus(result.data, result.message, 'Update')
                  );
                  this.dialogRef?.close(fieldData);
                  this.commonService.setUpdateModalData(
                    structuredClone(fieldData[0])
                  );
                  this.commonService.setCodeUpdate(newCode);

                  let key = this.elementData.apiData.key.includes('magicModal')
                    ? this.elementData.apiData.key.replace('magicModal', '')
                    : this.elementData.apiData.key;
                  this.commonService.mergeNewValueIntoGlobalForm(key, newCode);

                  if (this.magicModeEnabled) {
                    this.commonService.setUpdateDataInPolicyListener({
                      type: 'form_global_' + data.collection,
                      data: fieldData[0]
                    });
                  }

                  this.socketService.emitData(
                    (fieldData = {
                      [this.elementData.apiData.key]: newCode,
                      _id: id
                    })
                  );
                },
                (error: any) => {
                  this.snackBar.openFromComponent(
                    ToasterComponent,
                    showAPIStatus([], error.error.message, 'Update')
                  );
                }
              );
            } else {
              this.dialogRef?.close();
              this.commonService.setCodeUpdate(newCode);
            }
          }
        } else if (
          ((typeof this.inputValue === 'string' &&
            this.inputValue.trim() == '') || // Not an empty string
            (typeof this.inputValue === 'object' && this.inputValue == null)) &&
          //  && Object.keys(this.inputValue).length == 0 //!NEED TO CHECK IF WE NEED EMPTY OBJECT OF INPUT VALUE ANYWHERE
          (newCode != undefined || newCode != '')
        ) {
          console.log('For css editor', data, this.elementData);
          if (
            data.data[0]._id == 'addRecord' ||
            data.data[0]._id == 'addResource'
          ) {
            this.dialogRef?.close(fieldData);
            this.commonService.setUpdateModalData(fieldData[0]);
            this.commonService.setCodeUpdate(newCode);
          } else {
            this.isLoading = true;
            this.backendService.updateAPI(data).subscribe((result: any) => {
              this.snackBar.openFromComponent(
                ToasterComponent,
                showAPIStatus(result.data, result.message, 'Update')
              );
              this.dialogRef?.close(fieldData);
              this.commonService.setUpdateModalData(fieldData[0]);
              this.commonService.setCodeUpdate(newCode);

              let key = this.elementData.apiData.key.includes('magicModal')
                ? this.elementData.apiData.key.replace('magicModal', '')
                : this.elementData.apiData.key;
              this.commonService.mergeNewValueIntoGlobalForm(key, newCode);
              this.isLoading = false;
            }),
              (error: any) => {
                this.isLoading = false;
                this.snackBar.openFromComponent(
                  ToasterComponent,
                  showAPIStatus([], error.error.message, 'Update')
                );
              };
          }
        } else if (typeof newCode === 'object') {
          let isDifferent = false;
          console.log(
            'NEW CODE AND OLD CODE',
            typeof newCode,
            newCode,
            typeof this.inputValue,
            this.inputValue,
            isDifferent
          );

          try {
            // Attempt to parse inputValue and newCode if they are valid JSON
            const parsedInputValue = JSON.parse(
              JSON.stringify(this.inputValue)
            );
            const parsedNewCode = JSON.parse(newCode);

            // Compare the parsed objects
            isDifferent =
              JSON.stringify(parsedInputValue) !==
              JSON.stringify(parsedNewCode);
          } catch (e) {
            // Fallback to string/object comparison if parsing fails (e.g., functions present)
            if (
              typeof newCode === 'string' &&
              typeof this.inputValue === 'string'
            ) {
              isDifferent = newCode !== this.inputValue;
            } else if (
              typeof newCode === 'object' &&
              typeof this.inputValue === 'object'
            ) {
              isDifferent =
                JSON.stringify(newCode) !== JSON.stringify(this.inputValue);
            } else if (
              typeof newCode === 'string' &&
              typeof this.inputValue === 'object'
            ) {
              isDifferent = newCode !== JSON.stringify(this.inputValue);
            } else if (
              typeof newCode == 'object' &&
              typeof this.inputValue == 'string'
            ) {
              isDifferent = JSON.stringify(newCode) !== this.inputValue;
            }
          }

          if (isDifferent) {
            // this.dialogRef.close();
            //   this.commonService.setCodeUpdate(newCode);//!remove these two lines
            console.log('Checking for if condition', structuredClone(newCode));
            if (
              this.magicModeEnabled &&
              this.elementData.valRepresentation ==
                REV_VAL_REPRESENTATION['CSS_EDITOR'] &&
              this.elementData.apiData.key == '1240.theme'
            ) {
              this.commonService.setCodeUpdate(newCode);

              this.commonService.setDatainMagicNavbar(
                this.elementData.key,
                newCode,
                'update'
              );
              this.dialogRef?.close();
            } else {
              this.backendService.updateAPI(data).subscribe((result: any) => {
                this.snackBar.openFromComponent(
                  ToasterComponent,
                  showAPIStatus(result.data, result.message, 'Update')
                );
                this.dialogRef?.close(fieldData);
                this.commonService.setUpdateModalData(fieldData[0]);
                console.log('For css editor', newCode, typeof newCode);
                this.commonService.setCodeUpdate(newCode);
              }),
                (error: any) => {
                  this.snackBar.openFromComponent(
                    ToasterComponent,
                    showAPIStatus([], error.error.message, 'Update')
                  );
                };
            }
          } else {
            this.dialogRef?.close();
            this.commonService.setCodeUpdate(newCode);
          }
        } else if (newCode === undefined) {
          this.dialogRef?.close();
        } else if (
          (this.inputValue != undefined ||
            Object.entries(this.inputValue).length != 0) &&
          (newCode == undefined || newCode == '')
        ) {
          if (typeof newCode === 'string') {
            let isDifferent = false;

            try {
              // Attempt to parse inputValue and newCode if they are valid JSON
              const parsedInputValue = JSON.parse(
                JSON.stringify(this.inputValue)
              );
              const parsedNewCode = JSON.parse(newCode);
              console.log(
                'NEW CODE AND OLD CODE',
                typeof newCode,
                newCode,
                typeof this.inputValue,
                this.inputValue,
                isDifferent
              );

              // Compare the parsed objects
              isDifferent =
                JSON.stringify(parsedInputValue) !==
                JSON.stringify(parsedNewCode);
            } catch (e) {
              // Fallback to string/object comparison if parsing fails (e.g., functions present)
              if (
                typeof newCode === 'string' &&
                typeof this.inputValue === 'string'
              ) {
                isDifferent = newCode !== this.inputValue;
              } else if (
                typeof newCode === 'object' &&
                typeof this.inputValue === 'object'
              ) {
                isDifferent =
                  JSON.stringify(newCode) !== JSON.stringify(this.inputValue);
              } else if (
                typeof newCode === 'string' &&
                typeof this.inputValue === 'object'
              ) {
                isDifferent = newCode !== JSON.stringify(this.inputValue);
              } else if (
                typeof newCode == 'object' &&
                typeof this.inputValue == 'string'
              ) {
                isDifferent = JSON.stringify(newCode) !== this.inputValue;
              }
            }

            if (isDifferent) {
              this.backendService.updateAPI(data).subscribe(
                (result: any) => {
                  this.snackBar.openFromComponent(
                    ToasterComponent,
                    showAPIStatus(result.data, result.message, 'Update')
                  );
                  this.dialogRef?.close(fieldData);
                  this.commonService.setUpdateModalData(fieldData[0]);
                  this.commonService.setCodeUpdate(newCode);

                  this.socketService.emitData(
                    (fieldData = {
                      [this.elementData.apiData.key]: newCode,
                      _id: id
                    })
                  );
                },
                (error: any) => {
                  this.snackBar.openFromComponent(
                    ToasterComponent,
                    showAPIStatus([], error.error.message, 'Update')
                  );
                }
              );
            } else {
              this.dialogRef?.close();
              this.commonService.setCodeUpdate(newCode);
            }
          }
        }
      } else {
        console.log('In Else of popup');
        this.dialogRef?.close();
        this.commonService.setCodeUpdate(newCode);
      }

      // this.commonService.setCodeUpdate(JSON.stringify(newCode));
    } else if (this.elementData.elementType == 7) {
      // delete
      this.dialogRef?.close(this.elementData.fType);
    } else if (this.elementData.elementType == 8) {
      console.log(
        'form-inline ng-pristine ng-valid ng-star-inserted ng-touched ',
        this.bodyPolicy['00000123'],
        showAPIStatus([], 'Invalid Input')
      );
      if (this.bodyPolicy['00000123'].fValue != 'Unrecognized format')
        this.dialogRef?.close(this.bodyPolicy['00000123'].fValue);
      else {
        this.footerPolicy['edit']['isEditable'] = false;
        this.snackBar.openFromComponent(ToasterComponent, {
          duration: 5000,
          horizontalPosition: 'start',
          verticalPosition: 'bottom',
          data: {
            message: 'Invalid Input',
            isError: true
          }
        });
      }
    }
  }
  convertObjectToFormattedString(styleObject: Record<string, any>): string {
    // Convert object entries to formatted CSS properties
    const formattedStyles = Object.entries(styleObject)
      .map(([key, value]) => `    ${key}:${value};`) // Indentation and semicolon
      .join('\n');

    // Wrap with curly braces and return as a formatted string
    return `"{\n${formattedStyles}\n}"`;
  }

  close() {
    console.log('close called..');

    this.dialogRef?.close();
  }

  callCta(item: FieldInterface) {
    if (item['cta'] && item?.cta['click']) {
      this.commonService.callCta(item);
    }

    if (
      !isNotPresent(item.cta) &&
      (!this.magicModeEnabled || this.inMagicModal)
    ) {
      this.commonService.callCta(item);
    }
  }
}
