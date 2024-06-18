import {
  AfterViewInit,
  Component,
  ElementRef,
  HostListener,
  Input,
  Renderer2,
  ViewChild,
} from '@angular/core';
import {
  CdkDragDrop,
  CdkDrag,
  CdkDropList,
  moveItemInArray,
} from '@angular/cdk/drag-drop';
import {
  CompactType,
  DisplayGrid,
  GridType,
  GridsterConfig,
} from 'angular-gridster2';
import { BackendService } from 'src/app/core/commonServices/backend.service';
import { CommonService } from 'src/app/core/commonServices/common.service';
import {
  flattenObj,
  getBifurcatedDataFromField,
  insertFieldViewsIntoScreenSize,
  insertIntoViewMap,
  isNotPresent,
  unflattenObject,
} from 'src/app/utilities/helpers';
import FieldInterface from 'src/app/utilities/interfaces/field.interface';
import ViewMapInterface, {
  viewMapHelperInterface,
} from 'src/app/utilities/interfaces/viewMap.interface';
import { ToasterComponent } from '../toaster/toaster.component';
import { MatSnackBar } from '@angular/material/snack-bar';
import FloatingWindowInterface from 'src/app/utilities/interfaces/floatingWindowInterface';
import { GRID_TYPES } from 'src/app/utilities/constants/constants';
import { Subscription } from 'rxjs';
import GridTypeInterface from 'src/app/utilities/interfaces/gridType.interface';

@Component({
  selector: 'app-tabs',
  templateUrl: './tabs.component.html',
  styleUrls: ['./tabs.component.scss'],
})
export class TabsComponent implements AfterViewInit {
  @Input() element!: any;
  @Input() activeTabIndex: number = 0;
  tabs!: { [key: string]: FieldInterface };
  @Input() bgColor!: string;
  @Input() viewMap!: ViewMapInterface;
  @Input() viewMapId!: string;
  activeTab!: FieldInterface;
  @Input() isMagic: boolean = false;
  @Input() gridKey!: string;

  visibleTabStart: number = 0;
  visibleTabEnd: number = 0;
  totalTabs: any = 0;
  tabWidth: number = 180;
  previousDisabled: boolean = false;
  nextDisabled: boolean = false;
  resizeTimeout!: ReturnType<typeof setTimeout>;
  noOfTabs: number = 0;
  callUpdateTabApi: boolean = false;
  @Input() magicModeEnabled: boolean = false;

  addIcon!: FieldInterface;
  frontArrow!: FieldInterface;
  backArrow!: FieldInterface;
  hamburger!: FieldInterface;
  selectIcon!: FieldInterface;
  tabSelected: string = '';

  @Input() gridsterPolicy: { [key: string]: FieldInterface } = {};

