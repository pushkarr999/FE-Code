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
  
  gridsterOptions: GridsterConfig = {
    gridType: GridType.VerticalFixed,
    compactType: CompactType.CompactLeftAndUp,
    margin: 3,
    outerMargin: true,
    outerMarginTop: null,
    outerMarginRight: null,
    outerMarginBottom: null,
    outerMarginLeft: null,
    useTransformPositioning: true,
    mobileBreakpoint: 200,
    minCols: 10,
    maxCols: 10,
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
    fixedRowHeight: 10,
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

  @Input() policy: { [key: string]: FieldInterface } = {
    "dashboard" : {
      "fLabel" : "Dashboards",
      "fKey" : "dashboard",
      "fIcon" : "dashboard",
      "cta" : {
          "type" : (1),
          "detail" : {
              "url" : "dashboard"
          }
      },
      layout:{
        x: 0,
        y:0,
        rows:5,
        cols:5
      },
      isVisible:{
        '1400': true
      },
      "privilege" : true,
      valRepresentation: 100
    },
    "reports" : {
        "fLabel" : "Reports",
        "fIcon" : "reports",
        "fKey" : "report",
        "cta" : {
            "type" : (1),
            "detail" : {
                "url" : "report"
            }
        },
        layout:{
          x: 0,
          y:10,
          rows:5,
          cols:5
        },
        isVisible:{
          '1400': true
        },
        "privilege" : true,
        valRepresentation: 100
    },
    "devices" : {
        "fLabel" : "Devices",
        "fIcon" : "device",
        "fKey" : "device",
        "cta" : {
            "type" : (1),
            "detail" : {
                "url" : "device"
            }
        },
        layout:{
          x: 0,
          y:20,
          rows:5,
          cols:5
        },
        "privilege" : true
    },
    "Workflow" : {
        "fLabel" : "Workflow",
        "fIcon" : "workflow",
        "fKey" : "workflow",
        "cta" : {
            "type" : (1),
            "detail" : {
                "url" : "workflow"
            }
        },
        layout:{
          x: 0,
          y:30,
          rows:5,
          cols:5
        },
    },
    "organization" : {
        "fLabel" : "Organizations",
        "fIcon" : "organizations",
        "fKey" : "organization",
        "privilege" : true,
        "childs" : {
            "dept" : {
                "fLabel" : "Departments",
                "fKey" : "department",
                "fIcon" : "department",
                "cta" : {
                    "type" : (1),
                    "detail" : {
                        "url" : "organization/department"
                    }
                },
                "privilege" : true
            },
            "user" : {
                "fLabel" : "Users",
                "fKey" : "user",
                "fIcon" : "users",
                "cta" : {
                    "type" : (1),
                    "detail" : {
                        "url" : "organization/user"
                    }
                },
                "privilege" : true
            },
            "role" : {
                "fLabel" : "Role",
                "fKey" : "role",
                "fIcon" : "roles",
                "cta" : {
                    "type" : (1),
                    "detail" : {
                        "url" : "organization/role"
                    }
                },
                "privilege" : true
            }
        }
    },
    "policy" : {
        "fLabel" : "Policy",
        "fIcon" : "workflow",
        "fKey" : "policy",
        "cta" : {
            "type" : (1),
            "detail" : {
                "url" : "policy"
            }
        },
        "privilege" : true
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
