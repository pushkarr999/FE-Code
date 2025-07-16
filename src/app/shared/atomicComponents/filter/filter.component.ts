import { DOCUMENT } from '@angular/common';
import {
  Component,
  ElementRef,
  HostListener,
  Inject,
  Input,
  Renderer2,
  SimpleChanges,
  ViewChild,
} from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { MatMenu, MatMenuTrigger } from '@angular/material/menu';
import { MatSnackBar } from '@angular/material/snack-bar';

import { ActivatedRoute, NavigationEnd, Router } from '@angular/router';
import {
  GridItemHTMLElement,
  GridStack,
  GridStackNode,
  GridStackOptions,
} from 'gridstack';
import { GridstackComponent } from 'gridstack/dist/angular';
import { BehaviorSubject, Subject, Subscription, filter } from 'rxjs';
import { BackendService } from 'src/app/core/commonServices/backend.service';
import { CommonService } from 'src/app/core/commonServices/common.service';
import {
  CONTAINER_BREAKPOINT,
  VAL_REPRESENTATION,
} from 'src/app/utilities/constants/constants';
import { NOT_FOUND } from 'src/app/utilities/constants/statusCode';
import {
  getKeysFromViewMap,
  makeGridsterPolicy,
  newGETFormat,
  redirectToMainIfCollectionAbsent,
  unflattenObject,
} from 'src/app/utilities/helpers';
import {
  EnumInterface,
  IFilter,
} from 'src/app/utilities/interfaces/common.interface';
import FieldInterface from 'src/app/utilities/interfaces/field.interface';
import ViewMapInterface from 'src/app/utilities/interfaces/viewMap.interface';
import { SearchSeeMoreComponent } from '../search-see-more/search-see-more.component';
import { FocusedSearchComponent } from '../focused-search/focused-search.component';
import { Overlay } from '@angular/cdk/overlay';
@Component({
  selector: 'app-filter',
  templateUrl: './filter.component.html',
  styleUrls: ['./filter.component.scss'],
})
export class FilterComponent {
  collection: any;
  collectionId!: string;
  tabId: any;
  abc: any;
  isHorizontal: boolean = true;
  constructor(
    private backendService: BackendService,
    private renderer: Renderer2,
    @Inject(DOCUMENT) private document: Document,
    private activatedRoute: ActivatedRoute,
    private route: Router,
    private commonService: CommonService,
    private dialog: MatDialog,
    private overlay: Overlay,
    private snackBar: MatSnackBar
  ) {}
  @ViewChild('filterIcon') filterIcon!: MatMenuTrigger;
  @ViewChild('menu') filterMenu!: MatMenuTrigger;
  @ViewChild('inputMenuDropdown', { static: true }) inputMenuDropdown!: MatMenu;
  @ViewChild('filterInput') filterInput!: ElementRef;
  @ViewChild('focusedSearch', { static: true }) focusedSearch!: MatMenu;
  @ViewChild('inputMenu') inputMenu!: MatMenu;
  // @ViewChild('focusedSearch') focusedSearch!:FocusedSearchComponent
  @Input() element: FieldInterface & { page_type: string } = {
    valRepresentation: 10,
    page_type: '',
    isVisible: {
      '1400': true,
    },
    layout: {
      x: 41,
      y: 1,
      rows: 4,
      cols: 15,
    },
    name: 'Filter',
    key: 'FILTER123',
    fIcon: 'filter',
    edit: { isEditable: true },
    fValue: [
      {
        key: 'Filter',
        data: [],
      },
      {
        key: 'GroupBy',
        data: ['Group1', 'Group2'],
      },
      {
        key: 'Query',
        data: ['query1'],
      },
    ],
    childs: {
      Filter: {
        name: 'Filter',
        key: 'Filter',
        valRepresentation: 6,
        fValue: [],
        childs: {
          filter1: {
            key: 'filter1',
            name: 'Filter 1',
          },
          filter2: {
            key: 'filter2',
            name: 'Filter 2',
          },
          filter3: {
            key: 'filter3',
            name: 'Filter 3',
          },
          filter4: {
            key: 'filter4',
            name: 'Filter 1',
          },
          filter5: {
            key: 'filter5',
            name: 'Filter 2',
          },
        },
      },
      GroupBy: {
        name: 'Group By',
        key: 'GroupBy',
        valRepresentation: 6,
        fValue: [],
        childs: {
          Group1: {
            key: 'Group1',
            name: 'Group 1',
          },
          Group2: {
            key: 'Group2',
            name: 'Group 2',
          },
          Group3: {
            key: 'Group3',
            name: 'Group 3',
          },
          Group4: {
            key: 'Group4',
            name: 'Group 1',
          },
        },
      },
      Query: {
        name: 'Query',
        key: 'Query',
        valRepresentation: 13,
        fValue: ['query1'],
        childs: {
          query1: {
            name: 'Query 1',
            key: 'query1',
            data: [
              {
                key: 'Filter',
                data: [],
              },
              {
                key: 'GroupBy',
                data: [],
              },
              {
                key: 'Query',
                data: ['query1'],
              },
            ],
            fValue: false,
          },
          query2: {
            name: 'Query 2',
            data: [
              {
                key: 'Filter',
                data: [
                  {
                    key: 'filter1',
                    name: 'Filter 1',
                  },
                  {
                    key: 'toggleElement1234',
                    fValue: '&',
                    name: '&',
                    data: ['&', '||', '!'],
                  },
                  {
                    key: 'filter2',
                    name: 'Filter 2',
                  },
                  {
                    key: 'toggleElement2345',
                    fValue: '&',
                    name: '&',
                    data: ['&', '||', '!'],
                  },
                  {
                    key: 'filter3',
                    name: 'Filter 3',
                  },
                ],
              },
              {
                key: 'GroupBy',
                data: [
                  {
                    key: 'Group1',
                    name: 'Group 1',
                  },
                  {
                    key: 'Group2',
                    name: 'Group 2',
                  },
                ],
              },
              {
                key: 'Query',
                data: ['query2'],
              },
            ],
            key: 'query2',
            fValue: false,
          },
          query3: {
            name: 'Query 3',
            data: [
              {
                key: 'Filter',
                data: [],
              },
              {
                key: 'GroupBy',
                data: [
                  {
                    key: 'Group1',
                    name: 'Group 1',
                  },
                  {
                    key: 'Group2',
                    name: 'Group 2',
                  },
                ],
              },
              {
                key: 'Query',
                data: ['query3'],
              },
            ],
            key: 'query3',
            fValue: false,
          },
        },
      },
    },
    theme: {
      'background-color': 'blue',
    },
  };
  @Input() isMagicModeEnabled: boolean = false;
  @Input() isInsideTableCard: boolean = false;
  @Input() sourceFieldView?: string = '';
  @Input() savedFilter!: {
    filterAndGroupBy: string;
    completeQuery: string;
    saved_section: string;
    searchText: string;
    query: string;
    groupBy: string;
  };
  @Input() policy!: FieldInterface;
  searchText!: string;
  testFlag: boolean = false;

