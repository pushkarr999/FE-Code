import { __decorate } from "tslib";
import { Component, Input, } from '@angular/core';
import { GridStack } from 'gridstack';
let DigitalTwinComponent = class DigitalTwinComponent {
    ngAfterViewInit() {
        this.initializeGridStack();
    }
    constructor(renderer, el) {
        this.renderer = renderer;
        this.el = el;
        this.element = {};
        this.isMagicModal = false;
    }
    initializeGridStack() {
        console.log('initializeGridStack in canvas ');
        // if (this.element.key !== undefined) {
        let gridELement = document.getElementById(this.element._id + (this.isMagicModal ? 'fullScreen' : ''));
        if (gridELement) {
            if (this.grid) {
                this.grid.destroy(false); // Destroy the existing GridStack instance to reinitialize
            }
            this.rowOptions = {
                animate: false,
                handle: '.drag',
                disableDrag: false,
                disableResize: false,
                staticGrid: false,
                cellHeight: 24,
                margin: '10px',
                minRow: this.element.rowCount || 50,
                maxRow: this.element.rowCount || 50,
                float: true,
                alwaysShowResizeHandle: true,
                acceptWidgets: function (el) {
                    let id = el.getAttribute('id') || '0';
                    return (id == 'newFields' || id == 'components' || id == 'existingField');
                },
                draggable: {
                    handle: '.drag',
                    scroll: true,
                },
                resizable: {
                // handles: 'se',
                },
            };
            this.grid = GridStack.init(this.rowOptions, gridELement);
            this.grid.disable();
            this.grid.column(this.element.columnCount || 10, 'none');
            // const component = this.el.nativeElement.getElementById(
            //   this.element._id,
            // );
            // this.renderer.setStyle(component, 'visibility', 'hidden');
            // this.gridstackEventListener();
            // this.gridInitialized = true;
            // this.commonService.setGridInitialized(this.element.parentGridKey);
        }
        // }
    }
};
__decorate([
    Input()
], DigitalTwinComponent.prototype, "element", void 0);
__decorate([
    Input()
], DigitalTwinComponent.prototype, "isMagicModal", void 0);
DigitalTwinComponent = __decorate([
    Component({
        selector: 'app-digital-twin',
        templateUrl: './digital-twin.component.html',
        styleUrls: ['./digital-twin.component.scss'],
    })
], DigitalTwinComponent);
export { DigitalTwinComponent };
//# sourceMappingURL=digital-twin.component.js.map