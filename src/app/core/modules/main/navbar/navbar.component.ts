import FieldInterface from 'src/app/utilities/interfaces/field.interface';
import { Component, Input } from '@angular/core';
import { CompactType, DisplayGrid, GridType, GridsterConfig } from 'angular-gridster2';
import { HOVER_DEBOUNCE_TIME_IN_MS } from 'src/app/utilities/constants/constants';

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.scss']
})
export class NavbarComponent {

  hideSideNav: boolean = false;
  sideNavHover: boolean = false;

  openTab: string = '';

  hoverTimeout!: ReturnType<typeof setTimeout>;
  
  gridsterBodyOptions: GridsterConfig = {
    gridType: GridType.VerticalFixed,
    compactType: CompactType.CompactUp,
    margin: 0,
    outerMargin: true,
    outerMarginTop: null,
    outerMarginRight: null,
    outerMarginBottom: null,
    outerMarginLeft: null,
    useTransformPositioning: true,
    mobileBreakpoint: 200,
    minCols: 1,
    maxCols: 1,
    minRows: 1,
    maxRows: 300,
    maxItemCols: 1,
    minItemCols: 1,
    maxItemRows: 100,
    minItemRows: 1,
    maxItemArea: 500,
    minItemArea: 1,
    defaultItemCols: 1,
    defaultItemRows: 1,
    fixedRowHeight: 16,
    fixedColWidth: 60,
    keepFixedHeightInMobile: false,
    keepFixedWidthInMobile: false,
    scrollSensitivity: 10,
    scrollSpeed: 20,
    enableEmptyCellClick: false,
    enableEmptyCellContextMenu: true,
    enableEmptyCellDrop: false,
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

  @Input() policy: { [key: string]: FieldInterface } = {
    "dashboard" : {
      "fLabel" : "Dashboards",
      "fKey" : "dashboard",
      "fIcon" : "frontArrow",
      "cta" : {
        "click" : {
          "type" : (1),
          "detail" : {
            "url" : "dashboard",
            "view" : "list"
          }
        },
      },
      layout:{
        x: 0,
        y:1,
        rows:10,
        cols:1
      },
      isVisible:{
        '1400': true
      },
      "privilege" : true,
      valRepresentation: 14,
      fValue: true
    },
    "reports" : {
        "fLabel" : "Reports",
        "fIcon" : "reports",
        "fKey" : "report",
        layout:{
          x: 0,
          y:5,
          rows:2,
          cols:2
        },
        isVisible:{
          '1400': true
        },
        "cta" : {
          "click" : {
            "type" : (1),
            "detail" : {
              "url" : "reports",
              "view" : "list"
            }
          },
        },
        "privilege" : true,
        valRepresentation: 0
    },
    "devices" : {
        "fLabel" : "Devices",
        "fIcon" : "device",
        "fKey" : "device",
        layout:{
          x: 0,
          y:10,
          rows:2,
          cols:2
        },
        "privilege" : true,
        isVisible:{
          '1400': true
        },
        "cta" : {
          "click" : {
            "type" : (1),
            "detail" : {
              "url" : "devices",
              "view" : "list"
            }
          },
        },
        valRepresentation: 0
    },
    "Workflow" : {
        "fLabel" : "Workflow",
        "fIcon" : "workflow",
        "fKey" : "workflow",
        layout:{
          x: 0,
          y:15,
          rows:2,
          cols:2
        },
        isVisible:{
          '1400': true
        },
        "cta" : {
          "click" : {
            "type" : (1),
            "detail" : {
              "url" : "workflow",
              "view" : "detail"
            }
          },
        },
        valRepresentation: 0
    },
    "text1" : {
      fKey : "text1",
      fLabel : "text1",
      labelType : "h1-medium",
      theme : {
        
      },
      layout : {
        x : 0,
        y : 0,
        rows : 3,
        cols : 5
      },
      isVisible : {
        1400 : true,
      },
      valRepresentation : 0,
    }
  }

  toggleSideNav() {
    /**
     * This function is trigged on clicking the hide side nan button and hides/unhides the sidenav
     */
    window.dispatchEvent(new Event('resize'));
    this.hideSideNav = !this.hideSideNav;
  }

  toggleHoverState(value: boolean) {
    /**
     * This function is used to track the hover state of any link
     */
    clearTimeout(this.hoverTimeout);
    this.hoverTimeout = setTimeout(() => {
      this.sideNavHover = value;
    }, HOVER_DEBOUNCE_TIME_IN_MS);
  }
  
}
