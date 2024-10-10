import { CommonModule, Location } from '@angular/common';
import {
  FlexibleConnectedPositionStrategy,
  FlexibleConnectedPositionStrategyOrigin,
  Overlay,
  OverlayPositionBuilder,
  OverlayRef,
} from '@angular/cdk/overlay';
import { ComponentPortal } from '@angular/cdk/portal';
import {
  Component,
  ComponentRef,
  ElementRef,
  HostListener,
  OnInit,
  ViewChild,
} from '@angular/core';
import { MatIcon } from '@angular/material/icon';
import { MatSnackBar } from '@angular/material/snack-bar';
import { ActivatedRoute, NavigationEnd, Router } from '@angular/router';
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
import { BackendService } from 'src/app/core/commonServices/backend.service';
import FloatingWindowInterface from 'src/app/utilities/interfaces/floatingWindowInterface';
import ViewMapInterface from 'src/app/utilities/interfaces/viewMap.interface';
import {
  getKeysFromViewMap,
  isNotPresent,
  makeGridsterPolicy,
  newGETFormat,
  unflattenObject,
} from 'src/app/utilities/helpers';

import { MagicExpressionBuilderComponent } from '../../magic/magic-expression-builder/magic-expression-builder.component';
import { VIEW_URL_ENUM } from 'src/app/utilities/constants/constants';
import { Subscription } from 'rxjs';
import { LoginComponent } from '../../auth/login/login.component';

@Component({
  selector: 'app-main',
  templateUrl: './main.component.html',
  styleUrls: ['./main.component.scss'],
})
export class MainComponent {
  pageListener!: Subscription;
  constructor(
    private commonService: CommonService,
    private activatedRoute: ActivatedRoute,
    private _overlay: Overlay,
    private snackBar: MatSnackBar,
    private _overlayPositionBuilder: OverlayPositionBuilder,
    public router: Router,
    private route: ActivatedRoute,
    private dialog: MatDialog,
    private backendService: BackendService,
    private location: Location
  ) {}
  breadcrumb!: BreadcrumbInterface[];
  magicModeEnabled: boolean = false;
  sourceCollection: string = '';

  @ViewChild('topNav') topNav!: ElementRef;
  @ViewChild('sideNav') sideNav!: ElementRef;

  floatingWindowVisible: Boolean = false;
  selectedElement!: FloatingWindowInterface;
  isLoading: Boolean = false;
  magicModeLoader: boolean = false;
  magicModeToggleSubscription!: Subscription;
  getSelectSubscription!: Subscription;
  editMode: boolean = false;
  viewMap!: ViewMapInterface;
  fieldViewIds: string[] = [];
  fieldProjection: any = {};
  existingFields!: Array<{ [key: string]: string }>;
  activatedRouteSubscription!: Subscription;
  magicModeLoaderSubscription!: Subscription;
  firstElement: FieldInterface | null = null;
  firstAccordion: FieldInterface | null = null;

