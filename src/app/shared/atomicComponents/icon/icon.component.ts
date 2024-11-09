import { Component, Input } from '@angular/core';
import { CompactType, DisplayGrid, GridType } from 'angular-gridster2';
import { CommonService } from 'src/app/core/commonServices/common.service';
import FieldInterface from 'src/app/utilities/interfaces/field.interface';

@Component({
  selector: 'app-icon',
  templateUrl: './icon.component.html',
  styleUrls: ['./icon.component.scss'],
})
export class IconComponent {
  @Input() element!: FieldInterface;
  @Input() selected: any;
  @Input() resourceId: string = '';
  @Input() canvasId: string = '';
  isMenuOpen: boolean = false;
  menuRowHeight: number = 0;
  gridsterOptions = {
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
    minCols: 1,
    maxCols: 1,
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

  constructor(private commonService: CommonService) {}
  ngOnInit() {
    console.log('On init of icon ', this.element);
    if (this.element.hasOwnProperty('childs')) {
      for (let childs in this.element['childs']) {
        if (this.element['childs'][childs] !== undefined) {
          let childElement = this.element['childs'][childs];
          if (childElement['1240'].layout !== undefined)
            this.menuRowHeight += childElement['1240'].layout?.rows;
        }
      }
    }
  }

  closeMenu() {
    this.isMenuOpen = !this.isMenuOpen;
  }

  callCta(element: FieldInterface) {
    const editMode = this.commonService.getEditMode();
    this.isMenuOpen = !this.isMenuOpen;
    if (!editMode) {
      this.commonService.callCta(element);
    }
  }
}
