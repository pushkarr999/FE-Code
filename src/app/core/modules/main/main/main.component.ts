import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { NavigationEnd, Router } from '@angular/router';
import { CompactType, DisplayGrid, GridType, GridsterConfig } from 'angular-gridster2';
import { filter } from 'rxjs';
import { CommonService } from 'src/app/core/commonServices/common.service';
import BreadcrumbInterface from 'src/app/utilities/interfaces/breadcrumb.interface';
import FieldInterface from 'src/app/utilities/interfaces/field.interface';




@Component({
  selector: 'app-main',
  templateUrl: './main.component.html',
  styleUrls: ['./main.component.scss']
})
export class MainComponent {
  constructor(
    private commonService : CommonService,
    private router: Router){}


  breadcrumb!: BreadcrumbInterface[];
  ngOnInit(){

    console.log("main component init", this.router);
    
    let breadcrumb;
    this.breadcrumb = []//{label: "pneumonoultramicroscopicsilicovolcanoconiosis", url: "/"}
    this.commonService.setBreadcrumb(this.breadcrumb);

    this.commonService.getCtaListener().subscribe((element: FieldInterface) => {
      console.log("Got to main",element)
      if(element.cta && element?.cta['click']?.type === 1){
        const url:any = element?.cta['click']?.detail?.view + '/' + element?.cta['click']?.detail?.url;
        this.router.navigateByUrl(url);
        

        const crumb = {label: element.fLabel, url: url}

        this.breadcrumb = this.commonService.breadcrumb;
        const lastCrumb = this.breadcrumb[this.breadcrumb.length-1];
        
        if(!this.breadcrumb.length || crumb.url != lastCrumb.url){
          console.log("get breadcrumb", structuredClone(this.breadcrumb), this.breadcrumb.length);

          this.breadcrumb.push(crumb)
          this.commonService.setBreadcrumb(this.breadcrumb)
        }
      }
    })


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
      fKey: 'h1Medium',
      fLabel: 'h1Medium-pneumonoultramicroscopicsilicovolcanoconiosis',
      theme: {
        "font-family": "Poppins",
        "font-weight": 500,
        "font-size": "1rem",
        "line-height": "1.3rem",
        "color": "#212529",
        "word-wrap": "break-word"
      },
      routeTo: "dash"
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
      fKey: 'h1Semibold',
      fLabel: 'h1-semibold',
      theme: {
        "font-family": "Poppins",
        "font-weight": 600,
        "font-size": "1rem",
        "line-height": "1.3rem",
        "color": "#212529",
      },
      routeTo: ""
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
      fKey: 'h2Medium',
      fLabel: 'h2-medium',
      theme: {
        "font-family": "Poppins",
        "font-weight": 500,
        "font-size": "0.875rem",
        "line-height": "1.1375rem",
        "color": "#212529",
      },
      routeTo: "repo"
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
      fKey: 'h2Semibold',
      fLabel: 'h2-semibold',
      theme: {
        "font-family": "Poppins",
        "font-weight": 600,
        "font-size": "0.875rem",
        "line-height": "1.1375rem",
        "color": "#212529",
      },
      routeTo: "repo"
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
      fKey: 'bRegular',
      fLabel: 'b-regular',
      theme: {
        "font-family": "Poppins",
        "font-weight": 400,
        "font-size": "0.75rem",
        "line-height": "0.975rem",
        "color": "#495057",
      },
      routeTo: "dev"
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
      fKey: 'bMedium',
      fLabel: 'b-medium',
      theme: {
        "font-family": "Poppins",
        "font-weight": 500,
        "font-size": "0.75rem",
        "line-height": "0.975rem",
        "color": "#495057",
      },
      routeTo: "dev"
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
      fKey: 'bMinRegular',
      fLabel: 'b-mini-regular',
      theme: {
        "font-family": "Poppins",
        "font-weight": 400,
        "font-size": "0.625rem",
        "line-height": "0.8125rem",
        "color": "#495057",
      },
      routeTo: "dev"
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
      fKey: 'textBox',
      fLabel: 'enter some text',
      fValue: '',
      canEdit: true,
      theme: {
      },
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
      fKey: 'breadcrumb',
      fValue: '',
      canEdit: true,
      theme: {
      },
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
      fKey: 'reset',
      fLabel: 'Reset',
      theme: {
        "font-family": "Poppins",
        "font-weight": 500,
        "font-size": "0.875rem",
        "line-height": "1.1375rem",
        "color": "#212529",
      },
      routeTo: ""
    },
  };
}