  magicModePolicy: any = {
    header: {
      ICON1: {
        key: 'Text123',
        isVisible: true,
        '1240': {
          valRepresentation: 23,
          visible: {
            isVisible: true,
          },
          layout: {
            x: 0,
            y: 0,
            rows: 8,
            cols: 8,
          },
          fValue: '../../../../../assets/images/logo.png',

          theme: {
            width: '65%',
            'margin-left': '8%',
          },
        },
      },
      toggleEditMode: {
        key: 'Toggle',
        isVisible: true,
        '1240': {
          desc: 'TOggle',
          fValue: true,
          canEdit: true,
          // visibility: 1,
          // label: 'Edit Mode',
          valRepresentation: 19,
          visible: {
            isVisible: true,
          },
          theme: {
            display: 'flex',
            'justify-items': 'flex-start',
          },
          cta: {
            click: {
              type: 0,
              detail: {
                url: 'toggleEditMode',
                view: 'main',
              },
            },
          },
          layout: {
            x: 59,
            y: 2,
            rows: 4,
            cols: 2,
          },
        },
      },
      settings: {
        key: 'Text123',
        isVisible: true,
        '1240': {
          valRepresentation: 7,
          visible: {
            isVisible: true,
          },
          layout: {
            x: 61,
            y: 2,
            rows: 4,
            cols: 3,
          },
          fValue: 'settings',

          theme: {
            width: '24px',
            height: '24px',
            'margin-left': '40%',
          },
          childs: {
            TEXT: {
              isVisible: true,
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
                label: 'Exit',
                key: 'Text123',
                cta: {
                  click: {
                    type: 0,
                    detail: {
                      url: 'closeMagic',
                      view: 'navbar',
                    },
                  },
                },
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
    },

    body: {
      TABS: {
        isVisible: true,
        '1240': {
          valRepresentation: 15,
          key: 'magicModeTabs',
          visible: {
            isVisible: true,
          },
          layout: {
            x: 0,
            y: 0,
            rows: 1,
            cols: 1,
          },
          childs: {
            components: {
              label: 'Components',
              key: 'componentTabs',
              childs: {
                COMPONENTS_TEXT: {
                  isVisible: true,
                  '1240': {
                    valRepresentation: 0,
                    visibility: 1,
                    visible: {
                      isVisible: true,
                    },
                    layout: {
                      x: 1,
                      y: 1,
                      rows: 2,
                      cols: 11,
                    },
                    key: 'componentsText',
                    label: 'Components',
                    theme: {
                      'font-weight': '500',
                      'font-size': '12px',
                      color: '#212529',
                    },
                  },
                },
                FORM: {
                  isVisible: true,
                  '1240': {
                    valRepresentation: 25,
                    elementType: 5,
                    visible: {
                      isVisible: true,
                    },
                    layout: {
                      x: 1,
                      y: 3,
                      rows: 6,
                      cols: 5,
                    },
                    fIcon: 'form',
                    label: 'Form',
                    key: 'Text123',
                    theme: {
                      color: 'blue',
                    },
                    data: [
                      {
                        type: 3,
                        dbConfig: {
                          source: 'devices',
                          index: false,
                          dbType: 0,
                        },
                      },
                      {
                        // !SCREEN SIZE HARDCODED

                        isVisible: true,
                        '1240': {
                          valRepresentation: 27,
                          visible: {
                            isVisible: true,
                          },
                          visibility: 3,
                          layout: {
                            rows: 5,
                            cols: 1,
                          },
                          key: 'Text123',
                        },
                      },
                    ],
                    // childs: {
                    //   ICON: {
                    //   isVisible:true,  '1240': {
                    //       valRepresentation: 7,
                    //       visible: {
                    //         isVisible: true,
                    //       },
                    //       layout: {
                    //         x: 0,
                    //         y: 3,
                    //         rows: 3,
                    //         cols: 1,
                    //       },
                    //       fValue: 'form',
                    //       key: 'Text123',
                    //       theme: {
                    //         stroke: '#495057',
                    //         width: '100%',
                    //       },
                    //     },
                    //   },
                    //   TEXT: {
                    //   isVisible:true,  '1240': {
                    //       valRepresentation: 0,
                    //       visible: {
                    //         isVisible: true,
                    //       },
                    //       layout: {
                    //         x: 0,
                    //         y: 8,
                    //         rows: 3,
                    //         cols: 1,
                    //       },
                    //       label: 'Form',
                    //       key: 'Text123',
                    //       theme: {
                    //         'font-size': '12px',
                    //         width: '100%',
                    //         display: 'flex',
                    //         'align-items': 'baseline',
                    //         'justify-content': 'center',
                    //       },
                    //     },
                    //   },
                    // },
                  },
                },

                CONTAINER: {
                  isVisible: true,
                  '1240': {
                    valRepresentation: 25,
                    elementType: 5,
                    visible: {
                      isVisible: true,
                    },
                    layout: {
                      x: 7,
                      y: 3,
                      rows: 6,
                      cols: 5,
                    },
                    label: 'Container',
                    key: 'Text123',
                    fIcon: 'container',
                    theme: {
                      color: 'blue',
                    },
                    childs: {
                      ICON: {
                        isVisible: true,
                        '1240': {
                          valRepresentation: 7,
                          visible: {
                            isVisible: true,
                          },
                          layout: {
                            x: 0,
                            y: 3,
                            rows: 3,
                            cols: 1,
                          },
                          fValue: 'container',
                          key: 'Text123',
                          theme: {
                            stroke: '#495057',
                            width: '100%',
                          },
                        },
                      },
                      TEXT: {
                        key: 'Text123',
                        isVisible: true,
                        '1240': {
                          valRepresentation: 0,
                          visible: {
                            isVisible: true,
                          },
                          layout: {
                            x: 0,
                            y: 8,
                            rows: 3,
                            cols: 1,
                          },
                          label: 'Container',

                          theme: {
                            'font-size': '12px',
                            width: '100%',
                            display: 'flex',
                            'align-items': 'baseline',
                            'justify-content': 'center',
                          },
                        },
                      },
                    },
                  },
                },
                divider: {
                  isVisible: true,
                  1240: {
                    valRepresentation: 1,
                    visible: {
                      isVisible: true,
                    },
                    layout: {
                      x: 0,
                      y: 10, //27
                      rows: 2,
                      cols: 13,
                    },
                    key: 'divider',
                  },
                },
                FIELDS_TEXT: {
                  isVisible: true,
                  '1240': {
                    valRepresentation: 0,
                    visibility: 1,
                    visible: {
                      isVisible: true,
                    },
                    layout: {
                      x: 1,
                      y: 12,
                      rows: 2,
                      cols: 11,
                    },
                    key: 'fieldTypesText',
                    label: 'Field Types',
                    theme: {
                      'font-weight': '500',
                      'font-size': '12px',
                      color: '#212529',
                    },
                  },
                },

                INTEGER: {
                  isVisible: true,
                  '1240': {
                    elementType: 5,
                    fIcon: 'integer',
                    valRepresentation: 25,
                    visible: {
                      isVisible: true,
                    },
                    layout: {
                      x: 1,
                      y: 14,
                      rows: 5,
                      cols: 5,
                    },
                    label: 'Integer',
                    key: 'Text123',
                    theme: {
                      color: 'blue',
                    },
                    data: [
                      {
                        type: 1,
                        dbConfig: {
                          source: 'devices',
                          index: false,
                          dbType: 0,
                        },
                      },
                      {
                        // !SCREEN SIZE HARDCODED

                        isVisible: true,
                        '1240': {
                          valRepresentation: 11,
                          label: 'Search',
                          visible: {
                            isVisible: true,
                          },
                          visibility: 3,
                          layout: {
                            rows: 5,
                            cols: 10,
                          },
                          key: 'Text123',
                        },
                      },
                    ],
                    // childs: {
                    //   ICON: {
                    //   isVisible:true,  '1240': {
                    //       valRepresentation: 7,
                    //       visible: {
                    //         isVisible: true,
                    //       },
                    //       layout: {
                    //         x: 0,
                    //         y: 3,
                    //         rows: 3,
                    //         cols: 1,
                    //       },
                    //       fValue: 'integer',
                    //       key: 'Text123',
                    //       theme: {
                    //         stroke: '#495057',
                    //         width: '100%',
                    //       },
                    //     },
                    //   },
                    //   TEXT: {
                    //   isVisible:true,  '1240': {
                    //       valRepresentation: 0,
                    //       visible: {
                    //         isVisible: true,
                    //       },
                    //       layout: {
                    //         x: 0,
                    //         y: 8,
                    //         rows: 3,
                    //         cols: 1,
                    //       },
                    //       label: 'Integer',
                    //       key: 'Text123',
                    //       theme: {
                    //         'font-size': '12px',
                    //         width: '100%',
                    //         display: 'flex',
                    //         'align-items': 'baseline',
                    //         'justify-content': 'center',
                    //       },
                    //     },
                    //   },
                    // },
                  },
                },
                FLOAT: {
                  isVisible: true,
                  '1240': {
                    elementType: 5,
                    valRepresentation: 25,
                    visible: {
                      isVisible: true,
                    },
                    layout: {
                      x: 7,
                      y: 14,
                      rows: 5,
                      cols: 5,
                    },
                    fIcon: 'float',
                    label: 'Float',
                    key: 'Text123',
                    theme: {
                      color: 'blue',
                    },
                    data: [
                      {
                        type: 2,
                        dbConfig: {
                          source: 'devices',
                          index: false,
                          dbType: 0,
                        },
                      },
                      {
                        // !SCREEN SIZE HARDCODED

                        isVisible: true,
                        '1240': {
                          valRepresentation: 11,
                          label: 'Search',
                          visible: {
                            isVisible: true,
                          },
                          visibility: 3,
                          layout: {
                            rows: 5,
                            cols: 10,
                          },
                          key: 'Text123',
                        },
                      },
                    ],
                    // childs: {
                    //   ICON: {
                    //   isVisible:true,  '1240': {
                    //       valRepresentation: 7,
                    //       visible: {
                    //         isVisible: true,
                    //       },
                    //       layout: {
                    //         x: 0,
                    //         y: 3,
                    //         rows: 3,
                    //         cols: 1,
                    //       },
                    //       fValue: 'float',
                    //       key: 'Text123',
                    //       theme: {
                    //         stroke: '#495057',
                    //         width: '100%',
                    //       },
                    //     },
                    //   },
                    //   TEXT: {
                    //   isVisible:true,  '1240': {
                    //       valRepresentation: 0,
                    //       visible: {
                    //         isVisible: true,
                    //       },
                    //       layout: {
                    //         x: 0,
                    //         y: 8,
                    //         rows: 3,
                    //         cols: 1,
                    //       },
                    //       label: 'Float',
                    //       key: 'Text123',
                    //       theme: {
                    //         'font-size': '12px',
                    //         width: '100%',
                    //         display: 'flex',
                    //         'align-items': 'baseline',
                    //         'justify-content': 'center',
                    //       },
                    //     },
                    //   },
                    // },
                  },
                },
                STRING: {
                  isVisible: true,
                  '1240': {
                    elementType: 5,
                    valRepresentation: 25,
                    visible: {
                      isVisible: true,
                    },
                    fIcon: 'string',
                    layout: {
                      x: 1,
                      y: 20,
                      rows: 5,
                      cols: 5,
                    },
                    label: 'String',
                    key: 'Text123',
                    theme: {
                      color: 'blue',
                    },
                    data: [
                      {
                        type: 3,
                        dbConfig: {
                          source: 'devices',
                          index: false,
                          dbType: 0,
                        },
                      },
                      {
                        // !SCREEN SIZE HARDCODED

                        isVisible: true,
                        '1240': {
                          valRepresentation: 0,
                          label: 'Search',
                          visible: {
                            isVisible: true,
                          },
                          layout: {
                            rows: 5,
                            cols: 10,
                          },
                          key: 'Text123',
                        },
                      },
                    ],
                    // childs: {
                    //   ICON: {
                    //   isVisible:true,  '1240': {
                    //       valRepresentation: 7,
                    //       visible: {
                    //         isVisible: true,
                    //       },
                    //       layout: {
                    //         x: 0,
                    //         y: 3,
                    //         rows: 3,
                    //         cols: 1,
                    //       },
                    //       fValue: 'string',
                    //       key: 'Text123',
                    //       theme: {
                    //         stroke: '#495057',
                    //         width: '100%',
                    //       },
                    //     },
                    //   },
                    //   TEXT: {
                    //   isVisible:true,  '1240': {
                    //       valRepresentation: 0,
                    //       visible: {
                    //         isVisible: true,
                    //       },
                    //       layout: {
                    //         x: 0,
                    //         y: 8,
                    //         rows: 3,
                    //         cols: 1,
                    //       },
                    //       label: 'String',
                    //       key: 'Text123',
                    //       theme: {
                    //         'font-size': '12px',
                    //         width: '100%',
                    //         display: 'flex',
                    //         'align-items': 'baseline',
                    //         'justify-content': 'center',
                    //       },
                    //     },
                    //   },
                    // },
                  },
                },
                BOOLEAN: {
                  isVisible: true,
                  '1240': {
                    elementType: 5,

                    valRepresentation: 25,
                    visible: {
                      isVisible: true,
                    },
                    layout: {
                      x: 7,
                      y: 20,
                      rows: 5,
                      cols: 5,
                    },
                    label: 'Boolean',
                    fIcon: 'boolean',
                    key: 'Text123',
                    theme: {
                      color: 'blue',
                    },
                    data: [
                      {
                        type: 0,
                        dbConfig: {
                          source: 'devices',
                          index: false,
                          dbType: 0,
                        },
                      },
                      {
                        // !SCREEN SIZE HARDCODED

                        isVisible: true,
                        '1240': {
                          valRepresentation: 6,
                          label: 'Search',
                          visible: {
                            isVisible: true,
                          },
                          layout: {
                            rows: 5,
                            cols: 10,
                          },
                          key: 'Text123',
                        },
                      },
                    ],
                    // childs: {
                    //   ICON: {
                    //   isVisible:true,  '1240': {
                    //       valRepresentation: 7,
                    //       visible: {
                    //         isVisible: true,
                    //       },
                    //       layout: {
                    //         x: 0,
                    //         y: 3,
                    //         rows: 3,
                    //         cols: 1,
                    //       },
                    //       fValue: 'boolean',
                    //       key: 'Text123',
                    //       theme: {
                    //         stroke: '#495057',
                    //         width: '100%',
                    //       },
                    //     },
                    //   },
                    //   TEXT: {
                    //   isVisible:true,  '1240': {
                    //       valRepresentation: 0,
                    //       visible: {
                    //         isVisible: true,
                    //       },
                    //       layout: {
                    //         x: 0,
                    //         y: 8,
                    //         rows: 3,
                    //         cols: 1,
                    //       },
                    //       label: 'Boolean',
                    //       key: 'Text123',
                    //       theme: {
                    //         'font-size': '12px',
                    //         width: '100%',
                    //         display: 'flex',
                    //         'align-items': 'baseline',
                    //         'justify-content': 'center',
                    //       },
                    //     },
                    //   },
                    // },
                  },
                },
                DATE_TIME: {
                  isVisible: true,
                  '1240': {
                    elementType: 5,
                    valRepresentation: 25,
                    visible: {
                      isVisible: true,
                    },
                    layout: {
                      x: 1,
                      y: 26,
                      rows: 5,
                      cols: 5,
                    },
                    fIcon: 'datetime',
                    label: 'Date and Time',
                    key: 'Text123',
                    theme: {
                      color: 'blue',
                    },
                    data: [
                      {
                        type: 5,
                        dbConfig: {
                          source: 'devices',
                          index: false,
                          dbType: 0,
                        },
                      },
                      {
                        // !SCREEN SIZE HARDCODED

                        isVisible: true,
                        '1240': {
                          valRepresentation: 18,
                          label: 'Search',
                          visible: {
                            isVisible: true,
                          },
                          layout: {
                            rows: 5,
                            cols: 10,
                          },
                          key: 'Text123',
                        },
                      },
                    ],
                    // childs: {
                    //   ICON: {
                    //   isVisible:true,  '1240': {
                    //       valRepresentation: 7,
                    //       visible: {
                    //         isVisible: true,
                    //       },
                    //       layout: {
                    //         x: 0,
                    //         y: 3,
                    //         rows: 3,
                    //         cols: 1,
                    //       },
                    //       fValue: 'datetime',
                    //       key: 'Text123',
                    //       theme: {
                    //         stroke: '#495057',
                    //         width: '100%',
                    //       },
                    //     },
                    //   },
                    //   TEXT: {
                    //   isVisible:true,  '1240': {
                    //       valRepresentation: 0,
                    //       visible: {
                    //         isVisible: true,
                    //       },
                    //       layout: {
                    //         x: 0,
                    //         y: 8,
                    //         rows: 3,
                    //         cols: 1,
                    //       },
                    //       label: 'Date and Time',
                    //       key: 'Text123',
                    //       theme: {
                    //         'font-size': '12px',
                    //         width: '100%',
                    //         display: 'flex',
                    //         'align-items': 'baseline',
                    //         'justify-content': 'center',
                    //       },
                    //     },
                    //   },
                    // },
                  },
                },
                SELECTION: {
                  isVisible: true,
                  '1240': {
                    elementType: 5,
                    valRepresentation: 25,
                    visible: {
                      isVisible: true,
                    },
                    layout: {
                      x: 7,
                      y: 26,
                      rows: 5,
                      cols: 5,
                    },
                    fIcon: 'selection',
                    label: 'Selection',
                    key: 'Text123',
                    theme: {
                      color: 'blue',
                    },
                    data: [
                      {
                        type: 4,
                        dbConfig: {
                          source: 'devices',
                          index: false,
                          dbType: 0,
                        },
                      },
                      {
                        // !SCREEN SIZE HARDCODED

                        isVisible: true,
                        '1240': {
                          valRepresentation: 20,
                          label: 'Search',
                          visible: {
                            isVisible: true,
                          },
                          layout: {
                            rows: 5,
                            cols: 10,
                          },
                          key: 'Text123',
                        },
                      },
                    ],
                    childs: {
                      ICON: {
                        isVisible: true,
                        '1240': {
                          valRepresentation: 7,
                          visible: {
                            isVisible: true,
                          },
                          layout: {
                            x: 0,
                            y: 3,
                            rows: 3,
                            cols: 1,
                          },
                          fValue: 'selection',
                          key: 'Text123',
                          theme: {
                            stroke: '#495057',
                            width: '100%',
                          },
                        },
                      },
                      TEXT: {
                        isVisible: true,
                        '1240': {
                          valRepresentation: 0,
                          visible: {
                            isVisible: true,
                          },
                          layout: {
                            x: 0,
                            y: 8,
                            rows: 3,
                            cols: 1,
                          },
                          label: 'Selection',
                          key: 'Text123',
                          theme: {
                            'font-size': '12px',
                            width: '100%',
                            display: 'flex',
                            'align-items': 'baseline',
                            'justify-content': 'center',
                          },
                        },
                      },
                    },
                  },
                },
              },
            },
            fields: {
              label: 'Fields',
              key: 'fieldTabs',
              cta: {
                click: {
                  type: 0,
                  detail: {
                    url: 'getExistingFields',
                    view: 'magicMode',
                  },
                },
              },
              theme: {
                'overflow-y': 'scroll',
              },
              childs: {
                TEXT: {
                  isVisible: true,
                  '1240': {
                    valRepresentation: 11,
                    visibility: 3,
                    visible: {
                      isVisible: true,
                    },
                    fValue: '',
                    layout: {
                      x: 1,
                      y: 1,
                      rows: 2,
                      cols: 11,
                    },
                    key: 'Text123',
                    label: 'Search',
                    theme: {
                      color: 'blue',
                    },
                    canEdit: true,
                    cta: {
                      click: {
                        type: 0,
                        detail: {
                          url: 'filterExistingFields',
                        },
                      },
                    },
                  },
                },
                container: {
                  isVisible: true,
                  1240: {
                    elementType: 7,
                    valRepresentation: 26,
                    visible: {
                      isVisible: true,
                    },
                    layout: {
                      x: 1,
                      y: 1,
                      rows: 45,
                      cols: 13,
                    },
                    fValue: 13,
                    theme: {
                      overflow: 'scroll',
                    },
                    key: 'container',
                    childs: {},
                  },
                },
              },
            },
          },
        },
      },
    },
  };

  navbarPolicy: any = {
    header: {},
    body: {},
    footer: {},
  };
  getCtaSubscription!: Subscription;
  magicModeTopNavGridsterOptions: GridsterConfig = {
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
    minCols: 1,
    maxCols: 70,
    minRows: 1,
    maxRows: 100,
    maxItemCols: 70,
    minItemCols: 1,
    maxItemRows: 100,
    minItemRows: 1,
    maxItemArea: 50000,
    minItemArea: 1,
    defaultItemCols: 1,
    defaultItemRows: 1,
    fixedRowHeight: 16,
    fixedColWidth: 16,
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

  magicModeSideNavGridsterOptions: GridsterConfig = {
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
    minCols: 1,
    maxCols: 1,
    minRows: 1,
    maxRows: 1,
    maxItemCols: 1,
    minItemCols: 1,
    maxItemRows: 1,
    minItemRows: 1,
    maxItemArea: 1,
    minItemArea: 1,
    defaultItemCols: 1,
    defaultItemRows: 1,
    fixedRowHeight: 60,
    fixedColWidth: 60,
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

  //---handles resize events to resize gridster of magic mode nav

  //-----------------------------------------------------------------------------

  makeFloatingWindow() {
    var dragItem = document.querySelector('#item');
    var header = document.querySelector('#header');
    var container = document.querySelector('#mainContainer');

    var active = false;
    var currentX: any;
    var currentY: any;
    var initialX: any;
    var initialY: any;
    var xOffset = 0;
    var yOffset = 0;

    container?.addEventListener('touchstart', dragStart, {
      passive: false,
      capture: true,
    });
    container?.addEventListener('touchend', dragEnd, {
      passive: false,
      capture: true,
    });
    container?.addEventListener('touchmove', drag, {
      passive: false,
      capture: true,
    });

    container?.addEventListener('mousedown', dragStart, {
      passive: false,
      capture: true,
    });
    container?.addEventListener('mouseup', dragEnd, {
      passive: false,
      capture: true,
    });
    container?.addEventListener('mousemove', drag, {
      passive: false,
      capture: true,
    });

    function dragStart(e: any) {
      if (e.type === 'touchstart') {
        initialX = e.touches[0].clientX - xOffset;
        initialY = e.touches[0].clientY - yOffset;
      } else {
        initialX = e.clientX - xOffset;
        initialY = e.clientY - yOffset;
      }
      if (e.target === dragItem || e.target === header) {
        active = true;
      }
    }

    function dragEnd(e: any) {
      initialX = currentX;
      initialY = currentY;

      active = false;
    }

    function drag(e: any) {
      if (active) {
        // e.preventDefault();

        if (e.type === 'touchmove') {
          currentX = e.touches[0].clientX - initialX;
          currentY = e.touches[0].clientY - initialY;
        } else {
          currentX = e.clientX - initialX;
          currentY = e.clientY - initialY;
        }

        xOffset = currentX;
        yOffset = currentY;

        setTranslate(currentX, currentY, dragItem);
      }
    }

    function setTranslate(xPos: any, yPos: any, el: any) {
      el.style.transform = 'translate3d(' + xPos + 'px, ' + yPos + 'px, 0)';
    }
  }

  ngOnDestroy() {
    if (this.getSelectSubscription) this.getSelectSubscription.unsubscribe();
    if (this.magicModeToggleSubscription)
      this.magicModeToggleSubscription.unsubscribe();
    if (this.getCtaSubscription) this.getCtaSubscription.unsubscribe();
    if (this.pageListener) this.pageListener.unsubscribe();

    if (this.magicModeLoaderSubscription)
      this.magicModeLoaderSubscription.unsubscribe();
  }

  ngOnInit() {
    console.log('main component init', this.router);
    // this.openExpressionBuilder();
    // const userDetails: UserDetailInterface = {
    //   roleId: '00000002',
    // };
    // this.commonService.setUserDetails(userDetails);

    this.pageListener = this.commonService
      .getPageListener()
      .subscribe((data) => {
        // this.getViewMap('00000004');
      });

    this.magicModeLoaderSubscription = this.commonService
      .getMagicModeLoaderListener()
      .subscribe((data) => {
        console.log('This is the magic mode loader', data);
        this.magicModeLoader = data;
      });

    this.makeFloatingWindow();
    // this.breadcrumb = []; //{label: "pneumonoultramicroscopicsilicovolcanoconiosis", url: "/"}
    // this.commonService.setBreadcrumb(this.breadcrumb);

    if (this.router.url.includes('magic=true')) {
      console.log('URL has Magic');
      setTimeout(() => {
        this.commonService.setMagicModeToggle({
          isMagicEnabled: true,
        });
        this.editMode = true;
        this.commonService.setEditMode(true);
        this.magicModeEnabled = true;
      }, 100);
    } else {
      this.commonService.setMagicModeToggle({
        isMagicEnabled: false,
      });
      this.editMode = false;
      this.commonService.setEditMode(false);
      this.magicModeEnabled = false;
    }
    this.breadcrumb = this.commonService.breadcrumb;
    console.log('Breadcrumb in the start', this.breadcrumb);

    this.getCtaSubscription = this.commonService
      .getCtaListener()
      .subscribe((element: FieldInterface) => {
        const editMode = this.commonService.getEditMode();
        if (
          element.cta &&
          element?.cta['click']?.type === 1 &&
          !this.magicModeEnabled &&
          !editMode
        ) {
          console.log('Nav bar policy at main ', this.navbarPolicy);
          const url: string = element?.cta['click']?.detail?.view as string;
          //  +
          // '/' +
          // element?.cta['click']?.detail?.url;
          let queryParams: any = element?.cta['click']?.detail?.data?.params;
          if (this.magicModeEnabled) {
            queryParams = { ...queryParams, magic: true };
          }
          if (url.includes('list')) {
            console.log('urlInCtaListener ', element);
            queryParams = {
              ...queryParams,
              key: element.key,
            };
            const navbarBody = this.navbarPolicy['body'];
            if (!!navbarBody) {
              // for (let bodykey in navbarBody) {
              //   if (navbarBody[bodykey].type === 12) {
              //     if (element.key === this.navbarPolicy['body'][bodykey].key) {
              //       this.navbarPolicy['body'][bodykey]['1240'].selected = true;
              //     } else {
              //       this.navbarPolicy['body'][bodykey]['1240'].selected = false;
              //     }
              //   }
              // }
              this.navbarPolicy['body'] = this.setSelectedModel(
                navbarBody,
                element.key
              );
            }
            this.commonService.setNavigationKey(element.key as string);
          } else {
            console.log(
              'urlInCtaListener ',
              element,
              this.commonService.getNavigationKey()
            );

            queryParams = {
              ...queryParams,
              key: this.commonService.getNavigationKey(),
            };
          }

          this.router
            .navigateByUrl('/loader', { skipLocationChange: true })
            .then(() => {
              this.router.navigate([url], { queryParams });
            });
          // this.router.navigateByUrl(url);
          console.log(
            'for setbreadcrumb',
            this.navbarPolicy,
            element,
            this.breadcrumb,
            url,
            queryParams,
            this.commonService?.poppedItem[0]
          );

          //resetting breadcrumb and also checking for accordion parent then adding
          if (element.type == 12) {
            console.log('setbready', url, this.commonService.poppedItem);

            if (
              this.commonService.poppedItem.length != 0 &&
              queryParams.collection ==
                this.commonService?.poppedItem[
                  this.commonService.poppedItem.length - 1
                ]?.params.collection &&
              url ==
                this.commonService?.poppedItem[
                  this.commonService.poppedItem.length - 1
                ].url
            ) {
              console.log('for setbreadyaaaay');
              let poppeditems: BreadcrumbInterface[] = this.breadcrumb;
              this.commonService.poppedItem = poppeditems;
              console.log(
                'modelresetstore',
                this.breadcrumb,
                this.commonService.poppedItem
              );
            }

            this.breadcrumb = [];
            this.commonService.breadcrumb = this.breadcrumb;
            console.log(
              'for setbreadcrumb model reset and store popped',
              element,
              this.commonService.poppedItem,
              structuredClone(this.commonService.breadcrumb)
            );
            if (element.parent && element.type == 12) {
              let accordionElement = { label: element.parent };
              this.setBreadCrumb(accordionElement, '', {});
              console.log(
                element,
                'setting from cta bread',
                structuredClone(this.commonService.breadcrumb)
              );
            }

            this.setBreadCrumb(element, url, queryParams);
            element['stroke'] = true;
          } else if (element.cta['click'].detail.url == 'addRecord') {
            let poppedItems: BreadcrumbInterface[] = [];
            //push 'Add Record' to breadcrumb
            this.setBreadCrumb(
              { label: 'Add Record' },
              url,
              queryParams,
              poppedItems
            );
            // {} as BreadcrumbInterface[]
          } else {
            let poppedItems: BreadcrumbInterface[] = [];
            this.setBreadCrumb(element, url, queryParams, poppedItems);
            element['stroke'] = true;
          }
          // if (element.parent && element.type == 12) {
          //   let accordionElement = { label: element.parent };
          //   this.setBreadCrumb(accordionElement, '', {});
          //   console.log(
          //     element,
          //     'setting from cta bread',
          //     structuredClone(this.commonService.breadcrumb),
          //   );
          // }

          // this.setBreadCrumb(element, url, queryParams);
          // element['stroke'] = true;
        }

        if (element.cta) {
          if (element.cta['click']?.type == 0 && !editMode) {
            this.ctaFunctionCaller(element);
          }
        }

        if (element.cta) {
          if (
            element.cta['click']?.type == 0 &&
            element.cta['click'].detail.url == 'filterExistingFields'
          ) {
            this.ctaFunctionCaller(element);
          }
        }

        if (
          editMode &&
          element.cta !== undefined &&
          element.cta['click'].detail.url == 'closeMagic'
        ) {
          this.ctaFunctionCaller(element);
        }

        if (
          editMode &&
          element.cta !== undefined &&
          element.cta['click'].detail.url == 'getExistingFields'
        ) {
          this.ctaFunctionCaller(element);
        }

        if (element.cta) {
          if (
            element.cta['click']?.detail.url == 'toggleEditMode' &&
            editMode
          ) {
            this.ctaFunctionCaller(element);
          }
        }
      });

    this.magicModeToggleSubscription = this.commonService
      .getMagicModeToggle()
      .subscribe((element: { [key: string]: string | boolean }) => {
        if (typeof element['isMagicEnabled'] == 'boolean') {
          this.isLoading = false;
          this.magicModeEnabled = element['isMagicEnabled'];
        }

        if (typeof element['source'] == 'string')
          this.sourceCollection = element['source'];
      });

    this.getSelectSubscription = this.commonService
      .getSelectListener()
      .subscribe((element: { field: FieldInterface; action: string }) => {
        this.selectedElement = element;
        this.toggleWindow();
      });

    this.getViewMap('');
    // setTimeout(() => {
    //   console.log('Timeout for navbar API', this.editMode);
    //   if (!this.editMode) this.getViewMap('00000004'); // gor navbar
    // }, 100);
  }
  setBreadCrumb(
    element: any,
    url: any,
    queryParams: any,
    popped?: BreadcrumbInterface[]
  ) {
    const crumb = { label: element.label, url: url, params: queryParams };

    this.breadcrumb = this.commonService.breadcrumb;
    console.log(
      'breadcrumb in main init',
      structuredClone(this.breadcrumb),
      element
    );

    const lastCrumb = this.breadcrumb[this.breadcrumb.length - 1];
    // let poppedItems : BreadcrumbInterface [] = []

    if (!this.breadcrumb.length || crumb.url != lastCrumb.url) {
      this.breadcrumb.push(crumb);
      console.log('breadcrumb init', structuredClone(this.breadcrumb));
      this.commonService.setBreadcrumb(this.breadcrumb, popped);
    }
  }
  serialize(obj: any): string {
    return Object.keys(obj)
      .map(
        (key) => `${encodeURIComponent(key)}=${encodeURIComponent(obj[key])}`
      )
      .join('&');
  }
  gridsterPolicy: { [key: string]: FieldInterface } = {
    h1Medium: {
      valRepresentation: 0,
      visible: {
        isVisible: true,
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
      visible: {
        isVisible: true,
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
      visible: {
        isVisible: true,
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
      visible: {
        isVisible: true,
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
      visible: {
        isVisible: true,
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
      visible: {
        isVisible: true,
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
      visible: {
        isVisible: true,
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
      visible: {
        isVisible: true,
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
      visible: {
        isVisible: true,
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
      visible: {
        isVisible: true,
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

  codeModalPolicy = {
    '00000123': {
      '1240': {
        layout: {
          x: 0,
          y: 0,
          rows: 50,
          cols: 30,
        },
        theme: {},
        elementType: 6,
        visible: {
          isVisible: true,
          condition: {
            dependentField: [],
            expr: '',
          },
        },
        valRepresentation: 28,
        fIcon: 'devices',
        label: 'Devices',
        cta: {
          click: {
            type: 1,
            detail: {
              url: '',
              view: '',
              data: {
                params: {
                  collection: '',
                },
              },
            },
          },
        },
        visibility: 1,
        canEdit: false,
        key: 'devices',
        _id: '00000303',
        fieldviews_id: '00001303',
        stroke: false,
      },
      key: 'devices',
      fieldviews_id: '00001303',
      cta: {
        click: {
          type: 1,
          detail: {
            url: '',
            view: '',
            data: {
              params: {
                collection: '',
              },
            },
          },
        },
      },
      _id: '00000303',
      label: 'Devices',
      placeholder: '',
      valueType: 0,
      valueOptions: [{}],
      create: {
        canStore: false,
        condition: {
          dependentField: [],
          expr: '',
        },
      },
      edit: {
        condition: {
          dependentField: [],
          expr: '',
        },
        isEditable: true,
      },
      visible: {
        isVisible: true,
        condition: {
          dependentField: [],
          expr: '',
        },
      },
      update: {
        updateSource: 0,
        sendToDevice: false,
        condition: {
          dependentField: [],
          expr: '',
        },
      },
      onDelete: {
        type: 0,
        value: null,
      },
      parsing: {
        db2ui: {
          dependentField: [],
          parsing: '',
        },
        ui2db: {
          dependentField: [],
          parsing: '',
        },
        device2db: {
          dependentField: [],
          parsing: '',
        },
        db2device: {
          dependentField: [],
          parsing: '',
        },
      },
      validation: [],
      query: {
        userQuery: [],
        defaultQuery: [],
      },
      realTimeUpdate: true,
      getSource: 0,
      type: 0,
      copyValue: true,
      help: 'This is code',
      relation: {},
      dbConfig: {
        dbType: 0,
        source: 'some source',
        index: false,
      },
      orgs: [
        {
          orgs_id: '00000002',
          departments_id: '00000001',
        },
      ],
      group: [],
      systemField: true,
      logChanges: true,
      createdBy: '00000001',
      modifiedBy: '00000002',
      state: 0,
      accessControl: true,
      access: {
        view: ['00000001'],
        control: ['00000001'],
      },
      dependent: [],
      parentId: [],
      visibility: 1,
      canEdit: false,
      isVisible: true,
    },
  };
  alertModalPolicy = {
    '00000123': {
      '1240': {
        layout: {
          x: 0,
          y: 0,
          rows: 7,
          cols: 30,
        },
        theme: {
          'background-color': '#484C50',
          'font-family': 'poppins',
          color: 'white !important',
          'font-weight': '500',
          'font-size': '0.75rem !important',
          'line-height': '0.975rem',
        },
        elementType: 7,
        visible: {
          isVisible: true,
          condition: {
            dependentField: [],
            expr: '',
          },
        },
        valRepresentation: 0,
        fIcon: 'devices',
        label: 'Devices',
        cta: {
          click: {
            type: 1,
            detail: {
              url: '',
              view: '',
              data: {
                params: {
                  collection: '',
                },
              },
            },
          },
        },
        visibility: 1,
        canEdit: false,
        key: 'devices',
        _id: '00000303',
        fieldviews_id: '00001303',
        stroke: false,
      },
      key: 'devices',
      fieldviews_id: '00001303',
      cta: {
        click: {
          type: 1,
          detail: {
            url: '',
            view: '',
            data: {
              params: {
                collection: '',
              },
            },
          },
        },
      },
      _id: '00000303',
      label: 'Devices',
      placeholder: '',
      valueType: 0,
      valueOptions: [{}],
      create: {
        canStore: false,
        condition: {
          dependentField: [],
          expr: '',
        },
      },
      edit: {
        condition: {
          dependentField: [],
          expr: '',
        },
        isEditable: true,
      },
      visible: {
        isVisible: true,
        condition: {
          dependentField: [],
          expr: '',
        },
      },
      update: {
        updateSource: 0,
        sendToDevice: false,
        condition: {
          dependentField: [],
          expr: '',
        },
      },
      onDelete: {
        type: 0,
        value: null,
      },
      parsing: {
        db2ui: {
          dependentField: [],
          parsing: '',
        },
        ui2db: {
          dependentField: [],
          parsing: '',
        },
        device2db: {
          dependentField: [],
          parsing: '',
        },
        db2device: {
          dependentField: [],
          parsing: '',
        },
      },
      validation: [],
      query: {
        userQuery: [],
        defaultQuery: [],
      },
      realTimeUpdate: true,
      getSource: 0,
      type: 0,
      copyValue: true,
      help: 'This is code',
      relation: {},
      dbConfig: {
        dbType: 0,
        source: 'some source',
        index: false,
      },
      orgs: [
        {
          orgs_id: '00000002',
          departments_id: '00000001',
        },
      ],
      group: [],
      systemField: true,
      logChanges: true,
      createdBy: '00000001',
      modifiedBy: '00000002',
      state: 0,
      accessControl: true,
      access: {
        view: ['00000001'],
        control: ['00000001'],
      },
      dependent: [],
      parentId: [],
      visibility: 1,
      canEdit: false,
      isVisible: true,
    },
  };
  private _overlayRef!: OverlayRef;

  getNotification() {
    this.toggleWindow();
  }

  setSelectedModel(
    navbarBody: { [key: string]: FieldInterface },
    key?: string
  ) {
    for (let bodyKey in navbarBody) {
      if (navbarBody[bodyKey].type === 12) {
        if (key === navbarBody[bodyKey].key) {
          navbarBody[bodyKey]['1240'].selected = true;
          navbarBody[bodyKey]['1240'].stroke = true;
          this.commonService.setDbConfig(navbarBody[bodyKey].dbConfig);
        } else {
          navbarBody[bodyKey]['1240'].selected = false;
        }
      } else {
        if (!!navbarBody[bodyKey].childs) {
          this.setSelectedModel(
            navbarBody[bodyKey].childs as { [key: string]: FieldInterface },
            key
          );
          let childSelected = false;
          for (let nbodychilds in navbarBody[bodyKey].childs) {
            childSelected = (
              navbarBody[bodyKey].childs as { [key: string]: FieldInterface }
            )[nbodychilds]['1240'].selected;
            console.log('Child selected flag ', childSelected);
            if (childSelected) {
              navbarBody[bodyKey]['1240'].selected = true;
              break;
            }
          }
          console.log(
            'Child selected flag after loop ',
            childSelected,
            structuredClone(navbarBody)
          );
          if (!childSelected) navbarBody[bodyKey]['1240'].selected = false;
        }
      }
    }
    return navbarBody;
  }

  getViewMap(_id: string) {
    //! OLD INPUT
    // const data = {
    //   orgs_id: '00000002',
    //   departments_id: '00000001',
    //   users_id: '00000001',
    //   roles_id: '00000001',
    //   resource_id: [_id],
    //   fields: {
    //     projection: {},
    //     query: [],
    //     fieldViews: [],
    //   },
    //   collection: 'viewmaps',
    // };

    // const data = {
    //   orgs_id: '00000002',
    //   departments_id: '00000001',
    //   users_id: '00000001',
    //   roles_id: '00000001',
    //   resource_id: [_id],
    //   fields: {
    //     query: [[]],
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
      // actionType: 3,
      // source: 'viewmaps',
      // resourceId: '00000001',
      viewType: 0,
    };
    this.isLoading = true;
    this.backendService.getViewMap(data).subscribe(
      (result: any) => {
        this.isLoading = false;

        console.log('!! response from getViewMap', result);

        this.viewMap = result.result.viewmaps[0].view;
        this.sourceCollection = result.result.viewmaps[0].source;
        // this.viewMap = result.result.data.view;
        // this.sourceCollection = result.result.data.source;
        this.commonService.setNavbarViewMap(
          structuredClone(result.result.viewmaps[0])
        );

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

        this.getViewData(query, projection, fieldviews_id);
      },
      (err) => {
        console.log('!! error from getViewMap', err);
        this.logout();
        this.isLoading = false;
        this.snackBar.openFromComponent(ToasterComponent, {
          duration: 5000,
          horizontalPosition: 'start',
          verticalPosition: 'bottom',
          data: {
            isError: true,
            title:
              err.error && err.error.message
                ? err.error.message
                : 'Something went wrong',
          },
        });
        // this.redirectToChooseOrg();
      }
    );
  }

  getViewData(query: any, projection: any, fieldviews_id: string[]) {
    let newFieldFormat = newGETFormat(projection, '', [], query, '', '', '');

    console.log('projection', projection);
    const objectKeys = Object.keys(projection);
    let navbarQuery = '';
    objectKeys.forEach((key) => {
      navbarQuery = navbarQuery + `'${key}',`;
    });
    // const data = {
    //   orgs_id: '00000002',
    //   users_id: '00000001',
    //   roles_id: '00000002',
    //   // fields: {
    //   //   projection: projection,
    //   //   query: query,
    //   // },
    //   fieldViews: fieldviews_id,
    //   fields: {
    //     xyz: {
    //       _id: 1,
    //       label: 1,
    //       key: 1,
    //       'visible.isVisible': 1,
    //       'dbConfig.source': 1,
    //       query: `key in [${navbarQuery}]`,
    //     },
    //   },
    //   collection: 'fields',
    // };
    const userCredentials = this.commonService.getUserCredentials();
    const data = {
      orgs_id: userCredentials.orgId,
      // departments_id: '00000001',
      users_id: userCredentials.userId,
      roles_id: userCredentials.roleId,
      fields: newFieldFormat,
      fieldViews: fieldviews_id,
      collection: 'navbars',
    };

    this.isLoading = true;
    this.backendService.readv4(data).subscribe(
      (result: any) => {
        console.log('!! response from read', result);
        this.isLoading = false;
        // ! softCode this later
        this.navbarPolicy['header'] = structuredClone(
          this.viewMap.header
        ) as any;

        makeGridsterPolicy(
          this.navbarPolicy['header'],
          result.result.fields,
          result.result.fieldView,
          {},
          0,
          0,
          0,
          this.commonService,
          null,
          null,
          null,
          'navbarHeader'
        );

        this.navbarPolicy['body'] = structuredClone(this.viewMap.body) as any;
        makeGridsterPolicy(
          this.navbarPolicy['body'],
          result.result.fields,
          result.result.fieldView,
          {},
          0,
          0,
          0,
          this.commonService,
          null,
          null,
          null,
          'navBarBody'
        );

        this.navbarPolicy['footer'] = structuredClone(
          this.viewMap.footer
        ) as any;
        makeGridsterPolicy(
          this.navbarPolicy['footer'],
          result.result.fields,
          result.result.fieldView,
          {},
          0,
          0,
          0,
          this.commonService,
          null,
          null,
          null,
          'navbarFooter'
        );
        this.commonService.setNavbarPolicy(this.navbarPolicy);
        let firstObj = Object.values(this.navbarPolicy.body)[0];
        console.log(
          'NAVBARPOLICY...',
          this.navbarPolicy,
          typeof this.navbarPolicy,
          firstObj
        );
        console.log('url inside main', this.router.url);

        const modelExists = this.checkModelExist(this.navbarPolicy['body']);
        if (modelExists) {
          if (this.router.url.includes('main')) {
            let lowestYChild: any | null = null;
            console.log(
              'Navbar body ',
              structuredClone(this.navbarPolicy.body)
            );
            // for (const key in this.navbarPolicy.body) {
            //   console.log(
            //     'Current child for main route ',
            //     this.navbarPolicy.body[key]
            //   );
            //   if (
            //     this.navbarPolicy.body[key] &&
            //     this.navbarPolicy.body[key]['1240'] &&
            //     this.navbarPolicy.body[key]['1240'].layout
            //   ) {
            //     let currentChild = this.navbarPolicy.body[key]['1240'];
            //     console.log('Current child within condition ', currentChild);
            //     if (
            //       (lowestYChild === null &&
            //         currentChild.valRepresentation != 14) ||
            //       (lowestYChild !== null &&
            //         currentChild.layout.y < lowestYChild.layout.y &&
            //         currentChild.valRepresentation != 14) // CHECK IF ACCORDION
            //     ) {
            //       console.log('LOWEEST Y CHILD ', currentChild);
            //       lowestYChild = currentChild;
            //     }
            //   }
            // }
            this.getFirstModel(this.navbarPolicy['body']);
            if (this.firstElement != null) {
              let urlView: string =
                VIEW_URL_ENUM[this.firstElement.defaultView as number];
              // if(lowestYChild.defaultView=="1"){
              //   urlView="list"
              // }
              // else if(lowestYChild.defaultView=="2"){
              //   urlView="detail"
              // }

              let queryParams: { [key: string]: string | boolean } = {
                key: this.firstElement.key as string,
                collection: this.firstElement.key as string,
              };
              if (this.magicModeEnabled) queryParams['magic'] = true;

              // this.commonService.callCta(lowestYChild);
              this.navbarPolicy['body'] = this.setSelectedModel(
                this.navbarPolicy['body'],
                queryParams['key'] as string
              );
              let queryParam: any =
                this.firstElement?.cta?.['click']?.detail?.data?.params;
              if (this.magicModeEnabled) {
                queryParam = { ...queryParam, magic: true };
              }
              if (urlView.includes('list')) {
                console.log('urlInCtaListener ', this.firstElement.key);
                queryParam = {
                  ...queryParam,
                  key: this.firstElement.key,
                };
                this.commonService.setNavigationKey(
                  this.firstElement.key as string
                );
              } else {
                console.log(
                  'urlInCtaListener ',
                  this.firstElement,
                  this.commonService.getNavigationKey()
                );

                queryParam = {
                  ...queryParam,
                  key: this.commonService.getNavigationKey(),
                };
              }
              // this.commonService.callCta(lowestYChild);
              console.log(
                'for setbreadcrumb lowestchild',
                this.firstElement,
                urlView,
                queryParams
              );

              let poppeditem: BreadcrumbInterface[] = [];
              this.breadcrumb = [];
              this.commonService.setBreadcrumb(this.breadcrumb, poppeditem);

              if (this.firstElement._id) {
                let elementKey = this.firstElement._id;
                console.log('yes', this.firstElement, this.firstAccordion);

                if (
                  this.firstAccordion?.childs &&
                  Object.keys(this.firstAccordion.childs).includes(elementKey)
                ) {
                  this.setBreadCrumb(this.firstAccordion, '', {});
                  console.log('yes1');
                }
              }
              this.setBreadCrumb(this.firstElement, urlView, queryParam);
              this.router
                .navigateByUrl('/loader', { skipLocationChange: true })
                .then(() => {
                  this.router.navigate([urlView], { queryParams });
                });
            } else {
              this.snackBar.openFromComponent(ToasterComponent, {
                duration: 5000,
                horizontalPosition: 'start',
                verticalPosition: 'bottom',
                data: {
                  isError: true,
                  title: 'No model to redirect',
                },
              });
              this.logout();
            }
          } else {
            const key = this.route.snapshot.queryParams['key'];
            this.navbarPolicy['body'] = this.setSelectedModel(
              this.navbarPolicy['body'],
              key
            );
            // for (let bodyKey in this.navbarPolicy['body']) {
            //   if (this.navbarPolicy['body'][bodyKey].type === 12) {
            //     if (key === this.navbarPolicy['body'][bodyKey].key) {
            //       this.navbarPolicy['body'][bodyKey]['1240'].selected = true;
            //       this.navbarPolicy['body'][bodyKey]['1240'].stroke = true;
            //     } else {
            //       this.navbarPolicy['body'][bodyKey]['1240'].selected = false;
            //     }
            //   }
            // }
          }

          this.route.queryParams.subscribe((params) => {
            if (params['magic'] != undefined) {
              this.magicModeEnabled = params['magic'];
              if (this.magicModeEnabled) {
                setTimeout(() => {
                  this.openMagicMode();
                }, 200);
              }
            }
          });
        } else {
          this.snackBar.openFromComponent(ToasterComponent, {
            duration: 5000,
            horizontalPosition: 'start',
            verticalPosition: 'bottom',
            data: {
              isError: true,
              title: 'Model does not exist',
            },
          });
          this.logout();
        }
      },
      (error) => {
        console.log('!! error from read', error);
        this.logout();
        this.snackBar.openFromComponent(ToasterComponent, {
          duration: 5000,
          horizontalPosition: 'start',
          verticalPosition: 'bottom',
          data: {
            isError: true,
            title: 'Something went wrong',
          },
        });
      }
    );
  }

  checkModelExist(navBody: { [key: string]: FieldInterface }): boolean {
    let found = false;
    for (let bKey in navBody) {
      if (!!navBody[bKey]) {
        if (navBody[bKey].type === 105) {
          found = this.checkModelExist(
            navBody[bKey].childs as { [key: string]: FieldInterface }
          );
          if (found) return found;
        } else if (navBody[bKey].type === 12) {
          found = true;
          break;
        }
      }
    }
    return found;
  }

  getFirstModel(navBarBody: { [key: string]: FieldInterface }) {
    for (let nbody in navBarBody) {
      if (
        navBarBody[nbody] &&
        navBarBody[nbody]['1240'] &&
        navBarBody[nbody]['1240'].layout
      ) {
        let currentChild = structuredClone(navBarBody[nbody]['1240']);
        if (
          (this.firstElement === null &&
            currentChild.valRepresentation != 14) ||
          (this.firstElement != null &&
            currentChild.layout.y <
              (
                this.firstElement?.layout as {
                  x: number;
                  y: number;
                  rows: number;
                  cols: number;
                }
              ).y &&
            currentChild.valRepresentation != 14) // CHECK IF ACCORDION && currentChild.valRepresentation != 14
        ) {
          this.firstElement = currentChild;
        } else if (
          currentChild.valRepresentation === 14 &&
          currentChild['childs'] &&
          Object.keys(currentChild['childs']).length > 0
        ) {
          console.log(
            'first obj',
            navBarBody[nbody],
            Object.keys(currentChild['childs']).length > 0
          );

          this.firstAccordion = navBarBody[nbody];
          const sortedChildY = Object.keys(currentChild['childs']).sort(
            (a, b) =>
              currentChild['childs'][a]['1240'].layout.y -
              currentChild['childs'][b]['1240'].layout.y
          );
          for (let i = 0; i < sortedChildY.length; i++) {
            if (i == 0) {
              currentChild['childs'][sortedChildY[i]]['1240'].layout = {
                ...currentChild['childs'][sortedChildY[i]]['1240'].layout,
                y: currentChild.layout.y + 1,
              };
            } else {
              const previousLayout =
                currentChild['childs'][sortedChildY[i - 1]]['1240'].layout;
              currentChild['childs'][sortedChildY[i]]['1240'].layout = {
                ...currentChild['childs'][sortedChildY[i]]['1240'].layout,
                y: previousLayout.y + previousLayout.rows,
              };
            }
          }
          this.getFirstModel(currentChild['childs']);
        }
      }
    }
  }

  openInfoToaster() {
    this.snackBar.openFromComponent(ToasterComponent, {
      duration: 1000000000000,
      horizontalPosition: 'start',
      verticalPosition: 'bottom',
      data: {
        isInfo: true,
        title: 'Info message',
        message: 'Server started successfully on port 3000',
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
        title: 'Warning message',
        message: `(node:166777) [MONGOOSE] Warning: mongoose: Cannot specify a custom index on "_id" for model name "dashboard", MongoDB does not allow overwriting the default "_id" index. See https://bit.ly/mongodb-id-index
          `,
      },
    });
  }
  openSuccessToaster() {
    this.snackBar.openFromComponent(ToasterComponent, {
      duration: 5000,
      horizontalPosition: 'start',
      verticalPosition: 'bottom',
      data: {
        isSuccess: true,
        title: 'This is a success message',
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
        title: 'Something went wrong',
        message: `return new TSError(diagnosticText, diagnosticCodes, diagnostics);
                  TSError: ⨯ Unable to compile TypeScript:
                  src/main/write/writeController.ts:25:77 - error TS2339: Property '_doc' does not exist on type 'ViewMapInterface'.
                  25 const extractedFieldIdsFromViewMap = extractFieldIdsFromViewMap(viewMap._doc.main)`,
      },
    });
  }

  openInfoTooltip(id: string): void {
    const element = document.getElementById(id);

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
        'This is testing tooltip for demo purposes only.';
      this._overlayRef.hostElement.addEventListener('click', () => {
        this._overlayRef.detach();
      });
      this._overlayRef.backdropClick().subscribe((clickEvent: Event) => {
        this._overlayRef.detach();
      });
    }
  }
  openModal() {
    this.dialog.open(PopupComponent, {
      height: '55rem', // 55rem
      width: '35rem', // 35rem
      data: {
        key: 'edit theme',
        theme: {
          color: 'red',
          height: '2rem',
        },
        elementType: 6,
        buttonLabel: 'save',
        buttonStyle: {
          'background-color': '#282B2E !important',
          height: '2rem !important',
          width: '5rem !important',
          color: '#30D5C8',

          position: 'absolute',
          right: '0.75rem',
        },
        modalPolicy: this.codeModalPolicy,
      },
    });
  }
  openExpressionBuilder() {
    this.dialog.open(MagicExpressionBuilderComponent, {
      height: '80vh', // 55rem
      width: '55rem', // 35rem
      data: {},
    });
  }

  openAlertModal() {
    this.dialog.open(PopupComponent, {
      height: '12rem', // 55rem
      width: '35rem', // 35rem
      data: {
        key: 'edit theme',
        theme: {
          color: 'red',
          height: '2rem',
        },
        elementType: 7,
        buttonLabel: 'delete',
        buttonStyle: {
          'background-color': '#282B2E !important',
          width: '5rem !important',
          height: '2rem !important',
          color: '#F36565',

          position: 'absolute',
          right: '0.75rem',
        },
        modalPolicy: this.alertModalPolicy,
      },
    });
  }

  getExistingFields() {
    //!DEPRECATED
    return;
    // const data = {
    //   orgs_id: '00000002',
    //   departments_id: '00000001',
    //   users_id: '00000001',
    //   roles_id: '00000001',
    //   fields: {
    //     projection: {
    //       fieldListTable: {
    //         label: 1,
    //         key: 1,
    //       },
    //     },
    //     query: [
    //       ['fieldListTable', 'skip', 0],
    //       // ["name","groupList",""]
    //     ],
    //     fieldViews: ['00000125', '00000124', '00000123', '00000130'],
    //   },
    //   collection: 'fields',
    // };

    // this.backendService.read(data).subscribe(
    //   (result: any) => {
    //     console.log('!! response from read', result);
    //     this.existingFields = result.result.data.fieldListTable;
    //     this.magicModePolicy['body'].TABS['1240'].childs.fields.childs.TEXT[
    //       '1240'
    //     ].fValue = '';
    //     // !THIS IS HARDCODED

    //     this.createDynamicCard(
    //       this.magicModePolicy['body'].TABS['1240'].childs.fields.childs
    //         .container['1240'].childs,
    //       this.existingFields,
    //       ''
    //     );
    //     this.magicModePolicy['body'] = structuredClone(
    //       this.magicModePolicy['body']
    //     );
    //   },
    //   (error) => {
    //     console.log('!! error from read', error);
    //   }
    // );
  }

  toggleWindow() {
    this.floatingWindowVisible = !this.floatingWindowVisible;
    if (this.floatingWindowVisible) {
      setTimeout(() => {
        this.makeFloatingWindow();
      }, 20);
    }
  }

  toggleEditMode(element: FieldInterface) {
    this.editMode = !this.editMode;
    if (element['fValue']) {
      element['fValue'] = false;
    } else {
      element['fValue'] = true;
    }
    this.commonService.setEditMode(this.editMode);
  }

  ctaFunctionCaller(element: FieldInterface) {
    if (element.cta) {
      if (element.cta['click'].detail?.url) {
        const functionName: string = element.cta['click'].detail?.url;

        switch (functionName) {
          case 'logout':
            this.logout();
            break;
          case 'openMagic':
            this.openMagicMode();
            break;
          case 'closeMagic':
            this.closeMagicMode();
            break;
          case 'getExistingFields':
            this.getExistingFields();
            break;
          case 'toggleEditMode':
            this.toggleEditMode(element);
            break;
          case 'filterExistingFields':
            this.filterExistingFields(element);
            break;
        }
      }
    }
  }

  filterExistingFields(element: FieldInterface) {
    this.magicModePolicy['body'].TABS['1240'].childs.fields.childs.container[
      '1240'
    ].childs = {};

    // this.magicModePolicy['body'].TABS['1240'].childs.fields.childs.container[
    //   '1240'
    // ].childs = structuredClone(
    //   this.magicModePolicy['body'].TABS['1240'].childs.fields.childs.container[
    //     '1240'
    //   ].childs
    // );
    this.magicModePolicy = structuredClone(this.magicModePolicy);
    this.createDynamicCard(
      this.magicModePolicy['body'].TABS['1240'].childs.fields.childs.container[
        '1240'
      ].childs,
      this.existingFields,
      element.fValue
    );
  }

  openMagicMode() {
    if (!this.magicModeEnabled) {
      console.log('Setting into magic mode');

      this.isLoading = true;
      // this.magicModeEnabled = true; // not needed

      let passObject = {
        isMagicEnabled: true,
      };

      // this.location.go('magic' + this.router.url);

      this.router.navigate([], {
        relativeTo: this.route,
        queryParams: {
          magic: true,
        },
        queryParamsHandling: 'merge',
        // preserve the existing query params in the route
        skipLocationChange: false,
        // do not trigger navigation
      });

      this.editMode = true;
      this.commonService.setEditMode(true);
      this.commonService.setMagicModeToggle(passObject);
    }
  }

  closeMagicMode() {
    if (this.magicModeEnabled) {
      // Parse the current URL into an UrlTree object
      let urlTree = this.router.parseUrl(this.router.url);

      // Check if 'navbar' is in the URL segments and replace it with 'list'
      if (
        urlTree.root.children['primary'].segments.some(
          (segment) => segment.path === 'navbar'
        )
      ) {
        urlTree.root.children['primary'].segments.forEach((segment) => {
          if (segment.path === 'navbar') {
            segment.path = 'list';
          }
        });

        // Remove the 'magic=true' query parameter
        if (urlTree.queryParams['magic'] === 'true') {
          delete urlTree.queryParams['magic'];
        }

        // Update the URL and reload the page
        this.router.navigateByUrl(urlTree.toString(), {
          skipLocationChange: false,
        });
      } else {
        // If 'navbar' is not in the URL, proceed with the existing logic
        this.router.navigate([], {
          relativeTo: this.route,
          queryParams: {
            magic: null,
          },
          queryParamsHandling: 'merge', // preserve the existing query params in the route
          skipLocationChange: false, // do not trigger navigation
        });
      }

      // Dispatch a resize event
      window.dispatchEvent(new Event('resize'));

      this.router.navigate([], {
        relativeTo: this.route,
        queryParams: {
          magic: null,
        },
        queryParamsHandling: 'merge',
        // preserve the existing query params in the route
        skipLocationChange: false,
        // do not trigger navigation
      });
      this.isLoading = true;
      this.editMode = false;
      this.commonService.setEditMode(false);

      // Update magic mode state
      let passObject = {
        isMagicEnabled: false,
      };
      this.commonService.setMagicModeToggle(passObject);
      this.getViewMap('');
    }
  }

  logout() {
    // localStorage.removeItem('accessToken');
    // localStorage.removeItem('refreshToken');
    // sessionStorage.removeItem('accessToken');
    // sessionStorage.removeItem('refreshToken');
    localStorage.clear();
    sessionStorage.clear();
    this.router.navigate(['/login']);
  }

  createDynamicCard(
    policy: { [key: string]: FieldInterface },
    resultData: Array<{ [key: string]: string }>,
    searchField?: string
  ) {
    if (searchField != undefined && searchField.length > 0) {
      resultData = resultData.filter((data) => {
        return data['label'].toLowerCase().includes(searchField.toLowerCase());
      });
    }

    let card = {
      action: 'existingFields',
      isVisible: true,

      '1240': {
        elementType: 5,
        valRepresentation: 25,
        visible: {
          isVisible: true,
        },
        field_key: 'newField',
        fIcon: 'integer',
        layout: {
          x: 1,
          y: 1,
          rows: 5,
          cols: 5,
        },
        label: 'Label Text inside Tab',
        key: 'Text123',
        theme: {
          color: 'blue',
        },
      },
    };

    let row = 1;
    let column = 0;
    let noOfCard = 0;
    for (let data of resultData) {
      if (noOfCard == 2) {
        noOfCard = 0;
        column += 6;
        row = 1;
      }
      let subCard = structuredClone(card);
      //used for fieldView Creation
      subCard['action'] = 'existingField';
      subCard['1240'].layout.x = row;
      subCard['1240'].layout.y = column;
      subCard['1240'].field_key = data['key'];
      subCard['1240'].label = data['label'];

      //used for card display
      subCard['1240'].key = data['_id'];
      subCard['1240'].label = data['label'];
      subCard['1240'].key = data['_id'];

      row += 6;
      noOfCard++;
      policy[data['_id']] = structuredClone(subCard);
    }
    window.dispatchEvent(new Event('resize'));
    // (1,4) (7,4) (1,11)
  }

  getSearchViewBackgroundColor() {
    if (this.magicModeEnabled && this.router.url.includes('search')) {
      return 'search-view-background';
    } else {
      return '';
    }
  }

  redirectToChooseOrg() {
    this.router.navigate(['/chooseOrg']);
  }
}
