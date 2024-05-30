import FieldInterface from 'src/app/utilities/interfaces/field.interface';
import {
  AfterViewInit,
  Component,
  ElementRef,
  HostListener,
  Input,
  ViewChild,
} from '@angular/core';
import {
  CompactType,
  DisplayGrid,
  GridType,
  GridsterConfig,
} from 'angular-gridster2';
import { HOVER_DEBOUNCE_TIME_IN_MS } from 'src/app/utilities/constants/constants';
import { CommonService } from 'src/app/core/commonServices/common.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.scss'],
})
export class NavbarComponent implements AfterViewInit {
  constructor(private commonService: CommonService, private router: Router) {}

  hideSideNav: boolean = false;
  sideNavHover: boolean = false;

  @ViewChild('header') header!: ElementRef;
  @ViewChild('footer') footer!: ElementRef;

  openTab: string = '';

  hoverTimeout!: ReturnType<typeof setTimeout>;

  gridsterHeaderOptions: GridsterConfig = {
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
    minCols: 3,
    maxCols: 3,
    minRows: 2,
    maxRows: 2,
    maxItemCols: 3,
    minItemCols: 1,
    maxItemRows: 2,
    minItemRows: 1,
    maxItemArea: 6,
    minItemArea: 1,
    defaultItemCols: 1,
    defaultItemRows: 1,
    fixedColWidth: 70,
    fixedRowHeight: 30,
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
    mobileBreakpoint: 2,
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

  gridsterFooterOptions: GridsterConfig = {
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
    minCols: 12,
    maxCols: 12,
    minRows: 12,
    maxRows: 12,
    maxItemCols: 12,
    minItemCols: 1,
    maxItemRows: 12,
    minItemRows: 1,
    maxItemArea: 144,
    minItemArea: 1,
    defaultItemCols: 1,
    defaultItemRows: 1,
    fixedColWidth: 20,
    fixedRowHeight: 20,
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

  // @Input() policy: any;

  @Input() policy: { [key: string]: { [key: string]: FieldInterface } } = {
    header: {
      ICON1: {
        '1240': {
          valRepresentation: 23,
          visible: {
            isVisible: true,
          },
          layout: {
            x: 0,
            y: 0,
            rows: 2,
            cols: 3,
          },
          fValue: '../../../../../assets/images/logo.png',
          key: 'Text123',
          theme: {
            width: '50%',
            'margin-left': '0.5rem',
          },
        },
      },
    },
    body: {
      organization: {
        '1240': {
          label: 'Organization',
          key: 'org',
          fIcon: 'dashboard',
          cta: {
            click: {
              type: 1,
              detail: {
                url: 'org',
                view: 'list',
              },
            },
          },
          layout: {
            x: 0,
            y: 10,
            rows: 2,
            cols: 1,
          },
          visible: {
            isVisible: true,
          },
          privilege: true,
          valRepresentation: 14,
          fValue: false,
          childs: {
            reports: {
              '1240': {
                label: 'Departments',
                fIcon: 'department',
                key: 'department',
                visible: {
                  isVisible: true,
                },
                cta: {
                  click: {
                    type: 1,
                    detail: {
                      url: 'department',
                      view: 'list',
                    },
                  },
                },
                privilege: true,
                valRepresentation: 0,
              },
            },
            users: {
              '1240': {
                label: 'Users',
                fIcon: 'users',
                key: 'users',
                visible: {
                  isVisible: true,
                },
                cta: {
                  click: {
                    type: 1,
                    detail: {
                      url: 'users',
                      view: 'list',
                    },
                  },
                },
                privilege: true,
                valRepresentation: 0,
              },
            },
          },
        },
      },
      reports: {
        '1240': {
          label: 'Fields',
          fIcon: 'reports',
          key: 'report',
          layout: {
            x: 0,
            y: 4,
            rows: 2,
            cols: 1,
          },
          visible: {
            isVisible: true,
          },
          cta: {
            click: {
              type: 1,
              detail: {
                url: 'fields',
                view: 'list',
                data: {
                  params: {
                    collection: 'fields',
                  },
                },
              },
            },
          },
          theme: {
            color: 'var(--body-regular)',
            display: 'flex !important',
            'align-items': 'center !important',
            'justify-content': 'flex-start !important',
            'margin-left': '0.5rem',
            gap: '0.5rem',
          },
          privilege: true,
          valRepresentation: 2,
        },
      },
      devices: {
        '1240': {
          label: 'Devices',
          fIcon: 'devices',
          key: 'device',
          layout: {
            x: 0,
            y: 7,
            rows: 2,
            cols: 1,
          },
          privilege: true,
          visible: {
            isVisible: true,
          },
          cta: {
            click: {
              type: 1,
              detail: {
                url: 'devices',
                view: 'list',
                data: {
                  params: {
                    collection: 'devices',
                  },
                },
              },
            },
          },
          theme: {
            color: 'var(--body-regular)',
            display: 'flex !important',
            'align-items': 'center !important',
            'justify-content': 'flex-start !important',
            'margin-left': '0.5rem',
            gap: '0.5rem',
          },
          valRepresentation: 2,
        },
      },
      Workflow: {
        '1240': {
          label: 'Workflow',
          fIcon: 'workflow',
          key: 'workflow',
          layout: {
            x: 0,
            y: 13,
            rows: 2,
            cols: 1,
          },
          visible: {
            isVisible: true,
          },
          cta: {
            click: {
              type: 1,
              detail: {
                url: 'workflow',
                view: 'detail',
              },
            },
          },
          theme: {
            color: 'var(--body-regular)',
            display: 'flex !important',
            'align-items': 'center !important',
            'justify-content': 'flex-start !important',
            'margin-left': '0.5rem',
            gap: '0.5rem',
          },
          valRepresentation: 2,
        },
      },
      Dashboard: {
        '1240': {
          label: 'Dashboard',
          fIcon: 'dashboard',
          key: 'dashboard',
          layout: {
            x: 0,
            y: 1,
            rows: 2,
            cols: 1,
          },
          visible: {
            isVisible: true,
          },
          cta: {
            click: {
              type: 1,
              detail: {
                url: 'dashboard',
                view: 'list',
              },
            },
          },
          theme: {
            color: 'var(--body-regular)',
            display: 'flex !important',
            'align-items': 'center !important',
            'justify-content': 'flex-start !important',
            'margin-left': '0.5rem',
            gap: '0.5rem',
          },
          valRepresentation: 2,
        },
      },
    },
    footer: {
      IMG: {
        '1240': {
          valRepresentation: 23,
          visible: {
            isVisible: true,
          },
          layout: {
            x: 1,
            y: 0,
            rows: 7,
            cols: 10,
          },
          fValue: '../../../../../assets/images/client.png',
          key: 'Text123',
          theme: {
            width: '80%',
            'margin-left': '6%',
          },
        },
      },
      settings: {
        '1240': {
          valRepresentation: 7,
          visible: {
            isVisible: true,
          },
          layout: {
            x: 10,
            y: 8,
            rows: 3,
            cols: 2,
          },
          fValue: 'settings',
          key: 'Text123',
          theme: {
            width: '24px',
            height: '24px',
          },
          childs: {
            BUTTON: {
              key: 'Text123',
              visible: {
                isVisible: true,
              },
              '1240': {
                valRepresentation: 2,
                visible: {
                  isVisible: true,
                },
                layout: {
                  x: 1,
                  y: 0,
                  rows: 2,
                  cols: 1,
                },
                cta: {
                  click: {
                    type: 0,
                    detail: {
                      url: 'openMagic',
                      view: 'navbar',
                    },
                  },
                },
                label: 'Magic Mode',

                theme: {
                  color: 'var(--body-regular)',
                  'font-size': '12px',
                  display: 'flex',
                  'justify-items': 'flex-start',
                },
              },
            },
          },
        },
      },
      alerts: {
        '1240': {
          valRepresentation: 7,
          visible: {
            isVisible: true,
          },
          layout: {
            x: 8,
            y: 8,
            rows: 3,
            cols: 2,
          },
          fValue: 'alert',
          key: 'Text123',
          theme: {
            width: '24px',
            height: '24px',
          },
        },
      },
    },
  };

  ngOnInit() {
    this.commonService
      .getGridsterListener()
      .subscribe((gridsterPolicy: any) => {
        console.log('Gridster COnfig', structuredClone(gridsterPolicy));

        for (let child in this.policy['body']) {
          if (this.policy['body'][child] !== undefined) {
            console.log('policy', this.policy['body'][child]);
            if (this.policy['body'][child][1240].layout !== undefined) {
              let layout = this.policy['body'][child][1240].layout;
              if (layout !== undefined) {
                let currentY: number = layout.y;
                let elementY: number = gridsterPolicy.y;

                if (currentY !== undefined && elementY !== undefined) {
                  if (currentY > elementY) {
                    if (gridsterPolicy.action == 'pull')
                      currentY = currentY - (gridsterPolicy.rows - 2);
                    if (gridsterPolicy.action == 'push')
                      currentY = currentY + (gridsterPolicy.rows - 2);
                    this.policy['body'][child][1240].layout = {
                      ...layout,
                      y: currentY,
                    };
                  }
                }
              }
            }
          }
        }
        console.log('Final Policy', this.policy);
      });

    //this is to make link in nav active on load
    for (let link in this.policy['body']) {
      console.log('get policy..', structuredClone(this.policy), '>>', link);

      let element = this.policy['body'][link][1240];
      element['stroke'] = false;

      if (element.cta !== undefined) {
        const url: string =
          '/' +
          element?.cta['click']?.detail?.view +
          '/' +
          element?.cta['click']?.detail?.url;

        console.log('router-url..', this.router.url, 'temp url..', url);
        if (url == this.router.url) {
          element['stroke'] = true;
        }

        if (element.hasOwnProperty('childs')) {
          for (let child in element['childs']) {
            if (element['childs'][child][1240]?.cta !== undefined) {
              let cta = element['childs'][child]?.cta;
              if (cta !== undefined) {
                const childUrl: string =
                  '/' +
                  cta['click']?.detail?.view +
                  '/' +
                  cta['click']?.detail?.url;
                if (childUrl == this.router.url) {
                  element['childs'][child][1240]['stroke'] = true;
                  element['stroke'] = true;
                }
              }
            }
          }
        }
      }
    }

    //this handles navigation link strokes
    this.commonService.getCtaListener().subscribe((element: FieldInterface) => {
      console.log('Got to navbar', element);
      const editMode = this.commonService.getEditMode();
      if (element.cta && element?.cta['click']?.type === 1 && !editMode) {
        const url: string = element?.cta['click']?.detail?.view as string;
        //  +
        // '/' +
        // element?.cta['click']?.detail?.url;
        const queryParams: any = element?.cta['click']?.detail?.data.params;
        // console.log('FINAL URL: ', finalUrl);
        // this.router
        //   .navigateByUrl('/loader', { skipLocationChange: true })
        //   .then(() => {
        //     this.router.navigate([url], { queryParams });
        //   });
        for (let link in this.policy['body']) {
          // console.log('Link Item', link);
          let elementLink = this.policy['body'][link][1240];

          if (elementLink.key !== element.key) {
            elementLink['stroke'] = false;
          }

          //if any of the accordion childs is selected
          if (elementLink.hasOwnProperty('childs')) {
            for (let child in elementLink['childs']) {
              if (elementLink['childs'][child][1240].key === element.key) {
                elementLink['stroke'] = true;
              } else {
                elementLink['childs'][child]['stroke'] = false;
              }
            }
          }
        }
      }
    });

    this.commonService
      .getMagicModeToggle()
      .subscribe((element: { [key: string]: string | boolean }) => {
        console.log('Got to magic mode', element);
        setTimeout(() => {
          this.setHeaderOptions();
          this.setFooterOptions();
        }, 500);
      });
  }
  serialize(obj: any): string {
    return Object.keys(obj)
      .map(
        (key) => `${encodeURIComponent(key)}=${encodeURIComponent(obj[key])}`
      )
      .join('&');
  }
  ngAfterViewInit() {
    // console.log("width",this.header.nativeElement.getBoundingRect().width)
    this.setHeaderOptions();
    this.setFooterOptions();
  }

  onResized() {
    window.dispatchEvent(new Event('resize'));
    console.log('// this.adjustNameGap( itemComponent)');
  }

  @HostListener('window:resize', ['$event'])
  windowResized() {
    this.onResized();
  }
  resizeTimeout!: ReturnType<typeof setTimeout>;
  @HostListener('window:resize', ['$event'])
  onResize(event: Event) {
    clearTimeout(this.resizeTimeout);
    this.resizeTimeout = setTimeout(() => {
      // this.windowWidth = window.innerWidth;
      this.setHeaderOptions();
      this.setFooterOptions();
      console.log('window width changed', window.innerWidth);
    }, 500);
  }

  setHeaderOptions() {
    if (this.header && this.header.nativeElement) {
      const headerWidth = this.header.nativeElement.offsetWidth;
      const headerHeight = this.header.nativeElement.offsetHeight;
      this.gridsterHeaderOptions = {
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
        minCols: 2,
        maxCols: 2,
        minRows: 2,
        maxRows: 2,
        maxItemCols: 1,
        minItemCols: 1,
        maxItemRows: 1,
        minItemRows: 1,
        maxItemArea: 1,
        minItemArea: 1,
        defaultItemCols: 1,
        defaultItemRows: 1,
        fixedColWidth: headerWidth / 3,
        fixedRowHeight: headerHeight / 2,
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
      this.policy = { ...this.policy };
      console.log('Width of header:', headerWidth);
    }
  }

  setFooterOptions() {
    if (this.footer && this.footer.nativeElement) {
      const footerWidth = this.footer.nativeElement.offsetWidth;
      const footerHeight = this.footer.nativeElement.offsetHeight;
      this.gridsterFooterOptions = {
        gridType: GridType.Fixed,
        compactType: CompactType.None,
        margin: 0,
        outerMargin: true,
        outerMarginTop: null,
        outerMarginRight: null,
        outerMarginBottom: null,
        outerMarginLeft: null,
        useTransformPositioning: true,
        mobileBreakpoint: 20,
        minCols: 12,
        maxCols: 12,
        minRows: 12,
        maxRows: 12,
        maxItemCols: 12,
        minItemCols: 1,
        maxItemRows: 12,
        minItemRows: 1,
        maxItemArea: 144,
        minItemArea: 1,
        defaultItemCols: 1,
        defaultItemRows: 1,
        fixedColWidth: footerWidth / 12,
        fixedRowHeight: footerHeight / 12,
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
      this.policy['footer'] = structuredClone(this.policy['footer']);
      console.log('Width of header:', footerHeight);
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
