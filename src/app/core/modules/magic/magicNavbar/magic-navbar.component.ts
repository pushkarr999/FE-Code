import { ChangeDetectorRef } from '@angular/core';
import {
  AfterViewInit,
  Component,
  ElementRef,
  EventEmitter,
  OnDestroy,
  OnInit,
  Output,
  Renderer2,
} from '@angular/core';
import { MatDialog, MatDialogRef } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { ActivatedRoute, NavigationEnd, Router } from '@angular/router';
import { Subject, Subscription } from 'rxjs';
import {
  GridItemHTMLElement,
  GridStack,
  GridStackNode,
  GridStackOptions,
  GridStackWidget,
} from 'gridstack';
import { BackendService } from 'src/app/core/commonServices/backend.service';
import { CommonService } from 'src/app/core/commonServices/common.service';
import { PopupComponent } from 'src/app/shared/atomicComponents/popup/popup.component';
import { ToasterComponent } from 'src/app/shared/atomicComponents/toaster/toaster.component';
import {
  ADD_SIDEBAR_PER_VIEW,
  COMPONENT_LIST,
  FIELDVIEW_PROPERTIES,
  NEW_COMPONENT_DATA,
  NEW_FIELD_LIST,
  SELECTED_ELEMENT_TYPE_ENUM,
  TYPE_ENUM_ICON,
  VALUE_TYPE_ENUM,
  VIEWS,
} from 'src/app/utilities/constants/constants';
import {
  flattenObj,
  getPartialEditValue,
  isNotPresent,
  removeFromViewMap,
  showAPIStatus,
  unflattenObject,
  updateKeyInViewMap,
} from 'src/app/utilities/helpers';
import FieldInterface from 'src/app/utilities/interfaces/field.interface';
import magictabInterface from 'src/app/utilities/interfaces/magictab.interface';
import ViewMapInterface from 'src/app/utilities/interfaces/viewMap.interface';
import { EnumInterface } from 'src/app/utilities/interfaces/common.interface';

@Component({
  selector: 'app-magic-navbar',
  templateUrl: './magic-navbar.component.html',
  styleUrls: ['./magic-navbar.component.scss'],
})
export class MagicNavbarComponent implements OnInit, OnDestroy, AfterViewInit {
  isLoading: boolean = false;
  disableDelete: boolean = false;
  activeTabIndex: number = 0;
  previousStateOfGridComponents: any;
  previousStateOfGridFields: any;
  selectedElement!: FieldInterface;
  selectedElementType: number = 3;
  SELECTED_ELEMENT_TYPE_ENUM: EnumInterface = SELECTED_ELEMENT_TYPE_ENUM;
  collection!: string;
  completeViewMap!: any;
  ViewMapArray: any[] = [];
  currentViewMapName: any;
  draggedItem: any;
  isDetailPage: boolean = this.router.url.includes('detail');
  isListPage: boolean = this.router.url.includes('list');
  deleteFieldViewSubscription!: Subscription;
  deleteFieldSubscription!: Subscription;
  previousFieldView: any;
  @Output() valRepresentationChanged = new EventEmitter<any>();
  private saveFieldViewSubject = new Subject<any>();

  gridComponents!: GridStack;
  gridNewFields!: GridStack;
  roleList!: Array<{
    // deviceTypeId?: any;
    key: string;
    label?: string;
    fValue?: any;
    canEdit?: boolean;
  }>;
  magicNavLoader: boolean = false;
  newFieldListLength: number = 0;
  rowOptionsComponents: GridStackOptions = {
    animate: false,
    staticGrid: false,
    disableDrag: false,
    disableResize: true,
    cellHeight: 40,
    margin: 0,
    float: true,
    minRow: 1,
    maxRow: 1,
    acceptWidgets: false,
    draggable: {
      handle: '.drag',
      scroll: true,
    },
  };

  footerPolicy: { [key: string]: any } = {
    layout: {
      x: 0,
      y: 0,
      rows: 1,
      cols: 1,
    },
    theme: {
      '--button-background-color': '#282B2E',
      '--button-hover-color': '#3D3D3D',
      '--button-click-color': '#181A1C',
      '--button-disabled-color': '#636363',
      color: '#E3E6E8',
      'margin-top': '4px',
      'border-radius': '4px !important',
      'padding-inline': '8px',
      'margin-right': '-8px',
      'margin-left': '6px',
    },
    // theme: {
    //   'background-color': '#282B2E',
    //   color: 'red',
    //   'margin-right': '1rem',
    // },
    visible: {
      isVisible: true,
      condition: {
        dependentField: [],
        expr: '',
      },
    },
    valRepresentation: 2,
    fIcon: 'exit',
    label: 'Exit',
    cta: {
      click: {
        type: 0,
        detail: {
          url: '',
          view: '',
        },
      },
    },
    visibility: 1,
    canEdit: false,
    key: 'reportsSidebarLink',
    _id: '00000302',
    fieldviews_id: '00001302',
    stroke: false,
  };

  rowOptionsNewFields: GridStackOptions = {
    animate: false,
    staticGrid: false,
    disableDrag: false,
    disableResize: true,
    cellHeight: 40,
    margin: 0,
    float: true,
    minRow: 1,
    maxRow: 6,
    acceptWidgets: false,
    draggable: {
      handle: '.drag',
      scroll: true,
    },
  };

  tabs: Array<magictabInterface> = [
    {
      icon: 'selectedMagicAdd',
      defaultIcon: 'magicAdd',
      selectedIcon: 'selectedMagicAdd',
      active: true,
    },

    {
      selectedIcon: 'selectedViewMap',
      defaultIcon: 'viewMap',
      icon: 'viewMap',
      disabledIcon: 'disabledViewMap',
      disabled: false,
    },
    {
      disabled: true,
      canBeDisabled: true,
      defaultIcon: 'fieldView',
      selectedIcon: 'selectedFieldView',
      disabledIcon: 'disabledFieldView',
      icon: 'disabledFieldView',
    },
    {
      canBeDisabled: true,
      defaultIcon: 'fieldsDefault',
      selectedIcon: 'selectedFields',
      disabledIcon: 'disabledFields',
      icon: 'disabledFields',
      disabled: true,
    },
  ];

  newFieldList: any = [];
  componentList: any = [];
  disableFieldDeleteBtn: boolean = false;
  previousWidgetNewFields: GridItemHTMLElement[] = [];
  allNewFields: any = NEW_FIELD_LIST;
  allComponentList: any = COMPONENT_LIST;
  magicNavExistingFieldsQuery: any = [];

