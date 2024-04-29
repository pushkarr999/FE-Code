import { isNotPresent } from './../../../../utilities/helpers';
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
  VAL_REPRESENTATION: EnumInterface = VAL_REPRESENTATION;
  @Input() gridsterOptions!: GridsterConfig;
  @Input() tableData!: { [key: string]: any };
  isMagic: boolean = false;
  @ViewChild('gridster') gridsterComponent!: GridsterComponent;
  columnWidth!: number;
  numberOfCols: number = 60;
  selectedItem!: FieldInterface | null;
  resizeTimeout!: ReturnType<typeof setTimeout>;


  setGridsterOptions() {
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
      minCols: this.numberOfCols,
      maxCols: this.numberOfCols,
      minRows: 1,
      maxRows: 100,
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
  }

  constructor(private commonService: CommonService, private router: Router) {
    console.log('isMagic', this.isMagic);
  }

  field: FieldInterface = {
    fKey: 'key1',
    fLabel: 'label1',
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
    const str = localStorage.getItem('breadcrumb');

    console.log('>>>>>', str);

    if (str != null) {
      this.breadcrumb = JSON.parse(str);
    }
    console.log('>>>>>>', this.breadcrumb);

    console.log('received policy', this.gridsterPolicy);
  }

  ngAfterViewInit(): void {
    // this.onResized();
    this.calculateColumnWidth();
  }

  ngOnChanges(changes: SimpleChanges): void {
    console.log('changes have occurred',changes);
  }


  @HostListener('window:resize', ['$event'])
  onResize(event: any) {
    clearTimeout(this.resizeTimeout);
    this.resizeTimeout = setTimeout(() => {
      // this.windowWidth = window.innerWidth;
      this.calculateColumnWidth();
      console.log("window width changed",window.innerWidth);
    }, 500);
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
  }

  // onClick(item: FieldInterface) {
  //   if (item.fKey !== 'reset') {
  //     // let value = item.routeTo;
  //     let route = `/${value}`;
  //     if (this.router.url != route) {
  //       this.router.navigateByUrl(route).then((x: any) => {
  //         console.log(x, 'navigation output');
  //         const newBreadcrumb = { label: item.fLabel, url: route };
  //         this.breadcrumb.push(newBreadcrumb);
  //         localStorage.setItem('breadcrumb', JSON.stringify(this.breadcrumb));
  //       });
  //     }
  //   } else {
  //     this.breadcrumb.splice(0, this.breadcrumb.length);
  //     let value = item.routeTo;
  //     let route = `/${value}`;
  //     this.router.navigateByUrl(route);
  //     const newBreadcrumb = {
  //       label: 'pneumonoultramicroscopicsilicovolcanoconiosis',
  //       url: '/',
  //     };
  //     this.breadcrumb.push(newBreadcrumb);
  //     localStorage.setItem('breadcrumb', JSON.stringify(this.breadcrumb));
  //   }
  // }
}
