import {
  FlexibleConnectedPositionStrategy,
  FlexibleConnectedPositionStrategyOrigin,
  Overlay,
  OverlayPositionBuilder,
  OverlayRef,
} from '@angular/cdk/overlay';
import { ComponentPortal } from '@angular/cdk/portal';
import { Component, ComponentRef, OnInit } from '@angular/core';
import { MatIcon } from '@angular/material/icon';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Router } from '@angular/router';
import {
  CompactType,
  DisplayGrid,
  GridType,
  GridsterConfig,
} from 'angular-gridster2';
import { CustomTooltipComponent } from 'src/app/shared/atomicComponents/customTooltip/custom-tooltip.component';
import { ToasterComponent } from 'src/app/shared/atomicComponents/toaster/toaster.component';
import { CommonService } from 'src/app/core/commonServices/common.service';
import FieldInterface from 'src/app/utilities/interfaces/field.interface';

@Component({
  selector: 'app-main',
  templateUrl: './main.component.html',
  styleUrls: ['./main.component.scss'],
})
export class MainComponent {
  

  constructor(private commonService : CommonService,
    private router: Router,
    private _overlay: Overlay,
    private snackBar: MatSnackBar,
    private _overlayPositionBuilder: OverlayPositionBuilder
  ) {}
  ngOnInit(): void {
    //this listens to cta emitted from uiBuilder
    this.commonService.getCtaListener().subscribe((element: FieldInterface) => {
      console.log('Got to main', element);
      if (element.cta && element?.cta['click']?.type === 1) {
        const url: any =
          element?.cta['click']?.detail?.view +
          '/' +
          element?.cta['click']?.detail?.url;
        this.router.navigateByUrl(url);
      }
    });
  }

  private _overlayRef!: OverlayRef;
  openInfoToaster() {
    this.snackBar.openFromComponent(ToasterComponent, {
      duration: 1000000000000,
      horizontalPosition: 'start',
      verticalPosition: 'bottom',
      data: {
        isInfo: true,
        title:
          'locus INTERNATIONAL CENTRE FOR ENTREPRENEURSHIP DEV dasdasdsdasdsad',
        message:
          'locus INTERNATIONAL CENTRE FOR ENTREPRENEURSHIP DEV lorem ipsum locus INTERNATIONAL CENTRE FOR ENTREPRENEURSHIP DEV locus INTERNATIONAL CENTRE FOR ENTREPRENEURSHIP DEVlocus INTERNATIONAL CENTRE FOR ENTREPRENEURSHIP DEV',
      },
    });
  }
  openWarnToaster() {
    this.snackBar.openFromComponent(ToasterComponent, {
      duration: 1000000000000,
      horizontalPosition: 'start',
      verticalPosition: 'bottom',
      data: {
        isWarn: true,
        title: 'locus INTERNATIONAL CENTRE FOR ENTREPRENEURSHIP DEV',
        message:
          'locus INTERNATIONAL CENTRE FOR ENTREPRENEURSHIP DEV lorem ipsum locus INTERNATIONAL CENTRE FOR ENTREPRENEURSHIP DEV locus INTERNATIONAL CENTRE FOR ENTREPRENEURSHIP DEVlocus INTERNATIONAL CENTRE FOR ENTREPRENEURSHIP DEV',
      },
    });
  }
  openSuccessToaster() {
    this.snackBar.openFromComponent(ToasterComponent, {
      duration: 1000000000000,
      horizontalPosition: 'start',
      verticalPosition: 'bottom',
      data: {
        isSuccess: true,
        title: 'locus INTERNATIONAL CENTRE FOR ENTREPRENEURSHIP DEV',
        message:
          'locus INTERNATIONAL CENTRE FOR ENTREPRENEURSHIP DEV lorem ipsum locus INTERNATIONAL CENTRE FOR ENTREPRENEURSHIP DEV locus INTERNATIONAL CENTRE FOR ENTREPRENEURSHIP DEVlocus INTERNATIONAL CENTRE FOR ENTREPRENEURSHIP DEV',
      },
    });
  }
  openErrorToaster() {
    this.snackBar.openFromComponent(ToasterComponent, {
      duration: 1000000000000,
      horizontalPosition: 'start',
      verticalPosition: 'bottom',
      data: {
        isError: true,
        title: 'locus INTERNATIONAL CENTRE FOR ENTREPRENEURSHIP DEV',
        message:
          'locus INTERNATIONAL CENTRE FOR ENTREPRENEURSHIP DEV lorem ipsum locus INTERNATIONAL CENTRE FOR ENTREPRENEURSHIP DEV locus INTERNATIONAL CENTRE FOR ENTREPRENEURSHIP DEVlocus INTERNATIONAL CENTRE FOR ENTREPRENEURSHIP DEV',
      },
    });
  }
  openInfoTooltip(id: any): void {
    const element = document.getElementById(id);
    console.log('opening info tooltip ', element);
    const positionStrategy = this._overlayPositionBuilder
      .flexibleConnectedTo(element as FlexibleConnectedPositionStrategyOrigin)
      .withPositions([
        {
          originX: 'start',
          originY: 'top',
          overlayX: 'start',
          overlayY: 'center',
          offsetX: (element?.offsetWidth ? element.offsetWidth : 0) + 10,
          offsetY: 5,
        },
        {
          originX: 'start',
          originY: 'top',
          overlayX: 'end',
          overlayY: 'top',
          offsetX: -(element?.offsetWidth ? element.offsetWidth : 0) + 10,
          offsetY: 5,
        },
      ]);

    this._overlayRef = this._overlay.create({
      positionStrategy: positionStrategy,
      hasBackdrop: true,
      backdropClass: 'backdropClass',
    });
    if (this._overlayRef && !this._overlayRef.hasAttached()) {
      const tooltipRef: ComponentRef<CustomTooltipComponent> =
        this._overlayRef.attach(new ComponentPortal(CustomTooltipComponent));
      tooltipRef.instance.title = 'Heading';
      tooltipRef.instance.isLeft = true;
      tooltipRef.instance.overLayRef = this._overlayRef;
      tooltipRef.instance.description =
        'Amidst the towering skyscrapers, bustling streets, and endless chatter, a solitary figure finds solace in the quiet sanctuary of a hidden garden, where time seems to stand still.';
      console.log('_overlayRef ', this._overlayRef, positionStrategy.positions);
      // console.log('_overlayRef ', this._overlayRef.updatePositio);
      // this._overlayRef.removePanelClass;
      this._overlayRef.hostElement.addEventListener('click', () => {
        console.log('_overlayRef ', this._overlayRef);
        this._overlayRef.detach();
      });
      this._overlayRef.backdropClick().subscribe((clickEvent: any) => {
        console.log('clickEvent ', clickEvent);
        console.log('_overlayRef ', this._overlayRef);
        this._overlayRef.detach();
      });
    }
  }
}