  policyUpdate: BehaviorSubject<any> = new BehaviorSubject<any>('');

  viewMap!: ViewMapInterface;
  completeViewMap!: any;
  fieldViewIds: string[] = [];
  fieldProjection: any = {};
  dataPack: any = {
    completeViewMap: {},
    filterPolicy: {
      header: {},
      body: {},
      footer: {},
    },
  };
  VAL_REPRESENTATION: EnumInterface = VAL_REPRESENTATION;
  fieldData: any;
  fieldViewData: any;

  toggleElement = {
    key: 'toggleElement',
    fValue: '&',
    name: '&',
    data: ['&', '||', '!'],
  };

  filterPolicy: { [key: string]: { [key: string]: FieldInterface } } = {
    header: {},
    body: {},
    footer: {},
  };

  headerGrid!: GridStack;
  bodyGrid!: GridStack;
  footerGrid!: GridStack;
  showSeeMore: boolean = false;

  headerOptions!: GridStackOptions;
  bodyOptions!: GridStackOptions;
  unitOptions!: GridStackOptions;
  footerOptions!: GridStackOptions;
  updateSubscription!: Subscription;
  apiData!: any;

  activatedRouteSubscription!: Subscription;
  // routeEventSubscription!: Subscription;
  pageListenerSubscription!: Subscription;
  loading: boolean = false;
  trigger!: any;
  currentUrlBeforeReinit: string = '';
  currentUrlAfterReinit: string = '';
  routerSubscription!: Subscription;
  gridInitSubscription!: Subscription;
  updateDataInPolicySubscription!: Subscription;
  filter: any;
  noDataFound = false;
  tempChips!: any;
  opened = false;
  chips: any[] = [];
  apiCalled = false;
  isMenuOpen = false;
  event!: string;
  showDropdown = false; // Controls visibility of the dropdown
  dropdownPosition = {}; // Dropdown position dynamically
  options: { name: string; key: string; check: boolean }[] = []; // Options for the dropdown
  firstElement!: any;
  resizeTimeout!: ReturnType<typeof setTimeout>;
  viewMapFetched!: boolean;
  noData = false;
  isLoading = false;
  gridsInit: number = 0;
  selectedOptions!: Record<string, any> | undefined;

  enterPressedInFocus(event: any[], trigger: any) {
    // this.tempChips = event;
    this.onMenuClosed(event);
    trigger.closeMenu();
    if (this.filterInput) {
      this.filterInput.nativeElement.focus();
    }
    // this.search(this.element);
  }
  onMenuOpened() {
    this.isMenuOpen = true;
  }

  onMenuClosed(enterChips: any = null) {
    this.isMenuOpen = false;
    this.tempChips = enterChips
      ? enterChips
      : this.commonService.getChipsForFilter();
    const filterData = this.commonService.getFilter();
    let change = false;
    if (this.tempChips.length !== this.chips.length) {
      change = true;
    } else {
      for (let tCh = 0; tCh < this.tempChips.length; tCh++) {
        if (
          this.tempChips[tCh].key !== this.chips[tCh].key ||
          this.tempChips[tCh].editableValue != this.chips[tCh].editableValue
        ) {
          change = true;
          break;
        }
      }
    }
    if (change) {
      this.chips = this.tempChips;
      this.search(this.element);
    }
    console.log('$menuClosed', this.isMenuOpen);
  }

  //---handles resize events to resize table width
  @HostListener('window:resize', ['$event'])
  onResize(event: Event) {
    clearTimeout(this.resizeTimeout);
    this.resizeTimeout = setTimeout(() => {
      let focusSearchDocument = document.getElementById('focusedSearch');
      if (focusSearchDocument) {
        // Using getBoundingClientRect to get position relative to the viewport
        const rect = focusSearchDocument.getBoundingClientRect();

        // Get the left position relative to the document
        const leftPosition = rect.left + window.scrollX;
        const topPosition = rect.top + window.scrollY;

        setTimeout(() => {
          let overlayRef = this.trigger?._overlayRef?._pane;
          if (overlayRef) {
            // Modify the position of the menu by setting the left property
            overlayRef.style.left = `${0}px`;
            overlayRef.style.position = 'fixed';
            // overlayRef.style.top = `${topPosition+14}px`;
          }
        }, 0);
      }
    }, 50);
  }

