import { AfterViewInit, Component, OnDestroy, OnInit } from '@angular/core';
import { MatDialog, MatDialogRef } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { ActivatedRoute, NavigationEnd, Router } from '@angular/router';
import { Subscription } from 'rxjs';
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
  NEW_FIELD_LIST,
  TYPE_ENUM_ICON,
  VALUE_TYPE_ENUM,
  VIEWS,
} from 'src/app/utilities/constants/constants';
import {
  flattenObj,
  isNotPresent,
  removeFromViewMap,
  unflattenObject,
  updateKeyInViewMap,
} from 'src/app/utilities/helpers';
import FieldInterface from 'src/app/utilities/interfaces/field.interface';
import magictabInterface from 'src/app/utilities/interfaces/magictab.interface';
import ViewMapInterface from 'src/app/utilities/interfaces/viewMap.interface';

@Component({
  selector: 'app-magic-navbar',
  templateUrl: './magic-navbar.component.html',
  styleUrls: ['./magic-navbar.component.scss'],
})
export class MagicNavbarComponent implements OnInit, OnDestroy, AfterViewInit {
  isLoading: boolean = false;
  activeTabIndex: number = 0;
  previousStateOfGridComponents: any;
  previousStateOfGridFields: any;
  selectedElement!: FieldInterface;
  collection!: string;
  completeViewMap!: any;
  currentViewMapName: any;
  draggedItem: any;
  isListPage: boolean = this.router.url.includes('list');
  deleteFieldViewSubscription!: Subscription;
  deleteFieldSubscription!: Subscription;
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
      defaultIcon: 'fields',
      selectedIcon: 'selectedFields',
      disabledIcon: 'disabledFields',
      icon: 'disabledFields',
      disabled: true,
    },
  ];

  newFieldList: any = [];
  componentList: any = [];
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
    {
      key: 'cta.click.detail.url',
      label: 'CTA',
      valRepresentation: 11,
      // fValue: 'xyz',
      canEdit: true,
      visibleType: [12],
    },
    {
      key: '1240.fIcon',
      label: 'Icon',
      valRepresentation: 11,
      // fValue: 'xyz',
      canEdit: true,
      visibleType: [12, 105],
    },
    {
      key: 'allowedView',
      label: 'Supported views',
      valRepresentation: 6,
      visibleType: [12],
      // fValue: 'xyz',
      valueOptions: [
        {
          key: '1',
          canEdit: true,
          label: 'List View',
        },
        {
          key: '2',
          canEdit: true,
          label: 'Detail View',
        },
        {
          key: '3',
          canEdit: true,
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
      valRepresentation: 12,
      canEdit: false,
      fIcon: 'fullscreen',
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
      key: 'dbConfig.type',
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
      visibleType: [0, 1, 2, 3, 4, 5, 6, 7, 8],
    },
    {
      key: 'systemField',
      fValue: true,
      label: 'System Field',
      valRepresentation: 19,
      canEdit: true,
      visibleType: [0, 1, 2, 3, 4, 5, 6, 7, 8],
    },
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
      fValue: 'access.view',
      label: 'Roles with view access:',
      valRepresentation: 20,
      canEdit: true,
      elementType: 8,
      placeholder: 'Select Role',
      visibleType: [0, 1, 2, 3, 4, 5, 6, 7, 8],
    },
    {
      key: 'access.control',
      fValue: 'access.view',
      label: 'Roles with control access:',
      valRepresentation: 20,
      canEdit: true,
      elementType: 8,
      placeholder: 'Select Role',
      visibleType: [0, 1, 2, 3, 4, 5, 6, 7, 8],
    },
  ];

  viewMapTabProperties: FieldInterface[] = [
    {
      key: 'type',
      // fValue: '00000000',
      label: 'Types',
      valRepresentation: 20,
      canEdit: true,
      isVisible: !this.isListPage,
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
  showHiddenElements(event: any, key: string | undefined) {
    console.log('event  ', event);
    if (key == 'showHiddenElements') {
      this.commonService.setHiddenElements(event);
    }
  }

  alertModalPolicy = {
    '00000123': {
      '1240': {
        layout: {
          x: 0,
          y: 0,
          rows: 10,
          cols: 30,
        },
        theme: {
          'background-color': '#373a3d',
          // 'background-color': 'red',
          'font-family': 'poppins',
          color: '#E3E6E8 !important',
          'font-weight': '500',
          'font-size': '0.75rem !important',
          'line-height': '0.975rem',
          'padding-left': '1rem',
          'padding-top': '1rem',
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
        label: `Are you sure you want to delete this field?`,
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

  constructor(
    private commonService: CommonService,
    private backendService: BackendService,
    private snackBar: MatSnackBar,
    private router: Router,
    private dialog: MatDialog,
    public dialogRef: MatDialogRef<PopupComponent>,
    private activatedRoute: ActivatedRoute
  ) {}

  selectTab(index: number, isDisabled: boolean | undefined): void {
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

  getFieldValue() {
    console.log('FIELD VALUE ', this.fieldsTabProperties);
  }

  getTypes() {
    // const typeKey=this.collection - 's'+'types_id';
    const typeKey = this.collection.slice(0, -1);
    const key = `${typeKey}types_id`;
    const userCredentials = this.commonService.getUserCredentials();
    const apitInput = {
      orgs_id: userCredentials.orgId,
      // departments_id: '00000001',
      users_id: userCredentials.userId,
      roles_id: userCredentials.roleId,
      fields: {
        // projection: {
        [key]: {
          _id: 1,
          [key]: 1,
          // query: ``,
          // [
          //   [key, 'groupList', ''],
          //   ['_id', 'sort', 1],
          // ],
          // sort :
          sort: '_id sort 1',
          groupList: `${key}  groupList ''`,
        },
        query: '',
        // },
      },
      fieldViews: ['00002102'],
      // conditionSource: ['getSource', 'eq', 0],
      collection: this.collection,
    };

    this.backendService.readv4(apitInput).subscribe((result: any) => {
      console.log('result of GetTYPES ', result);

      this.viewMapTabProperties.forEach((property) => {
        if (property.key == 'type') {
          const options: any[] = [
            //   { key: '00000000', label: 'Generic View Map' },
          ];
          result.result.data[key].forEach((value: any) => {
            options.push({
              key: value._id,
              label: value[key],
            });
            console.log('property property ', value);
          });
          property.valueOptions = options;
          // property.fValue = '00000000';
          property.fValue = options[0].key;
          console.log('$property property ', structuredClone(property));
        }
      });
      const typeData = result.result.data[key].slice(0, 2);
      this.commonService.setTriggerGetViewMap(typeData);
      // value.isLoading = false;
    });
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

  // ngOnInit() {
  //   // this.ctaListenerSubscription = this.commonService
  //   //   .getSelectListener()
  //   //   .subscribe(
  //   //     (element: { field: FieldInterface; action: string } | any) => {
  //   //       console.log('GETSELECT LISTENer ', element);

  //   //       if (element.action == 'deselect') {
  //   //         this.selectTab(0, false);
  //   //       } else {
  //   //         console.log('selectedElement ', element);
  //   //         this.selectedElement = element.field;
  //   //         if (this.selectedElement['field_id']) {
  //   //           this.selectedElement._id = this.selectedElement['field_id'];
  //   //         }

  //   //         //! OLD INPUT
  //   //         const input = {
  //   //           orgs_id: '00000002',
  //   //           departments_id: '00000001',
  //   //           users_id: '00000001',
  //   //           roles_id: '00000001',
  //   //           resource_id: [this.selectedElement._id],
  //   //           fields: {
  //   //             projection: {},
  //   //             fieldViews: [this.selectedElement.fieldviews_id],
  //   //           },
  //   //           collection: 'fields',
  //   //         };

  //   //         //! NEW INPUT
  //   //         // const input = {
  //   //         //   orgs_id: '00000002',
  //   //         //   departments_id: '00000001',
  //   //         //   users_id: '00000001',
  //   //         //   roles_id: '00000001',
  //   //         //   resource_id: [this.selectedElement._id],
  //   //         //   fields: {
  //   //         //     query: [[]],
  //   //         //   },
  //   //         //   fieldViews: [this.selectedElement.fieldviews_id],
  //   //         //   collection: 'fields',
  //   //         // };
  //   //         console.log('selectedElement ', input);

  //   //         this.isLoading = true;
  //   //         this.backendService.read(input).subscribe((data: any) => {
  //   //           console.log('!! Read for selected element', data);
  //   //           let editingFieldView = {
  //   //             ...flattenObj(data.result.fieldView[0].view),
  //   //             fieldviews_id: structuredClone(data.result.fieldView[0]._id),
  //   //           };
  //   //           const editingField = flattenObj(data.result.data);
  //   //           editingFieldView = flattenObj(editingFieldView);
  //   //           this.selectedElement = {
  //   //             ...editingFieldView,
  //   //             ...editingField,
  //   //             fieldviews_id: structuredClone(data.result.fieldView[0]._id),
  //   //           };

  //   //           console.log('SELECTEDELEMENT', this.selectedElement);
  //   //           console.log('FIEDLVIEW ', structuredClone(editingFieldView));

  //   //           const selectedKeys = Object.keys(this.selectedElement);
  //   //           console.log('SELECTEDK EYS ', selectedKeys);
  //   //           this.fieldsViewProperties.forEach((field) => {
  //   //             if (
  //   //               field.key != undefined &&
  //   //               selectedKeys.includes(field.key as string)
  //   //             ) {
  //   //               field.fValue = (this.selectedElement as any)[field.key];
  //   //             }
  //   //           });
  //   //           this.fieldsTabProperties.forEach((field: FieldInterface) => {
  //   //             field.fValue = '';
  //   //             if (
  //   //               field.key != undefined &&
  //   //               selectedKeys.includes(field.key as string)
  //   //             ) {
  //   //               field.fValue = (this.selectedElement as any)[field.key];
  //   //             }
  //   //             if (
  //   //               field.key != undefined &&
  //   //               field.key == 'key' &&
  //   //               element.action == 'create'
  //   //             ) {
  //   //               field.canEdit = true;
  //   //             } else if (field.key != undefined && field.key == 'key') {
  //   //               field.canEdit = false;
  //   //             }
  //   //             if (
  //   //               field.key != undefined &&
  //   //               (field.key == 'access.view' || field.key == 'access.control')
  //   //             ) {
  //   //               const roles: any = [];
  //   //               this.roleList?.forEach((role: any) => {
  //   //                 roles.push({
  //   //                   key: role['_id'],
  //   //                   label: role['name'],
  //   //                 });
  //   //               });
  //   //               field.valueOptions = roles;
  //   //             }
  //   //           });
  //   //           this.isLoading = false;
  //   //         });

  //   //         this.toggleDisabledTabs(false);
  //   //         console.log('GET SELECTED ELEMent in tab: ', element, this.tabs);
  //   //         // this.fieldsTabProperties[4].fValue =
  //   //         // this.selectedElement?.query?.userQuery;
  //   //         // this.fieldsTabProperties[4].fValue =
  //   //         //   '_id == 1 and fields.desc == True and ( country_id == 001 or phone_sanitized == "" or ( email == "" and lang == "en_IN" ) or type == "contact" )';
  //   //         this.selectTab(3, false);
  //   //       }
  //   //     },
  //   //     (error) => {
  //   //       console.log('error while subscribing', error);
  //   //     }
  //   //   );
  //   this.activeTabIndex = 0;
  //   console.log('routeCHnage ', this.router.url);
  //   this.isListPage = this.router.url.includes('list');
  //   this.commonService.getTableColumnsListener().subscribe((data) => {
  //     console.log('data');
  //     this.sortByFields = data;
  //     this.viewMapTabProperties.forEach((viewTab) => {
  //       if (viewTab.key == 'sortBy') {
  //         viewTab.valueOptions = this.sortByFields;
  //       }
  //     });
  //   });
  //   this.activatedRoute.queryParams.subscribe((params) => {
  //     if (params['collection'] != undefined) {
  //       this.collection = params['collection'];
  //       // this.viewMapKey =
  //       this.commonService.setNavigationKey(params['key']);
  //     }
  //   });

  //   console.log('current route ', this.router.url);
  //   // setTimeout(() => {
  //   this.getTypes();
  //   // }, 5000);
  //   this.router.events.subscribe((val) => {
  //     // see also
  //     if (val instanceof NavigationEnd) {
  //       console.log(
  //         'routeCHnage',
  //         val instanceof NavigationEnd,
  //         this.router.url
  //       );
  //       this.activeTabIndex = 0;
  //       this.isListPage = this.router.url.includes('list');
  //       this.selectTab(this.activeTabIndex, false);

  //       const viewMapTabsVisible = [
  //         !this.isListPage,
  //         true,
  //         this.isListPage,
  //         this.isListPage,
  //         true,
  //       ];
  //       this.viewMapTabProperties.forEach((value, index) => {
  //         value.isVisible = viewMapTabsVisible[index];
  //       });
  //     }
  //   });
  //   this.getCompleteViewMapSubscription = this.commonService
  //     .getCompleteViewMap()
  //     .subscribe((completeViewMap: any) => {
  //       console.log('!! response from read viewMap in ');
  //       console.log('COMPLETE VIEW_MAP', completeViewMap);
  //       this.completeViewMap = completeViewMap;

  //       this.viewMapTabProperties.forEach((field) => {
  //         // if (field.key == 'name') {
  //         //   field.fValue = completeViewMap.name;
  //         // } else if (field.key == 'type') {
  //         field.fValue = completeViewMap[field.key as string];
  //         // }
  //       });
  //     });

  //   this.widgetDroppedSubscription = this.commonService
  //     .getWidgetDropped()
  //     .subscribe((draggedItem: any) => {
  //       // Create a new element for the widget
  //       const widgetElement = document.createElement('div');
  //       widgetElement.classList.add('grid-stack-item');
  //       widgetElement.classList.add('componentsCards');
  //       let contentElement = draggedItem.querySelector('.grid-stack-content');

  //       if (contentElement) {
  //         const contentWrapper = document.createElement('div');
  //         contentWrapper.classList.add('grid-stack-item-content');
  //         contentWrapper.classList.add('fillParent');
  //         widgetElement.appendChild(contentElement.cloneNode(true));
  //       }

  //       // Assign the gridstack attributes to the element
  //       widgetElement.setAttribute('gs-w', '1');
  //       widgetElement.setAttribute('gs-h', '1');
  //       widgetElement.setAttribute('gs-x', this.draggedItem.x);
  //       widgetElement.setAttribute('gs-y', this.draggedItem.y);

  //       const id = draggedItem.id;
  //       // // Create the new div element

  //       if (id == 'components') {
  //         // Append the new div to gridNewFields
  //         // Add the new element to the grid
  //         widgetElement.id = 'components';
  //         this.gridComponents.el.appendChild(widgetElement);
  //         this.gridComponents.makeWidget(widgetElement);
  //       } else if (id == 'newFields') {
  //         // Append the new div to gridNewFields
  //         // Add the new element to the grid
  //         widgetElement.id = 'newFields';
  //         this.gridNewFields.el.appendChild(widgetElement);
  //         this.gridNewFields.makeWidget(widgetElement);
  //       }
  //     });

  //   this.disbaleFieldsBasedonUrl(this.router.url);
  //   this.router.events.subscribe((event) => {
  //     if (event instanceof NavigationEnd) {
  //       console.log('ROUTE CHANGED', event, event.url);
  //       this.changeNavGrid(event.url);
  //       this.disbaleFieldsBasedonUrl(event.url);
  //     }
  //   });

  //   // this.getExistingFields();
  //   // setTimeout(() => {
  //   //}, 5000);
  //   // this.getRoles();
  //   // }, 5000);
  //   // this.ctaListenerSubscription = this.commonService
  //   //   .getSelectListener()
  //   //   .subscribe(
  //   //     (element: { field: FieldInterface; action: string }) => {
  //   //       console.log('GETSELECT LISTENer ', structuredClone(element));
  //   //       if (element != undefined) {
  //   //         if (element.action == 'deselect') {
  //   //           this.selectTab(0, false);
  //   //         } else {
  //   //           console.log('selectedElement ', element);
  //   //           this.selectedElement = element.field;
  //   //           if (this.selectedElement && this.selectedElement['field_id']) {
  //   //             this.selectedElement._id = this.selectedElement['field_id'];
  //   //           }

  //   //           //! OLD INPUT
  //   //           // const input = {
  //   //           //   orgs_id: '00000002',
  //   //           //   departments_id: '00000001',
  //   //           //   users_id: '00000001',
  //   //           //   roles_id: '00000001',
  //   //           //   resource_id: [this.selectedElement._id],
  //   //           //   fields: {
  //   //           //     projection: {},
  //   //           //     fieldViews: [this.selectedElement.fieldviews_id],
  //   //           //   },
  //   //           //   collection: 'fields',
  //   //           // };

  //   //           //! NEW INPUT
  //   //           if (this.selectedElement) {
  //   //             const userCredentials = this.commonService.getUserCredentials();
  //   //             const input = {
  //   //               orgs_id: userCredentials.orgId,
  //   //               // departments_id: '00000001',
  //   //               users_id: userCredentials.userId,
  //   //               roles_id: userCredentials.roleId,
  //   //               // resource_id: [],
  //   //               fields: {
  //   //                 _id: 1,
  //   //                 label: 1,
  //   //                 key: 1,
  //   //                 type: 1,
  //   //                 valueOptions: 1,
  //   //                 'access.control': 1,
  //   //                 'access.view': 1,
  //   //                 'expr.user': 1,
  //   //                 systemField: 1,
  //   //                 help: 1,
  //   //                 'dbConfig.dbType': 1,
  //   //                 'dbConfig.primaryKey': 1,
  //   //                 query: `_id eq '${this.selectedElement._id}'`,
  //   //               },
  //   //               fieldViews: [this.selectedElement.fieldviews_id],
  //   //               collection: 'fields',
  //   //             };
  //   //             console.log('selectedElement ', input);

  //   //             this.isLoading = true;
  //   //             this.backendService.readv4(input).subscribe((data: any) => {
  //   //               console.log('!! Read for selected element', data);
  //   //               let editingFieldView = {
  //   //                 ...flattenObj(data.result.fieldView[0].view),
  //   //                 fieldviews_id: structuredClone(
  //   //                   data.result.fieldView[0]._id
  //   //                 ),
  //   //               };
  //   //               const editingField = flattenObj(data.result.data);
  //   //               editingFieldView = flattenObj(editingFieldView);
  //   //               this.selectedElement = {
  //   //                 ...editingFieldView,
  //   //                 ...editingField,
  //   //                 fieldviews_id: structuredClone(
  //   //                   data.result.fieldView[0]._id
  //   //                 ),
  //   //               };

  //   //               console.log('SELECTEDELEMENT', this.selectedElement);
  //   //               console.log('FIEDLVIEW ', structuredClone(editingFieldView));

  //   //               const selectedKeys = Object.keys(this.selectedElement);
  //   //               console.log('SELECTEDK EYS ', selectedKeys);
  //   //               this.fieldsViewProperties.forEach((field: any) => {
  //   //                 if (
  //   //                   field.key != undefined &&
  //   //                   selectedKeys.includes(field.key as string)
  //   //                 ) {
  //   //                   field.fValue = (this.selectedElement as any)[field.key];
  //   //                 }
  //   //                 if (
  //   //                   field.visibleType &&
  //   //                   !field.visibleType?.includes(this.selectedElement.type)
  //   //                 ) {
  //   //                   console.log(
  //   //                     'HIDE THSI FIELDVIEW ',
  //   //                     field,
  //   //                     this.selectedElement.type
  //   //                   );
  //   //                   field.hidden = true;
  //   //                 }
  //   //               });
  //   //               this.fieldsTabProperties.forEach((field: FieldInterface) => {
  //   //                 field.fValue = '';
  //   //                 if (
  //   //                   field.key != undefined &&
  //   //                   selectedKeys.includes(field.key as string)
  //   //                 ) {
  //   //                   field.fValue = (this.selectedElement as any)[field.key];
  //   //                 }
  //   //                 if (
  //   //                   field.key != undefined &&
  //   //                   (field.key == 'key' ||
  //   //                     field.key == 'primaryKey' ||
  //   //                     field.key == 'dbConfig.dbType') &&
  //   //                   element.action == 'create'
  //   //                 ) {
  //   //                   field.canEdit = true;
  //   //                 } else if (field.key != undefined && field.key == 'key') {
  //   //                   field.canEdit = false;
  //   //                 }
  //   //                 if (
  //   //                   field.visibleType &&
  //   //                   !field.visibleType?.includes(
  //   //                     this.selectedElement.type as number
  //   //                   )
  //   //                 ) {
  //   //                   console.log(
  //   //                     'HIDE THSI FIELDs ',
  //   //                     field,
  //   //                     this.selectedElement.type
  //   //                   );
  //   //                   field.hidden = true;
  //   //                 }
  //   //                 if (
  //   //                   field.key != undefined &&
  //   //                   (field.key == 'access.view' ||
  //   //                     field.key == 'access.control')
  //   //                 ) {
  //   //                   const roles: any = [];
  //   //                   this.roleList?.forEach((role: any) => {
  //   //                     roles.push({
  //   //                       key: role['_id'],
  //   //                       label: role['name'],
  //   //                     });
  //   //                   });
  //   //                   field.valueOptions = roles;
  //   //                 }
  //   //               });
  //   //               this.isLoading = false;
  //   //             });

  //   //             this.toggleDisabledTabs(false);
  //   //             console.log(
  //   //               'GET SELECTED ELEMent in tab: ',
  //   //               element,
  //   //               this.tabs
  //   //             );
  //   //             // this.fieldsTabProperties[4].fValue =
  //   //             // this.selectedElement?.query?.userQuery;
  //   //             // this.fieldsTabProperties[4].fValue =
  //   //             //   '_id == 1 and fields.desc == True and ( country_id == 001 or phone_sanitized == "" or ( email == "" and lang == "en_IN" ) or type == "contact" )';
  //   //             this.selectTab(3, false);
  //   //           }
  //   //         }
  //   //       }
  //   //     },
  //   //     (error) => {
  //   //       console.log('error while subscribing', error);
  //   //     }
  //   //   );

  //   let url = this.router.url;
  //   const match = url.match(/\/([^\/?#]+)/);
  //   if (match && match[1]) {
  //     let view = match[1];

  //     let navbarComponents = ADD_SIDEBAR_PER_VIEW[view];
  //     this.magicNavExistingFieldsQuery = navbarComponents[2];
  //     console.log('THESE ARE THE FILTERED LIST', navbarComponents);

  //     // Map indices to values in the original list
  //     this.componentList = navbarComponents[0].map(
  //       (index: string) => COMPONENT_LIST[parseInt(index, 10)]
  //     );
  //     this.newFieldList = navbarComponents[1].map(
  //       (index: string) => NEW_FIELD_LIST[parseInt(index, 10)]
  //     );

  //     if (navbarComponents.length < 2) {
  //       this.existingFieldList = [];
  //     }
  //   }

  //   this.commonService.getDatainMagicNavbar().subscribe((data: any) => {
  //     console.log('getDatainMagicNavbar ', data);
  //     if (
  //       data &&
  //       data.key &&
  //       data.value &&
  //       !isNotPresent(this.selectedElement)
  //     ) {
  //       (this.selectedElement as any)[data.key] = data.value;
  //     }
  //   });

  //   this.activeTabIndex = 0;
  //   console.log('routeCHnage ', this.router.url);
  //   this.isListPage = this.router.url.includes('list');
  //   this.commonService.getTableColumnsListener().subscribe((data) => {
  //     console.log('data');
  //     this.sortByFields = data;
  //     this.viewMapTabProperties.forEach((viewTab) => {
  //       if (viewTab.key == 'sortBy') {
  //         viewTab.valueOptions = this.sortByFields;
  //       }
  //     });
  //   });
  //   this.activatedRoute.queryParams.subscribe((params) => {
  //     if (params['collection'] != undefined) {
  //       this.collection = params['collection'];
  //       // this.viewMapKey =
  //       this.commonService.setNavigationKey(params['key']);
  //     }
  //   });

  //   console.log('current route ', this.router.url);
  //   // setTimeout(() => {
  //   this.getTypes();
  //   // }, 5000);
  //   this.router.events.subscribe((val) => {
  //     // see also
  //     if (val instanceof NavigationEnd) {
  //       console.log(
  //         'routeCHnage',
  //         val instanceof NavigationEnd,
  //         this.router.url
  //       );
  //       this.activeTabIndex = 0;
  //       this.isListPage = this.router.url.includes('list');
  //       this.selectTab(this.activeTabIndex, false);

  //       const viewMapTabsVisible = [
  //         !this.isListPage,
  //         true,
  //         this.isListPage,
  //         this.isListPage,
  //         true,
  //       ];
  //       this.viewMapTabProperties.forEach((value, index) => {
  //         value.isVisible = viewMapTabsVisible[index];
  //       });
  //     }
  //   });
  //   this.getCompleteViewMapSubscription = this.commonService
  //     .getCompleteViewMap()
  //     .subscribe((completeViewMap: any) => {
  //       console.log('!! response from read viewMap in ');
  //       console.log('COMPLETE VIEW_MAP', completeViewMap);
  //       this.completeViewMap = completeViewMap;

  //       this.viewMapTabProperties.forEach((field) => {
  //         // if (field.key == 'name') {
  //         //   field.fValue = completeViewMap.name;
  //         // } else if (field.key == 'type') {
  //         field.fValue = completeViewMap[field.key as string];
  //         // }
  //       });
  //     });

  //   this.widgetDroppedSubscription = this.commonService
  //     .getWidgetDropped()
  //     .subscribe((draggedItem: any) => {
  //       // Create a new element for the widget
  //       const widgetElement = document.createElement('div');
  //       widgetElement.classList.add('grid-stack-item');
  //       widgetElement.classList.add('componentsCards');
  //       let contentElement = draggedItem.querySelector('.grid-stack-content');

  //       if (contentElement) {
  //         const contentWrapper = document.createElement('div');
  //         contentWrapper.classList.add('grid-stack-item-content');
  //         contentWrapper.classList.add('fillParent');
  //         widgetElement.appendChild(contentElement.cloneNode(true));
  //       }

  //       // Assign the gridstack attributes to the element
  //       widgetElement.setAttribute('gs-w', '1');
  //       widgetElement.setAttribute('gs-h', '1');
  //       widgetElement.setAttribute('gs-x', this.draggedItem.x);
  //       widgetElement.setAttribute('gs-y', this.draggedItem.y);

  //       const id = draggedItem.id;
  //       // // Create the new div element

  //       if (id == 'components') {
  //         // Append the new div to gridNewFields
  //         // Add the new element to the grid
  //         widgetElement.id = 'components';
  //         this.gridComponents.el.appendChild(widgetElement);
  //         this.gridComponents.makeWidget(widgetElement);
  //       } else if (id == 'newFields') {
  //         // Append the new div to gridNewFields
  //         // Add the new element to the grid
  //         widgetElement.id = 'newFields';
  //         this.gridNewFields.el.appendChild(widgetElement);
  //         this.gridNewFields.makeWidget(widgetElement);
  //       }
  //     });

  //   this.disbaleFieldsBasedonUrl(this.router.url);
  //   // this.router.events.subscribe((event) => {
  //   //   if (event instanceof NavigationEnd) {
  //   //     console.log('ROUTE CHANGED', event, event.url);
  //   //     this.changeNavGrid(event.url);
  //   //     this.disbaleFieldsBasedonUrl(event.url);
  //   //   }
  //   // });

  //   setTimeout(() => {
  //     this.getRoles();
  //   }, 3000);
  //   this.getExistingFields();

  //   this.ctaListenerSubscription = this.commonService
  //     .getSelectListener()
  //     .subscribe((element: { field: FieldInterface; action: string }) => {
  //       console.log('GETSELECT LISTENer ', structuredClone(element));

  //       if (element.action == 'deselect') {
  //         this.selectTab(0, false);
  //       } else {
  //         console.log('selectedElement ', element);
  //         this.selectedElement = element.field;
  //         if (this.selectedElement && this.selectedElement['field_id']) {
  //           this.selectedElement._id = this.selectedElement['field_id'];
  //         }

  //         //! OLD INPUT
  //         // const input = {
  //         //   orgs_id: '00000002',
  //         //   departments_id: '00000001',
  //         //   users_id: '00000001',
  //         //   roles_id: '00000001',
  //         //   resource_id: [this.selectedElement._id],
  //         //   fields: {
  //         //     projection: {},
  //         //     fieldViews: [this.selectedElement.fieldviews_id],
  //         //   },
  //         //   fieldViews: [this.selectedElement.fieldviews_id],
  //         //   collection: 'fields',
  //         // };

  //         //! NEW INPUT
  //         if (this.selectedElement) {
  //           const userCredentials = this.commonService.getUserCredentials();
  //           const input = {
  //             orgs_id: userCredentials.orgId,
  //             // departments_id: '00000001',
  //             users_id: userCredentials.userId,
  //             roles_id: userCredentials.roleId,
  //             // resource_id: [],
  //             fields: {
  //               _id: 1,
  //               label: 1,
  //               key: 1,
  //               type: 1,
  //               valueOptions: 1,
  //               'access.control': 1,
  //               'access.view': 1,
  //               'expr.user': 1,
  //               systemField: 1,
  //               'dbConfig.type': 1,
  //               help: 1,
  //               'dbConfig.dbType': 1,
  //               'dbConfig.primaryKey': 1,
  //               query: `_id eq '${this.selectedElement._id}'`,
  //             },
  //             fieldViews: [this.selectedElement.fieldviews_id],
  //             collection: 'fields',
  //           };
  //           console.log('selectedElement ', input);

  //           this.isLoading = true;
  //           this.magicNavLoader = true;
  //           this.backendService.readv4(input).subscribe((data: any) => {
  //             this.magicNavLoader = false;
  //             console.log('!! Read for selected element', data);
  //             let editingFieldView = {
  //               ...flattenObj(data.result.fieldView[0].view),
  //               fieldviews_id: structuredClone(data.result.fieldView[0]._id),
  //             };
  //             const editingField = flattenObj(data.result.data);
  //             // editingFieldView = flattenObj(editingFieldView);
  //             this.selectedElement = {
  //               ...editingFieldView,
  //               ...editingField,
  //               fieldviews_id: structuredClone(data.result.fieldView[0]._id),
  //             };

  //             console.log('SELECTEDELEMENT', this.selectedElement);
  //             console.log('FIEDLVIEW ', structuredClone(editingFieldView));

  //             const selectedKeys = Object.keys(this.selectedElement);
  //             console.log('SELECTEDK EYS ', selectedKeys);
  //             this.fieldsViewProperties.forEach((field: any) => {
  //               if (
  //                 field.key != undefined &&
  //                 selectedKeys.includes(field.key as string)
  //               ) {
  //                 field.fValue = (this.selectedElement as any)[field.key];
  //               }
  //               if (
  //                 field.visibleType &&
  //                 !field.visibleType?.includes(this.selectedElement.type)
  //               ) {
  //                 console.log(
  //                   'HIDE THSI FIELDVIEW ',
  //                   field,
  //                   this.selectedElement.type
  //                 );
  //                 field.hidden = true;
  //               }
  //             });
  //             this.fieldsTabProperties.forEach((field: FieldInterface) => {
  //               field.fValue = '';
  //               if (
  //                 field.key != undefined &&
  //                 selectedKeys.includes(field.key as string)
  //               ) {
  //                 field.fValue = (this.selectedElement as any)[field.key];
  //               }
  //               if (
  //                 field.key != undefined &&
  //                 (field.key == 'key' ||
  //                   field.key == 'primaryKey' ||
  //                   field.key == 'dbConfig.dbType') &&
  //                 element.action == 'create'
  //               ) {
  //                 field.canEdit = true;
  //               } else if (field.key != undefined && field.key == 'key') {
  //                 field.canEdit = false;
  //               }
  //               if (
  //                 field.visibleType &&
  //                 !field.visibleType?.includes(
  //                   this.selectedElement.type as number
  //                 )
  //               ) {
  //                 console.log(
  //                   'HIDE THSI FIELDs ',
  //                   field,
  //                   this.selectedElement.type
  //                 );
  //                 field.hidden = true;
  //               }
  //               if (
  //                 field.key != undefined &&
  //                 (field.key == 'access.view' || field.key == 'access.control')
  //               ) {
  //                 const roles: any = [];
  //                 this.roleList?.forEach((role: any) => {
  //                   roles.push({
  //                     key: role['_id'],
  //                     label: role['name'],
  //                   });
  //                 });
  //                 field.valueOptions = roles;
  //               }
  //             });
  //             this.isLoading = false;
  //           });

  //           this.toggleDisabledTabs(false);
  //           console.log('GET SELECTED ELEMent in tab: ', element, this.tabs);
  //           this.selectTab(3, false);
  //         }
  //       }
  //     });
  // }
  ngOnInit() {
    this.activeTabIndex = 0;
    this.isListPage = this.router.url.includes('list');
    this.commonService.getTableColumnsListener().subscribe((data) => {
      console.log('data');
      this.sortByFields = data;
      this.viewMapTabProperties.forEach((viewTab) => {
        if (viewTab.key == 'sortBy') {
          viewTab.valueOptions = this.sortByFields;
        }
      });
    });
    this.activatedRoute.queryParams.subscribe((params) => {
      if (params['collection'] != undefined) {
        this.collection = params['collection'];
        if (this.router.url.includes('navbar')) {
          this.collection = 'navbars';
        }
        // this.viewMapKey =
        this.commonService.setNavigationKey(params['key']);
      }
    });
    console.log('current route ', this.router.url);
    this.getTypes();
    this.router.events.subscribe((val) => {
      // see also
      if (val instanceof NavigationEnd) {
        this.changeNavGrid(val.url);
        this.disbaleFieldsBasedonUrl(val.url);
        console.log(
          'routeCHnage',
          val instanceof NavigationEnd,
          this.router.url
        );
        this.activeTabIndex = 0;
        this.isListPage = this.router.url.includes('list');
        this.selectTab(this.activeTabIndex, false);

        const viewMapTabsVisible = [
          !this.isListPage,
          true,
          this.isListPage,
          this.isListPage,
          true,
        ];
        this.viewMapTabProperties.forEach((value, index) => {
          value.isVisible = viewMapTabsVisible[index];
        });
      }
    });
    this.getCompleteViewMapSubscription = this.commonService
      .getCompleteViewMap()
      .subscribe((completeViewMap: any) => {
        console.log('!! response from read viewMap in ');
        console.log('COMPLETE VIEW_MAP', completeViewMap);
        this.completeViewMap = completeViewMap;

        this.viewMapTabProperties.forEach((field) => {
          // if (field.key == 'name') {
          //   field.fValue = completeViewMap.name;
          // } else if (field.key == 'type') {
          field.fValue = completeViewMap[field.key as string];
          // }
        });
      });

    this.widgetDroppedSubscription = this.commonService
      .getWidgetDropped()
      .subscribe((draggedItem: any) => {
        // Create a new element for the widget
        const widgetElement = document.createElement('div');
        widgetElement.classList.add('grid-stack-item');
        widgetElement.classList.add('componentsCards');
        let contentElement = draggedItem.querySelector('.grid-stack-content');

        if (contentElement) {
          const contentWrapper = document.createElement('div');
          contentWrapper.classList.add('grid-stack-item-content');
          contentWrapper.classList.add('fillParent');
          widgetElement.appendChild(contentElement.cloneNode(true));
        }
        // Assign the gridstack attributes to the element
        widgetElement.setAttribute('gs-w', '1');
        widgetElement.setAttribute('gs-h', '1');
        widgetElement.setAttribute('gs-x', this.draggedItem.x);
        widgetElement.setAttribute('gs-y', this.draggedItem.y);
        const id = draggedItem.id;
        // // Create the new div element
        if (id == 'components') {
          // Append the new div to gridNewFields
          // Add the new element to the grid
          widgetElement.id = 'components';
          this.gridComponents.el.appendChild(widgetElement);
          this.gridComponents.makeWidget(widgetElement);
        } else if (id == 'newFields') {
          // Append the new div to gridNewFields
          // Add the new element to the grid
          widgetElement.id = 'newFields';
          this.gridNewFields.el.appendChild(widgetElement);
          this.gridNewFields.makeWidget(widgetElement);
        }
      });

    this.disbaleFieldsBasedonUrl(this.router.url);
    let url = this.router.url;
    const match = url.match(/\/([^\/?#]+)/);
    if (match && match[1]) {
      let view = match[1];
      let navbarComponents = ADD_SIDEBAR_PER_VIEW[view];
      this.magicNavExistingFieldsQuery = navbarComponents[2];
      console.log('THESE ARE THE FILTERED LIST', navbarComponents);
      // Map indices to values in the original list
      this.componentList = navbarComponents[0].map(
        (index: string) => COMPONENT_LIST[parseInt(index, 10)]
      );
      this.newFieldList = navbarComponents[1].map(
        (index: string) => NEW_FIELD_LIST[parseInt(index, 10)]
      );
      if (navbarComponents.length < 2) {
        this.existingFieldList = [];
      }
    }
    this.getRoles();
    this.getExistingFields();
    this.ctaListenerSubscription = this.commonService
      .getSelectListener()
      .subscribe(
        (element: { field: FieldInterface; action: string } | any) => {
          console.log('GETSELECT LISTENer ', element);
          if (element.action == 'deselect') {
            this.selectTab(0, false);
          } else {
            console.log('selectedElement ', element);
            this.selectedElement = element.field;
            if (this.selectedElement) {
              if (this.selectedElement['field_id']) {
                this.selectedElement._id = this.selectedElement['field_id'];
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
              const input = {
                orgs_id: '00000002',
                // departments_id: '00000001',
                users_id: '00000001',
                roles_id: '00000001',
                // resource_id: [],
                fields: {
                  _id: 1,
                  label: 1,
                  key: 1,
                  type: 1,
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
              this.backendService.readv4(input).subscribe((data: any) => {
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
                console.log('SELECTEDELEMENT', this.selectedElement);
                console.log('FIEDLVIEW ', structuredClone(editingFieldView));
                const selectedKeys = Object.keys(this.selectedElement);
                console.log('SELECTEDK EYS ', selectedKeys);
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
                      this.selectedElement.type
                    );
                    field.hidden = true;
                  }
                });
                this.fieldsTabProperties.forEach((field: FieldInterface) => {
                  field.fValue = '';
                  if (
                    field.key != undefined &&
                    selectedKeys.includes(field.key as string)
                  ) {
                    field.fValue = (this.selectedElement as any)[field.key];
                  }
                  if (
                    field.key != undefined &&
                    (field.key == 'key' ||
                      field.key == 'primaryKey' ||
                      field.key == 'dbConfig.dbType') &&
                    element.action == 'create'
                  ) {
                    field.canEdit = true;
                  } else if (field.key != undefined && field.key == 'key') {
                    field.canEdit = false;
                  }
                  if (
                    field.visibleType &&
                    !field.visibleType?.includes(
                      this.selectedElement.type as number
                    )
                  ) {
                    console.log(
                      'HIDE THSI FIELDs ',
                      field,
                      this.selectedElement.type
                    );
                    field.hidden = true;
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
                this.isLoading = false;
              });
              this.toggleDisabledTabs(false);
              console.log('GET SELECTED ELEMent in tab: ', element, this.tabs);
              // this.fieldsTabProperties[4].fValue =
              // this.selectedElement?.query?.userQuery;
              // this.fieldsTabProperties[4].fValue =
              //   '_id == 1 and fields.desc == True and ( country_id == 001 or phone_sanitized == "" or ( email == "" and lang == "en_IN" ) or type == "contact" )';
              this.selectTab(3, false);
            }
          }
        },
        (error) => {
          console.log('error while subscribing', error);
        }
      );
  }

  loadNavGrid() {
    console.log(
      'These are grids',
      this.newFieldGrid,
      this.componentGrid,
      this.newFieldList
    );

    let hashmapNewField = this.newFieldList.reduce((acc: any, item: any) => {
      acc[item.id] = item;
      return acc;
    }, {} as { [key: string]: any });

    let hashmapComponents = this.componentList.reduce((acc: any, item: any) => {
      acc[item.id] = item;
      return acc;
    }, {} as { [key: string]: any });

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
          item.style.visibility = 'visible';
        } else {
          item.style.visibility = 'hidden';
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
          item.style.visibility = 'visible';
        } else {
          item.style.visibility = 'hidden';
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
          (index: string) => COMPONENT_LIST[parseInt(index, 10)]
        );
        this.newFieldList = navbarComponents[1].map(
          (index: string) => NEW_FIELD_LIST[parseInt(index, 10)]
        );
        console.log('NEWFIELDLIST', this.newFieldList);

        if (navbarComponents.length < 2) {
          this.existingFieldList = [];
        }
      }
      console.log('NEWFIELDLIST', this.newFieldList);
    }
    console.log('CHNAGING NAV GRID');
    this.getExistingFields();
    this.loadNavGrid();
    // console.log(
    //   'These are grid items updated',
    //   this.gridComponents.getGridItems()
    // );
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
        roleListTable: {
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
        this.roleList = result.result.data.roleListTable;
      },
      (err: any) => {
        console.log('getROLES error: ', err);
      }
    );
  }
  disbaleFieldsBasedonUrl(url: string): void {
    if (url.includes('list')) {
      this.isListPage = true;
      this.componentList.forEach((component: any) => {
        component.disabled = true;
      });
      this.newFieldList.forEach((component: any) => {
        component.disabled = true;
      });
    } else {
      this.isListPage = false;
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
  }

  createDeviceTypeObjects(data: any) {
    const result = data.devicetypes_id.map((item: any, index: any) => ({
      key: item._id,
      label: item.devicetypes_id,
      // deviceTypeId: item._id,
    }));
    return result;
  }

  getExistingFields() {
    //! OLD INPUT
    const userCredentials = this.commonService.getUserCredentials();
    const data = {
      orgs_id: userCredentials.orgId,
      // departments_id: '00000001',
      users_id: userCredentials.userId,
      roles_id: userCredentials.roleId,
      showHidden: true,
      fields: {
        fieldListTable: {
          label: 1,
          key: 1,
          type: 1,
          'dbConfig.source': 1,

          query: `dbConfig.source eq '${this.collection}' and type in  [${this.magicNavExistingFieldsQuery}] `,
        },
      },
      fieldViews: [
        // '00000125',
        // '00000124',
        // '00000123',
        // '00000130',
        // '00000211',
        // '00000212',
      ],
      // },
      collection: 'fields',
    };

    //! NEW INPUT
    // const data = {
    //   orgs_id: '00000002',
    //   departments_id: '00000001',
    //   users_id: '00000001',
    //   roles_id: '00000001',
    //   fields: {
    //     fieldListTable: {
    //       label: 1,
    //       key: 1,
    //       type: 1,
    //       query: [['fieldListTable', 'skip', 0]],
    //     },
    //     query: [[]],
    //   },
    //   fieldViews: ['00000125', '00000124', '00000123', '00000211'],
    //   collection: 'fields',
    // };
    this.isLoading = true;
    this.magicNavLoader = true;
    this.existingFieldList = [];
    this.backendService.readv4(data).subscribe(
      (result: any) => {
        this.magicNavLoader = false;
        result.result.data.fieldListTable?.forEach((field: FieldInterface) => {
          const existingField = {
            ...field,
            icon: TYPE_ENUM_ICON[field.type as number] || 'string',
            action: 'existingField',
            field_id: field['_id'],
            // key: field['_id'],
            // help: VALUE_TYPE_ENUM[field.valueType as number],
          };
          // console.log('PUSHING EXISTING Field ', existingField);

          this.existingFieldList.push(existingField);
        });
        this.isLoading = false;
      },
      (err) => {
        console.log('getExistingFields error: ', err);
      }
    );
  }

  viewNameChange(event: any) {
    this.currentViewMapName = event.target.value;
  }

  saveViewMap() {
    console.log('viewMApTABPRopery ', this.viewMapTabProperties);
    const data: any = {};
    this.viewMapTabProperties.forEach((value: any) => {
      if (value.isVisible) {
        data[value.key] = value.fValue;
      }
    });
    // const viewMapData
    const userCredentials = this.commonService.getUserCredentials();
    const viewMapData = {
      orgs_id: userCredentials.orgId,
      // departments_id: '00000001',
      users_id: userCredentials.userId,
      roles_id: userCredentials.roleId,
      data: data,
      source: 'viewmaps',
      query: [['_id', 'in', [this.completeViewMap._id]]],
    };
    console.log('save clicked in viewMap tab', viewMapData);
    this.backendService.updateAPI(viewMapData).subscribe(
      (result) => {
        console.log('!! response from updateAPI', result);
        this.snackBar.openFromComponent(ToasterComponent, {
          duration: 5000,
          horizontalPosition: 'start',
          verticalPosition: 'bottom',
          data: {
            isSuccess: true,
            title: result.message,
          },
        });
      },
      (error) => {
        console.log('!! error from updateAPI', error);
        this.snackBar.openFromComponent(ToasterComponent, {
          duration: 5000,
          horizontalPosition: 'start',
          verticalPosition: 'bottom',
          data: {
            isError: true,
            title: error.error.message,
          },
        });
      }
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
        fieldviews[key] = JSON.parse((this.selectedElement as any)[key]);
      }
    });
    fieldviews = unflattenObject(fieldviews);

    // fieldviews['1240'].theme = JSON.parse(fieldviews['1240'].theme || {});

    console.log(
      'FIELDVIEWS: ',
      fieldviews,
      structuredClone(fieldviews['1240'].theme),
      typeof fieldviews['1240'].theme
      // fieldviews['1240'].theme.includes(`"\"`)
    );
    // return;
    const userCredentials = this.commonService.getUserCredentials();
    const fieldViewData = {
      orgs_id: userCredentials.orgId,
      // departments_id: '00000001',
      users_id: userCredentials.userId,
      roles_id: userCredentials.roleId,
      data: { view: fieldviews },
      collection: 'fieldviews',
      // "viewMapId": "00000001",
      query: [['_id', 'in', [this.selectedElement.fieldviews_id]]],
    };
    this.backendService.updateAPI(fieldViewData).subscribe(
      (fieldResult: any) => {
        console.log('!! response from updateAPI', fieldResult);
        if (isNotPresent(this.selectedElement.isTable))
          this.commonService.changePage(0);

        this.autoResizeTable(this.selectedElement.fieldviews_id || '');
        // this.notifyMain();
        this.snackBar.openFromComponent(ToasterComponent, {
          duration: 5000,
          horizontalPosition: 'start',
          verticalPosition: 'bottom',
          data: {
            isSuccess: true,
            title: 'Saved Successfully',
          },
        });
      },
      (error: any) => {
        console.log('!! error from updateAPI', error);
      }
    );
  }
  setSelectedElementProperty(value: any, key: any) {
    console.log('value ', key, value);
    (this.selectedElement as any)[key] = value;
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
        buttonIcon: 'delete',
        buttonStyle: {
          'background-color': '#282B2E !important',
          width: '5rem !important',
          height: '2rem !important',
          color: '#F36565',

          position: 'absolute',
          right: '1.5rem',
        },
        type: 'deleteFieldView',
        modalPolicy: this.alertModalPolicy,
      },
    });

    this.deleteFieldViewSubscription = deleteFieldViewAlert
      .afterClosed()
      .subscribe((data: any) => {
        console.log('modal closed...', data);
        if (data == 'deleteFieldView') {
          const userCredentials = this.commonService.getUserCredentials();
          const fieldViewData = {
            orgs_id: userCredentials.orgId,
            // departments_id: '00000001',
            users_id: userCredentials.userId,
            roles_id: userCredentials.roleId,
            collection: 'fieldviews',
            query: [
              ['_id', 'in', [this.selectedElement.fieldviews_id]],
              // more array can be added
            ],
          };

          console.log('Want to delete this', this.selectedElement);
          this.commonService.setWidgetDeleted(this.selectedElement);
          // this.backendService.delete(fieldViewToBeDeleted).subscribe(
          //   (result) => {
          //     console.log('!! response from delete', result);
          //     let removedFieldViewId = false;
          //     this.commonService.changePage(0);
          //     this.snackBar.openFromComponent(ToasterComponent, {
          //       duration: 5000,
          //       horizontalPosition: 'start',
          //       verticalPosition: 'bottom',
          //       data: {
          //         isSuccess: true,
          //         title: 'Deleted Successfully',
          //       },
          //     });
          //     // this.completeViewMap = this.commonService.getCompleteViewMap();
          //     console.log(' this.completeViewMap ', this.completeViewMap);
          //     // this.getViewMap();
          //     if (this.completeViewMap != undefined) {
          //       removedFieldViewId = removeFromViewMap(
          //         this.completeViewMap.view['body'],
          //         this.selectedElement.fieldviews_id
          //       );
          //       if (
          //         this.completeViewMap.view['header'] &&
          //         !removedFieldViewId
          //       ) {
          //         removedFieldViewId = removeFromViewMap(
          //           this.completeViewMap.view['header'],
          //           this.selectedElement.fieldviews_id
          //         );
          //       }
          //       if (
          //         this.completeViewMap.view['footer'] &&
          //         !removedFieldViewId
          //       ) {
          //         removedFieldViewId = removeFromViewMap(
          //           this.completeViewMap.view['footer'],
          //           this.selectedElement.fieldviews_id
          //         );
          //       }
          //     }

          //     if (removedFieldViewId) {
          //       this.commonService.setViewDetails(
          //         this.completeViewMap.view,
          //         this.completeViewMap._id
          //       );

          //       const viewMapToBeUpdated = {
          //         orgs_id: '00000002',
          //         departments_id: '00000001',
          //         users_id: '00000001',
          //         roles_id: '00000001',
          //         data: {
          //           view: this.completeViewMap.view,
          //         },
          //         source: 'viewmaps',
          //         // "viewMapId": "00000001",
          //         query: [['_id', 'in', [this.completeViewMap._id]]],
          //       };
          //       console.log('UPDATED VIEWMAP payload: ', viewMapToBeUpdated);
          //       // update viewMap
          //       this.backendService.updateAPI(viewMapToBeUpdated).subscribe(
          //         (result) => {
          //           console.log('!! response from updateAPI', result);
          //           this.commonService.changePage(0);
          //           // this.notifyMain();
          //           this.snackBar.openFromComponent(ToasterComponent, {
          //             duration: 5000,
          //             horizontalPosition: 'start',
          //             verticalPosition: 'bottom',
          //             data: {
          //               isSuccess: true,
          //               title: result.message,
          //             },
          //           });
          //           this.selectTab(0, false);
          //         },
          //         (error: any) => {
          //           console.log('!! error from updateAPI', error);
          //           this.snackBar.openFromComponent(ToasterComponent, {
          //             duration: 5000,
          //             horizontalPosition: 'start',
          //             verticalPosition: 'bottom',
          //             data: {
          //               isError: true,
          //               title: error.error.message,
          //             },
          //           });
          //         }
          //       );
          //     }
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

  saveField() {
    let fields: any = {};
    this.fieldsTabProperties.forEach((field) => {
      if (field.key != undefined) fields[field.key] = field.fValue;
    });
    if (
      (fields['access.view'] && fields['access.view'].length > 0) ||
      (fields['access.control'] && fields['access.control'].length > 0)
    ) {
      fields['accessControl'] = true;
    } else {
      fields['accessControl'] = false;
    }
    fields = unflattenObject(fields);

    const userCredentials = this.commonService.getUserCredentials();
    const fieldData = {
      orgs_id: userCredentials.orgId,
      // departments_id: '00000001',
      users_id: userCredentials.userId,
      roles_id: userCredentials.roleId,
      data: fields,
      collection: 'fields',
      // "viewMapId": "00000001",
      query: [['_id', 'in', [this.selectedElement._id]]],
    };
    console.log('SAVE FIELD ', this.selectedElement, fields);
    // return;
    this.backendService.updateAPI(fieldData).subscribe(
      (fieldResult: any) => {
        console.log('!! response from updateAPI', fieldResult);
        if (fields.key != this.selectedElement.key) {
          let shouldStop = updateKeyInViewMap(
            this.completeViewMap.view['body'],
            this.selectedElement._id,
            this.selectedElement.fieldviews_id,
            fields.key
          );
          if (!shouldStop) {
            shouldStop = updateKeyInViewMap(
              this.completeViewMap.view['header'],
              this.selectedElement._id,
              this.selectedElement.fieldviews_id,
              fields.key
            );
            if (!shouldStop) {
              shouldStop = updateKeyInViewMap(
                this.completeViewMap.view['footer'],
                this.selectedElement._id,
                this.selectedElement.fieldviews_id,
                fields.key
              );
            }
          }
          const userCredentials = this.commonService.getUserCredentials();
          const viewMapData = {
            orgs_id: userCredentials.orgId,
            departments_id: '00000001',
            users_id: userCredentials.userId,
            roles_id: userCredentials.roleId,
            data: {
              view: this.completeViewMap.view,
            },
            source: 'viewmaps',
            // "viewMapId": "00000001",
            query: [['_id', 'in', [this.completeViewMap._id]]],
          };
          this.backendService.updateAPI(viewMapData).subscribe(
            (result) => {
              console.log('!! response from updateAPI', result);

              this.snackBar.openFromComponent(ToasterComponent, {
                duration: 5000,
                horizontalPosition: 'start',
                verticalPosition: 'bottom',
                data: {
                  isSuccess: true,
                  title: 'Saved Successfully',
                },
              });
              this.fieldsTabProperties[1].canEdit = false;
              this.commonService.changePage(0);
            },
            (error) => {
              console.log('!! error from updateAPI', error);
            }
          );
        } else {
          this.commonService.changePage(0);
        }

        // this.notifyMain();
      },
      (error: any) => {
        console.log('!! error from updateAPI', error);
      }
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
        buttonIcon: 'delete',
        buttonStyle: {
          'background-color': '#282B2E !important',
          width: '5rem !important',
          height: '2rem !important',
          color: '#F36565',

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

          // delete fieldviews
          this.backendService.delete(fieldViewToBeDeleted).subscribe(
            (result) => {
              console.log('!! response from delete', result);
              this.activeTabIndex = 0;
              this.selectTab(this.activeTabIndex, false);
              this.commonService.changePage(0);
              let removedFieldViewId = false;
              this.snackBar.openFromComponent(ToasterComponent, {
                duration: 5000,
                horizontalPosition: 'start',
                verticalPosition: 'bottom',
                data: {
                  isSuccess: true,
                  title: 'Deleted Successfully',
                },
              });
            },
            (error: any) => {
              console.log('!! error from delete', error);
              this.snackBar.openFromComponent(ToasterComponent, {
                duration: 5000,
                horizontalPosition: 'start',
                verticalPosition: 'bottom',
                data: {
                  isError: true,
                  title: error.error.message,
                },
              });
            }
          );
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
        components
      );
      console.log('These are gridstack', this.gridComponents);

      this.gridComponents.column(12);

      this.componentGrid = this.gridComponents.getGridItems();
      this.gridComponents.on(
        'dragstart',
        (event: Event, el: GridItemHTMLElement) => {
          let node: GridStackNode = el.gridstackNode || {};
          this.draggedItem = {
            x: structuredClone(node.x),
            y: structuredClone(node.y),
            w: node.w,
            h: node.h,
          };
          console.log('This is the dragged item', this.draggedItem);

          if (this.router.url.includes('list?')) {
            node.w = 1;
          }
          if (this.router.url.includes('detail?')) {
            node.w = 1;
          }
          if (this.router.url.includes('navbar?')) {
            console.log('I am inside if of navbar');
            node.h = 1;
          }

          this.commonService.setWidgetDragStart(event, el);
        }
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
        }
      );
    }

    if (newFields) {
      if (this.gridNewFields) {
        this.gridNewFields.destroy();
      }

      this.gridNewFields = GridStack.init(this.rowOptionsNewFields, newFields);

      this.gridNewFields.opts.disableResize = true;
      this.gridNewFields.resizable('.grid-stack-item', false);

      this.gridNewFields.column(12);

      this.newFieldGrid = this.gridNewFields.getGridItems();
      let gridItems = this.gridNewFields.getGridItems();
      gridItems.forEach((item: GridItemHTMLElement) => {
        console.log('These are the options', item);
        this.gridNewFields.update(item, { noResize: true });
      });
      this.gridNewFields.on(
        'dragstart',
        (event: Event, el: GridItemHTMLElement) => {
          console.log('navbar drag start', event, el);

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

            node.h = 3;
          }

          this.commonService.setWidgetDragStart(event, el);
        }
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
        }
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
    // if (this.ctaListenerSubscription)
    //   this.ctaListenerSubscription.unsubscribe();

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
  }
}
