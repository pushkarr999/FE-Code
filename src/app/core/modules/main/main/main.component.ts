import { CommonModule } from '@angular/common';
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
import { NavigationEnd, Router } from '@angular/router';
import {
  CompactType,
  DisplayGrid,
  GridType,
  GridsterConfig,
} from 'angular-gridster2';
import { CustomTooltipComponent } from 'src/app/shared/atomicComponents/customTooltip/custom-tooltip.component';
import { ToasterComponent } from 'src/app/shared/atomicComponents/toaster/toaster.component';
import { CommonService } from 'src/app/core/commonServices/common.service';
import BreadcrumbInterface from 'src/app/utilities/interfaces/breadcrumb.interface';
import FieldInterface from 'src/app/utilities/interfaces/field.interface';
import { MatDialog } from '@angular/material/dialog';
import { PopupComponent } from 'src/app/shared/atomicComponents/popup/popup.component';

@Component({
  selector: 'app-main',
  templateUrl: './main.component.html',
  styleUrls: ['./main.component.scss'],
})
export class MainComponent {
  constructor(
    private commonService: CommonService,
    private _overlay: Overlay,
    private snackBar: MatSnackBar,
    private _overlayPositionBuilder: OverlayPositionBuilder,
    private router: Router,
    private dialog: MatDialog
  ) {}
  breadcrumb!: BreadcrumbInterface[];
  ngOnInit() {
    console.log('main component init', this.router);

    let breadcrumb;
    this.breadcrumb = []; //{label: "pneumonoultramicroscopicsilicovolcanoconiosis", url: "/"}
    this.commonService.setBreadcrumb(this.breadcrumb);

    this.commonService.getCtaListener().subscribe((element: FieldInterface) => {
      console.log('Got to main', element);
      if (element.cta && element?.cta['click']?.type === 1) {
        const url: string =
          element?.cta['click']?.detail?.view +
          '/' +
          element?.cta['click']?.detail?.url;
        this.router.navigateByUrl(url);

        const crumb = { label: element.label, url: url };

        this.breadcrumb = this.commonService.breadcrumb;
        const lastCrumb = this.breadcrumb[this.breadcrumb.length - 1];

        if (!this.breadcrumb.length || crumb.url != lastCrumb.url) {
          console.log(
            'get breadcrumb',
            structuredClone(this.breadcrumb),
            this.breadcrumb.length
          );

          this.breadcrumb.push(crumb);
          this.commonService.setBreadcrumb(this.breadcrumb);
        }

        element['stroke'] = true;
      }
    });
  }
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
    minCols: 60,
    maxCols: 60,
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
  gridsterPolicy: { [key: string]: FieldInterface } = {
    h1Medium: {
      valRepresentation: 0,
      isVisible: {
        '1400': true,
      },
      layout: {
        x: 1,
        y: 1,
        rows: 2,
        cols: 18,
      },
      key: 'h1Medium',
      label: 'h1Medium-pneumonoultramicroscopicsilicovolcanoconiosis',
      theme: {
        'font-family': 'Poppins',
        'font-weight': 500,
        'font-size': '1rem',
        'line-height': '1.3rem',
        color: '#212529',
        'word-wrap': 'break-word',
      },
    },
    h1Semibold: {
      valRepresentation: 0,
      isVisible: {
        '1400': true,
      },
      layout: {
        x: 1,
        y: 4,
        rows: 2,
        cols: 7,
      },
      key: 'h1Semibold',
      label: 'h1-semibold',
      theme: {
        'font-family': 'Poppins',
        'font-weight': 600,
        'font-size': '1rem',
        'line-height': '1.3rem',
        color: '#212529',
      },
    },
    h2Medium: {
      valRepresentation: 0,
      isVisible: {
        '1400': true,
      },
      layout: {
        x: 20,
        y: 1,
        rows: 2,
        cols: 7,
      },
      key: 'h2Medium',
      label: 'h2-medium',
      theme: {
        'font-family': 'Poppins',
        'font-weight': 500,
        'font-size': '0.875rem',
        'line-height': '1.1375rem',
        color: '#212529',
      },
    },
    h2Semibold: {
      valRepresentation: 0,
      isVisible: {
        '1400': true,
      },
      layout: {
        x: 20,
        y: 5,
        rows: 2,
        cols: 7,
      },
      key: 'h2Semibold',
      label: 'h2-semibold',
      theme: {
        'font-family': 'Poppins',
        'font-weight': 600,
        'font-size': '0.875rem',
        'line-height': '1.1375rem',
        color: '#212529',
      },
    },
    bRegular: {
      valRepresentation: 0,
      isVisible: {
        '1400': true,
      },
      layout: {
        x: 28,
        y: 1,
        rows: 2,
        cols: 7,
      },
      key: 'bRegular',
      label: 'b-regular',
      theme: {
        'font-family': 'Poppins',
        'font-weight': 400,
        'font-size': '0.75rem',
        'line-height': '0.975rem',
        color: '#495057',
      },
    },
    bMedium: {
      valRepresentation: 0,
      isVisible: {
        '1400': true,
      },
      layout: {
        x: 28,
        y: 5,
        rows: 2,
        cols: 7,
      },
      key: 'bMedium',
      label: 'b-medium',
      theme: {
        'font-family': 'Poppins',
        'font-weight': 500,
        'font-size': '0.75rem',
        'line-height': '0.975rem',
        color: '#495057',
      },
    },
    bMiniRegular: {
      valRepresentation: 0,
      isVisible: {
        '1400': true,
      },
      layout: {
        x: 28,
        y: 10,
        rows: 2,
        cols: 7,
      },
      key: 'bMinRegular',
      label: 'b-mini-regular',
      theme: {
        'font-family': 'Poppins',
        'font-weight': 400,
        'font-size': '0.625rem',
        'line-height': '0.8125rem',
        color: '#495057',
      },
    },
    textBox: {
      valRepresentation: 3,
      isVisible: {
        '1400': true,
      },
      layout: {
        x: 1,
        y: 15,
        rows: 3,
        cols: 10,
      },
      key: 'textBox',
      label: 'enter some text',
      fValue: '',
      canEdit: true,
      theme: {},
    },
    breadcrumb: {
      valRepresentation: 5,
      isVisible: {
        '1400': true,
      },
      layout: {
        x: 13,
        y: 15,
        rows: 3,
        cols: 45,
      },
      key: 'breadcrumb',
      fValue: '',
      canEdit: true,
      theme: {},
    },
    reset: {
      valRepresentation: 0,
      isVisible: {
        '1400': true,
      },
      layout: {
        x: 45,
        y: 10,
        rows: 2,
        cols: 7,
      },
      key: 'reset',
      label: 'Reset',
      theme: {
        'font-family': 'Poppins',
        'font-weight': 500,
        'font-size': '0.875rem',
        'line-height': '1.1375rem',
        color: '#212529',
      },
    },
  };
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
  openInfoTooltip(id: string): void {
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
      this._overlayRef.hostElement.addEventListener('click', () => {
        console.log('_overlayRef ', this._overlayRef);
        this._overlayRef.detach();
      });
      this._overlayRef.backdropClick().subscribe((clickEvent: Event) => {
        console.log('clickEvent ', clickEvent);
        console.log('_overlayRef ', this._overlayRef);
        this._overlayRef.detach();
      });
    }
  }
  openModal() {
    this.dialog.open(PopupComponent, {
      height: '240px',
      width: '520px',
    });
  }
}
