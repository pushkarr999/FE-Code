import FieldInterface from 'src/app/utilities/interfaces/field.interface';
import { Component, Input } from '@angular/core';
import {
  CompactType,
  DisplayGrid,
  GridType,
  GridsterConfig,
} from 'angular-gridster2';
import { HOVER_DEBOUNCE_TIME_IN_MS } from 'src/app/utilities/constants/constants';
import { CommonService } from 'src/app/core/commonServices/common.service';

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.scss'],
})
export class NavbarComponent {

  constructor(private commonService: CommonService){}

  hideSideNav: boolean = false;
  sideNavHover: boolean = false;

  openTab: string = '';

  hoverTimeout!: ReturnType<typeof setTimeout>;

  gridsterBodyOptions: GridsterConfig = {
    gridType: GridType.VerticalFixed,
    compactType: CompactType.None,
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

  @Input() policy: {[key:string] : FieldInterface} = {
    "dashboard" : {
      "label" : "Dashboards",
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
      layout: {
        x: 0,
        y:0,
        rows:10,
        cols:1
      },
      isVisible: {
        '1400': true,
      },
      privilege: true,
      valRepresentation: 14,
      fValue: true,
      childs:{
        "reports" : {
          "label" : "Reports",
          "fIcon" : "reports",
          "fKey" : "report",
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
        "users" : {
          "label" : "Users",
          "fIcon" : "reports",
          "fKey" : "report",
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
      }
    },
    "reports" : {
        "label" : "Reports",
        "fIcon" : "reports",
        "fKey" : "report",
        layout:{
          x: 0,
          y:3,
          rows:2,
          cols:1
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
        theme:{
          "padding-right": '9rem',
          "color": "var(--body-regular)"
        },
        "privilege" : true,
        valRepresentation: 2
    },
    "devices" : {
        "label" : "Devices",
        "fIcon" : "device",
        "fKey" : "device",
        layout:{
          x: 0,
          y:7,
          rows:2,
          cols:1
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
        theme:{
          "padding-right": '9rem',
          "color": "var(--body-regular)"
        },
        valRepresentation: 2
    },
    "Workflow" : {
        "label" : "Workflow",
        "fIcon" : "frontArrow",
        "fKey" : "workflow",
        layout:{
          x: 0,
          y:15,
          rows:2,
          cols:1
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
        theme:{
          "padding-right": '9rem',
          "color": "var(--body-regular)"
        },
        valRepresentation: 2
    },
  }

  ngOnInit(){
    this.commonService.getGridsterListener().subscribe((gridsterPolicy: any) => {
      console.log("Gridster COnfig", gridsterPolicy)

      for(let child in this.policy){
        if(this.policy[child] !== undefined){
          
          if(this.policy[child].layout !== undefined){
            let layout = this.policy[child].layout;
            if(layout !== undefined){
              let currentY: number  = layout.y
              let elementY: number = gridsterPolicy.y
              
              if(currentY !== undefined && elementY !== undefined){
                if(currentY > elementY){
                  console.log("policy",this.policy[child])

                  if(gridsterPolicy.action == 'pull')
                  currentY = currentY - (gridsterPolicy.rows-2);
                  if(gridsterPolicy.action == 'push')
                  currentY = currentY + (gridsterPolicy.rows-2);
                  this.policy[child].layout = {...layout ,y : currentY};
                }
              }
            }
          }
        }
      }
      console.log("Final Policy",this.policy)
    })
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