  onTextTyped(event: string, trigger: any, menu: MatMenu): void {
    console.log(
      'Something is being typed in focused-search',
      event,
      trigger,
      menu
    );
    // if (!this.apiCalled) {
    //   this.callReadForDropdown();
    // }
    this.event = event;
    this.trigger = trigger;
    // if (!this.inputMenuDropdown.) {
    // this.inputMenuDropdown.closed = false;
    if (event.length > 0) {
      // console.log('calling open menu');
      // trigger.openMenu();
      // this.opened = true;
      // if (!this.apiCalled) {
      //   this.callReadForDropdown();
      // }
      // let focusSearchDocument = document.getElementById('focusedSearch');
      // if (focusSearchDocument) {
      //   // Using getBoundingClientRect to get position relative to the viewport
      //   const rect = focusSearchDocument.getBoundingClientRect();

      //   // Get the left position relative to the document
      //   const leftPosition = rect.left + window.scrollX;

      //   setTimeout(() => {
      //     let overlayRef = trigger._overlayRef?._pane;
      //     if (overlayRef) {
      //       // Modify the position of the menu by setting the left property
      //       overlayRef.style.left = `${270}px`;
      //       overlayRef.style.top = `${171}px`;
      //       overlayRef.style.position = 'fixed';
      //     }
      //   }, 0);
      // }

      console.log('calling open menu');
      trigger.openMenu(); // open menu – may trigger DOM changes
      this.opened = true;

      if (!this.apiCalled) {
        this.callReadForDropdown(); // avoid doing heavy work here if possible
      }

      setTimeout(() => {
        const focusSearchDocument = document.getElementById('focusedSearch');

        if (!focusSearchDocument) return;

        const rect = focusSearchDocument.getBoundingClientRect(); // read layout
        const leftPosition = rect.left + window.scrollX;

        const overlayRef = trigger._overlayRef?._pane;

        if (overlayRef) {
          // Batch DOM writes after reads
          overlayRef.style.left = '270px';
          overlayRef.style.top = '171px';
          overlayRef.style.position = 'fixed';
        }
        this.showDropdown = true; // Show the dropdown on typing
      }, 0);
    } else if (event.length <= 0) {
      trigger.closeMenu();
      this.opened = false;
      // this.apiCalled = false;
    }
    // setTimeout(() => {
    //   const overlay = document.querySelector('.cdk-overlay-connected-position-bounding-box');
    //   if (overlay) {
    //     this.renderer.setStyle(overlay, 'background-color', 'rgba(255, 255, 255, 0.9)');
    //     this.renderer.setStyle(overlay, 'border', '1px solid #ddd');
    //     this.renderer.setStyle(overlay, 'z-index', '1050');
    //   }
    // }, 0);
    // }
    // You can dynamically adjust the position based on requirements
    this.dropdownPosition = {
      top: '200px', // Example value; adjust according to your layout
      left: '300px',
    };
  }
  seeMoreClicked(event: Event) {
    console.log('event before see more called', this.event);
    // const eventType= this.event
    this.apiData = {
      ...this.apiData,
      eventType: this.event,
      selectedOption: this.selectedOptions,
    };
    if (this.policy && this.policy.expr && this.policy.expr.user) {
      this.apiData['expr_user'] = this.policy.expr.user;
    }
    const openDialog = this.dialog.open(SearchSeeMoreComponent, {
      height: '80vh',
      width: '60vw',
      data: {
        data: this.apiData,
      },
    });
    // this.stopPropagation(event)
  }
  callReadForDropdown() {
    this.apiCalled = true;
    this.isLoading = true;
    const userCredentials = this.commonService.getUserCredentials();
    const data = {
      orgs_id: userCredentials.orgId,
      users_id: userCredentials.userId,
      roles_id: userCredentials.roleId,
      collection: 'fields',

      fieldViews: [],
      fields: {
        listTable: {
          name: 1,
          key: 1,
          _id: 1,
          limit: 'listTable limit 20',
          skip: 'listTable skip 0',
          query: `dbConfig.source eq '${this.collection}' and state eq 0 and fType in [0,1,2,3,4,5,6,7,8,9]`,
        },
        paginator: {
          _id: 1,
        },
      },
    };
    if (this.policy && this.policy.expr && this.policy.expr.user) {
      data['fields']['listTable']['query'] += ` and ${this.policy.expr.user}`;
    }
    this.backendService.readv4(data).subscribe(
      (result) => {
        const getNameField = result.result.data.listTable.find(
          (lT: any) => lT.key === 'name'
        );
        if (getNameField != undefined) {
          this.firstElement = getNameField;
        } else {
          this.firstElement = result.result.data.listTable[0];
        }
        console.log(
          'Logging result for deropdown read',
          result,
          result.result.data.paginator,
          this.firstElement
        );
        this.apiData = result;
        if (result.result.data.paginator > 6) {
          this.showSeeMore = true;
          this.options = result.result.data.listTable
            .slice(0, 6)
            .map((item: any) => ({
              name: item.name,
              key: item.key,
            }));
          console.log('options in listTable', this.options);
        } else {
          this.showSeeMore = false;
          this.options = result.result.data.listTable
            .slice(0, 6)
            .map((item: any) => ({
              name: item.name,
              key: item.key,
            }));
        }
        this.isLoading = false;
        this.noData = false;
      },
      (error) => {
        this.isLoading = false;
        this.noData = true;
      }
    );
  }
  optionButtonClicked(options: any) {
    console.log('Option button clicked', options, this.event);
    if (this.event != '$pointer$') {
      // this.commonService.setChipsForFilter(this.chips)
      this.commonService.setDataForChip(options, []);
    } else if (this.event == '$pointer$') {
      this.commonService.setDataForChip([], options);
    }
  }
  optionChanged(options: any) {
    console.log('Option changed', options);
    // this.commonService.setDataForChip(options);
  }
  ngOnInit() {
    console.log(
      'on init of filter',
      this.route.url,
      this.chips,
      this.element,
      this.filter
    );
    // this.commonService.setChipsForFilter=([])
    this.tempChips = this.commonService.getChipsForFilter();
    if (this.tempChips && this.tempChips.length > 0) {
      this.chips = this.tempChips;
    }

    this.currentUrlBeforeReinit = window.location.href;
    // this.routerSubscription=this.route.events.subscribe(event=>{
    //   console.log('Navigation ended at: ', this.currentUrlAfterReinit,event);
    //   if (event instanceof NavigationEnd) {
    //     // This is triggered after navigation ends (or component is reloaded)
    //     this.currentUrlAfterReinit = window.location.href;

    //     // Compare URLs
    //     if (this.currentUrlBeforeReinit !== this.currentUrlAfterReinit) {
    //       console.log('$URL has changed!');
    //     } else {
    //       console.log('$URL is the same.');
    //     }
    //   }
    // })

    //when we update field, fieldview update it in policy
    this.updateDataInPolicySubscription = this.commonService
      .getUpdateDataInPolicyListener()
      .subscribe((element: any) => {
        console.log('This is the updated data', element);
        if (
          element.type == 'field' ||
          element.type == 'form_global_fields' ||
          element.type == 'form_fields'
        ) {
          if (this.fieldData) {
            const unflattenData: any = unflattenObject(element.data);
            for (let field of this.fieldData) {
              if (field._id == element.data._id) {
                let dataKeys = Object.keys(unflattenData);
                for (let dataKey of dataKeys) {
                  if (
                    typeof unflattenData[dataKey] === 'object' &&
                    !Array.isArray(unflattenData[dataKey])
                  ) {
                    for (let subDataKeys of Object.keys(
                      unflattenData[dataKey]
                    )) {
                      field[dataKey][subDataKeys] =
                        unflattenData[dataKey][subDataKeys];
                    }
                  } else {
                    field[dataKey] = unflattenData[dataKey];
                  }
                }
              }
            }

            makeGridsterPolicy(
              this.filterPolicy['body'],
              this.fieldData,
              this.fieldViewData,
              {}
            );
          }
        }

        if (
          element.type == 'fieldView' ||
          element.type == 'form_global_fieldviews' ||
          element.type == 'form_fieldviews'
        ) {
          if (this.fieldViewData) {
            for (let fieldView of this.fieldViewData) {
              if (fieldView._id == element.data._id) {
                if (fieldView.view) fieldView.view = element.data.view;
              }
            }
          }

          makeGridsterPolicy(
            this.filterPolicy['body'],
            this.fieldData,
            this.fieldViewData,
            {}
          );
        }

        if (element.type == 'delete') {
          let viewMap = element.data.viewMap;
          this.filterPolicy['body'] = structuredClone(viewMap.view.body);
          if (this.fieldViewData) {
            for (let fieldView of this.fieldViewData) {
              for (let fieldViewUpdated of element.data.fieldViews) {
                if (fieldView._id == fieldViewUpdated.data._id) {
                  if (fieldView.view) {
                    fieldView.view = fieldViewUpdated.data.view;
                  }
                }
              }
            }
          }

          makeGridsterPolicy(
            this.filterPolicy['body'],
            this.fieldData,
            this.fieldViewData,
            {}
          );
        }

        if (element.type == 'reorder') {
          if (this.fieldViewData) {
            for (let fieldView of this.fieldViewData) {
              for (let fieldViewUpdated of element.data.update) {
                if (fieldView._id == fieldViewUpdated.data._id) {
                  if (fieldView.view) {
                    fieldView.view = fieldViewUpdated.data.view;
                  }
                }
              }
            }
          }

          makeGridsterPolicy(
            this.filterPolicy['body'],
            this.fieldData,
            this.fieldViewData,
            {}
          );
        }

        if (element.type == 'create') {
          let viewMap = element.data.viewMap;
          this.filterPolicy['body'] = structuredClone(viewMap.view.body);

          //push field and fieldViews
          if (this.fieldData) {
            let createdFields = element.data.field;
            for (let fields of createdFields) {
              this.fieldData.push(fields.data);
            }
          }

          if (this.fieldViewData) {
            let createdFieldViews = element.data.fieldViews;
            for (let fieldViews of createdFieldViews) {
              this.fieldViewData.push(fieldViews.data);
            }
          }

          if (this.fieldViewData) {
            for (let fieldView of this.fieldViewData) {
              for (let fieldViewUpdated of element.data.update) {
                if (fieldView._id == fieldViewUpdated.data._id) {
                  if (fieldView.view) {
                    fieldView.view = fieldViewUpdated.data.view;
                  }
                }
              }
            }
          }

          makeGridsterPolicy(
            this.filterPolicy['body'],
            this.fieldData,
            this.fieldViewData,
            {}
          );
        }

        if (element.type == 'userModeFilterCreate') {
          let viewMap = element.data.viewMap;
          this.filterPolicy['body'] = structuredClone(viewMap.view.body);

          //push field and fieldViews
          if (this.fieldData) {
            let createdFields = element.data.field;
            for (let fields of createdFields) {
              this.fieldData.push(fields.data);
            }
          }

          if (this.fieldViewData) {
            let createdFieldViews = element.data.fieldViews;
            for (let fieldViews of createdFieldViews) {
              this.fieldViewData.push(fieldViews.data);
            }
          }

          //for triggering ngonchanges in filter-content
          this.savedFilter = structuredClone(this.savedFilter);

          makeGridsterPolicy(
            this.filterPolicy['body'],
            this.fieldData,
            this.fieldViewData,
            {}
          );
        }

        if (element.type == 'userModeFilterDelete') {
          let viewMap = element.data.viewMap;
          this.filterPolicy['body'] = structuredClone(viewMap.view.body);

          if (this.fieldViewData) {
            for (let fieldView of this.fieldViewData) {
              for (let fieldViewUpdated of element.data.update) {
                if (fieldView._id == fieldViewUpdated.data._id) {
                  if (fieldView.view) {
                    fieldView.view = fieldViewUpdated.data.view;
                  }
                }
              }
            }
          }

          //for triggering ngonchanges in filter-content
          this.savedFilter = structuredClone(this.savedFilter);

          makeGridsterPolicy(
            this.filterPolicy['body'],
            this.fieldData,
            this.fieldViewData,
            {}
          );
        }
      });
    this.gridInitSubscription = this.commonService
      .getGridInitialized()
      .pipe(
        filter((element: string) => {
          return element == 'search' || element == 'searchDestroyed';
        })
      )
      .subscribe((element: string) => {
        if (element == 'search') {
          this.gridsInit += 1;
          if (this.gridsInit == 3) {
            setTimeout(() => {
              this.loading = false;
            }, 100);
            console.log('This is the search view init');
          }
        }
        if (element == 'searchDestroyed') {
          this.filterPolicy = {
            header: {},
            body: {},
            footer: {},
          };
        }
      });

    this.activatedRouteSubscription = this.activatedRoute.queryParams.subscribe(
      (params) => {
        console.log('params in filter', params);

        if (params['collectionId'] != undefined) {
          this.collectionId = params['collectionId'];
        }
        if (params['tabId'] != undefined) {
          this.tabId = params['tabId'];
        }
        if (params['collection'] != undefined) {
          this.collection = params['collection'];
          this.tabId = params['tabId'];

          this.commonService.setNavigationKey(this.tabId);
          if (
            this.isMagicModeEnabled &&
            this.route.url.includes('search') &&
            !this.viewMapFetched
          )
            this.getViewMap('');
        }

        if (params['tabId'] == undefined) {
          this.route.navigateByUrl('noPageFound');
        }

        console.log('Is api already called?', this.apiCalled);
        // if (!this.apiCalled) {
        //   this.callReadForDropdown();
        // }
      }
    );

    console.log('on init', structuredClone(this.element));
    //! Do not remove this
    // this.getViewMap('00000009');
    this.pageListenerSubscription = this.commonService
      .getPageListener()
      .pipe(
        filter((element: any) => element == 0) // Filter only if filter page change is called
      )
      .subscribe((page: number) => {
        console.log('Change page has been called');

        this.getViewMap(this.completeViewMap?._id);
      });

    this.updateSubscription = this.commonService
      .getUpdateListener()
      .subscribe((data: any) => {
        console.log('updateListener', structuredClone(data));

        // this.getViewMap(this.completeViewMap._id);
      });

    let getFilter = this.commonService.getFilter();
    if (getFilter && this.sourceFieldView && getFilter[this.sourceFieldView]) {
      this.filter =
        this.commonService.getFilter()[this.sourceFieldView as string];
    }
    if (
      this.element.page_type != 'modal' &&
      !!this.filter &&
      this.filter['searchText'] != undefined
    ) {
      this.element.fValue = this.filter['searchText'];
    }
    this.savedFilter = this.filter;
    console.log('Filter value in component ', this.filter, this.element);
  }
  ngOnDestroy() {
    console.log('Destroying filter');

    this.cleanUpSubscription();
    // this.chips = [];
  }