  gridsterOptions: GridsterConfig = {
    gridType: GridType.VerticalFixed,
    compactType: CompactType.None,
    margin: 0,
    outerMargin: true,
    outerMarginTop: null,
    outerMarginRight: null,
    outerMarginBottom: null,
    outerMarginLeft: null,
    useTransformPositioning: true,
    mobileBreakpoint: 2,
    minCols: 24,
    maxCols: 24,
    minRows: 1,
    maxRows: 10000,
    maxItemCols: 60,
    minItemCols: 1,
    maxItemRows: 10000,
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

  gridsterTabOptions: GridsterConfig = {
    gridType: GridType.HorizontalFixed,
    compactType: CompactType.CompactLeftAndUp,
    margin: 0,
    outerMargin: true,
    outerMarginTop: null,
    outerMarginRight: null,
    outerMarginBottom: null,
    outerMarginLeft: null,
    useTransformPositioning: true,
    mobileBreakpoint: 200,
    minCols: 0,
    maxCols: 100,
    minRows: 1,
    maxRows: 1,
    maxItemCols: 4,
    minItemCols: 1,
    maxItemRows: 1,
    minItemRows: 1,
    maxItemArea: 50000,
    minItemArea: 1,
    defaultItemCols: 1,
    defaultItemRows: 1,
    fixedRowHeight: 40,
    fixedColWidth: 180,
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

    disableScrollVertical: true,
    disableScrollHorizontal: true,
    enableBoundaryControl: true,

    pushDirections: { north: true, east: true, south: true, west: true },
    pushResizeItems: false,
    displayGrid: DisplayGrid.Always,
    disableWindowResize: false,
    disableWarnings: false,
    scrollToNewItems: false,
  };

  lastTabValue!: any;
  lastTabIndex: number = 0;
  commonApiData = {
    orgs_id: '00000002',
    departments_id: '00000001',
    users_id: '00000001',
    roles_id: '00000001',
  };
  fieldData: Array<FieldInterface> = [];
  fieldViewData: Array<any> = [];
  addTabAndContainer = ['tab', 'container'];
  addFieldInViewMap: any = {};
  selectedSubscription!: Subscription;
  tabIndex: number = 0;
  tabChilds: any;
  cloneTabs: any;

  @ViewChild('scrollableTabHeader') scrollableTabHeader!: ElementRef;
  @ViewChild('header') header!: ElementRef;

  constructor(
    private commonService: CommonService,
    private backendService: BackendService,
    private snackBar: MatSnackBar,
    private renderer: Renderer2
  ) {}

  getObjectKeys(obj: FieldInterface): string[] {
    return Object.keys(obj);
  }

  ngOnInit() {
    //set Tab Index or get if re-init
    this.magicModeEnabled = this.commonService.getMagicMode();

    this.cloneTabs = structuredClone(this.element.childs);
    this.tabs = this.element.childs;
    this.arrangeTabs();
    this.lastTab();
    let tabIndexes = this.commonService.getTabIndexes();
    if (tabIndexes[this.element.key] > this.lastTabIndex) {
      this.commonService.setTabIndexes(this.element.key, this.lastTabIndex);
    }
    console.log('TAB INIT CALLED', tabIndexes);
    if (isNotPresent(tabIndexes[this.element.key])) {
      this.commonService.setTabIndexes(this.element.key, 0);
    } else {
      this.activeTabIndex = tabIndexes[this.element.key];
    }

    if (this.element.elementType == 3) {
      this.gridsterOptions = {
        gridType: GridType.VerticalFixed,
        compactType: CompactType.None,
        margin: 0,
        outerMargin: true,
        outerMarginTop: null,
        outerMarginRight: null,
        outerMarginBottom: null,
        outerMarginLeft: null,
        useTransformPositioning: true,
        mobileBreakpoint: 2,
        minCols: this.element.layout.cols,
        maxCols: this.element.layout.cols,
        minRows: 1,
        maxRows: 10000,
        maxItemCols: 60,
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
    } else {
      this.gridsterOptions = {
        gridType: GridType.VerticalFixed,
        compactType: CompactType.None,
        margin: 0,
        outerMargin: true,
        outerMarginTop: null,
        outerMarginRight: null,
        outerMarginBottom: null,
        outerMarginLeft: null,
        useTransformPositioning: true,
        mobileBreakpoint: 2,
        minCols: 13,
        maxCols: 13,
        minRows: 1,
        maxRows: 10000,
        maxItemCols: 60,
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
    //-----------------------define all the icons necessary for paginator
    this.addIcon = {
      key: 'addIcon' + this.element.key,
      fValue: 'addIcon',
      theme: {
        scale: '0.7',
      },
    };

    this.selectIcon = {
      key: 'selectIcon' + this.element.key,
      fValue: 'select',
      theme: {
        scale: '0.7',
      },
    };

    this.backArrow = {
      key: 'backArrow' + this.element.key,
      fValue: 'previous',
      theme: {
        scale: '0.7',
        'margin-left': '0.5rem',
      },
    };

    this.frontArrow = {
      key: 'frontArrow' + this.element.key,
      fValue: 'next',
      theme: {
        scale: '0.7',
      },
    };

    this.hamburger = {
      key: 'hamburger' + this.element.key,
      fValue: 'hamburger',
      theme: {
        scale: '0.7',
        'margin-left': '0.5rem',
      },
    };
    //--------------------------------------

    this.totalTabs = Object.keys(this.element.childs).length - 1;
    // }

    this.changeTabPolicy();
    this.commonService
      .getMagicModeToggle()
      .subscribe((element: { [key: string]: string | boolean }) => {
        this.setGridsterOptions();
        if (typeof element['isMagicEnabled'] == 'boolean')
          this.magicModeEnabled = element['isMagicEnabled'];
      });

    //This listener is for editing field and fieldView of selected element
    this.selectedSubscription = this.commonService
      .getSelectedElement()
      .subscribe((elementKey: GridTypeInterface) => {
        const preSelectedElement = this.commonService.getSelectedElementKey();
        console.log(
          'Selected Element',
          elementKey,
          preSelectedElement,
          this.tabs
        );

        if (
          this.magicModeEnabled &&
          elementKey.grid == GRID_TYPES[3] &&
          this.tabs[elementKey.key] !== undefined
        ) {
          console.log('Inside first if');
          this.commonService.handleSelect({
            field: this.tabs[elementKey.key],
            action: 'edit',
          });
          setTimeout(() => {
            this.commonService.setSelectedElementKey(elementKey);
          }, 100);
        }

        if (
          preSelectedElement.grid == GRID_TYPES[3] &&
          preSelectedElement.grid == elementKey.grid &&
          preSelectedElement.key == elementKey.key &&
          this.tabs[elementKey.key] !== undefined
        ) {
          this.commonService.handleSelect({
            field: this.tabs[elementKey.key],
            action: 'deselect',
          });
          setTimeout(() => {
            this.commonService.setSelectedElementKey({
              key: '',
              grid: '',
            });
          }, 100);
        }

        //This is the conditions for entire tab select
        if (
          this.magicModeEnabled &&
          elementKey.grid == GRID_TYPES[5] &&
          this.element !== undefined
        ) {
          console.log('Inside first if');
          this.commonService.handleSelect({
            field: this.element,
            action: 'edit',
          });
          setTimeout(() => {
            this.commonService.setSelectedElementKey(elementKey);
          }, 100);
          const element = document.getElementById(elementKey.key + 'tabs');
          if (element !== undefined)
            this.renderer.setStyle(element, 'border', '1px solid #326EE9');
        }

        if (
          preSelectedElement.key !== '' &&
          preSelectedElement.grid == GRID_TYPES[5] &&
          elementKey.grid !== GRID_TYPES[5] &&
          this.element !== undefined
        ) {
          const element = document.getElementById(
            preSelectedElement.key + 'tabs'
          );
          console.log('Inside third if', element);
          if (element !== undefined && element !== null)
            this.renderer.setStyle(element, 'border', 'none');
        }
        // console.log('Before third if', preSelectedElement, this.gridsterPolicy);
        if (
          preSelectedElement.key !== '' &&
          preSelectedElement.grid == GRID_TYPES[5] &&
          preSelectedElement.key !== elementKey.key &&
          this.element !== undefined
        ) {
          const element = document.getElementById(
            preSelectedElement.key + 'tabs'
          );
          console.log('Inside third if', element);
          if (element !== undefined && element !== null)
            this.renderer.setStyle(element, 'border', 'none');
        }

        //This condition de-selects selected element when selected element if clicked
        if (
          preSelectedElement.grid == GRID_TYPES[5] &&
          preSelectedElement.grid == elementKey.grid &&
          preSelectedElement.key == elementKey.key &&
          this.element !== undefined
        ) {
          const element = document.getElementById(
            preSelectedElement.key + 'tabs'
          );
          this.commonService.handleSelect({
            field: this.element,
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
    console.log('Last tab value ', this.lastTabValue);
  }

  ngOnChanges() {
    this.setGridsterOptions();
  }

  ngOnDestroy() {
    this.selectedSubscription.unsubscribe();
  }

  lastTab() {
    console.log('Elements in last tab ', this.element);
    const childObject = this.element['childs'];
    const childObjArray = Object.keys(childObject);
    this.lastTabIndex = childObjArray.length - 1;
    this.lastTabValue = childObject[childObjArray[this.lastTabIndex]];
  }

  sortOrder = (a: any, b: any): number => {
    if (this.tabs !== undefined) {
      console.log('This is sort', a, b, this.tabs);
      return this.tabs[a.key]['1240'].layout.x >
        this.tabs[b.key]['1240'].layout.x
        ? 1
        : -1;
    } else return 0;
  };

  arrangeTabs() {
    this.tabChilds = Object.keys(structuredClone(this.element.childs));
    // this.tabs = this.tabs.sort((a: string, b: string) => {
    //   if (
    //     this.element.childs[a]['1240'].layout.x <
    //     this.element.childs[b]['1240'].layout.x
    //   ) {
    //     return -1;
    //   } else {
    //     return 1;
    //   }
    // });
  }

  ngAfterViewInit() {
    setTimeout(() => {
      const containerElement = this.header?.nativeElement;
      let headerWidth = containerElement?.offsetWidth;
      let useableTabArea = headerWidth - 16 - 150;

      let noOfTabsFloor = Math.floor(useableTabArea / 180);
      let noOfTabsDecimal = useableTabArea / 180;

      this.noOfTabs = noOfTabsFloor;
      if (noOfTabsDecimal - noOfTabsFloor > 0.8) {
        this.noOfTabs += 1;
      }
      this.checkPagination();

      //different gridsterOptions for magic mode tab (used in sidenav as toolbox)
      if (this.magicModeEnabled && this.element.elementType !== 3) {
        this.gridsterOptions = {
          gridType: GridType.VerticalFixed,
          compactType: CompactType.None,
          margin: 0,
          outerMargin: true,
          outerMarginTop: null,
          outerMarginRight: null,
          outerMarginBottom: null,
          outerMarginLeft: null,
          useTransformPositioning: true,
          mobileBreakpoint: 2,
          minCols: 13,
          maxCols: 13,
          minRows: 1,
          maxRows: 10000,
          maxItemCols: 60,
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
    }, 20);

    this.setGridsterOptions();
  }

  setGridsterOptions() {
    this.gridsterTabOptions = {
      itemChangeCallback: (item: any, itemComponent: any) => {
        this.onTabChanged(itemComponent.el?.id, item);
      },
      gridType: GridType.HorizontalFixed,
      compactType: CompactType.CompactLeftAndUp,
      margin: 0,
      outerMargin: true,
      outerMarginTop: null,
      outerMarginRight: null,
      outerMarginBottom: null,
      outerMarginLeft: null,
      useTransformPositioning: true,
      mobileBreakpoint: 200,
      minCols: 0,
      maxCols: 4,
      minRows: 1,
      maxRows: 1,
      maxItemCols: 4,
      minItemCols: 1,
      maxItemRows: 1,
      minItemRows: 1,
      maxItemArea: 50000,
      minItemArea: 1,
      defaultItemCols: 1,
      defaultItemRows: 1,
      fixedRowHeight: 40,
      fixedColWidth: 180,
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
        delayStart: 100,
        start: (item: any, itemComponent: any) => {
          this.OnDragStart(item, itemComponent);
        },
        stop: (item: any, itemComponent: any) => {
          this.OnDragStop(item, itemComponent);
        },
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

      disableScrollVertical: true,
      disableScrollHorizontal: true,
      enableBoundaryControl: true,

      pushDirections: { north: true, east: true, south: true, west: true },
      pushResizeItems: false,
      displayGrid: DisplayGrid.Always,
      disableWindowResize: false,
      disableWarnings: false,
      scrollToNewItems: false,
    };
  }

  @HostListener('window:resize', ['$event'])
  onResize(event: any) {
    clearTimeout(this.resizeTimeout);
    this.resizeTimeout = setTimeout(() => {
      this.checkPagination();
      if (this.magicModeEnabled && this.element.elementType !== 3) {
        this.gridsterOptions = {
          gridType: GridType.VerticalFixed,
          compactType: CompactType.None,
          margin: 0,
          outerMargin: true,
          outerMarginTop: null,
          outerMarginRight: null,
          outerMarginBottom: null,
          outerMarginLeft: null,
          useTransformPositioning: true,
          mobileBreakpoint: 2,
          minCols: 13,
          maxCols: 13,
          minRows: 1,
          maxRows: 10000,
          maxItemCols: 60,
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
      } else {
        this.gridsterOptions = {
          gridType: GridType.VerticalFixed,
          compactType: CompactType.None,
          margin: 0,
          outerMargin: true,
          outerMarginTop: null,
          outerMarginRight: null,
          outerMarginBottom: null,
          outerMarginLeft: null,
          useTransformPositioning: true,
          mobileBreakpoint: 2,
          minCols: this.element.layout.cols,
          maxCols: this.element.layout.cols,
          minRows: 1,
          maxRows: 10000,
          maxItemCols: 60,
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
      this.gridsterOptions = structuredClone(this.gridsterOptions);
    }, 500);
  }

  checkPagination() {
    this.visibleTabEnd = this.visibleTabStart + this.noOfTabs - 1;

    if (this.visibleTabStart <= 0) {
      this.previousDisabled = true;
    } else {
      this.previousDisabled = false;
    }

    if (this.visibleTabEnd >= this.totalTabs) {
      this.nextDisabled = true;
    } else {
      this.nextDisabled = false;
    }
  }

  changeTabHamburger(tab: FieldInterface, index: number) {
    if (index > this.visibleTabEnd) {
      const containerElement = this.scrollableTabHeader.nativeElement;
      containerElement.scrollBy({
        left: (index - this.visibleTabEnd) * this.tabWidth, // Scroll by 50px horizontally
        behavior: 'smooth', // Use smooth transition
      }); // Scroll right by 50 pixels
      this.visibleTabStart = index - this.noOfTabs + 1;
      this.visibleTabEnd = this.visibleTabStart + this.noOfTabs - 1;
      this.checkPagination();
    }
    if (index < this.visibleTabStart) {
      const containerElement = this.scrollableTabHeader.nativeElement;
      containerElement.scrollBy({
        left: -(index + this.visibleTabEnd) * this.tabWidth, // Scroll by 50px horizontally
        behavior: 'smooth', // Use smooth transition
      }); // Scroll right by 50 pixels
      this.visibleTabStart = index;
      this.visibleTabEnd = this.visibleTabStart + this.noOfTabs - 1;

      this.checkPagination();
    }
    this.activeTabIndex = index;
    this.commonService.setTabIndexes(this.element.key, this.activeTabIndex);
    this.changeTabPolicy();
  }

  changeTab(tab: any, index: number, cta = true) {
    this.activeTabIndex = index;
    this.commonService.setTabIndexes(this.element.key, this.activeTabIndex);
    this.changeTabPolicy();
    if (cta) this.commonService.callCta(tab);
  }

  changeTabPolicy() {
    let objectKeys = Object.keys(this.element.childs);
    let key = objectKeys[this.activeTabIndex];
    this.gridsterPolicy = this.element.childs[key].childs || {};
    console.log('New Child Policy', structuredClone(this.gridsterPolicy));
  }

  paginationPrevious() {
    if (!this.previousDisabled) {
      const containerElement = this.scrollableTabHeader.nativeElement;
      containerElement.scrollBy({
        left: -1 * this.tabWidth, // Scroll by 50px horizontally
        behavior: 'smooth', // Use smooth transition
      });
      this.visibleTabEnd++;
      this.visibleTabStart--;
      this.checkPagination();
    }
  }

  paginationNext() {
    if (!this.nextDisabled) {
      const containerElement = this.scrollableTabHeader.nativeElement;
      containerElement.scrollBy({
        left: this.tabWidth, // Scroll by 50px horizontally
        behavior: 'smooth', // Use smooth transition
      }); // Scroll right by 50 pixels
      this.visibleTabEnd--;
      this.visibleTabStart++;
      this.checkPagination();
    }
  }

  addNewTab() {
    
    // for(let addTAndC of this.addTabAndContainer){
    this.addFieldsForNewTab(this.addTabAndContainer[this.tabIndex]);
    // }
    let newTabKey = 'Tab' + +Math.floor(1000 + Math.random() * 9000);
    let allTabNames = [];
    for (let tab in this.element.childs) {
      let str = this.element.childs[tab].label;
      allTabNames.push(str);
    }

    let index = this.totalTabs + 1;
    if (allTabNames.includes('Tab ' + index)) {
      while (allTabNames.includes('Tab ' + index)) {
        index++;
      }
    }

    this.totalTabs++;
    this.nextDisabled = false;

  }

  addFieldsForNewTab(type: string) {
    const apiData = {
      ...this.commonApiData,
      data: {
        type: 0,
        dbConfig: {
          source: 'devices',
          index: false,
          dbType: 0,
        },
      },
      viewMapId: this.viewMapId,
      source: 'fields',
    };
    this.backendService.write(apiData).subscribe(
      (result: any) => {
        console.log('Field data ', result);
        if (result.savedData != undefined) {
          this.snackBar.openFromComponent(ToasterComponent, {
            duration: 5000,
            horizontalPosition: 'start',
            verticalPosition: 'bottom',
            data: {
              isSuccess: true,
              title: 'Successfully created field',
            },
          });
          console.log('Field saved data ', result.savedData);
          this.fieldData.push(result.savedData);
          this.addFieldViewForNewTab(result.savedData, type);
        } else if ('error' in result) {
          this.snackBar.openFromComponent(ToasterComponent, {
            duration: 5000,
            horizontalPosition: 'start',
            verticalPosition: 'bottom',
            data: {
              isError: true,
              title: 'Some error occured while creating field',
            },
          });
        }
      },
      (err) => {
        console.log('Error in tab while adding fields: ', err);
      }
    );
  }

  addFieldViewForNewTab(field: FieldInterface, type: string) {
    console.log('Field in add field view ', field);
    console.log('Type in add field view ', type);
    const fieldViewData: { cta: object; '1240': object; theme?: object } = {
      cta: this.lastTabValue['1240']?.cta || this.lastTabValue.cta,
      '1240': {
        layout:
          type == 'tab'
            ? {
                x:
                  this.lastTabValue['1240'].layout.x + 1 ||
                  this.lastTabValue.layout.x + 1,
                y: 0,
                rows: 1,
                cols: 1,
              }
            : {
                x: 0,
                y: 1,
                rows: 60,
                cols: 60,
              },
        valRepresentation: 26,
        fValue: 2,
      },
    };
    if (type == 'tab') {
      fieldViewData['theme'] = this.lastTabValue['1240'].theme;
    }
    const fieldViewApiData = {
      ...this.commonApiData,
      data: {
        fields_id: field._id,
        name: field._id,
        view: fieldViewData,
      },
      source: 'fieldviews',
    };
    this.backendService.write(fieldViewApiData).subscribe(
      (result) => {
        console.log('Tab field added ', result);
        this.fieldViewData.push(result.savedData);
        this.tabIndex++;
        if (type == 'tab') {
          this.addFieldInViewMap = {
            key: field.key,
            fieldviews_id: result.savedData._id,
          };
        } else if (type == 'container') {
          this.addFieldInViewMap = {
            ...this.addFieldInViewMap,
            childs: {
              [field['_id'] as string]: {
                key: field.key,
                fieldviews_id: result.savedData._id,
              },
            },
          };
          this.insertInViewMap(this.addFieldInViewMap);
        }
        console.log('Tab index in add new Field views ', this.tabIndex);
        if (this.tabIndex < this.addTabAndContainer.length) {
          this.addFieldsForNewTab(this.addTabAndContainer[this.tabIndex]);
        }
      },
      (error) => {
        console.log('Error in tab while adding field view ', error);
      }
    );
  }

  // field: FieldInterface, fieldView: FieldInterface
  insertInViewMap(obj: any) {
    let id: string = this.fieldData[0]._id || '';
    // if (id !== '') {
    //   if (this.gridKey == 'header') {
    //     this.viewMap.header[id] = obj;
    //   } else if (this.gridKey == 'body') {
    //     this.viewMap.body[id] = obj;
    //   } else if (this.gridKey == 'footer') {
    //     this.viewMap.footer[id] = obj;
    //   }
    // }
    console.log('Obj in insert in view Map ', structuredClone(obj));
    console.log('ViewMap inserted', structuredClone(this.viewMap));
    console.log('Grid key in tab ', this.gridKey);
    insertIntoViewMap(this.viewMap['body'], this.gridKey, obj, id);
    console.log('ViewMap After insert into ', structuredClone(this.viewMap));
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
      query: [['_id', 'in', ['00000002']]],
    };
    this.backendService.updateAPI(data).subscribe(
      (result: any) => {
        console.log('result of update viewMap', result);
        this.gridsterPolicy[id] = newField;
        this.gridsterPolicy = structuredClone(this.gridsterPolicy);
        let floatingWindow = structuredClone(newField);
        console.log('Floating Window', this.fieldViewData, this.fieldData);
        this.element.childs[id] = {
          '1240': this.fieldViewData[0].view['1240'],
          label: this.fieldData[0].label,
          cta:
            this.fieldViewData[0]['1240']?.cta || this.fieldViewData[0]['cta'],
        };
        this.cloneTabs = structuredClone(this.element.childs);
        this.lastTab();
        this.tabIndex = 0;
        this.changeTab(newField, this.lastTabIndex, false);
        floatingWindow['fieldviews_id'] = this.fieldViewData[0]._id;
        console.log('Sending data to floating window ', floatingWindow);
        this.commonService.handleSelect({
          field: floatingWindow as FloatingWindowInterface,
          action: 'create',
        });
        this.snackBar.openFromComponent(ToasterComponent, {
          duration: 5000,
          horizontalPosition: 'start',
          verticalPosition: 'bottom',
          data: {
            isSuccess: true,
            title: 'Successfully updated',
          },
        });
      },
      (err) => {
        console.log('search error: ', err);
      }
    );

    let newField = { ...this.fieldData[0], ...this.fieldViewData[0].view };
    newField = insertFieldViewsIntoScreenSize(newField);
    // ! SEVERE SCREEN SIZE HARDCODE
    if (isNotPresent(newField['1240'].visible)) {
      newField['1240'].visible = {
        isVisible: true,
      };
    }
    // ! ---------------------------

    // console.log(
    //   'Updated Policy',
    //   this.gridsterPolicy,
    //   field,
    //   fieldView,
    //   newField
    // );
  }

  selectItem(item: any, event: any): void {
    console.log('Calling Set');
    event.stopPropagation();
    if (this.magicModeEnabled) {
      if (item !== undefined)
        this.commonService.setSelectedElement({
          key: item,
          grid: GRID_TYPES[3],
        });
    }
  }

  selectItemTab(item: any, event: any): void {
    console.log('Calling Set');
    event.stopPropagation();
    if (this.magicModeEnabled) {
      if (item !== undefined)
        this.commonService.setSelectedElement({
          key: item,
          grid: GRID_TYPES[5],
        });
    }
  }

  drop(event: CdkDragDrop<string[]>): void {
    moveItemInArray(this.tabChilds, event.previousIndex, event.currentIndex);
  }

  onTabChanged(item: any, element: any) {
    clearTimeout(this.resizeTimeout);
    this.resizeTimeout = setTimeout(() => {
      if (this.magicModeEnabled && this.callUpdateTabApi) {
        console.log('Tab Changed Happened', item);
        let keys = Object.keys(this.tabs);
        for (let child of keys) {
          let clone = this.cloneTabs[child];
          let og = this.tabs[child];
          console.log(
            'There is a change in',
            og['1240'].layout,
            clone['1240'].layout,
            og.key
          );
          if (clone['1240'].layout.x != og['1240'].layout.x) {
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
        this.cloneTabs = structuredClone(this.element.childs);
      }
    }, 20);
    console.log('Item changed', item, element);
  }

  OnDragStart(item: any, itemComponent: any) {
    clearTimeout(this.resizeTimeout);
    this.resizeTimeout = setTimeout(() => {
      console.log('Drag has started genuinely', item, itemComponent.el?.id);
      this.callUpdateTabApi = true;
    }, 200);
  }

  OnDragStop(item: any, itemComponent: any) {
    // console.log('Drag has started genuinely', item, itemComponent.el?.id);
    this.callUpdateTabApi = false;
  }

  tabSelect() {
    if (this.magicModeEnabled && this.tabSelected == '') {
      let newField = {
        field: this.element,
        action: 'edit',
      };
      const element = document.getElementById(this.element.key);
      this.renderer.setStyle(element, 'border', '1px solid #326EE9');
      this.tabSelected = this.element.key;
      this.commonService.handleSelect(newField);
    } else if (this.magicModeEnabled && this.tabSelected !== '') {
      const element = document.getElementById(this.element.key);
      this.renderer.setStyle(element, 'border', 'none');
      this.tabSelected = '';
    }
  }
}
