import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Router } from '@angular/router';
import { CompactType, DisplayGrid, GridType } from 'angular-gridster2';
import { CommonService } from 'src/app/core/commonServices/common.service';
import { isNotPresent } from 'src/app/utilities/helpers';
import FieldInterface from 'src/app/utilities/interfaces/field.interface';

@Component({
  selector: 'app-button',
  templateUrl: './button.component.html',
  styleUrls: ['./button.component.scss'],
})
export class ButtonComponent {
  @Input() element!: FieldInterface;
  @Output() submitEmitter: EventEmitter<any> = new EventEmitter();
  isMenuOpen: boolean = false;
  isLinkActive: boolean = false;
  isMagicMode: boolean = false;
  isLoading: boolean = false;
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

  constructor(private commonService: CommonService, private router: Router) {}

  ngOnInit() {
    if(this.router.url.includes('magic')){
      this.isMagicMode = true;
    }
    if(this.isMagicMode){
      event?.preventDefault();
      event?.stopImmediatePropagation(); 
    }
    if (this.element) {
      console.log('element passed to app-button', this.element);
    }
  }

  callCta(item: FieldInterface) {
    if (!this.isLoading) {
      console.log('clicked..');

      this.isLoading = !this.isLoading;

      const editMode = this.commonService.getEditMode();

      this.isMenuOpen = !this.isMenuOpen;

      if (
        editMode &&
        item.cta !== undefined &&
        item.cta['click'].detail.url == 'closeMagic'
      ) {
        this.commonService.callCta(item);
      }
      if (!editMode) {
        if (!isNotPresent(item.cta)) {
          this.commonService.callCta(item);
        }
        this.submitEmitter.emit();
      }
    }

    setTimeout(() => {
      this.isLoading = !this.isLoading;
    }, 3000);
  }
  closeMenu() {
    this.isMenuOpen = !this.isMenuOpen;
  }
}