  cleanUpSubscription() {
    if (this.updateDataInPolicySubscription)
      this.updateDataInPolicySubscription.unsubscribe();
    if (this.gridInitSubscription) this.gridInitSubscription.unsubscribe();
    this.activatedRouteSubscription &&
      this.activatedRouteSubscription.unsubscribe();
    this.updateSubscription && this.updateSubscription.unsubscribe();
    this.pageListenerSubscription &&
      this.pageListenerSubscription.unsubscribe();
    this.routerSubscription && this.routerSubscription.unsubscribe();
  }
  ngOnChanges(changes: SimpleChanges) {
    console.log(
      'on changes',
      structuredClone(this.filterPolicy),
      structuredClone(this.viewMap),
      window
    );
    if (window) {
      this.isHorizontal = window.innerWidth > CONTAINER_BREAKPOINT;
    }
    if (this.filterIcon) this.filterIcon.closeMenu();
  }
  ngAfterViewInit() {
    console.log('after view init', this.element);
  }

  setGridStackOptions() {
    this.headerOptions = {
      animate: false,
      handle: '.drag',
      disableDrag: true,
      disableResize: true,
      cellHeight: 40,
      margin: 0,
      float: true,
      minRow: 1,
      maxRow: 0,
      acceptWidgets: false,
      draggable: {
        handle: '.drag',
        scroll: true,
      },
    };

    this.bodyOptions = {
      animate: true,
      handle: '.drag',
      disableDrag: false,
      disableResize: true,
      cellHeight: 286,
      margin: 0,
      float: true,
      minRow: 1,
      maxRow: 1,
      acceptWidgets: true,
      draggable: {
        handle: '.drag',
        scroll: true,
      },
    };
    this.unitOptions = {
      animate: true,
      handle: '.drag',
      disableDrag: false,
      disableResize: true,
      cellHeight: 32,
      margin: 0,
      float: true,
      minRow: 9,
      maxRow: 1000,
      acceptWidgets: true,
      draggable: {
        handle: '.drag',
        scroll: true,
      },
    };
    this.footerOptions = {
      animate: false,
      handle: '.drag',
      disableDrag: false,
      disableResize: true,
      cellHeight: 4,
      margin: 0,
      float: true,
      minRow: 49,
      maxRow: 49,
      acceptWidgets: false,
      draggable: {
        handle: '.drag',
        scroll: true,
      },
    };
  }
  private updateOverlayZIndex() {
    const overlayContainer = this.document.querySelector(
      '.cdk-overlay-container'
    );
    if (overlayContainer) {
      const zIndex = this.isMagicModeEnabled ? '0' : '1000000'; // Change '1000' to the desired z-index
      this.renderer.setStyle(overlayContainer, 'z-index', zIndex);
    }
  }
  private initializeGridStack(): void {
    console.log('initializing in filter component..');

    //> header
    const header = document.getElementById('headerGrid');
    if (header) {
      if (this.headerGrid) {
        this.headerGrid.destroy();
      }
      // this.setGridStackOptions();

      this.headerGrid = GridStack.init(this.headerOptions, header);

      this.headerGrid.column(12, 'none');
    }
    //> body
    const body = document.getElementById('bodyGrid');
    if (body) {
      if (this.bodyGrid) {
        this.bodyGrid.destroy();
      }

      // this.setGridStackOptions();
      this.bodyGrid = GridStack.init(this.bodyOptions, body);

      this.bodyGrid.column(3, 'none');

      const filterBody = this.filterPolicy['body'];
      const sections = Object.keys(filterBody);
      console.log(
        'grid init in body..',
        structuredClone(this.filterPolicy),
        sections
      );

      console.log(
        '...check',
        structuredClone(sections),
        structuredClone(filterBody)
      );
      sections.forEach((section: any, i: any) => {
        let currentGrid!: GridStack;
        const unitSection = document.getElementById(section);
        if (unitSection) {
          if (currentGrid) {
            currentGrid.destroy();
          }
          currentGrid = GridStack.init(this.unitOptions, unitSection);
          currentGrid.column(12, 'none');
        }
      });
    }

    //> footer
    const footer = document.getElementById('footerGrid');
    if (footer) {
      if (this.footerGrid) {
        this.footerGrid.destroy();
      }
      // this.setGridStackOptions();
      this.footerGrid = GridStack.init(this.footerOptions, footer);

      this.footerGrid.column(12, 'none');
    }
    console.log('initialized..', this.bodyGrid);
  }

