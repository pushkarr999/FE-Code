import {
  AfterViewInit,
  Component,
  ElementRef,
  HostListener,
  Input,
  ViewChild,
} from '@angular/core';
import {
  CompactType,
  DisplayGrid,
  GridType,
  GridsterConfig,
} from 'angular-gridster2';
import { CommonService } from 'src/app/core/commonServices/common.service';
import { isNotPresent } from 'src/app/utilities/helpers';
import FieldInterface from 'src/app/utilities/interfaces/field.interface';
import ViewMapInterface from 'src/app/utilities/interfaces/viewMap.interface';

@Component({
  selector: 'app-tabs',
  templateUrl: './tabs.component.html',
  styleUrls: ['./tabs.component.scss'],
})
export class TabsComponent implements AfterViewInit {
  @Input() element!: any;
  @Input() activeTabIndex: number = 0;
  @Input() bgColor!: string;
  @Input() viewMap!: ViewMapInterface;
  @Input() viewMapId!: string;
  activeTab!: FieldInterface;
  @Input() isMagic: boolean = true;

  visibleTabStart: number = 0;
  visibleTabEnd: number = 0;
  totalTabs: any = 0;
  tabWidth: number = 180;
  previousDisabled: boolean = false;
  nextDisabled: boolean = false;
  resizeTimeout!: ReturnType<typeof setTimeout>;
  noOfTabs: number = 0;
  @Input() magicModeEnabled: boolean = false;

  addIcon!: FieldInterface;
  frontArrow!: FieldInterface;
  backArrow!: FieldInterface;
  hamburger!: FieldInterface;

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

  @ViewChild('scrollableTabHeader') scrollableTabHeader!: ElementRef;
  @ViewChild('header') header!: ElementRef;

  constructor(private commonService: CommonService) {}

  getObjectKeys(obj: FieldInterface): string[] {
    return Object.keys(obj);
  }

  ngOnInit() {
    //set Tab Index or get if re-init
    this.magicModeEnabled = this.commonService.getMagicMode();

    let tabIndexes = this.commonService.getTabIndexes();
    console.log('TAB INIT CALLED', tabIndexes);
    if (isNotPresent(tabIndexes[this.element.key])) {
      console.log('TAB INIT CALLED', this.activeTabIndex);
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
        if (typeof element['isMagicEnabled'] == 'boolean')
          this.magicModeEnabled = element['isMagicEnabled'];
      });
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

    // this.setGridsterOptions();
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
        console.log('Tabs init changed');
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
    console.log('Resize event called', event);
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
      console.log('Visible Tab', this.visibleTabStart, this.visibleTabEnd);
    }
    if (index < this.visibleTabStart) {
      console.log('Hi');
      const containerElement = this.scrollableTabHeader.nativeElement;
      containerElement.scrollBy({
        left: -(index + this.visibleTabEnd) * this.tabWidth, // Scroll by 50px horizontally
        behavior: 'smooth', // Use smooth transition
      }); // Scroll right by 50 pixels
      this.visibleTabStart = index;
      this.visibleTabEnd = this.visibleTabStart + this.noOfTabs - 1;
      console.log('Visible Tab', this.visibleTabStart, this.visibleTabEnd);
      this.checkPagination();
    }
    this.activeTabIndex = index;
    this.commonService.setTabIndexes(this.element.key, this.activeTabIndex);
    this.changeTabPolicy();
  }

  changeTab(tab: FieldInterface, index: number) {
    this.activeTabIndex = index;
    this.commonService.setTabIndexes(this.element.key, this.activeTabIndex);
    this.changeTabPolicy();
    this.commonService.callCta(tab);
  }

  changeTabPolicy() {
    let objectKeys = Object.keys(this.element.childs);
    let key = objectKeys[this.activeTabIndex];
    this.gridsterPolicy = this.element.childs[key].childs;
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
    let newTabKey = 'Tab' + +Math.floor(1000 + Math.random() * 9000);
    let allTabNames = [];
    for (let tab in this.element.childs) {
      let str = this.element.childs[tab].label;
      allTabNames.push(str);
    }

    let index = this.totalTabs + 1;
    if (allTabNames.includes('Tab ' + index)) {
      console.log('toa', this.totalTabs + 1);
      while (allTabNames.includes('Tab ' + index)) {
        index++;
      }
    }

    this.element.childs[newTabKey] = {
      label: 'Tab ' + index,
    };

    this.totalTabs++;
    this.nextDisabled = false;

  }

}
