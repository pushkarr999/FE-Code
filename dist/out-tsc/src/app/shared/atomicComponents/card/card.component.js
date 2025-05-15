import { __decorate } from "tslib";
import { Component, Input, ViewChild, } from '@angular/core';
import { CompactType, DisplayGrid, GridType, } from 'angular-gridster2';
let CardComponent = class CardComponent {
    constructor(commonService) {
        this.commonService = commonService;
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
    }
    ngOndestroy() {
        if (this.magicModeToggleSubscription)
            this.magicModeToggleSubscription.unsubscribe();
    }
    ngOnInit() {
        this.magicModeToggleSubscription = this.commonService
            .getMagicModeToggle()
            .subscribe((element) => {
            if (typeof element['isMagicEnabled'] == 'boolean')
                this.magicModeEnabled = element['isMagicEnabled'];
        });
    }
    ngAfterViewInit() {
        setTimeout(() => {
            this.setGridsterOptions();
        }, 500);
    }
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
};
__decorate([
    Input()
], CardComponent.prototype, "element", void 0);
__decorate([
    ViewChild('cardContainer')
], CardComponent.prototype, "cardContainer", void 0);
__decorate([
    Input()
], CardComponent.prototype, "magicModeEnabled", void 0);
CardComponent = __decorate([
    Component({
        selector: 'app-card',
        templateUrl: './card.component.html',
        styleUrls: ['./card.component.scss'],
    })
], CardComponent);
export { CardComponent };
//# sourceMappingURL=card.component.js.map