  search(searchElement: any) {
    console.log(
      'searching...',
      structuredClone(searchElement),
      structuredClone(this.savedFilter),
      {
        filterAndGroupBy: this.savedFilter?.filterAndGroupBy || [],
        completeQuery: this.savedFilter?.completeQuery || '',
        saved_section: this.savedFilter?.saved_section || '',
        searchText: this.searchText,
        query: this.savedFilter?.query || '',
        groupBy: this.savedFilter?.groupBy || '',
        parameters: this.chips || [],
      }
    );
    this.searchText = searchElement.fValue;
    console.log('Type of page of element', this.element.page_type);
    if (this.element.page_type == 'modal') {
      this.commonService.setResourceModalSearchListener(this.searchText);
    } else {
      //resetting selected groupby items
      this.commonService.setGroupbySelected({});

      //! Commenting menu close because already it is triggered on enter
      // this.onMenuClosed();
      this.commonService.updateApplyFilterListener({
        [this.sourceFieldView as string]: {
          // filterAndGroupBy: this.savedFilter?.filterAndGroupBy || [],
          // completeQuery: this.savedFilter?.completeQuery || '',
          // saved_section: this.savedFilter?.saved_section || '',
          // searchText: this.searchText,
          // query: this.savedFilter?.query || '',
          // groupBy: this.savedFilter?.groupBy || '',
          filterAndGroupBy: this.savedFilter?.filterAndGroupBy || '',
          completeQuery: this.savedFilter?.completeQuery || '',
          saved_section: this.savedFilter?.saved_section || '',
          searchText: this.searchText,
          query: this.savedFilter?.query || '',
          groupBy: this.savedFilter?.groupBy || '',
          parameters: this.chips || [],
        },
      });
      this.commonService.setChipsForFilter(this.chips);
    }
  }
  getViewMap(_id: string) {
    // const data = {
    //   orgs_id: '00000002',
    //   // departments_id: '00000001',
    //   users_id: '00000001',
    //   roles_id: '00000001',
    //   resource_id: [_id],
    //   fields: {
    //     // projection: {},
    //     query: '',
    //   },
    //   fieldViews: [],
    //   collection: 'viewmaps',
    // };
    const userCredentials = this.commonService.getUserCredentials();
    const data = {
      orgs_id: userCredentials.orgId,
      // departments_id: '00000001',
      users_id: userCredentials.userId,
      roles_id: userCredentials.roleId,
      tabId: this.tabId,
      source: this.collectionId,
      viewType: 3,
    };
    this.loading = true;
    this.gridsInit = 0;

    // if (this.isMagicModeEnabled)
    //   this.commonService.setMagicModeLoaderListener(true);
    this.backendService.getViewMap(data).subscribe(
      (result: any) => {
        console.log('...getViewMap result');

        console.log('!! response from read', result);
        this.viewMapFetched = true;
        this.completeViewMap = result.result.viewmaps[0];
        this.viewMap = result.result.viewmaps[0].view;
        // this.sourceCollection = result.result.data.source;

        const [
          fieldKeys,
          fieldViewIDs,
          tableKeys,
          tableViewIDs,
          tableProjection,
        ] = getKeysFromViewMap(this.viewMap, {}, [], [], [], {});

        let query: any = '';
        let projection = fieldKeys;
        let fieldviews_id: string[] = fieldViewIDs || [];

        this.fieldViewIds = fieldViewIDs || [];
        this.fieldProjection = projection;

        // setTimeout(() => {
        this.commonService.setCompleteViewMap(this.completeViewMap);
        this.noDataFound = false;
        this.getViewData(query, projection, fieldviews_id);
        // }, 2000);
      },
      (error) => {
        console.log('Error status ', error.s);
        this.commonService.setMagicModeLoaderListener(false);
        this.loading = false;
        if (error.status === NOT_FOUND) {
          this.noDataFound = true;
        }
        console.log('!! error from read', error);

        redirectToMainIfCollectionAbsent(error, this.route, this.snackBar);
      }
    );
  }
  getViewData(query: any, projection: any, fieldviews_id: string[]) {
    console.log(
      'getviewdata...',
      structuredClone(projection),
      fieldviews_id,
      query
    );

    let newFieldFormat = newGETFormat(projection, '', [], query, '', '', '');

    const userCredentials = this.commonService.getUserCredentials();
    const data = {
      orgs_id: userCredentials.orgId,
      // departments_id: '00000001',
      users_id: userCredentials.userId,
      roles_id: userCredentials.roleId,
      fields: newFieldFormat,
      fieldViews: fieldviews_id,
      collection: this.collection,
    };

    this.backendService.readv4(data).subscribe(
      (result: any) => {
        console.log('...getViewData result');
        console.log('!! response from read', result);
        // ! softCode this later
        this.filterPolicy['header'] = structuredClone(
          this.viewMap.header
        ) as any;
        result.result.fields.forEach((field: FieldInterface) => {
          if (field.edit) field.edit.isEditable = true;
        });

        makeGridsterPolicy(
          this.filterPolicy['header'],
          result.result.fields,
          result.result.fieldView,
          {}
        );

        this.filterPolicy['body'] = structuredClone(this.viewMap.body) as any;
        makeGridsterPolicy(
          this.filterPolicy['body'],
          result.result.fields,
          result.result.fieldView,
          {}
        );

        this.fieldData = result.result.fields;
        this.fieldViewData = result.result.fieldView;

        this.filterPolicy['footer'] = structuredClone(
          this.viewMap.footer
        ) as any;
        makeGridsterPolicy(
          this.filterPolicy['footer'],
          result.result.fields,
          result.result.fieldView,
          {}
        );

        // Also check if filters are not already applied on savedFilter
        if (
          !(
            this.savedFilter &&
            (this.savedFilter?.['filterAndGroupBy']?.length > 0 ||
              this.savedFilter?.['groupBy']?.length > 0 ||
              this.savedFilter?.['saved_section']?.length > 0)
          )
        ) {
          //disabling all footer buttons on init
          let footer: any = this.filterPolicy['footer'];
          let buttons: any = Object.keys(footer);
          console.log(
            'disabling buttons',
            this.filterPolicy['footer'],
            buttons
          );

          if (footer && buttons) {
            buttons.forEach((button: any) => {
              console.log(
                'disabling buttons',
                footer[button],
                footer[button].key
              );
              if (
                footer[button].key == 'saveCurrentFilter' ||
                footer[button].key == 'clearFilter' ||
                footer[button].key == 'applyFilter'
              ) {
                footer[button].edit.isEditable = false;
              }
            });
          }
        }

        // this.dataPack.completeViewMap = this.completeViewMap;
        // this.dataPack.filterPolicy = this.filterPolicy;
        // this.policyUpdate.next(this.dataPack);

        this.filterPolicy = { ...this.filterPolicy };
        this.completeViewMap = { ...this.completeViewMap };

        setTimeout(() => {
          // this.loading = false;
          this.commonService.setMagicModeLoaderListener(false);
        }, 200);
        // <<<<<<<<<<<<<<
        // this.commonService.setNavbarPolicy(this.filterPolicy);
        // this.route.queryParams.subscribe((params) => {
        //   if (params['magic'] != undefined) {
        //     this.magicModeEnabled = params['magic'];
        //     if (this.magicModeEnabled) {
        //       setTimeout(() => {
        //         this.openMagicMode();
        //       }, 200);
        //     }
        //   }
        // });
        this.noDataFound = false;
      },
      (error) => {
        setTimeout(() => {
          this.commonService.setMagicModeLoaderListener(false);
          this.loading = false;
        }, 200);
        if (error.status === NOT_FOUND) {
          this.noDataFound = true;
        }
        console.log('!! error from read', error);
      }
    );
  }
  // showFilterMenu() {
  //   console.log('...showFilterMenu');