  existingFieldList: any = [
    {
      label: 'Integer',
      icon: 'integer',
      data: [
        {
          type: 1,
          dbConfig: {
            source: this.collection,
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
    },
  ];
  fieldsViewProperties: FieldInterface[] = [
    // {
    //   key: 'cta.click.detail.url',
    //   label: 'CTA',
    //   valRepresentation: 11,
    //   // fValue: 'xyz',
    //   canEdit: true,
    //   visibleType: [12],
    // },
    {
      key: '1240.fIcon',
      label: 'Icon',
      valRepresentation: 20,
      valueOptions: [
        { key: 'edit', label: 'edit' },
        { key: 'redModalCross', label: 'redModalCross' },
        { key: 'modalBack', label: 'modalBack' },
        { key: 'rightArrow', label: 'rightArrow' },
        { key: 'dragItem', label: 'dragItem' },
        { key: 'model', label: 'model' },
        { key: 'valOptionDelete', label: 'valOptionDelete' },
        { key: 'copy', label: 'copy' },
        { key: 'buttonLoader', label: 'buttonLoader' },
        { key: 'tickMark', label: 'tickMark' },
        { key: 'authBackArrow', label: 'authBackArrow' },
        { key: 'expressionAdd', label: 'expressionAdd' },
        { key: 'childExpressionAdd', label: 'childExpressionAdd' },
        { key: 'backArrow', label: 'backArrow' },
        { key: 'frontArrow', label: 'frontArrow' },
        { key: 'visibilityOff', label: 'visibilityOff' },
        { key: 'visibilityOn', label: 'visibilityOn' },
        { key: 'fullscreen', label: 'fullscreen' },
        { key: 'plus', label: 'plus' },
        { key: 'archive', label: 'archive' },
        { key: 'filter', label: 'filter' },
        { key: 'magicFilter', label: 'magicFilter' },
        { key: 'tick', label: 'tick' },
        { key: 'error', label: 'error' },
        { key: 'info', label: 'info' },
        { key: 'loader', label: 'loader' },
        { key: 'down', label: 'down' },
        { key: 'chevronRight', label: 'chevronRight' },
        { key: 'chevronRight', label: 'chevronRight' },
        { key: 'downArrow', label: 'downArrow' },
        { key: 'hamburger', label: 'hamburger' },
        { key: 'tooltip', label: 'tooltip' },
        { key: 'warn', label: 'warn' },
        { key: 'magicSearch', label: 'magicSearch' },
        { key: 'magicMenu', label: 'magicMenu' },
        { key: 'modalcross', label: 'modalcross' },
        { key: 'delete', label: 'delete' },
        { key: 'downArrow', label: 'downArrow' },
        { key: 'downArrowActive', label: 'downArrowActive' },
        { key: 'upArrowActive', label: 'upArrowActive' },
        { key: 'addIcon', label: 'addIcon' },
        { key: 'hamburger', label: 'hamburger' },
        { key: 'previous', label: 'previous' },
        { key: 'next', label: 'next' },
        { key: 'dashboard', label: 'dashboard' },
        { key: 'reports', label: 'reports' },
        { key: 'devices', label: 'devices' },
        { key: 'workflow', label: 'workflow' },
        { key: 'settings', label: 'settings' },
        { key: 'alert', label: 'alert' },
        { key: 'integer', label: 'integer' },
        { key: 'float', label: 'float' },
        { key: 'string', label: 'string' },
        { key: 'boolean', label: 'boolean' },
        { key: 'magicAdd', label: 'magicAdd' },
        { key: 'magicHeader', label: 'magicHeader' },
        { key: 'selectedMagicAdd', label: 'selectedMagicAdd' },
        { key: 'viewMap', label: 'viewMap' },
        { key: 'selectedViewMap', label: 'selectedViewMap' },
        { key: 'disabledViewMap', label: 'disabledViewMap' },
        { key: 'selectedFieldView', label: 'selectedFieldView' },
        { key: 'disabledFieldView', label: 'disabledFieldView' },
        { key: 'table', label: 'table' },
        { key: 'tab', label: 'tab' },
        { key: 'fields', label: 'fields' },
        { key: 'disabledFields', label: 'disabledFields' },
        { key: 'selectedFields', label: 'selectedFields' },
        { key: 'fieldView', label: 'fieldView' },
        { key: 'form', label: 'form' },
        { key: 'link', label: 'link' },
        { key: 'accordion', label: 'accordion' },
        { key: 'container', label: 'container' },
        { key: 'datetime', label: 'datetime' },
        { key: 'selection', label: 'selection' },
        { key: 'many2many', label: 'many2many' },
        { key: 'many2one', label: 'many2one' },
        { key: 'search', label: 'search' },
        { key: 'exit', label: 'exit' },
        { key: 'one2many', label: 'one2many' },
        { key: 'authCross', label: 'authCross' },
        { key: 'chipCross', label: 'chipCross' },
        { key: 'save', label: 'save' },
        { key: 'listview', label: 'listview' },
        { key: 'detailview', label: 'detailview' },
        { key: 'select', label: 'select' },
        { key: 'noData', label: 'noData' },
        { key: 'refresh', label: 'refresh' },
        { key: 'magicSave', label: 'magicSave' },
        { key: 'magicSave', label: 'magicSave' },
        { key: 'magicDelete', label: 'magicDelete' },
        { key: 'move', label: 'move' },
      ],
      // fValue: 'xyz',
      canEdit: true,
      visibleType: [12, 105],
    },
    // !TEMPORARILY DISABLING EDITING OF CHECKBOX
    {
      key: 'allowedView',
      label: 'Supported views',
      valRepresentation: 6,
      visibleType: [12],
      fValue: [1, 2, 3],
      valueOptions: [
        {
          key: 1,
          canEdit: false,
          label: 'List View',
        },
        {
          key: 2,
          canEdit: false,
          label: 'Detail View',
        },
        {
          key: 3,
          canEdit: false,
          label: 'Search View',
        },
      ],
      canEdit: true,
    },
  ];
  fieldsTabProperties: FieldInterface[] = [
    {
      key: 'label',
      label: 'Name',
      valRepresentation: 11,
      fValue: 'xyz',
      canEdit: true,
    },
    {
      key: 'key',
      // fValue: 'x1yz',
      label: 'Key',
      // visibleType: [12],
      valRepresentation: 11,
      canEdit: false,
    },
    {
      key: 'valueOptions',
      fValue: '',
      label: 'Value Options',
      placeholder: 'Add Options',
      visibleType: [4],
      valRepresentation: 32,
      canEdit: false,
      fIcon: 'valOptionEdit',
    },
    {
      key: 'dbConfig.primaryKey',
      visibleType: [12],
      label: 'Foreign Key',
      valRepresentation: 11,
      // fValue: 'xyz',
      canEdit: false,
    },
    {
      key: 'dbConfig.dbType',
      visibleType: [12],
      // fValue: 'access.view',
      label: 'Database Type',
      valRepresentation: 20,
      canEdit: false,
      // elementType: 8,
      placeholder: 'Select type',
      valueOptions: [
        { key: 0, label: 'MongoDB' },
        { key: 1, label: 'InfluxDB' },
      ],
    },
    {
      key: 'dbConfig.collectionType',
      visibleType: [12],
      fValue: false,
      label: 'Type',
      valRepresentation: 20,
      canEdit: false,
      // elementType: 8,
      placeholder: 'Select type',
      valueOptions: [
        { key: false, label: 'No' },
        { key: true, label: 'Yes' },
      ],
    },
    {
      key: 'help',
      fValue: 'xy2z',
      label: 'Help text',
      valRepresentation: 11,
      canEdit: true,
      visibleType: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
    },
    {
      key: 'systemField',
      fValue: true,
      label: 'System Field',
      valRepresentation: 19,
      canEdit: false,
      visibility: 2,
      visibleType: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
    },
    //below code can temporarily be commented in case of wrong data passed due to expression builder
    {
      key: 'expr.user',
      fValue: '',
      label: 'Expression',
      placeholder: 'Add Condition',
      valRepresentation: 12,
      canEdit: false,
      fIcon: 'fullscreen',
      visibleType: [14],
    },
    {
      key: 'access.view',
      fValue: '',
      label: 'Roles with view access:',
      valRepresentation: 20,
      canEdit: true,
      type: 8,
      elementType: 8,
      placeHolder: 'Select a Role',
      visibleType: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
    },
    {
      key: 'access.control',
      fValue: 'access.control',
      label: 'Roles with control access:',
      valRepresentation: 20,
      canEdit: true,
      type: 8,
      elementType: 8,
      placeHolder: 'Select a Role',
      visibleType: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
    },
  ];

  viewMapTabProperties: FieldInterface[] = [
    {
      key: 'type',
      // fValue: '00000000',
      label: 'Types',
      valRepresentation: 20,
      canEdit: true,
      isVisible: this.isDetailPage,
      valueOptions: [],
    },

    {
      key: 'name',
      // fValue: this.completeViewMap?.name,
      fValue: 'hard coded name',
      label: 'Name',
      valRepresentation: 11,
      isVisible: true,
      canEdit: true,
    },
    {
      key: 'sortBy',
      fValue: '00000000',
      label: 'Sort by',
      placeholder: 'Sort by',
      valRepresentation: 20,
      canEdit: true,
      isVisible: this.isListPage,
      valueOptions: [],
    },
    {
      key: 'sortOrder',
      fValue: '00000000',
      placeholder: 'Sort Order',
      label: 'Sort Order',
      valRepresentation: 20,
      canEdit: true,
      isVisible: this.isListPage,
      valueOptions: [
        {
          key: '1',
          label: 'Ascending ',
          canEdit: false,
        },
        {
          key: '-1',
          label: 'Descending ',
          canEdit: false,
        },
      ],
    },
    {
      key: 'showHiddenElements',
      label: 'Show Hidden Elements',
      valRepresentation: 6,
      fValue: false,
      canEdit: true,
      isVisible: true,
    },
  ];
  sortByFields!: any[];
  resourceId!: string | undefined;
  dataInMagicNavBarSubscription!: Subscription;
  tableColumListenerSubscription!: Subscription;
  queryParamsSubscription!: Subscription;
  routerEventSubscription!: Subscription;
  navigatioBarSubscription!: Subscription;
  paramsKey!: string;
  navBarBodyPolicy!: { [key: string]: FieldInterface };
  updateFieldId: any;
  fieldsNewCopy: any = {};
  fieldsOldCopy: any = {};
  showHiddenElements(event: any, key: string | undefined) {
    console.log('eventt  ', event);
    if (key == 'showHiddenElements') {
      this.commonService.setHiddenElements(event);
    }
  }

  alertModalPolicy = {
    '00000123': {
      '1240': {
        layout: {
          x: 2,
          y: 2,
          rows: 1,
          cols: 10,
        },
        theme: {
          // 'background-color': 'red',
          'font-family': 'poppins',
          color: '#E3E6E8 !important',
          'font-weight': '500',
          'font-size': '0.75rem !important',
          'line-height': '0.975rem',
          'padding-left': '1rem',
          'padding-top': '1rem',
          width: 'auto !important',
          'max-width': '50ch !important',
          position: 'absolute',
          // display: 'flex !important',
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
        label: 'Are you sure you want to delete this field?',
        skipValidation: true,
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

  componentRow: GridStackWidget[] = [];
  getCompleteViewMapSubscription!: Subscription;
  widgetDroppedSubscription!: Subscription;
  ctaListenerSubscription!: Subscription;
  newFieldGrid: any;
  componentGrid: any;
  isTypeCollection = false;
  isNavBarPage = this.router.url.includes('navbar');

  constructor(
    private cdr: ChangeDetectorRef,
    private commonService: CommonService,
    private backendService: BackendService,
    private snackBar: MatSnackBar,
    private router: Router,
    private dialog: MatDialog,
    public dialogRef: MatDialogRef<PopupComponent>,
    private activatedRoute: ActivatedRoute,
    private renderer: Renderer2,
    private el: ElementRef,
  ) {}

  selectTab(index: number, isDisabled: boolean | undefined): void {
    if (index < 2) {
      this.commonService.setSelectedElement({
        key: 'addTab',
        grid: '',
        gridKey: '',
      });
    }
    if (!isDisabled) {
      this.activeTabIndex = index;
      if (index < 2) {
        this.toggleDisabledTabs(true);
      }
      this.tabs.forEach((tab: magictabInterface, i: number) => {
        if (i == index) {
          tab.active = true;
          tab.icon = tab.selectedIcon;
        } else if (tab.disabled) {
          tab.active = false;
          tab.icon = tab.disabledIcon;
        } else {
          tab.active = false;
          tab.icon = tab.defaultIcon;
        }
      });
    }
  }

  getTypes() {
    // const typeKey=this.collection - 's'+'types_id';
    const typeKey = this.collection.slice(0, -1);
    const key = `${typeKey}types_id`;
    const typecollection = `${typeKey}types`;
    const userCredentials = this.commonService.getUserCredentials();
    const apitInput = {
      orgs_id: userCredentials.orgId,
      // departments_id: '00000001',
      users_id: userCredentials.userId,
      roles_id: userCredentials.roleId,
      fields: {
        // projection: {
        listTable: {
          _id: 1,
          name: 1,
          // query: ``,
          // [
          //   [key, 'groupList', ''],
          //   ['_id', 'sort', 1],
          // ],
          // sort :

          sort: '_id sort 1',
          // groupList: `${key}  groupList ''`,
          query: "state eq 0 and _id ne '00000000'",
        },
        // },
      },
      // fieldViews: ['00002102'],
      // conditionSource: ['getSource', 'eq', 0],
      collection: typecollection,
    };

    this.backendService.readv4(apitInput).subscribe(
      (result: any) => {
        console.log('result of GetTYPES ', result);

        this.viewMapTabProperties.forEach((property) => {
          if (property.key == 'type') {
            const options: any[] = [
              //   { key: '00000000', label: 'Generic View Map' },
            ];
            result.result.data.listTable.forEach((value: any) => {
              options.push({
                key: value._id,
                label: value.name,
              });
              console.log('property property ', value);
            });
            property.valueOptions = options;
            if (options.length == 0 || !this.isDetailPage) {
              property.isVisible = false;
            } else {
              property.isVisible = true;
            }

            // property.fValue = '00000000';
            if (options.length > 0) property.fValue = options[0].key;
            console.log('$property property ', structuredClone(property));
          }
        });
        const typeData = [result.result.data.listTable[0]];

        if (this.resourceId == undefined) {
          typeData.unshift({ _id: '00000000' });
          this.commonService.setTriggerGetViewMap(typeData);
        }
      },
      (err: any) => {
        this.viewMapTabProperties.forEach((property) => {
          if (property.key == 'type') {
            property.isVisible = false;
          }
        });
      },
    );
  }

  changeType(event: any, key: string) {
    console.log('event:', event);
    if (key == 'type') {
      if (event.value != '00000000') {
        this.commonService.setCommonViewMap(false, event.value);
      } else {
        this.commonService.setCommonViewMap(true);
      }
    }
  }

  ngOnInit() {
    let url = this.router.url;
    const match = url.match(/\/([^\/?#]+)/);
    if (match && match[1]) {
      let view = match[1];

      let navbarComponents = ADD_SIDEBAR_PER_VIEW[view];
      this.magicNavExistingFieldsQuery = navbarComponents[2];
      console.log('THESE ARE THE FILTERED LIST', navbarComponents);

      // Map indices to values in the original list
      this.componentList = navbarComponents[0].map(
        (index: string) => COMPONENT_LIST[parseInt(index, 10)],
      );
      this.newFieldList = navbarComponents[1].map(
        (index: string) => NEW_FIELD_LIST[parseInt(index, 10)],
      );
      this.newFieldListLength = Math.ceil(this.newFieldList.length / 4);
      console.log('THESE ARE THE FILTERED LIST', this.newFieldList);

      if (navbarComponents.length < 2) {
        this.existingFieldList = [];
      }
      if (view == 'flow') {
        this.tabs[1].disabled = true;
        this.tabs[1].icon = 'disabledViewMap';
      } else {
        this.tabs[1].disabled = false;
        this.tabs[1].icon = 'viewMap';
      }
    }

    this.activeTabIndex = 0;

    this.isDetailPage = this.router.url.includes('detail');
    this.isNavBarPage = this.router.url.includes('navbar');
    this.dataInMagicNavBarSubscription = this.commonService
      .getDatainMagicNavbar()
      .subscribe((magicData) => {
        console.log(
          'Selected element in magic navbar ',
          this.selectedElement,
          magicData,
        );
        if (this.selectedElement) {
          // if(magicData.key === '1240.theme'){
          //   (this.selectedElement as any)[
          //     magicData.key
          //   ]=JSON.stringify(magicData.value);
          // }else{
          (this.selectedElement as any)[magicData.key] = magicData.value;
          // }
        }
        console.log('MAGIC DATA: ', this.selectedElement);
      });
    this.commonService.getPageListener().subscribe((data) => {});

    this.tableColumListenerSubscription = this.commonService
      .getTableColumnsListener()
      .subscribe((data) => {
        console.log('data');
        this.sortByFields = data;
        this.viewMapTabProperties.forEach((viewTab) => {
          if (viewTab.key == 'sortBy') {
            viewTab.valueOptions = this.sortByFields;
          }
        });
      });
    this.queryParamsSubscription = this.activatedRoute.queryParams.subscribe(
      (params) => {
        this.isDetailPage = this.router.url.includes('detail?');
        this.isNavBarPage = this.router.url.includes('navbar?');
        this.isListPage = this.router.url.includes('list?');

        setTimeout(() => {
          if (this.isDetailPage) {
            if (this.isTypeCollection) {
              this.viewMapTabProperties[0].isVisible = true;
            } else {
              this.viewMapTabProperties[0].isVisible = false;
            }
            this.viewMapTabProperties[2].isVisible = false;
            this.viewMapTabProperties[3].isVisible = false;
          }
        }, 500);

        if (this.isListPage) {
          this.viewMapTabProperties[0].isVisible = false;
          this.viewMapTabProperties[2].isVisible = true;
          this.viewMapTabProperties[3].isVisible = true;
        }

        if (params['collection'] != undefined) {
          this.collection = params['collection'];
          if (this.router.url.includes('navbar')) {
            this.collection = 'navbars';
          }
          // this.viewMapKey =
          this.commonService.setNavigationKey(params['key']);
        }
        if (params['resourceId'] != undefined) {
          this.resourceId = params['resourceId'];
        } else {
          this.resourceId = undefined;
        }

        if (params['key'] != undefined) {
          this.paramsKey = params['key'];
        }
      },
    );

    console.log('current route ', this.router.url);

    //! Make it conditional according to type exists or not
    // this.getTypes();

    this.routerEventSubscription = this.router.events.subscribe((val) => {
      // see also

      if (val instanceof NavigationEnd) {
        const editMode = this.commonService.getEditMode();
        const match = val.url.match(/\/([^\/?#]+)/);
        console.log('Router navigation end');
        if (editMode && match && match[1] && match[1] !== 'loader') {
          this.changeNavGrid(val.url);
          this.disbaleFieldsBasedonUrl(val.url);
          this.activeTabIndex = 0;
          this.isDetailPage = this.router.url.includes('detail');
          this.isNavBarPage = this.router.url.includes('navbar');

          if (match[1] == 'flow') {
            this.tabs[1].disabled = true;
            this.tabs[1].icon = 'disabledViewMap';
          } else {
            this.tabs[1].disabled = false;
            this.tabs[1].icon = 'viewMap';
          }

          this.selectTab(this.activeTabIndex, false);

          // const viewMapTabsVisible = [
          //   !this.isListPage,
          //   true,
          //   this.isListPage,
          //   this.isListPage,
          //   true,
          // ];
          // this.viewMapTabProperties.forEach((value, index) => {
          //   value.isVisible = viewMapTabsVisible[index];

          // });
        }
      }
    });

    this.navigatioBarSubscription = this.commonService
      .getNavbarPolicyListener()
      .subscribe((navbar) => {
        console.log(
          'Router navigation Nav bar policy in magic navbar ',
          navbar,
        );
        this.navBarBodyPolicy = navbar['body'];
        const paramsKey = this.activatedRoute.snapshot.queryParams['key'];
        if (
          this.checkTypeExist() &&
          !this.isNavBarPage &&
          Object.keys(navbar).length != 0
        ) {
          this.getTypes();
        } else {
          this.commonService.setTriggerGetViewMap([
            {
              _id: '00000000',
            },
          ]);
        }
      });

    this.getCompleteViewMapSubscription = this.commonService
      .getCompleteViewMap()
      .subscribe((completeViewMap: any) => {
        if(completeViewMap?.sort){}
        let sort = completeViewMap.sort;
        console.log('!! response from read viewMap in ', sort,completeViewMap);
        // Split the string by spaces
        let sortBy = '';
        let sortOrder = '';
        if (sort && sort != undefined && typeof sort == 'string') {
          let parts = sort.split(' ');

          // Extract the left part and the right part
          sortBy = parts[0]; // "name"
          sortOrder = parts[parts.length - 1]; // "1"
        }
        this.completeViewMap = completeViewMap;
        console.log('gotNewViewmap',completeViewMap,this.ViewMapArray);
        this.ViewMapArray.push(completeViewMap);
        this.viewMapTabProperties.forEach((field) => {
          if (field.key == 'name') {
            field.fValue = completeViewMap.name;
          }
          // else if (field.key == 'type') {
          // // field.fValue = completeViewMap[field.key as string];

          if (field.key == 'sortBy') {
            field.fValue = sortBy;
          }

          if (field.key == 'sortOrder') {
            field.fValue = sortOrder;
          }

          // }
        });
      });

    this.widgetDroppedSubscription = this.commonService
      .getWidgetDropped()
      .subscribe((draggedItem: any) => {
        // Create a new element for the widget
        const widgetElement = this.renderer.createElement('div');
        widgetElement.classList.add('grid-stack-item');
        widgetElement.classList.add('componentsCards');
        widgetElement.classList.add('ng-star-inserted');
        let contentElement = draggedItem.querySelector('.grid-stack-content');
        let content_id = '';
        if (contentElement) {
          const contentWrapper = this.renderer.createElement('div');
          contentWrapper.classList.add('grid-stack-item-content');
          contentWrapper.classList.add('fillParent');
          this.renderer.appendChild(
            widgetElement,
            contentElement.cloneNode(true),
          );
          content_id = contentElement.id != undefined ? contentElement.id : '';
        }

        // Assign the gridstack attributes to the element
        widgetElement.setAttribute('gs-w', '1');
        widgetElement.setAttribute('gs-h', '1');
        widgetElement.setAttribute('gs-x', this.draggedItem?.x);
        widgetElement.setAttribute('gs-y', this.draggedItem?.y);

        const id = draggedItem.id;
        // // Create the new div element

        if (id == 'components') {
          // Append the new div to gridNewFields
          // Add the new element to the grid
          widgetElement.id = 'components';
          widgetElement.setAttribute('data-target', `components_${content_id}`);
          const componentTab =
            this.el.nativeElement.querySelector('#gridComponents');
          const componentChild = componentTab.children;
          if (content_id >= componentChild.length) {
            this.renderer.appendChild(componentTab, widgetElement);
          } else {
            const referenceChild = componentChild[content_id];
            this.renderer.insertBefore(
              componentTab,
              widgetElement,
              referenceChild,
            );
          }
          this.gridComponents.makeWidget(widgetElement);
          this.componentGrid = this.gridComponents.getGridItems();
        } else if (id == 'newFields') {
          // Append the new div to gridNewFields
          // Add the new element to the grid
          widgetElement.id = 'newFields';
          widgetElement.setAttribute('data-target', `newFields_${content_id}`);
          const fieldsTab =
            this.el.nativeElement.querySelector('#gridNewFields');
          const fieldChildren = fieldsTab.children;
          if (content_id >= fieldChildren.length) {
            this.renderer.appendChild(fieldsTab, widgetElement);
          } else {
            const referenceChild = fieldChildren[content_id];
            this.renderer.insertBefore(
              fieldsTab,
              widgetElement,
              referenceChild,
            );
          }
          this.gridNewFields.makeWidget(widgetElement);
          this.newFieldGrid = this.gridNewFields.getGridItems();
        }
        this.loadNavGrid();
      });

    this.disbaleFieldsBasedonUrl(this.router.url);

    this.getRoles();

    this.ctaListenerSubscription = this.commonService
      .getSelectListener()
      .subscribe(
        (
          element:
            | { field: FieldInterface; action: string; type?: number }
            | any,
        ) => {
          this.previousFieldView = element.field;
          console.log('GETSELECT LISTENer ', element);
          if (!isNotPresent(element.type))
            this.selectedElementType = element.type;
          else this.selectedElementType = 3;
          if (element.action == 'deselect') {
            this.selectTab(0, false);
          } else {
            console.log('selectedElement ', element);
            this.selectedElement = element.field;
            let parentGridKey = this.selectedElement['parentGridKey'];
            if (this.selectedElement && this.selectedElement['field_id']) {
              this.selectedElement._id = this.selectedElement['field_id'];
            }
            if (
              this.router.url.includes('list?') && 
              (element.field.key == 'check' || element.field.key == '_id')
            ) {
              this.disableDelete = true;
            } else {
              this.disableDelete = false;
            }

            console.log('This is the field information', element);

            if (element.field.systemField) {
              this.disableFieldDeleteBtn = true;
            } else {
              this.disableFieldDeleteBtn = false;
            }
            //! OLD INPUT
            // const input = {
            //   orgs_id: '00000002',
            //   departments_id: '00000001',
            //   users_id: '00000001',
            //   roles_id: '00000001',
            //   resource_id: [this.selectedElement._id],
            //   fields: {
            //     projection: {},
            //     fieldViews: [this.selectedElement.fieldviews_id],
            //   },
            //   fieldViews: [this.selectedElement.fieldviews_id],
            //   collection: 'fields',
            // };

            //! NEW INPUT
            const userCredentials = this.commonService.getUserCredentials();
            const input = {
              orgs_id: userCredentials.orgId,
              // departments_id: '00000001',
              users_id: userCredentials.userId,
              roles_id: userCredentials.roleId,
              // resource_id: [],
              fields: {
                _id: 1,
                label: 1,
                // name: 1,
                key: 1,
                type: 1,
                'dbConfig.collectionType': 1,
                valueOptions: 1,
                'access.control': 1,
                'access.view': 1,
                'expr.user': 1,
                systemField: 1,
                help: 1,
                'dbConfig.dbType': 1,
                'dbConfig.primaryKey': 1,
                query: `_id eq '${this.selectedElement._id}'`,
              },
              fieldViews: [this.selectedElement.fieldviews_id],
              collection: 'fields',
            };
            console.log('selectedElement ', input);

            this.isLoading = true;
            this.magicNavLoader = true;
            this.backendService.readv4(input).subscribe(
              (data: any) => {
                console.log('!! Read for selected element', data);
                let editingFieldView = {
                  ...flattenObj(data.result.fieldView[0].view),
                  fieldviews_id: structuredClone(data.result.fieldView[0]._id),
                };
                const editingField = flattenObj(data.result.data);
                editingFieldView = flattenObj(editingFieldView);
                this.selectedElement = {
                  ...editingFieldView,
                  ...editingField,
                  fieldviews_id: structuredClone(data.result.fieldView[0]._id),
                };

                this.selectedElement['parentGridKey'] = parentGridKey;
                console.log(
                  'SELECTEDELEMENTMag',
                  structuredClone(this.selectedElement),
                );
                console.log('FIEDLVIEW ', structuredClone(editingField));

                if (this.selectedElement.systemField) {
                  this.disableFieldDeleteBtn = true;
                } else {
                  this.disableFieldDeleteBtn = false;
                }

                const selectedKeys = Object.keys(this.selectedElement);
                console.log(
                  'SELECTEDK EYS ',
                  selectedKeys,
                  this.selectedElement,
                );
                this.fieldsViewProperties.forEach((field: any) => {
                  if (
                    field.key != undefined &&
                    selectedKeys.includes(field.key as string)
                  ) {
                    field.fValue = (this.selectedElement as any)[field.key];
                  }
                  if (
                    field.visibleType &&
                    !field.visibleType?.includes(this.selectedElement.type)
                  ) {
                    console.log(
                      'HIDE THSI FIELDVIEW ',
                      field,
                      this.selectedElement.type,
                    );
                    field.hidden = true;
                  } else {
                    field.hidden = false;
                  }
                });
                this.fieldsTabProperties.forEach((field: FieldInterface) => {
                  // field.fValue = '';
                  if (
                    field.key != undefined &&
                    selectedKeys.includes(field.key as string)
                  ) {
                    if (
                      !Array.isArray((this.selectedElement as any)[field.key])
                    ) {
                      field.fValue =
                        (this.selectedElement as any)[field.key] || '';
                      console.log(
                        'Setting fvalue in magic-nav',
                        field.fValue,
                        typeof field.fValue,
                      );
                      // this.cdr.detectChanges();
                    } else if (
                      Array.isArray((this.selectedElement as any)[field.key])
                    ) {
                      //Commenting below code for assigning fvalue for multiselect Dropdown
                      // field.fValue = (this.selectedElement as any)[field.key]
                      //   .map((item: any) => item.name)
                      //   .join(', ');

                      field.fValue = (this.selectedElement as any)[
                        field.key
                      ].map((item: any) => item._id);
                      console.log(
                        'Setting fvalue in magic-nav',
                        field.fValue,
                        typeof field.fValue,
                      );
                      //  this.cdr.detectChanges();
                    }
                  }
                  if (
                    field.key != undefined &&
                    (field.key == 'key' || field.key == 'primaryKey') &&
                    // ||
                    // field.key == 'dbConfig.dbType')
                    element.action == 'create'
                  ) {
                    field.canEdit = true;
                  } else if (field.key != undefined && field.key == 'key') {
                    field.canEdit = false;
                  }
                  if (
                    field.visibleType &&
                    !field.visibleType?.includes(
                      this.selectedElement.type as number,
                    )
                  ) {
                    console.log(
                      'HIDE THSI FIELDs ',
                      field,
                      this.selectedElement.type,
                    );
                    field.hidden = true;
                  } else {
                    field.hidden = false;
                  }
                  if (
                    field.key != undefined &&
                    (field.key == 'access.view' ||
                      field.key == 'access.control')
                  ) {
                    const roles: any = [];
                    this.roleList?.forEach((role: any) => {
                      roles.push({
                        key: role['_id'],
                        label: role['name'],
                      });
                    });
                    field.valueOptions = roles;
                  }
                });

                //keeping a copy of feilds properties to compare changes while saving
                this.fieldsTabProperties.forEach((field) => {
                  if (
                    field.key != undefined &&
                    field.fValue != undefined &&
                    field.hidden != true
                  )
                    this.fieldsNewCopy[field.key] = field.fValue;
                });

                console.log(this.fieldsNewCopy, 'fieldsNewCopy');

                this.cdr.detectChanges();
                this.magicNavLoader = false;

                this.isLoading = false;
                this.commonService.setMagicModeLoaderListener(false);
              },
              (err) => {
                this.isLoading = false;
                this.magicNavLoader = false;
                this.commonService.setMagicModeLoaderListener(false);
                console.log('!! errror while reading ', err);
              },
            );

            this.toggleDisabledTabs(false);
            console.log('GET SELECTED ELEMent in tab: ', element, this.tabs);
            // this.fieldsTabProperties[4].fValue =
            // this.selectedElement?.query?.userQuery;
            // this.fieldsTabProperties[4].fValue =
            //   '_id == 1 and fields.desc == True and ( country_id == 001 or phone_sanitized == "" or ( email == "" and lang == "en_IN" ) or type == "contact" )';
            this.selectTab(3, false);
          }
        },
        (error) => {
          console.log('error while subscribing', error);
        },
      );
  }

  loadNavGrid() {
    console.log(
      'These are grids',
      this.newFieldGrid,
      this.componentGrid,
      this.newFieldList,
    );

    let hashmapNewField = this.newFieldList.reduce(
      (acc: any, item: any) => {
        acc[item.id] = item;
        return acc;
      },
      {} as { [key: string]: any },
    );

    let hashmapComponents = this.componentList.reduce(
      (acc: any, item: any) => {
        acc[item.id] = item;
        return acc;
      },
      {} as { [key: string]: any },
    );

    let i = 0;
    console.log('Component grid ', this.componentGrid);
    if (!!this.componentGrid) {
      this.componentGrid.forEach((item: GridItemHTMLElement) => {
        let contentElement = item.querySelector('.grid-stack-content');
        let id = '';
        if (contentElement !== null) id = contentElement.id;

        if (hashmapComponents[id]) {
          this.gridComponents.update(item, {
            y: ((i - (i % 4)) / 4) * 2,
            x: (i % 4) * 3,
          });
          i++;
          const component = this.el.nativeElement.querySelector(
            `[data-target='components_${id}']`,
          );
          // item.style.visibility = 'visible';
          this.renderer.setStyle(component, 'visibility', 'visible');
        } else {
          // item.style.visibility = 'hidden';
          const component = this.el.nativeElement.querySelector(
            `[data-target='components_${id}']`,
          );
          this.renderer.setStyle(component, 'visibility', 'hidden');
        }
        console.log('These are grid', id, hashmapNewField, hashmapComponents);
      });
    }
    i = 0;
    if (!!this.newFieldGrid) {
      this.newFieldGrid.forEach((item: GridItemHTMLElement) => {
        let contentElement = item.querySelector('.grid-stack-content');
        let id = '';
        if (contentElement !== null) id = contentElement.id;

        if (hashmapNewField[id]) {
          this.gridNewFields.update(item, {
            y: ((i - (i % 4)) / 4) * 2,
            x: (i % 4) * 3,
          });
          i++;
          const element = this.el.nativeElement.querySelector(
            `[data-target='newFields_${id}']`,
          );
          this.renderer.setStyle(element, 'visibility', 'visible');
        } else {
          const element = this.el.nativeElement.querySelector(
            `[data-target='newFields_${id}']`,
          );
          this.renderer.setStyle(element, 'visibility', 'hidden');
        }
      });
    }
  }

  changeNavGrid(url: string): void {
    const match = url.match(/\/([^\/?#]+)/);

    if (url == '') {
      url = this.router.url;
    }
    if (match && match[1]) {
      let view = match[1];
      console.log('View in magic-navbar ', view);
      if (view.indexOf('loader') == -1) {
        let navbarComponents = ADD_SIDEBAR_PER_VIEW[view];
        this.magicNavExistingFieldsQuery = navbarComponents[2];
        console.log('THESE ARE THE FILTERED LIST', navbarComponents);

        // Map indices to values in the original list
        this.componentList = navbarComponents[0].map(
          (index: string) => COMPONENT_LIST[parseInt(index, 10)],
        );
        this.newFieldList = navbarComponents[1].map(
          (index: string) => NEW_FIELD_LIST[parseInt(index, 10)],
        );
        this.newFieldListLength = Math.ceil(this.newFieldList.length / 4);

        if (navbarComponents.length < 2) {
          this.existingFieldList = [];
        }
      }

      if (view == 'flow') {
        this.tabs[1].disabled = true;
        this.tabs[1].icon = 'disabledViewMap';
      } else {
        this.tabs[1].disabled = false;
        this.tabs[1].icon = 'viewMap';
      }
    }

    if (this.checkTypeExist() && !this.router.url.includes('navbar'))
      this.getTypes();
    else {
      this.commonService.setTriggerGetViewMap([{ _id: '00000000' }]);
    }
    this.loadNavGrid();
    // console.log(
    //   'These are grid items updated',
    //   this.gridComponents.getGridItems()
    // );
  }

  findViewMapbyFieldId(objects: any[], fieldIdToFind: string): any | null {
    function searchInObject(obj: any): string | null {
      if (obj.view?.body) {
        for (let fieldId in obj.view.body) {
          if (fieldId === fieldIdToFind) {
            return obj;
          }
          // Recursively search within children
          if (obj.view.body[fieldId].childs) {
            const result = searchInChilds(
              obj.view.body[fieldId].childs,
              fieldIdToFind,
            );
            if (result) {
              return obj;
            }
          }
        }
      }
      return null;
    }

    function searchInChilds(childs: any, fieldIdToFind: string): boolean {
      for (let childId in childs) {
        if (childId === fieldIdToFind) {
          return true; // Field ID found in children
        }
        if (childs[childId].childs) {
          const foundInChilds = searchInChilds(
            childs[childId].childs,
            fieldIdToFind,
          );
          if (foundInChilds) {
            return true;
          }
        }
      }
      return false;
    }

    for (let obj of objects) {
      const result = searchInObject(obj);
      if (result) {
        return result;
      }
    }

    return null;
  }

  checkTypeExist() {
    let typeExists = false;
    for (let navbarKey in this.navBarBodyPolicy) {
      if (
        this.navBarBodyPolicy[navbarKey].key == this.paramsKey &&
        this.navBarBodyPolicy[navbarKey].dbConfig?.collectionType
      ) {
        typeExists = true;
      } else {
      }
    }
    console.log('Type Exists', typeExists);

    if (typeExists) {
      this.isTypeCollection = true;
    } else {
      this.isTypeCollection = false;
    }
    return typeExists;
  }

  getRoles() {
    const userCredentials = this.commonService.getUserCredentials();
    const data = {
      orgs_id: userCredentials.orgId,
      // departments_id: '00000001',
      users_id: userCredentials.userId,
      roles_id: userCredentials.roleId,
      fields: {
        // projection: {
        listTable: {
          // label: 1,
          _id: 1,
          name: 1,
          query: 'state eq 0',

          // type: 1,
          // valueOptions: 1,
          // 'dbConfig.source': 1,
        },
        // },
      },
      // query: '',
      // [
      //   ['roleListTable', 'skip', 0], // 338 for valOption Field
      //   // ['fieldListTable', 'limit', 5], // 5 for valOption Field
      //   // ["name","groupList",""]
      //   // ['dbConfig.source', 'eq', 'roles'], //!CHECK
      // ],
      fieldViews: [
        // '00002105',
        // '00002106',
        // '00002107',
        // '00000125',
        // '00000124',
        // '00000123',
        // '00000130',
        // '00000211',
        // '00001726',
        // '00001730',
      ],
      // },
      collection: 'roles',
    };
    this.isLoading = true;
    this.existingFieldList = [];
    this.backendService.readv4(data).subscribe(
      (result: any) => {
        console.log('getROLES success', result);
        this.isLoading = false;
        this.roleList = result.result.data.listTable;
      },
      (err: any) => {
        this.isLoading = false;

        console.log('getROLES error: ', err);
      },
    );
  }

  disbaleFieldsBasedonUrl(url: string): void {
    if (url.includes('detail')) {
      this.isDetailPage = true;
      this.componentList.forEach((component: any) => {
        component.disabled = true;
      });
      this.newFieldList.forEach((component: any) => {
        component.disabled = true;
      });
    } else {
      this.isDetailPage = false;
      this.componentList.forEach((component: any) => {
        if (component.defaultDisabled) component.disabled = true;
      });
      this.newFieldList.forEach((component: any) => {
        if (component.defaultDisabled) component.disabled = true;
      });
    }
  }

  toggleDisabledTabs(disabled: boolean) {
    this.tabs.forEach((tab: magictabInterface) => {
      if (tab.canBeDisabled) {
        tab.disabled = disabled;
      }
    });
    console.log('toggleDISABLED TAB ', this.tabs);
  }

  closeMagicMode() {
    this.commonService.callCta({
      cta: {
        click: {
          type: 0,
          detail: {
            url: 'closeMagic',
            view: 'navbar',
          },
        },
      },
    });
    if (
      this.router.url.includes('search') ||
      this.router.url.includes('navbar')
    ) {
      let url = this.router.url;
      console.log('urlEITIGN ', url);
      url = url.replace('search', 'list');
      url = url.replace('navbar', 'list');
      url = url.replace('&magic=true', '');
      this.router.navigateByUrl(url);
      // this.router.navigate(['list'], {
      //   queryParams: {
      //     collection: this.collection,
      //     key: this.commonService.getNavigationKey(),
      //   },
      // });
    }
  }

  createDeviceTypeObjects(data: any) {
    const result = data.devicetypes_id.map((item: any, index: any) => ({
      key: item._id,
      label: item.devicetypes_id,
      // deviceTypeId: item._id,
    }));
    return result;
  }

  viewNameChange(event: any) {
    this.currentViewMapName = event.target.value;
  }

  saveViewMap() {
    console.log('viewMApTABPRopery ', this.viewMapTabProperties);
    const data: any = {};
    let sort = '';
    let sortOrder = '';
    this.viewMapTabProperties.forEach((value: any) => {
      if (value.isVisible) {
        if (value.key == 'sortBy') {
          sort = value.fValue + ' sort ';
        } else if (value.key == 'sortOrder') {
          sortOrder = value.fValue;
        } else {
          data[value.key] = value.fValue;
        }
      }
    });

    sort += sortOrder;

    if (sort.length > 0) data['sort'] = sort;

    // const viewMapData
    const userCredentials = this.commonService.getUserCredentials();
    data['_id'] = this.completeViewMap._id;
    const viewMapData = {
      orgs_id: userCredentials.orgId,
      // departments_id: '00000001',
      users_id: userCredentials.userId,
      roles_id: userCredentials.roleId,
      data: [data],
      collection: 'viewmaps',
      action: 1,
    };
    console.log('save clicked in viewMap tab', viewMapData);
    this.backendService.updateAPI(viewMapData).subscribe(
      (result) => {
        console.log('!! response from updateAPI', result);
        this.snackBar.openFromComponent(
          ToasterComponent,
          showAPIStatus(
            result.data || [{ isSuccess: true }],
            result.body.message,
          ),
        );
      },
      (error) => {
        console.log('!! error from updateAPI', error);
        this.snackBar.openFromComponent(
          ToasterComponent,
          showAPIStatus([], error.error.message),
        );
      },
    );
  }

  saveFieldView() {
    let fieldviews: any = {};
    console.log('FIELDVIEWS: ', this.selectedElement);
    const selectedElementKeys = Object.keys(this.selectedElement);
    selectedElementKeys.forEach((key) => {
      if (FIELDVIEW_PROPERTIES.includes(key)) {
        fieldviews[key] = (this.selectedElement as any)[key];
      }
      if (
        key.includes('theme') &&
        !(typeof (this.selectedElement as any)[key] == 'string')
      ) {
        console.log('Selected element theme ', this.selectedElement);
        // fieldviews[key] = JSON.parse((this.selectedElement as any)[key]);
        console.log('fieldviews key in savefieldview if ', fieldviews[key]);
      }
    });
    fieldviews = unflattenObject(fieldviews);

    // fieldviews['1240'].theme = JSON.parse(fieldviews['1240'].theme || {});
    this.fieldsViewProperties.forEach((fieldview) => {
      fieldviews[fieldview.key as string] = fieldview.fValue;
    });
    fieldviews = unflattenObject(fieldviews);
    console.log(
      'FIELDVIEWS: ',
      fieldviews,
      // structuredClone(fieldviews['1240'].theme),
      // typeof fieldviews['1240'].theme,
      // fieldviews['1240'].theme.includes(`"\"`)
    );
    // return;
    // this.previousFieldView= unflattenObject(previousFieldView)
    if (
      fieldviews['1240']?.valRepresentation == 12 ||
      fieldviews['1240']?.valRepresentation == 28
    ) {
      fieldviews['1240'].layout.rows = 2;
    } else {
      fieldviews['1240'].layout.rows = 1;
    }
    console.log(
      'BEfore comparingg',
      this.previousFieldView['1240']?.valRepresentation,
      fieldviews['1240']?.valRepresentation,
      this.previousFieldView,
      fieldviews,
    );

    if (
      this.previousFieldView['1240']?.valRepresentation !==
      fieldviews['1240']?.valRepresentation
    ) {
      console.log('valRepresentation has changed! Emitting...');
      // this.valRepresentationChanged.emit({
      let oldValue = this.previousFieldView;
      let newValue = fieldviews;
      // });
      this.commonService.setFieldViewValRep(oldValue, newValue);
    }
    const userCredentials = this.commonService.getUserCredentials();
    let data = {
      _id: this.selectedElement.fieldviews_id,
      view: fieldviews,
    };
    const fieldViewData = {
      orgs_id: userCredentials.orgId,
      // departments_id: '00000001',
      users_id: userCredentials.userId,
      roles_id: userCredentials.roleId,
      data: [data],
      action: 1,
      collection: 'fieldviews',
      // "viewMapId": "00000001",
      // query: [['_id', 'in', [this.selectedElement.fieldviews_id]]],
    };
    console.log('fieldviewdata in magicnav', fieldViewData);

    this.backendService.updateAPI(fieldViewData).subscribe(
      (fieldResult: any) => {
        console.log('!! response from updateAPI', fieldResult);
        if (isNotPresent(this.selectedElement.isTable))
          console.log(
            'Inside update if ...',
            isNotPresent(this.selectedElement.isTable),
          );

        this.commonService.changePage(0);

        this.autoResizeTable(this.selectedElement.fieldviews_id || '');
        // this.notifyMain();
        this.snackBar.openFromComponent(
          ToasterComponent,
          showAPIStatus(
            fieldResult.data || [{ isSuccess: true }],
            fieldResult.message || fieldResult.body.message,
          ),
        );
      },
      (error: any) => {
        this.snackBar.openFromComponent(
          ToasterComponent,
          showAPIStatus([], error.error.message),
        );
        console.log('!! error from updateAPI', error);
      },
    );
  }
  setSelectedElementProperty(value: any, key: any) {
    console.log('value ', key, value);
    if (value?.value) {
      (this.selectedElement as any)[key] = value.value;
    } else {
      (this.selectedElement as any)[key] = value;
    }
    this.selectedElement = structuredClone(this.selectedElement);
  }

  autoResizeTable(id: string) {
    this.commonService.setAutoResizeTable(id);
  }
  deleteViewMap() {
    console.log('delete viewMap clicked');
  }

  deleteFieldView() {
    const deleteFieldViewAlert = this.dialog.open(PopupComponent, {
      height: '15rem', // 55rem
      width: '28rem', // 35rem
      data: {
        key: 'Delete Field View',
        theme: {
          color: 'red',
          height: '2rem',
        },
        selectedElement: this.selectedElement,
        elementType: 7,
        buttonLabel: 'Delete',
        buttonIcon: 'magicDelete',
        buttonStyle: {
          '--button-background-color': '#282B2E',
          '--button-hover-color': '#3D3D3D',
          '--button-click-color': '#181A1C',
          '--button-disabled-color': '#636363',
          width: '4.5rem !important',
          'justify-content': 'space-evenly !important',
          height: '2rem !important',
          color: '#F36565',
          'border-radius': '4px !important',
          'padding-inline-start': '4px',
          position: 'absolute',
          right: '1.5rem',
        },
        type: 'deleteFieldView',
        modalPolicy: this.alertModalPolicy,
      },
    });
    console.log('This is the selected element', this.selectedElement);

    this.deleteFieldViewSubscription = deleteFieldViewAlert
      .afterClosed()
      .subscribe((data: any) => {
        console.log('modal closed...', data);
        if (data == 'deleteFieldView') {
          console.log('Want to delete this', this.selectedElement);
          this.selectedElement['fieldType'] = 'fieldview';
          this.commonService.setWidgetDeleted(this.selectedElement);

          setTimeout(() => {
            this.activeTabIndex = 0;

            this.commonService.setGridStackInitListener('existingFields');

            this.selectTab(this.activeTabIndex, false);
          }, 100);
        }
      });
  }

  saveField() {
    let fields: any = {};
    this.fieldsTabProperties.forEach((field) => {
      if (
        field.key != undefined &&
        field.fValue != undefined &&
        field.hidden != true
      )
        fields[field.key] = field.fValue;
    });
    console.log(' field vvalue ', structuredClone(fields), this.fieldsNewCopy);

    //storing a backup of fields

    this.fieldsOldCopy = fields;

    fields = getPartialEditValue(fields, this.fieldsNewCopy);

    console.log('updated partial edit value', fields);

    // console.log(' field vvalue ', newval)

    if (
      (fields['access.view'] && fields['access.view'].length > 0) ||
      (fields['access.control'] && fields['access.control'].length > 0)
    ) {
      fields['accessControl'] = true;
    } else {
      fields['accessControl'] = false;
    }
    fields = unflattenObject(fields);
    //storing fields id to track in viewmap
    this.updateFieldId = this.selectedElement._id;

    console.log('SAVE FIELDS ', fields);
    const userCredentials = this.commonService.getUserCredentials();
    fields['_id'] = this.selectedElement._id;
    const fieldData = {
      orgs_id: userCredentials.orgId,
      // departments_id: '00000001',
      users_id: userCredentials.userId,
      roles_id: userCredentials.roleId,
      data: [fields],
      collection: 'fields',
      action: 1,
      // "viewMapId": "00000001",
      // query: [['_id', 'in', [this.selectedElement._id]]],
    };

    //resetting fieldsNewCopy to new value for next save
    this.fieldsNewCopy = this.fieldsOldCopy;

    // return;
    this.backendService.updateAPI(fieldData).subscribe(
      (fieldResult: any) => {
        console.log(
          '!! response from updateAPI magicnav',
          fieldResult,
          fields,
          this.selectedElement,
        );
        if (
          fields.key &&
          fields.key != undefined &&
          fields.key != null &&
          fields.key != this.selectedElement.key
        ) {
          console.log('$KEYUPDATED ', fields.key, this.selectedElement.key,this.ViewMapArray);
          this.selectedElement.key = fields.key; //Add this, needed for setting new key for selected element after updating
          let currentViewMap = this.findViewMapbyFieldId(
            this.ViewMapArray,
            this.updateFieldId,
          );

          let shouldStop = updateKeyInViewMap(
            currentViewMap.view['body'],
            this.selectedElement._id,
            this.selectedElement.fieldviews_id,
            fields.key,
          );
          console.log('$KEYUPDATED ', shouldStop);

          if (!shouldStop) {
            shouldStop = updateKeyInViewMap(
              currentViewMap.view['header'],
              this.selectedElement._id,
              this.selectedElement.fieldviews_id,
              fields.key,
            );
            console.log('$KEYUPDATED ', shouldStop);

            if (!shouldStop) {
              shouldStop = updateKeyInViewMap(
                currentViewMap.view['footer'],
                this.selectedElement._id,
                this.selectedElement.fieldviews_id,
                fields.key,
              );
              console.log('$KEYUPDATED ', shouldStop);
            }
          }
          const userCredentials = this.commonService.getUserCredentials();
          let data = {
            // _id: this.completeViewMap._id,
            _id: currentViewMap?._id,
            view: currentViewMap.view,
          };
          const viewMapData = {
            orgs_id: userCredentials.orgId,
            // departments_id: '00000001',
            users_id: userCredentials.userId,
            roles_id: userCredentials.roleId,
            data: [data],
            action: 1,
            collection: 'viewmaps',
            // "viewMapId": "00000001",
            // query: [['_id', 'in', [this.completeViewMap._id]]],
          };
          this.backendService.updateAPI(viewMapData).subscribe(
            (result) => {
              console.log('!! response from updateAPI', result);

              this.snackBar.openFromComponent(
                ToasterComponent,
                showAPIStatus(
                  result.data || [{ isSuccess: true }],
                  result.message || result.body.message,
                ),
              );
              this.fieldsTabProperties[1].canEdit = false;
              this.commonService.changePage(0);
              this.commonService.setUpdate(this.completeViewMap.view);
            },
            (error) => {
              this.snackBar.openFromComponent(
                ToasterComponent,
                showAPIStatus([], error.error.message),
              );
              console.log('!! error from updateAPI', error);
            },
          );
        } else {
          this.commonService.setUpdate(this.completeViewMap.view);
          this.snackBar.openFromComponent(
            ToasterComponent,
            showAPIStatus(
              fieldResult.data || [{ isSuccess: true }],
              fieldResult.message || fieldResult.body.message,
            ),
          );
          this.commonService.changePage(0);
        }

        // this.notifyMain();
      },
      (error: any) => {
        this.snackBar.openFromComponent(
          ToasterComponent,
          showAPIStatus([], error.error.message),
        );
        console.log('!! error from updateAPI', error);
      },
    );
  }

  deleteField() {
    const deleteFieldAlert = this.dialog.open(PopupComponent, {
      height: '15rem', // 55rem
      width: '28rem', // 35rem
      data: {
        key: 'Delete Field',
        theme: {
          color: 'red',
          height: '2rem',
        },
        selectedElement: this.selectedElement,
        elementType: 7,
        buttonLabel: 'Delete',
        buttonIcon: 'magicDelete',
        buttonStyle: {
          '--button-background-color': '#282B2E',
          '--button-hover-color': '#3D3D3D',
          '--button-click-color': '#181A1C',
          '--button-disabled-color': '#636363',
          width: '4.5rem !important',
          'justify-content': 'space-evenly !important',
          height: '2rem !important',
          color: '#F36565',
          'border-radius': '4px !important',
          'padding-inline-start': '4px',

          position: 'absolute',
          right: '1.5rem',
        },
        type: 'deleteField',
        modalPolicy: this.alertModalPolicy,
      },
    });
    this.deleteFieldSubscription = deleteFieldAlert
      .afterClosed()
      .subscribe((data: any) => {
        console.log('element data inside magic nav', data);

        if (data == 'deleteField') {
          const userCredentials = this.commonService.getUserCredentials();
          const fieldViewToBeDeleted = {
            orgs_id: userCredentials.orgId,
            departments_id: '00000001',
            users_id: userCredentials.userId,
            roles_id: userCredentials.roleId,
            collection: 'fields',
            query: [
              ['_id', 'in', [this.selectedElement._id]],
              // more array can be added
            ],
          };
          this.selectedElement['fieldType'] = 'field';
          this.commonService.setWidgetDeleted(this.selectedElement);
          setTimeout(() => {
            this.activeTabIndex = 0;

            this.commonService.setGridStackInitListener('existingFields');

            this.selectTab(this.activeTabIndex, false);
          }, 100);
          // delete fieldviews
          // this.backendService.delete(fieldViewToBeDeleted).subscribe(
          //   (result) => {
          //     console.log('!! response from delete', result);
          //     this.activeTabIndex = 0;
          //     this.selectTab(this.activeTabIndex, false);
          //     this.commonService.changePage(0);
          //     let removedFieldViewId = false;
          //     this.snackBar.openFromComponent(ToasterComponent, {
          //       duration: 5000,
          //       horizontalPosition: 'start',
          //       verticalPosition: 'bottom',
          //       data: {
          //         isSuccess: true,
          //         title: 'Deleted Successfully',
          //       },
          //     });
          //   },
          //   (error: any) => {
          //     console.log('!! error from delete', error);
          //     this.snackBar.openFromComponent(ToasterComponent, {
          //       duration: 5000,
          //       horizontalPosition: 'start',
          //       verticalPosition: 'bottom',
          //       data: {
          //         isError: true,
          //         title: error.error.message,
          //       },
          //     });
          //   }
          // );
        }
      });
  }

  private initializeGridStack(): void {
    const components = document.getElementById('gridComponents');
    const newFields = document.getElementById('gridNewFields');
    if (components) {
      if (this.gridComponents) {
        this.gridComponents.destroy();
      }

      this.gridComponents = GridStack.init(
        this.rowOptionsComponents,
        components,
      );
      console.log('These are gridstack', this.gridComponents);

      this.gridComponents.column(12);
      this.gridComponents.enableResize(false, true);
      this.componentGrid = this.gridComponents.getGridItems();
      this.gridComponents.on(
        'dragstart',
        (event: Event, el: GridItemHTMLElement) => {
          const componentData = NEW_COMPONENT_DATA;
          console.log('componentData ', componentData, event, el);
          let node: GridStackNode = el.gridstackNode || {};
          this.draggedItem = {
            x: structuredClone(node.x),
            y: structuredClone(node.y),
            w: node.w,
            h: node.h,
          };
          console.log('This is the dragged item', this.draggedItem);

          let isCanvas = false;
          if (el.getAttribute('id') == 'components') {
            const componentId = (el.childNodes[0] as HTMLElement).getAttribute(
              'id',
            );
            if (componentData[componentId as string][0].type == '8') {
              isCanvas = true;
            }
          }

          if (this.router.url.includes('list?')) {
            node.w = 1;
          }
          if (this.router.url.includes('detail?')) {
            node.w = 1;
          }
          if (this.router.url.includes('navbar?')) {
            node.h = 1;
            node.w = 12;
          }
          if (isCanvas) {
            node.w = 2;
          }

          this.commonService.setWidgetDragStart(event, el);
        },
      );

      this.gridComponents.on(
        'dragstop',
        (event: Event, el: GridItemHTMLElement) => {
          this.gridComponents.update(el, {
            w: 1,
            x: this.draggedItem.x,
            y: this.draggedItem.y,
            h: 1,
          });
          this.commonService.setWidgetDragStop(event, el);
          this.loadNavGrid();
        },
      );
    }

    if (newFields) {
      if (this.gridNewFields) {
        this.gridNewFields.destroy();
      }

      this.gridNewFields = GridStack.init(this.rowOptionsNewFields, newFields);

      this.gridNewFields.opts.disableResize = true;

      this.gridNewFields.column(12);
      this.gridNewFields.enableResize(false, true);
      this.newFieldGrid = this.gridNewFields.getGridItems();
      let gridItems = this.gridNewFields.getGridItems();

      gridItems.forEach((item: GridItemHTMLElement) => {
        console.log('These are the options', item);
        this.gridNewFields.update(item, { noResize: true });
      });
      this.gridNewFields.on(
        'dragstart',
        (event: Event, el: GridItemHTMLElement) => {
          let node: GridStackNode = el.gridstackNode || {};
          this.draggedItem = {
            x: structuredClone(node.x),
            y: structuredClone(node.y),
            w: node.w,
            h: node.h,
          };

          if (this.router.url.includes('list?')) {
            node.w = 1;
          }
          if (this.router.url.includes('detail?')) {
            node.w = 1;
          }
          if (this.router.url.includes('navbar?')) {
            console.log('I am inside if of navbar', this.router.url);
            node.w = 12;
            node.h = 1;
          }

          this.commonService.setWidgetDragStart(event, el);
        },
      );

      this.gridNewFields.on(
        'dragstop',
        (event: Event, el: GridItemHTMLElement) => {
          this.gridNewFields.update(el, {
            w: 1,
            x: this.draggedItem.x,
            y: this.draggedItem.y,
            h: 1,
          });
          this.commonService.setWidgetDragStop(event, el);
          this.loadNavGrid();
        },
      );
    }

    this.loadNavGrid();
  }

  toggleHiddenElements(event: any) {
    console.log('$togglesHiddenElements ', event);
    this.commonService.setHiddenElements(event);
  }

  ngAfterViewInit() {
    setTimeout(() => {
      this.initializeGridStack();
    }, 50);
  }

  ngOnDestroy(): void {
    if (this.ctaListenerSubscription)
      this.ctaListenerSubscription.unsubscribe();

    if (this.getCompleteViewMapSubscription)
      this.getCompleteViewMapSubscription.unsubscribe();

    if (this.widgetDroppedSubscription)
      this.widgetDroppedSubscription.unsubscribe();

    if (this.gridComponents) {
      this.gridComponents.destroy(false);
    }
    if (this.gridNewFields) {
      this.gridNewFields.destroy(false);
    }
    if (this.deleteFieldViewSubscription)
      this.deleteFieldViewSubscription.unsubscribe();
    if (this.deleteFieldSubscription)
      this.deleteFieldSubscription.unsubscribe();

    this.dataInMagicNavBarSubscription &&
      this.dataInMagicNavBarSubscription.unsubscribe();
    this.tableColumListenerSubscription &&
      this.tableColumListenerSubscription.unsubscribe();
    this.queryParamsSubscription && this.queryParamsSubscription.unsubscribe();
    this.routerEventSubscription && this.routerEventSubscription.unsubscribe();
  }

  trackByIndex(index: number, item: any): any {
    // Assuming each item has a unique fieldviews_id or key
    return index;
  }

  trackByKey(index: number, item: any): any {
    // Assuming each item has a unique fieldviews_id or key
    return item.key;
  }
}
