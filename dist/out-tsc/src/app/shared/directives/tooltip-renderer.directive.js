import { __decorate } from "tslib";
import { Directive, Input, HostListener, } from '@angular/core';
import { ComponentPortal } from '@angular/cdk/portal';
import { CustomTooltipComponent } from '../atomicComponents/customTooltip/custom-tooltip.component';
let ToolTipRendererDirective = class ToolTipRendererDirective {
    constructor(_overlay, _overlayPositionBuilder, _elementRef) {
        this._overlay = _overlay;
        this._overlayPositionBuilder = _overlayPositionBuilder;
        this._elementRef = _elementRef;
        this.showToolTip = true;
        // Input flag to decide whether to use mousemove or positionStrategy
        this.useMousePosition = false;
        this._overlayRef = null;
        this._lastPositionUpdateTime = 0;
        this._throttleDelay = 10; // Milliseconds between position updates for throttling
    }
    ngOnInit() {
        if (!this.showToolTip && this.text == undefined) {
            return;
        }
        // Only create overlay if tooltip should be shown and text exists
        if (!this.showToolTip || !this.text?.trim()) {
            return;
        }
        if (this.text != undefined) {
            if (this.useMousePosition) {
                // No position strategy when using mouse position
                this._overlayRef = this._overlay.create();
            }
            else {
                // Use position strategy based on the host element
                const positionStrategy = this._overlayPositionBuilder
                    .flexibleConnectedTo(this._elementRef)
                    .withPositions([
                    {
                        originX: 'center',
                        originY: 'bottom',
                        overlayX: 'center',
                        overlayY: 'top',
                        offsetY: 5,
                    },
                ]);
                this._overlayRef = this._overlay.create({ positionStrategy });
            }
        }
    }
    show(event) {
        if (this._overlayRef && !this._overlayRef.hasAttached()) {
            const tooltipRef = this._overlayRef.attach(new ComponentPortal(CustomTooltipComponent));
            tooltipRef.instance.text = this.text; // Set the text of the tooltip
            // If we're using mouse position, update position on mousemove
            if (this.useMousePosition) {
                this.updateTooltipPosition(event);
            }
        }
    }
    onMouseMove(event) {
        // Throttle the position updates to improve performance
        if (this.useMousePosition) {
            const now = Date.now();
            if (now - this._lastPositionUpdateTime > this._throttleDelay) {
                this._lastPositionUpdateTime = now;
                this.updateTooltipPosition(event);
            }
        }
    }
    updateTooltipPosition(event) {
        if (this._overlayRef && this._overlayRef.hasAttached()) {
            const overlayElement = this._overlayRef.overlayElement;
            overlayElement.style.transform = `translate(${event.clientX + 10}px, ${event.clientY + 10}px)`;
        }
    }
    hide() {
        this.closeToolTip();
    }
    ngOnDestroy() {
        this.closeToolTip(true);
    }
    closeToolTip(dispose = false) {
        if (this._overlayRef) {
            this._overlayRef.detach();
            if (dispose) {
                this._overlayRef.dispose();
                this._overlayRef = null;
            }
        }
    }
};
__decorate([
    Input()
], ToolTipRendererDirective.prototype, "showToolTip", void 0);
__decorate([
    Input(`customToolTip`)
], ToolTipRendererDirective.prototype, "text", void 0);
__decorate([
    Input()
], ToolTipRendererDirective.prototype, "contentTemplate", void 0);
__decorate([
    Input()
], ToolTipRendererDirective.prototype, "useMousePosition", void 0);
__decorate([
    HostListener('mouseenter', ['$event'])
], ToolTipRendererDirective.prototype, "show", null);
__decorate([
    HostListener('mousemove', ['$event'])
], ToolTipRendererDirective.prototype, "onMouseMove", null);
__decorate([
    HostListener('mouseleave')
], ToolTipRendererDirective.prototype, "hide", null);
ToolTipRendererDirective = __decorate([
    Directive({
        selector: '[customToolTip]',
    })
], ToolTipRendererDirective);
export { ToolTipRendererDirective };
//# sourceMappingURL=tooltip-renderer.directive.js.map