  //   this.getViewMap('00000009');
  // }
  menuOpened() {
    this.testFlag = true;
    console.log('... menu opened');
    const overlayPane = document.querySelector(
      '.cdk-overlay-pane .mat-mdc-menu-panel'
    );
    if (overlayPane) {
      (overlayPane as HTMLElement).style.marginTop = '20px';
      (overlayPane as HTMLElement).style.left = '269px';
      (overlayPane as HTMLElement).style.position = 'fixed';
    }
    // this.commonService.setFilterMenuOpen();
    if (!this.isMagicModeEnabled) this.getViewMap('');
    // this.filterIcon.openMenu();
    // this.filterMenu.openMenu();
    // this.commonService
    // this.setGridStackOptions();
    // this.initializeGridStack();
  }
  menuClosed() {
    console.log('menu closed');
    this.testFlag = false;
  }
  stopPropagation(event: Event) {
    event.stopPropagation();
  }

  selectedElement(parent: FieldInterface, child: FieldInterface) {
    //this if works for checkbox and adds the clicked checkbox to fValue array of parent or else removes if un-ticked
    if (
      parent.valRepresentation !== undefined &&
      VAL_REPRESENTATION[parent.valRepresentation] === 'CHECKBOX'
    ) {
      child.fValue = !child.fValue;

      if (child.fValue) {
        // checked an unchecked checkbox
        if (
          (parent.key == 'Filter' || parent.key == 'GroupBy') &&
          parent.fValue.length > 0
        ) {
          this.toggleElement['key'] =
            'toggleChip' + Math.floor(1000 + Math.random() * 9000);
          parent.fValue.push(structuredClone(this.toggleElement));
        }
        parent.fValue.push(child);
      } else {
        const index = parent.fValue.findIndex(
          (obj: any) => obj.key === child.key
        );

        if ((parent.key == 'Filter' || parent.key == 'GroupBy') && index != 0) {
          parent.fValue.splice(index - 1, 2);
        } else if (
          (parent.key == 'Filter' || parent.key == 'GroupBy') &&
          index == 0
        ) {
          parent.fValue.splice(index, 2);
        } else {
          parent.fValue.splice(index, 1);
        }
        // parent.fValue.splice(index-1, 1);
      }
    }
    //this works for radio and also maintains fValue
    else if (
      parent.valRepresentation !== undefined &&
      VAL_REPRESENTATION[parent.valRepresentation] === 'RADIO'
    ) {
      child.fValue = true;
      let childs: any = parent.childs;
      let childKeys = Object.keys(childs);
      parent.fValue = [child.key];
      childKeys.forEach((key: string) => {
        if (childs[key].key !== child.key) {
          childs[key].fValue = false;
        }
      });
    }

    //if you have clicked on query then update the fValues of all childs and main filter
    if (parent.key === 'Query') {
      this.element.fValue = structuredClone(child.data);
      this.element.fValue.forEach((section: any) => {
        if (this.element.childs !== undefined) {
          let currentSection = this.element.childs[section.key];
          currentSection.fValue = section.data;

          //tick the checkboxes and other elements
          let childs: any = currentSection.childs;
          const childKeys = Object.keys(childs);
          childKeys.forEach((field: any) => {
            let includesArray: any = [];
            currentSection.fValue.forEach((val: any) => {
              if (val.key !== undefined) {
                includesArray.push(val.key);
              }
            });
            if (includesArray.includes(childs[field].key)) {
              childs[field].fValue = true;
            } else {
              childs[field].fValue = false;
            }
          });
        }
      });
    }

    this.element.fValue.forEach((key: any) => {
      if (key.key == parent.key) {
        key.data = parent.fValue;
      }
    });
  }

