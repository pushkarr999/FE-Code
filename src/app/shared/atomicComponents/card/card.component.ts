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
import FieldInterface from 'src/app/utilities/interfaces/field.interface';

@Component({
  selector: 'app-card',
  templateUrl: './card.component.html',
  styleUrls: ['./card.component.scss'],
})
export class CardComponent implements AfterViewInit {
  @Input() element!: FieldInterface;
  @ViewChild('cardContainer') cardContainer!: ElementRef;
  @Input() magicModeEnabled!: boolean;

  constructor(private commonService: CommonService) {}

  gridsterOptions: GridsterConfig = {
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

    fixedRowHeight: 16,
    fixedColWidth: 16,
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

  ngOnInit() {
    console.log('CARDS Input  ', this.element, this.element.elementType);
    this.commonService
      .getMagicModeToggle()
      .subscribe((element: { [key: string]: string | boolean }) => {
        if (typeof element['isMagicEnabled'] == 'boolean')
          this.magicModeEnabled = element['isMagicEnabled'];
      });
  }

  ngAfterViewInit() {
    setTimeout(() => {
      this.setGridsterOptions();
    }, 500);
  }

  //---handles resize events to resize gridster of card
  // onResized() {
  //   window.dispatchEvent(new Event('resize'));
  //   // this.setGridsterOptions();
  // }

  // @HostListener('window:resize', ['$event'])
  // windowResized() {
  //   this.onResized();
  // }
  resizeTimeout!: ReturnType<typeof setTimeout>;
  // @HostListener('window:resize', ['$event'])
  // onResize(event: Event) {
  //   clearTimeout(this.resizeTimeout);
  //   this.resizeTimeout = setTimeout(() => {
  //     // this.windowWidth = window.innerWidth;
  //     console.log('CARD RESIZED');

  //     this.setGridsterOptions();
  //   }, 500);
  // }

  //top nav options
  setGridsterOptions() {
    if (this.cardContainer && this.cardContainer.nativeElement) {
      const headerWidth = this.cardContainer.nativeElement.offsetWidth;
      const headerHeight = this.cardContainer.nativeElement.offsetHeight;

      this.gridsterOptions = {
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

        fixedRowHeight: headerHeight / 12,
        fixedColWidth: headerWidth,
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
  }
}
