import {
  Directive,
  Input,
  TemplateRef,
  ElementRef,
  OnInit,
  HostListener,
  ComponentRef,
  OnDestroy,
} from '@angular/core';
import {
  Overlay,
  OverlayPositionBuilder,
  OverlayRef,
} from '@angular/cdk/overlay';
import { ComponentPortal } from '@angular/cdk/portal';
import { CustomTooltipComponent } from '../atomicComponents/customTooltip/custom-tooltip.component';

@Directive({
  selector: '[customToolTip]',
})
export class ToolTipRendererDirective {
  @Input() showToolTip: boolean = true;
  @Input(`customToolTip`) text!: string | undefined;
  @Input() contentTemplate!: TemplateRef<any>;

  // Input flag to decide whether to use mousemove or positionStrategy
  @Input() useMousePosition: boolean = false;

  private _overlayRef: OverlayRef | null = null;
  private _lastPositionUpdateTime = 0;
  private _throttleDelay = 10; // Milliseconds between position updates for throttling

  constructor(
    private _overlay: Overlay,
    private _overlayPositionBuilder: OverlayPositionBuilder,
    private _elementRef: ElementRef
  ) {}

  ngOnInit() {
        console.log('Using mouse position for tooltip before',this.showToolTip,this._overlayRef,this.text);
        if (!this.showToolTip && this.text == undefined) {
      return;
    }

    // Only create overlay if tooltip should be shown and text exists
    if (!this.showToolTip || !this.text?.trim()) {
      return;
    }

    if (this.text != undefined) {
      if (this.useMousePosition) {
        console.log('Using mouse position for tooltip');
        // No position strategy when using mouse position
        this._overlayRef = this._overlay.create();
      } else {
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

  @HostListener('mouseenter', ['$event'])
  show(event: MouseEvent) {
    if (this._overlayRef && !this._overlayRef.hasAttached()) {
      const tooltipRef: ComponentRef<CustomTooltipComponent> =
        this._overlayRef.attach(new ComponentPortal(CustomTooltipComponent));

      tooltipRef.instance.text = this.text as string; // Set the text of the tooltip

      // If we're using mouse position, update position on mousemove
      if (this.useMousePosition) {
        this.updateTooltipPosition(event);
      }
    }
  }

  @HostListener('mousemove', ['$event'])
  onMouseMove(event: MouseEvent) {
    // Throttle the position updates to improve performance
    if (this.useMousePosition) {
      const now = Date.now();
      if (now - this._lastPositionUpdateTime > this._throttleDelay) {
        this._lastPositionUpdateTime = now;
        this.updateTooltipPosition(event);
      }
    }
  }

  private updateTooltipPosition(event: MouseEvent) {
    if (this._overlayRef && this._overlayRef.hasAttached()) {
      const overlayElement = this._overlayRef.overlayElement;
      overlayElement.style.transform = `translate(${event.clientX + 10}px, ${
        event.clientY + 10
      }px)`;
    }
  }

  @HostListener('mouseleave')
  hide() {
    this.closeToolTip();
  }

  ngOnDestroy() {
    this.closeToolTip(true);
  }

  private closeToolTip(dispose = false) {
    if (this._overlayRef) {
      this._overlayRef.detach();

      if (dispose) {
        this._overlayRef.dispose();
        this._overlayRef = null;
      }
    }
  }
}