  removeChip(filter: any, section: any, index: number) {
    console.log('remove chip..', filter, section.fValue, index);

    const ind = section.fValue.findIndex((obj: any) => obj.key === filter.key);
    if (ind != 0) {
      section.fValue.splice(index - 1, 2);
    } else if (ind == 0) {
      section.fValue.splice(index, 2);
    }
    // fValue = fValue.filter((obj:string)  => obj !== filter);
    if (this.element.childs !== undefined) {
      this.element.childs['Filter'].fValue = section.fValue;

      //remove the check from filter section
      if (this.element.childs['Filter'].childs !== undefined) {
        for (let child in this.element.childs['Filter'].childs) {
          if (this.element.childs['Filter'].childs[child].key == filter.key) {
            this.element.childs['Filter'].childs[child].fValue = false;
          }
        }
      }
      this.element.fValue[0].data = section.fValue;
    }
  }

  toggleChip(element: FieldInterface) {
    element.fValue = structuredClone(element.data.pop());
    element.name = element.fValue;
    element.data.unshift(structuredClone(element.fValue));
  }

  showFilterDot() {
    return (
      !!this.filter &&
      this.filter['filterAndGroupBy'] &&
      this.filter['filterAndGroupBy'].length != 0
    );
  }

  onShowChipHighlightHandle($event: Record<string, any>) {
    if ($event != undefined) {
      this.selectedOptions = $event;
      this.options.forEach((op) => {
        if (op.key === $event['key']) {
          op.check = true;
        } else {
          op.check = false;
        }
      });
    } else {
      this.options = this.options.map((op) => ({ ...op, check: false }));
      this.selectedOptions = undefined;
    }
  }

  dropdownClosed() {
    this.showDropdown = false;
    console.log('dropdownclosed');
  }
}
