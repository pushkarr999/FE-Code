import {
  AfterViewInit,
  Component,
  ElementRef,
  Input,
  OnDestroy,
  Renderer2,
  ViewChild,
} from '@angular/core';
import {
  GridItemHTMLElement,
  GridStack,
  GridStackNode,
  GridStackOptions,
} from 'gridstack';
import {
  Subscription,
  filter,
  debounceTime,
  EMPTY,
  interval,
  switchMap,
} from 'rxjs';
import { CommonService } from 'src/app/core/commonServices/common.service';
import {
  ALLOWED_PLACEHOLDER,
  VAL_REPRESENTATION,
  REV_VAL_REPRESENTATION,
  REV_TYPE_ENUM,
  PREVIEW_FIELDS,
} from 'src/app/utilities/constants/constants';
import FieldInterface from 'src/app/utilities/interfaces/field.interface';
import { BackendService } from 'src/app/core/commonServices/backend.service';
import {
  findObjectByKey,
  findObjectWithValRepresentation,
  getNewValuesForDifferingKeys,
  hasMatchingKeyGroup,
  insertOptionsAndDataIntoWidget,
  isNotPresent,
  isPresent,
  makeGridsterPolicy,
  mergeOldandNewValue,
  showAPIStatus,
} from 'src/app/utilities/helpers';
import { MatSnackBar } from '@angular/material/snack-bar';
import { ToasterComponent } from '../toaster/toaster.component';
import { SocketService } from 'src/app/core/realTimeService/socketService';
import { saveAs } from 'file-saver';
import { SelectControlValueAccessor } from '@angular/forms';
import { DeleteFilterModalComponent } from '../deleteFilterModal/delete-filter-modal.component';
import { MatDialog } from '@angular/material/dialog';

@Component({
  selector: 'app-widget-renderer',
  templateUrl: './widget-renderer.component.html',
  styleUrls: ['./widget-renderer.component.scss'],
})
export class WidgetRendererComponent implements AfterViewInit, OnDestroy {
  apiCalled: boolean = false;
  // isInitializing!: boolean;
  hoverEnd(event: MouseEvent) {
    if (event.currentTarget === event.target) {
      console.log('Hover detectedd', event);
      this.hoverOnCurrentCard = false;
    }
  }
  hoverTrigger(event: MouseEvent) {
    if (event.currentTarget === event.target) {
      console.log('Hover detectedd', event);
      this.hoverOnCurrentCard = true;
    }
  }
  @Input() element: any;
  @Input() viewMapId: string = '';
  @Input() policy: any;
  @Input() canvasId: any;
  @Input() isMagicModal = false;
  @ViewChild('rendererBody', { static: true }) widgetElement!: ElementRef;
  @Input() isPreview: boolean = false;
  private observer!: IntersectionObserver;
  isLoading: boolean = true;
  isError: boolean = true;
  hoverOnCurrentCard: boolean = false;
  editMode!: boolean;
  readWidgetCalled: boolean = false;
  isImageWidget = false;
  ctaListener!: Subscription;
  previewWidgetListener!: Subscription;
  periodicReadSubscription!: Subscription;

  VAL_REPRESENTATION = VAL_REPRESENTATION;
  REV_VAL_REPRESENTATION = REV_VAL_REPRESENTATION;
  gridHeader!: GridStack;
  widgetData!: any;
  gridBody!: GridStack;
  magicModeEnabled: boolean = true;
  widgetId: string = '';
  addWidgetListener!: Subscription;
  widgetDataSubscription!: Subscription;
  gridInitialized!: boolean;
  headerOptions!: GridStackOptions;
  bodyOptions!: GridStackOptions;
  dynamicallyAddedStyle!: any;
  @Input() widgetInformation!: any;
  listeningGridEvents!: boolean;
  showIcon: boolean = true;
  isCard: boolean = false;
  isUiBuilder: boolean = false;

  cardElement!: FieldInterface;
  cardsLayout!: any;
  socketDataListener!: Subscription;
  roomId!: string;
  socketConnected: any;
  parameterFields: any;
  activePageNumber = 1;
  pageListenerSubscription!: Subscription;

  periodicTimeout!: ReturnType<typeof setTimeout>;
  nameElement: any = {
    '1240': {
      valRepresentation: 0,
      visibility: 3,
      layout: {
        x: 0,
        y: 0,
        rows: 1,
        cols: 4,
      },
      theme: {
        'padding-inline-start': '1rem',
        'font-weight': '500',
        'font-family': 'Poppins',
        color: '#212529 !important',
      },
      isVisible: true,
      name: 'Name',
      visible: {
        isVisible: true,
        condition: {
          dependentField: [],
          expr: '',
        },
      },
      placeHolder: 'Label',
      fValue: 'Card Test',
      fType: 3,
      key: 'name',
      _id: '00056905',
      fieldviews_id: '00076640',
      parentGridKey: 'widgetHeader',
      tempfValue: 'Card Test',
      edit: {
        isEditable: true,
        condition: {
          dependentField: [],
          expr: '',
        },
      },
      access_view: true,
      access_control: true,
      accessControl: false,
      relation: {
        expr: null,
        source: '',
        localKey: '',
        queryKey: '',
        projectionKey: '',
      },
    },
    key: 'name',
    fieldviews_id: '00076640',
    _id: '00056905',
    name: 'Name',
    valueType: 3,
    valueOptions: [{}],
    create: {
      canStore: true,
      condition: {
        dependentField: [],
        expr: '',
      },
    },
    edit: {
      isEditable: true,
      condition: {
        dependentField: [],
        expr: '',
      },
    },
    visible: {
      isVisible: true,
      condition: {
        dependentField: [],
        expr: '',
      },
    },
    updt: {
      updateSource: 1,
      sendToDevice: true,
      conditionalSend: [],
      condition: {
        dependentField: [],
        expr: '',
      },
    },
    onDelete: {
      dType: 4,
      type: 0,
      value: null,
    },
    parsing: {
      ui2db: {
        dependentField: [],
        parsing: '',
      },
      db2ui: {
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
    expr: {
      user: '',
      sys: '',
      default: '',
    },
    validation: [],
    realTimeUpdate: false,
    read: {
      getSource: 0,
      condition: {
        dependentField: [],
        expr: '',
      },
    },
    fType: 3,
    copyValue: true,
    help: '',
    typeId: [
      '00000000',
      '00000022',
      '00000024',
      '00000076',
      '00000077',
      '00000084',
      '00000087',
      '00000088',
      '00000089',
      '00000090',
      '00000091',
    ],
    relation: {
      expr: null,
      source: '',
      localKey: '',
      queryKey: '',
      projectionKey: '',
    },
    dbConfig: {
      collectionType: false,
      dbType: 0,
      source: 'widgets',
      idex: false,
      primaryKey: '_id',
    },
    orgs_id: ['00000039'],
    groups: [],
    groups_id: [],
    group: [],
    systemField: false,
    placeHolder: 'Label',
    logChanges: false,
    createdAt: 1740468564,
    createdBy: '00000088',
    updatedAt: 1745398283,
    updatedBy: '00000048',
    state: 0,
    accessControl: false,
    access: {
      view: [],
      control: [],
      crt: [],
      updt: [],
      dlt: [],
    },
    parentId: [],
    value: null,
    isDefault: false,
    defv: {
      isDefault: true,
      value: 0,
      condition: {
        dependentField: [],
        expr: "function getRandomFieldKey(data) {\n  return 'Default Label'  \n}",
      },
    },
    reqv: {
      isRequired: false,
      condition: {
        dependentField: [],
        expr: '',
      },
    },
    chkv: {
      isValueCheck: false,
      condition: {
        dependentField: [],
        expr: '',
      },
    },
    unqv: {
      isUnique: false,
      condition: {
        dependentField: [],
        expr: '',
      },
    },
    childOf: [],
    __v: 0,
    parentGridKey: 'widgetHeader',
    access_view: true,
    access_control: true,
    tempfValue: 'Card Test',
    fValue: 'Card Test',
  };
  kebabMenuElement: any = {
    '1240': {
      layout: {
        x: 11,
        y: 0,
        rows: 1,
        cols: 1,
      },
      theme: {
        width: '100%',
        height: '24px',
        position: 'relative',
        right: '0',
      },
      visible: {
        isVisible: true,
        condition: {
          dependentField: [],
          expr: '',
        },
      },
      valRepresentation: 7,
      fValue: 'kebab',
      isVisible: true,
      name: 'Kebab Menu',
      childs: {
        '00070033': {
          '1240': {
            theme: {
              color: 'var(--body-regular)',
              display: 'flex',
              'justify-items': 'flex-start',
            },
            layout: {
              x: 1,
              y: 0,
              rows: 2,
              cols: 1,
            },
            visible: {
              isVisible: true,
              condition: {
                dependentField: [],
                expr: '',
              },
            },
            valRepresentation: 2,
            fIcon: '',
            isVisible: true,
            name: 'Remove',
            cta: {
              click: {
                type: 0,
                detail: {
                  url: 'removeWidget',
                },
              },
            },
            fType: 0,
            key: 'widgetRemove',
            _id: '00070033',
            fieldviews_id: '00076733',
            parent: 'Kebab Menu',
            parentGridKey: '00070032',
            edit: {
              isEditable: true,
              condition: {
                dependentField: [],
                expr: '',
              },
            },
            access_view: true,
            access_control: true,
            accessControl: false,
            relation: {
              expr: null,
              source: null,
              localKey: '',
              queryKey: null,
              projectionKey: null,
              rfType: null,
            },
          },
          key: 'widgetRemove',
          fieldviews_id: '00076733',
          cta: {
            click: {
              type: 0,
              detail: {
                url: 'removeWidget',
              },
            },
          },
          _id: '00070033',
          name: 'Remove',
          valueType: 0,
          valueOptions: [],
          create: {
            canStore: false,
            condition: {
              dependentField: [],
              expr: '',
            },
          },
          edit: {
            isEditable: true,
            condition: {
              dependentField: [],
              expr: '',
            },
          },
          visible: {
            isVisible: true,
            condition: {
              dependentField: [],
              expr: '',
            },
          },
          updt: {
            updateSource: 1,
            sendToDevice: false,
            conditionalSend: [],
            condition: {
              dependentField: [],
              expr: '',
            },
          },
          onDelete: {
            dType: 4,
            type: 0,
          },
          parsing: {
            ui2db: {
              dependentField: [],
              parsing: null,
            },
            db2ui: {
              dependentField: [],
              parsing: null,
            },
            device2db: {
              dependentField: [],
              parsing: null,
            },
            db2device: {
              dependentField: [],
              parsing: null,
            },
          },
          expr: {
            user: '',
            sys: '',
            default: '',
          },
          validation: [],
          realTimeUpdate: false,
          read: {
            getSource: 0,
            condition: {
              dependentField: [],
              expr: '',
            },
          },
          fType: 0,
          copyValue: true,
          help: '',
          typeId: [
            '00000076',
            '00000077',
            '00000084',
            '00000087',
            '00000088',
            '00000089',
            '00000090',
            '00000091',
          ],
          relation: {
            expr: null,
            source: null,
            localKey: '',
            queryKey: null,
            projectionKey: null,
            rfType: null,
          },
          dbConfig: {
            collectionType: false,
            dbType: 0,
            source: 'widgets',
            idex: false,
            primaryKey: '_id',
          },
          orgs_id: ['00000039'],
          groups: [],
          groups_id: [],
          group: [],
          systemField: false,
          placeHolder: null,
          logChanges: false,
          createdAt: 1743270090,
          createdBy: '00000105',
          updatedAt: 1745398283,
          updatedBy: '00000048',
          state: 0,
          accessControl: false,
          access: {
            view: [],
            control: [],
            crt: [],
            updt: [],
            dlt: [],
          },
          parentId: [],
          value: null,
          isDefault: false,
          unit: {
            value: null,
            autoScalling: false,
            resolution: null,
            condition: {
              dependentField: [],
              expr: '',
            },
          },
          defv: {
            isDefault: false,
            condition: {
              dependentField: [],
              expr: '',
            },
          },
          reqv: {
            isRequired: false,
            condition: {
              dependentField: [],
              expr: '',
            },
          },
          chkv: {
            isValueCheck: false,
            condition: {
              dependentField: [],
              expr: '',
            },
          },
          unqv: {
            isUnique: false,
            condition: {
              dependentField: [],
              expr: '',
            },
          },
          childOf: [],
          params: {},
          ovride: {
            props: [],
          },
          __v: 0,
          parent: 'Kebab Menu',
          parentGridKey: '00070032',
          access_view: true,
          access_control: true,
        },
        '00070034': {
          '1240': {
            theme: {
              color: 'var(--body-regular)',
              display: 'flex',
              'justify-items': 'flex-start',
            },
            layout: {
              x: 1,
              y: 1,
              rows: 2,
              cols: 1,
            },
            visible: {
              isVisible: true,
              condition: {
                dependentField: [],
                expr: '',
              },
            },
            valRepresentation: 2,
            fIcon: '',
            isVisible: true,
            name: 'Detail',
            cta: {
              click: {
                type: 1,
                detail: {
                  url: '',
                  view: 'detail',
                  data: {
                    params: {
                      resourceId: '',
                      collection: {
                        key: 'widgets',
                        _id: '00056390',
                      },
                    },
                  },
                },
              },
            },
            fType: 106,
            key: 'widgetDetail',
            _id: '00070034',
            fieldviews_id: '00076734',
            parent: 'Kebab Menu',
            parentGridKey: '00070032',
            edit: {
              isEditable: true,
              condition: {
                dependentField: [],
                expr: '',
              },
            },
            access_view: true,
            access_control: true,
            accessControl: false,
            relation: {
              expr: null,
              source: null,
              localKey: '',
              queryKey: null,
              projectionKey: null,
              rfType: null,
            },
          },
          key: 'widgetDetail',
          fieldviews_id: '00076734',
          cta: {
            click: {
              type: 1,
              detail: {
                url: '',
                view: 'detail',
                data: {
                  params: {
                    resourceId: '',
                    collection: {
                      key: 'widgets',
                      _id: '00056390',
                    },
                  },
                },
              },
            },
          },
          _id: '00070034',
          name: 'Detail',
          valueType: 0,
          valueOptions: [],
          create: {
            canStore: false,
            condition: {
              dependentField: [],
              expr: '',
            },
          },
          edit: {
            isEditable: true,
            condition: {
              dependentField: [],
              expr: '',
            },
          },
          visible: {
            isVisible: true,
            condition: {
              dependentField: [],
              expr: '',
            },
          },
          updt: {
            updateSource: 1,
            sendToDevice: false,
            conditionalSend: [],
            condition: {
              dependentField: [],
              expr: '',
            },
          },
          onDelete: {
            dType: 4,
            type: 0,
          },
          parsing: {
            ui2db: {
              dependentField: [],
              parsing: null,
            },
            db2ui: {
              dependentField: [],
              parsing: null,
            },
            device2db: {
              dependentField: [],
              parsing: null,
            },
            db2device: {
              dependentField: [],
              parsing: null,
            },
          },
          expr: {
            user: '',
            sys: '',
            default: '',
          },
          validation: [],
          realTimeUpdate: false,
          read: {
            getSource: 0,
            condition: {
              dependentField: [],
              expr: '',
            },
          },
          fType: 106,
          copyValue: true,
          help: '',
          typeId: [
            '00000076',
            '00000077',
            '00000084',
            '00000087',
            '00000088',
            '00000089',
            '00000090',
            '00000091',
          ],
          relation: {
            expr: null,
            source: null,
            localKey: '',
            queryKey: null,
            projectionKey: null,
            rfType: null,
          },
          dbConfig: {
            collectionType: false,
            source: 'widgets',
            idex: false,
            primaryKey: '_id',
          },
          orgs_id: ['00000039'],
          groups: [],
          groups_id: [],
          group: [],
          systemField: false,
          placeHolder: null,
          logChanges: false,
          createdAt: 1743270090,
          createdBy: '00000105',
          updatedAt: 1745398283,
          updatedBy: '00000048',
          state: 0,
          accessControl: false,
          access: {
            view: [],
            control: [],
            crt: [],
            updt: [],
            dlt: [],
          },
          parentId: [],
          value: null,
          isDefault: false,
          unit: {
            value: null,
            autoScalling: false,
            resolution: null,
            condition: {
              dependentField: [],
              expr: '',
            },
          },
          defv: {
            isDefault: false,
            condition: {
              dependentField: [],
              expr: '',
            },
          },
          reqv: {
            isRequired: false,
            condition: {
              dependentField: [],
              expr: '',
            },
          },
          chkv: {
            isValueCheck: false,
            condition: {
              dependentField: [],
              expr: '',
            },
          },
          unqv: {
            isUnique: false,
            condition: {
              dependentField: [],
              expr: '',
            },
          },
          childOf: [],
          params: {},
          ovride: {
            props: [],
          },
          __v: 0,
          parent: 'Kebab Menu',
          parentGridKey: '00070032',
          access_view: true,
          access_control: true,
        },
      },
      fType: 107,
      key: 'widgetKebab',
      _id: '00070032',
      fieldviews_id: '00076732',
      parentGridKey: 'widgetHeader',
      edit: {
        isEditable: true,
        condition: {
          dependentField: [],
          expr: '',
        },
      },
      access_view: true,
      access_control: true,
      accessControl: false,
      relation: {
        expr: null,
        source: null,
        localKey: '',
        queryKey: null,
        projectionKey: null,
        rfType: null,
      },
    },
    key: 'widgetKebab',
    fieldviews_id: '00076732',
    childs: {
      '00070033': {
        '1240': {
          theme: {
            color: 'var(--body-regular)',
            display: 'flex',
            'justify-items': 'flex-start',
          },
          layout: {
            x: 1,
            y: 0,
            rows: 2,
            cols: 1,
          },
          visible: {
            isVisible: true,
            condition: {
              dependentField: [],
              expr: '',
            },
          },
          valRepresentation: 2,
          fIcon: '',
          isVisible: true,
          name: 'Remove',
          cta: {
            click: {
              type: 0,
              detail: {
                url: 'removeWidget',
              },
            },
          },
          fType: 0,
          key: 'widgetRemove',
          _id: '00070033',
          fieldviews_id: '00076733',
          parent: 'Kebab Menu',
          parentGridKey: '00070032',
          edit: {
            isEditable: true,
            condition: {
              dependentField: [],
              expr: '',
            },
          },
          access_view: true,
          access_control: true,
          accessControl: false,
          relation: {
            expr: null,
            source: null,
            localKey: '',
            queryKey: null,
            projectionKey: null,
            rfType: null,
          },
        },
        key: 'widgetRemove',
        fieldviews_id: '00076733',
        cta: {
          click: {
            type: 0,
            detail: {
              url: 'removeWidget',
            },
          },
        },
        _id: '00070033',
        name: 'Remove',
        valueType: 0,
        valueOptions: [],
        create: {
          canStore: false,
          condition: {
            dependentField: [],
            expr: '',
          },
        },
        edit: {
          isEditable: true,
          condition: {
            dependentField: [],
            expr: '',
          },
        },
        visible: {
          isVisible: true,
          condition: {
            dependentField: [],
            expr: '',
          },
        },
        updt: {
          updateSource: 1,
          sendToDevice: false,
          conditionalSend: [],
          condition: {
            dependentField: [],
            expr: '',
          },
        },
        onDelete: {
          dType: 4,
          type: 0,
        },
        parsing: {
          ui2db: {
            dependentField: [],
            parsing: null,
          },
          db2ui: {
            dependentField: [],
            parsing: null,
          },
          device2db: {
            dependentField: [],
            parsing: null,
          },
          db2device: {
            dependentField: [],
            parsing: null,
          },
        },
        expr: {
          user: '',
          sys: '',
          default: '',
        },
        validation: [],
        realTimeUpdate: false,
        read: {
          getSource: 0,
          condition: {
            dependentField: [],
            expr: '',
          },
        },
        fType: 0,
        copyValue: true,
        help: '',
        typeId: [
          '00000076',
          '00000077',
          '00000084',
          '00000087',
          '00000088',
          '00000089',
          '00000090',
          '00000091',
        ],
        relation: {
          expr: null,
          source: null,
          localKey: '',
          queryKey: null,
          projectionKey: null,
          rfType: null,
        },
        dbConfig: {
          collectionType: false,
          dbType: 0,
          source: 'widgets',
          idex: false,
          primaryKey: '_id',
        },
        orgs_id: ['00000039'],
        groups: [],
        groups_id: [],
        group: [],
        systemField: false,
        placeHolder: null,
        logChanges: false,
        createdAt: 1743270090,
        createdBy: '00000105',
        updatedAt: 1745398283,
        updatedBy: '00000048',
        state: 0,
        accessControl: false,
        access: {
          view: [],
          control: [],
          crt: [],
          updt: [],
          dlt: [],
        },
        parentId: [],
        value: null,
        isDefault: false,
        unit: {
          value: null,
          autoScalling: false,
          resolution: null,
          condition: {
            dependentField: [],
            expr: '',
          },
        },
        defv: {
          isDefault: false,
          condition: {
            dependentField: [],
            expr: '',
          },
        },
        reqv: {
          isRequired: false,
          condition: {
            dependentField: [],
            expr: '',
          },
        },
        chkv: {
          isValueCheck: false,
          condition: {
            dependentField: [],
            expr: '',
          },
        },
        unqv: {
          isUnique: false,
          condition: {
            dependentField: [],
            expr: '',
          },
        },
        childOf: [],
        params: {},
        ovride: {
          props: [],
        },
        __v: 0,
        parent: 'Kebab Menu',
        parentGridKey: '00070032',
        access_view: true,
        access_control: true,
      },
      '00070034': {
        '1240': {
          theme: {
            color: 'var(--body-regular)',
            display: 'flex',
            'justify-items': 'flex-start',
          },
          layout: {
            x: 1,
            y: 1,
            rows: 2,
            cols: 1,
          },
          visible: {
            isVisible: true,
            condition: {
              dependentField: [],
              expr: '',
            },
          },
          valRepresentation: 2,
          fIcon: '',
          isVisible: true,
          name: 'Detail',
          cta: {
            click: {
              type: 1,
              detail: {
                url: '',
                view: 'detail',
                data: {
                  params: {
                    resourceId: '',
                    collection: {
                      key: 'widgets',
                      _id: '00056390',
                    },
                  },
                },
              },
            },
          },
          fType: 106,
          key: 'widgetDetail',
          _id: '00070034',
          fieldviews_id: '00076734',
          parent: 'Kebab Menu',
          parentGridKey: '00070032',
          edit: {
            isEditable: true,
            condition: {
              dependentField: [],
              expr: '',
            },
          },
          access_view: true,
          access_control: true,
          accessControl: false,
          relation: {
            expr: null,
            source: null,
            localKey: '',
            queryKey: null,
            projectionKey: null,
            rfType: null,
          },
        },
        key: 'widgetDetail',
        fieldviews_id: '00076734',
        cta: {
          click: {
            type: 1,
            detail: {
              url: '',
              view: 'detail',
              data: {
                params: {
                  resourceId: '',
                  collection: {
                    key: 'widgets',
                    _id: '00056390',
                  },
                },
              },
            },
          },
        },
        _id: '00070034',
        name: 'Detail',
        valueType: 0,
        valueOptions: [],
        create: {
          canStore: false,
          condition: {
            dependentField: [],
            expr: '',
          },
        },
        edit: {
          isEditable: true,
          condition: {
            dependentField: [],
            expr: '',
          },
        },
        visible: {
          isVisible: true,
          condition: {
            dependentField: [],
            expr: '',
          },
        },
        updt: {
          updateSource: 1,
          sendToDevice: false,
          conditionalSend: [],
          condition: {
            dependentField: [],
            expr: '',
          },
        },
        onDelete: {
          dType: 4,
          type: 0,
        },
        parsing: {
          ui2db: {
            dependentField: [],
            parsing: null,
          },
          db2ui: {
            dependentField: [],
            parsing: null,
          },
          device2db: {
            dependentField: [],
            parsing: null,
          },
          db2device: {
            dependentField: [],
            parsing: null,
          },
        },
        expr: {
          user: '',
          sys: '',
          default: '',
        },
        validation: [],
        realTimeUpdate: false,
        read: {
          getSource: 0,
          condition: {
            dependentField: [],
            expr: '',
          },
        },
        fType: 106,
        copyValue: true,
        help: '',
        typeId: [
          '00000076',
          '00000077',
          '00000084',
          '00000087',
          '00000088',
          '00000089',
          '00000090',
          '00000091',
        ],
        relation: {
          expr: null,
          source: null,
          localKey: '',
          queryKey: null,
          projectionKey: null,
          rfType: null,
        },
        dbConfig: {
          collectionType: false,
          source: 'widgets',
          idex: false,
          primaryKey: '_id',
        },
        orgs_id: ['00000039'],
        groups: [],
        groups_id: [],
        group: [],
        systemField: false,
        placeHolder: null,
        logChanges: false,
        createdAt: 1743270090,
        createdBy: '00000105',
        updatedAt: 1745398283,
        updatedBy: '00000048',
        state: 0,
        accessControl: false,
        access: {
          view: [],
          control: [],
          crt: [],
          updt: [],
          dlt: [],
        },
        parentId: [],
        value: null,
        isDefault: false,
        unit: {
          value: null,
          autoScalling: false,
          resolution: null,
          condition: {
            dependentField: [],
            expr: '',
          },
        },
        defv: {
          isDefault: false,
          condition: {
            dependentField: [],
            expr: '',
          },
        },
        reqv: {
          isRequired: false,
          condition: {
            dependentField: [],
            expr: '',
          },
        },
        chkv: {
          isValueCheck: false,
          condition: {
            dependentField: [],
            expr: '',
          },
        },
        unqv: {
          isUnique: false,
          condition: {
            dependentField: [],
            expr: '',
          },
        },
        childOf: [],
        params: {},
        ovride: {
          props: [],
        },
        __v: 0,
        parent: 'Kebab Menu',
        parentGridKey: '00070032',
        access_view: true,
        access_control: true,
      },
    },
    _id: '00070032',
    name: 'Kebab Menu',
    valueType: 0,
    valueOptions: [],
    create: {
      canStore: true,
      condition: {
        dependentField: [],
        expr: '',
      },
    },
    edit: {
      isEditable: true,
      condition: {
        dependentField: [],
        expr: '',
      },
    },
    visible: {
      isVisible: true,
      condition: {
        dependentField: [],
        expr: '',
      },
    },
    updt: {
      updateSource: 1,
      sendToDevice: false,
      conditionalSend: [],
      condition: {
        dependentField: [],
        expr: '',
      },
    },
    onDelete: {
      dType: 4,
      type: 0,
    },
    parsing: {
      ui2db: {
        dependentField: [],
        parsing: null,
      },
      db2ui: {
        dependentField: [],
        parsing: null,
      },
      device2db: {
        dependentField: [],
        parsing: null,
      },
      db2device: {
        dependentField: [],
        parsing: null,
      },
    },
    expr: {
      user: '',
      sys: '',
      default: '',
    },
    validation: [],
    realTimeUpdate: false,
    read: {
      getSource: 0,
      condition: {
        dependentField: [],
        expr: '',
      },
    },
    fType: 107,
    copyValue: true,
    help: '',
    typeId: [
      '00000076',
      '00000077',
      '00000084',
      '00000087',
      '00000088',
      '00000089',
      '00000090',
      '00000091',
    ],
    relation: {
      expr: null,
      source: null,
      localKey: '',
      queryKey: null,
      projectionKey: null,
      rfType: null,
    },
    dbConfig: {
      collectionType: false,
      dbType: 0,
      source: 'widgets',
      idex: false,
      primaryKey: '_id',
    },
    orgs_id: ['00000039'],
    groups: [],
    groups_id: [],
    group: [],
    systemField: false,
    placeHolder: null,
    logChanges: false,
    createdAt: 1743270089,
    createdBy: '00000105',
    updatedAt: 1745398283,
    updatedBy: '00000048',
    state: 0,
    accessControl: false,
    access: {
      view: [],
      control: [],
      crt: [],
      updt: [],
      dlt: [],
    },
    parentId: [],
    value: null,
    isDefault: false,
    unit: {
      value: null,
      autoScalling: false,
      resolution: null,
      condition: {
        dependentField: [],
        expr: '',
      },
    },
    defv: {
      isDefault: false,
      condition: {
        dependentField: [],
        expr: '',
      },
    },
    reqv: {
      isRequired: false,
      condition: {
        dependentField: [],
        expr: '',
      },
    },
    chkv: {
      isValueCheck: false,
      condition: {
        dependentField: [],
        expr: '',
      },
    },
    unqv: {
      isUnique: false,
      condition: {
        dependentField: [],
        expr: '',
      },
    },
    childOf: [],
    params: {},
    ovride: {
      props: [],
    },
    __v: 0,
    parentGridKey: 'widgetHeader',
    access_view: true,
    access_control: true,
  };
  // dynamicLayout: any[] = [
  //   [
  //     {
  //       x: 0,
  //       y: 0,
  //       w: 12,
  //       h: 5,
  //     },
  //     {
  //       x: 12,
  //       y: 0,
  //       w: 5,
  //       h: 5,
  //     },
  //   ],
  //   [
  //     {
  //       x: 0,
  //       y: 0,
  //       w: 12,
  //       h: 2,
  //     },
  //     {
  //       x: 0,
  //       y: 2,
  //       w: 12,
  //       h: 2,
  //     },
  //   ],
  // ];
  // dynamicLayoutIndex: number = 1;
  constructor(
    private commonService: CommonService,
    private renderer: Renderer2,
    private _backendService: BackendService,
    private dialog: MatDialog,
    private snackBar: MatSnackBar,
    private socketService: SocketService,
  ) {}
  getObjectValues(obj: any): any[] {
    // return policy as array
    if (obj != undefined) {
      // console.log('Object values in widget renderer', Object.values(obj));
      return Object.values(obj);
    } else {
      return [];
    }
  }

  // adjustCardLayout(layout: string, noOfParams: number): any {
  //   // console.log('$adjustCardLayout ', layout);
  //   if (layout != undefined) {
  //     let layoutArray = this.parseInputString(layout);

  //     layoutArray.forEach((layoutRow: any, layoutRowIndex: any) => {
  //       let newLayoutRow: any = [];

  //       layoutRow.forEach((layoutCell: any, layoutCellIndex: number) => {
  //         if (this.hasNumberGreaterThan(layoutCell, noOfParams)) {
  //           layoutCell = '.';
  //         } else if (
  //           layoutCell.includes('icon') &&
  //           this.widgetData?.theme?.showIcon != true
  //         ) {
  //           layoutCell = '.';
  //         }
  //         newLayoutRow.push(layoutCell);
  //       });

  //       layoutArray[layoutRowIndex] = newLayoutRow;
  //       console.log("$LOGGING LAYOUTARRAY FOR CHECKING CARD LAYOUT", layoutArray);
  //     });
  //     layoutArray = this.removeExcessDots(layoutArray);
  //     const newArea = this.reverseParseInputString(layoutArray);
  //     // console.log('$newLayoutRow ', layoutArray, newArea);
  //     return newArea;
  //   } else {
  //     return null;
  //   }
  // }

  adjustCardLayout(layout: string, noOfParams: number): any {
    console.log('$adjustCardLayout ', layout);
    if (layout != undefined) {
      let layoutArray = this.parseInputString(layout);

      layoutArray.forEach((layoutRow: any, layoutRowIndex: any) => {
        let newLayoutRow: any = [];
        layoutRow.forEach((layoutCell: any, layoutCellIndex: number) => {
          if (this.hasNumberGreaterThan(layoutCell, noOfParams)) {
            layoutCell = '.';
          } else if (
            layoutCell.includes('icon') &&
            this.widgetData?.theme?.showIcon != true
          ) {
            layoutCell = '.';
          }
          console.log(
            '$adjustCardLayout ',
            layoutRow,
            this.widgetData?.theme?.showIcon,
            layoutCell,
          );
          newLayoutRow.push(layoutCell);
        });

        layoutArray[layoutRowIndex] = newLayoutRow;
      });
      if (this.widgetData?.theme?.showIcon === true) {
        if (layoutArray[0][0] != 'icon') layoutArray[0].unshift('icon');
      }
      layoutArray = this.removeExcessDots(layoutArray);

      // Remove consecutive dots at the end
      layoutArray = this.removeTrailingDots(layoutArray);

      const newArea = this.reverseParseInputString(layoutArray);
      console.log('$newLayoutRow ', layoutArray, newArea);
      return newArea;
    } else {
      return null;
    }
  }
  removeTrailingDots(layoutArray: any[]): any[] {
    for (let i = layoutArray.length - 1; i >= 0; i--) {
      // Check if all elements in the row are dots
      const allDots = layoutArray[i].every((cell: any) => cell === '.');
      if (allDots) {
        layoutArray.pop(); // Remove the last row
      } else {
        break; // Stop when a row with non-dot elements is found
      }
    }
    return layoutArray;
  }

  removeExcessDots(input: string[][]): string[][] {
    // First, we need to identify which columns have non-dot elements
    const columnsWithNonDot = new Set<number>(); // To track columns that have non-dot elements

    // Identify columns with non-dot elements
    let removeIndex: number[] = [];
    input.forEach((row: any, idex: number) => {
      row.forEach((cell: string, index: number) => {
        if (cell !== '.') {
          columnsWithNonDot.add(index); // Mark this column as having a non-dot element
        }
      });
      const RemoveRow = row.every((column: string) => {
        return column == '.';
      });
      if (RemoveRow) {
        removeIndex.push(idex);
      }
    });
    removeIndex.forEach((idex: number) => {
      input.splice(idex, 1);
    });

    // Now, process the layout and remove dots in columns that don't have non-dot elements
    return input.map((row) => {
      const newRow: any = [];

      row.forEach((cell, index) => {
        // Only add the dot if the column has non-dot elements
        if (cell !== '.' || columnsWithNonDot.has(index)) {
          newRow.push(cell);
        }
      });

      return newRow;
    });
  }
  hasNumberGreaterThan(input: any, threshold: number): boolean {
    // Extract numbers from the string using regex
    const matches = input.match(/\d+/g); // Finds all sequences of digits in the string
    if (!matches) return false; // Return false if no numbers are found

    // Check if any of the numbers is greater than the threshold
    return matches.some((num: any) => parseInt(num, 10) >= threshold);
  }
  parseInputString(input: string) {
    // Step 1: Match strings inside single quotes and store them as an array
    const matches = input.match(/'([^']+)'/g); // Finds all single-quoted substrings
    if (!matches) return []; // Return empty array if no matches found

    // Step 2: Remove quotes and split each substring into components
    const cleanedMatches = matches.map((match) => match.slice(1, -1)); // Remove single quotes
    const finalResult = cleanedMatches.map((subString) => subString.split(' ')); // Split into arrays

    return finalResult;
  }
  reverseParseInputString(parsedArray: string[][]): string {
    // Step 1: Combine the elements of each sub-array into a single string with spaces
    const combinedStrings = parsedArray.map((innerArray) =>
      innerArray.join(' '),
    );

    // Step 2: Add single quotes around each combined string
    const quotedStrings = combinedStrings.map((str) => `'${str}'`);

    // Step 3: Join all the quoted strings to form the final result
    const finalResult = quotedStrings.join('');

    return finalResult;
  }

  getClasses(key: string): { [key: string]: boolean } {
    const area = this.widgetData?.theme?.area;
    const areaInArray = this.parseInputString(area);
    // console.log('$area', areaInArray);
    let isLastColumn = true;
    let isLastRow = true;
    const rowsLength = areaInArray.length;
    areaInArray.forEach((row: any, rowIndex: number) => {
      // console.log('$area key ',row ,key);
      const colLength = row.length;
      row.forEach((col: string, index: number) => {
        if (col == key && index !== colLength - 1) {
          isLastColumn = false;
        }
        if (col == key && rowIndex != rowsLength - 1) {
          isLastRow = false;
        }
      });
      // console.log('$rowIndex ',rowIndex,rowsLength);
    });

    return {
      'border-right': !isLastColumn, // Add border-right unless it's the last column
      'border-bottom': !isLastRow, // Add border-bottom unless it's the last row
    };
  }
  wasPreviewWidgetcalled!: boolean;
  setBodyHeight() {
    const bodyElement = document.getElementById(
      this.policy._id +
        (this.isMagicModal ? 'fullScreen' : '') +
        'rendererBody',
    ) as HTMLElement;

    const bodyHeight = bodyElement.clientHeight;
    this.gridBody.cellHeight(bodyHeight / 5, true);
  }

  ngOnInit() {
    // this.isInitializing = true
    let modelFields = this.commonService.getNavbarFieldsData();

    let matchingType: any = modelFields.find((obj) => obj.key == 'widgets');

    if (matchingType) {
      let widgetId = matchingType['_id'];

      this.kebabMenuElement.childs[
        '00070034'
      ].cta.click.detail.data.params.collection['_id'] = widgetId;
      this.kebabMenuElement['1240'].childs[
        '00070034'
      ].cta.click.detail.data.params.collection['_id'] = widgetId;

      this.kebabMenuElement['1240'].childs['00070034'][
        '1240'
      ].cta.click.detail.data.params.collection['_id'] = widgetId;
    }

    if (this.isPreview) {
      this.previewWidgetListener = this.commonService
        .getPreviewWidgetListener()
        .subscribe((value) => {
          console.log(
            '$previewSUbSCITPIOn removing ',
            value,
            this.widgetData,
            this.widgetInformation,
          );
          this.widgetData = { ...this.widgetData, ...value };
          this.widgetInformation = {
            ...structuredClone(this.widgetInformation),
            ...value,
          };
          // Extracting the keys of the value object
          const valueKeys = Object.keys(value);
          let shouldCallReadWidget = false;
          // Iterating over each key in the value object
          valueKeys.forEach((key) => {
            // Checking if the key is in the FE (Front-End) fields
            if (PREVIEW_FIELDS.FE.includes(key)) {
              console.log('This is the key for preview ', key);
              // Handling specific keys by updating the value object
              if (key == 'cardLayout') {
                value = { ...value, area: value.cardLayout }; // Adding 'area' if 'cardLayout' is found
              }
              if (key == 'name') {
                this.nameElement.fValue = value[key];
              }
              if (key == 'minimum' && this.widgetData?.yAxis) {
                this.widgetData.yAxis.min = value[key];
              }
              if (key == 'maximum' && this.widgetData?.yAxis) {
                this.widgetData.yAxis.max = value[key];
              }
              if (key == 'cardcoloricon') {
                value = { ...value, iconColor: value.cardcoloricon }; // Adding 'iconColor' if 'cardcoloricon' is found
              }

              if (key == 'cardiconsize') {
                value = { ...value, iconSize: value.cardiconsize }; // Adding 'iconSize' if 'cardiconsize' is found
              }
              function mergeSvgPaths(svgString: any) {
                const dAttributes = [
                  ...svgString.matchAll(/<path[^>]*d="([^"]+)"/g),
                ];
                return dAttributes.map((match) => match[1].trim()).join(' ');
              }
              if (key == 'fillersvg') {
                const svgValue = mergeSvgPaths(value[key]);
                this.widgetData.fillersvg = svgValue;
                this.widgetData.series[0].symbol = svgValue;
              }
              if (key == 'skeletalsvg') {
                const svgValue = mergeSvgPaths(value[key]);
                this.widgetData.skeletalsvg = svgValue;
                this.widgetData.series[1].symbol = svgValue;
              }
              if (key.includes('graphType')) {
                this.updateGraphType(key, value);
              } else if (key.includes('showBaseline')) {
                this.updateShowBaseline(key, value);
              } else if (key.includes('baselineType')) {
                this.updateBaselineType(key, value);
              } else if (key.includes('baselineValue')) {
                this.updateBaselineValue(key, value);
              }
              if (
                key == 'graphpietype' &&
                this.widgetData &&
                this.widgetData.series
              ) {
                this.widgetData.series[0].radius =
                  value[key] == 'pie' ? '60%' : ['30%', '60%'];
              }
              if (
                key == 'colorForPie' &&
                this.widgetData &&
                this.widgetData.color
              ) {
                this.widgetData.color = Object.values(value[key]);
              }

              if (
                key == 'showLabel1' &&
                (this.widgetInformation?.builderType == 2 ||
                  this.widgetInformation?.uniquecode == 'UT_CARD2392')
              ) {
                this.widgetData.theme = {
                  ...this.widgetData.theme,
                  showLabel: value.showLabel1,
                };
              } else if (
                key == 'showLabel1' &&
                (this.widgetInformation?.builderType == 1 ||
                  this.widgetInformation?.uniquecode != 'UT_CARD2392')
              ) {
                this.widgetData.series[0].title.show =
                  value.showLabel1 == true ? 1 : 0;
                this.widgetData = { ...this.widgetData };
              }
              console.log(
                'labelName1',
                this.widgetData,
                value,
                structuredClone(this.widgetInformation),
              );

              if (
                key === 'labelName1' &&
                (this.widgetInformation?.builderType == 2 ||
                  this.widgetInformation?.uniquecode == 'UT_CARD2392')
              ) {
                console.log(' labelName1 ', this.widgetData.series);
                const dynamicKey = 'data[0].name';
                this.widgetData.series.data[0].name = value.labelName1
                  ? value.labelName1
                  : this.widgetData.series.data[0].oldName;
                this.widgetInformation['labelName1'] = value.labelName1;

                // {
                //   ...this.widgetData.series,
                //   [dynamicKey]: value.labelName1,
                // };
              }
              if (
                key.includes('labelName') &&
                this.widgetInformation?.builderType == 1
              ) {
                let index = parseInt(key.at(-1) as string) || 0;
                const position = this.widgetData.series.findIndex(
                  (item: any) => item.resourceIdIndex === index,
                );
                console.log(
                  'label name is being changed',
                  key,
                  value,
                  value[key],
                  this.widgetData,
                  position,
                );
                if (this.widgetData?.series?.[position]?.name) {
                  this.widgetData.series[position].name = value[key]
                    ? value[key]
                    : this.widgetData.series[position].oldName;
                } else if (
                  isPresent(this.widgetData?.series?.[0]?.data?.[0].name)
                ) {
                  this.widgetData.series[0].data[0].name = value[key]
                    ? value[key]
                    : this.widgetData.series[0].data[0].oldName;
                }
              }

              if (key == 'colorThemeCard') {
                this.setCardColor(value);
              }
              if (key == 'maximum1') {
                if (value[key]) {
                  if (this.widgetData.series)
                    this.widgetData.series[0].max = value[key];
                } else {
                  if (this.widgetData.series) {
                    let guageValue = this.widgetData.series[0].data[0].value;
                    this.widgetData.series[0].max =
                      guageValue + guageValue * 0.2;
                  }
                }
              }
              if (key == 'minimum1') {
                if (this.widgetData.series) {
                  if (isNotPresent(value[key])) {
                    this.widgetData.series[0].min = 0;
                  } else {
                    this.widgetData.series[0].min = value[key];
                  }
                }
              }
              if (key == 'colorThemeGauge') {
                this.setGaugeColor(value);
              }
              if (key == 'colorThemeForGraph') {
                let colors = {};
                function lightenColor(hex: string, percent = 0.6) {
                  // Remove alpha if present
                  hex = hex.slice(0, 7);

                  let r = parseInt(hex.substring(1, 3), 16);
                  let g = parseInt(hex.substring(3, 5), 16);
                  let b = parseInt(hex.substring(5, 7), 16);

                  r = Math.round(r + (255 - r) * percent);
                  g = Math.round(g + (255 - g) * percent);
                  b = Math.round(b + (255 - b) * percent);

                  return `#${r.toString(16).padStart(2, '0')}${g
                    .toString(16)
                    .padStart(2, '0')}${b.toString(16).padStart(2, '0')}`;
                }
                function hexToRgba(hex: string, alpha = 1) {
                  hex = hex.slice(0, 7); // Ensure no alpha in hex
                  const r = parseInt(hex.substring(1, 3), 16);
                  const g = parseInt(hex.substring(3, 5), 16);
                  const b = parseInt(hex.substring(5, 7), 16);
                  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
                }
                const baseColors = Object.values(value.colorThemeForGraph);
                colors = baseColors.map((baseColor: any, index) => {
                  const lightHex = lightenColor(baseColor); // Your function

                  // Gradual opacity reduction for offset: 1
                  const alphaStep = 0.5; // or whatever step you like
                  const alpha = Math.max(1 - index * alphaStep, 0.1); // clamp at 0.1

                  return {
                    type: 'linear',
                    x: 0,
                    y: 0,
                    x2: 0,
                    y2: 1,
                    colorStops: [
                      {
                        offset: 0,
                        color: baseColor.slice(0, 7), // keep original solid color
                      },
                      {
                        offset: 1,
                        color: hexToRgba(lightHex, alpha), // progressively transparent
                      },
                    ],
                  };
                });
                // console.log(
                //   'These are the colors for graph',
                //   colors,
                //   this.widgetData
                // );
                this.widgetData.color = colors;
              }
              if (key == 'cardIconV2') {
                // this.isLoading = true;

                let element = findObjectByKey(
                  this.element['body'],
                  'cardIconV2',
                );
                console.log('trying to fine', element, value);

                // this.widgetInfo.cardIconV2 = null;

                element.fValue = value[key];
                element['1240'].fValue = value[key];
                this.cardElement.fValue = value[key];
                this.cardElement['1240'].fValue = value[key];

                this.cardElement = structuredClone(this.cardElement);
                // setTimeout(() => {
                //   this.isLoading = false;
                // }, 0);
                this.element = structuredClone(this.element);
                // this.element={...this.element}

                if (this.widgetData?.theme?.showIcon) {
                  if (isNotPresent(value[key]))
                    this.widgetData.theme.showIcon = false;
                  else this.widgetData.theme.showIcon = true;
                }
                // this.widgetData?.theme?.area.replace('icon','')
                console.log('fianals', this.widgetData);
              }
              // Updating the theme and widget data with the modified value
              if (this.widgetData) {
                this.widgetData.theme = { ...this.widgetData.theme, ...value };
                this.widgetData = { ...this.widgetData, ...value };

                // Adjusting the card layout if applicable
                this.widgetData.theme.area = this.adjustCardLayout(
                  this.widgetData?.theme?.area,
                  this.widgetData?.series?.data?.length,
                );
              }
            }
            // Checking if the key is in the BE (Back-End) fields
            else if (PREVIEW_FIELDS.BE.includes(key)) {
              if (
                this.widgetInformation &&
                this.widgetInformation.hasOwnProperty(key)
              ) {
                this.widgetInformation[key] = value[key];
              }

              const globalValue = this.commonService.getGlobalFormValue();

              function removeFormatters(obj: any) {
                if (Array.isArray(obj)) {
                  obj.forEach(removeFormatters);
                } else if (typeof obj === 'object' && obj !== null) {
                  for (const key in obj) {
                    if (key === 'formatter' && typeof obj[key] === 'function') {
                      obj[key] = undefined;
                    } else {
                      removeFormatters(obj[key]);
                    }
                  }
                }
              }

              const safeCopy = JSON.parse(
                JSON.stringify(this.widgetData || {}),
              );
              removeFormatters(safeCopy);
              let latestValue = structuredClone(safeCopy);

              latestValue = {
                ...mergeOldandNewValue(
                  globalValue.oldValue,
                  globalValue.newValue,
                ),
                ...latestValue,
              };

              console.log(
                'HASMATCHINGKEYGROUP',
                latestValue,
                key,
                hasMatchingKeyGroup(
                  latestValue,
                  (PREVIEW_FIELDS.BE_DEPENDENT[
                    'minimumRequirement'
                  ] as string[][]) || this.wasPreviewWidgetcalled,
                ),
              );
              // const uniqueCode=this.commonService.getGlobalFormValue('form')
              if (isNotPresent(latestValue['src1'])) {
                shouldCallReadWidget = true;
              }
              if (
                // key == 'mOp1' &&
                // && latestValue['src1'].length
                (latestValue['mOp1'] == 7 && isPresent(latestValue['src1'])) ||
                this.wasPreviewWidgetcalled
              ) {
                shouldCallReadWidget = true;
              } else if (
                (globalValue?.oldValue?.['commonForm1']?.uniquecode ==
                  'UT_PIE 2861' &&
                  isPresent(latestValue['src1']) &&
                  latestValue['src1'].length > 0 &&
                  isPresent(latestValue['flds1']) &&
                  latestValue['flds1'].length > 0) ||
                this.wasPreviewWidgetcalled
              ) {
                shouldCallReadWidget = true;
              } else if (
                hasMatchingKeyGroup(
                  latestValue,
                  (PREVIEW_FIELDS.BE_DEPENDENT[
                    'minimumRequirement'
                  ] as string[][]) || this.wasPreviewWidgetcalled,
                )
              ) {
                shouldCallReadWidget = true;
              }
            }
            return true;
          });
          console.log(
            'This is widgeTInformation',
            structuredClone(this.widgetInformation),
            this.widgetData,
          );
          this.commonService.setWidgetOptions(this.widgetData, this.widgetId);
          if (shouldCallReadWidget) {
            this.wasPreviewWidgetcalled = !this.wasPreviewWidgetcalled;
            this.widgetInformation.preview = true;
            this.isLoading = true;
            this.callReadWidget(this.widgetInformation);
          }
          console.log('finalwidgetdata', this.widgetData);
        });
    }
    const allWidgetData = structuredClone(
      this.commonService.getWidgetInformation(),
    );
    // console.log(
    //   'allWidgetData',
    //   allWidgetData,
    //   this.policy._id,
    //   this.cardElement,
    //   this.isPreview,
    //   structuredClone(allWidgetData[this.policy._id]?.uniquecode)
    // );
    if (
      allWidgetData?.hasOwnProperty('builderType') ||
      allWidgetData?.[this.policy._id]?.uniquecode != null
    ) {
      //! COMMENTING THIS FOR TESTING READWIDGET FAIL, UNCOMMENT LATER
      if (
        allWidgetData.builderType == 2 ||
        allWidgetData[this.policy._id]?.uniquecode == 'UT_CARD2392'
      ) {
        this.isCard = true;
      } else {
        this.isCard = false; //Check if this creates any issues in other widgettypes
      }
    }
    if (!this.isPreview) {
      // this.widgetInformation = allWidgetData?.find((widget: any) => {
      //   // console.log('$widgetInfo ', widget.widgetCardId, this.policy._id);
      //   return widget.widgetCardId == this.policy._id;
      // });
      this.widgetInformation = allWidgetData[this.policy._id];
    }
    console.log('$widgetInformation ', this.widgetInformation);
    this.widgetId = this.widgetInformation?._id;

    this.widgetDataSubscription = this.commonService
      .getWidgetDataSubscription()
      .subscribe((data: any) => {
        // console.log('#getWidgetDataSubscription ', data);
        // return
        // const keys = Object.keys(data);
        // console.log('Keys for policy id', keys);
        // this.widgetData = data[this.policy._id];
        // const bodyElement = document.getElementById(
        //   this.policy._id + 'rendererBody',
        // );
        // if (this.widgetData) {
        //   console.log('$widgetData ', this.widgetData);
        //   this.widgetId = this.widgetData['_id'];
        // }
        // const headerElement = document.getElementById(
        //   this.policy._id + 'header',
        // );
        // if (this.widgetData?.theme?.cardBodyColor) {
        //   this.renderer.setStyle(
        //     bodyElement,
        //     'background',
        //     `${this.widgetData.theme.cardBodyColor}`,
        //   );
        // }
        // if (this.widgetData?.theme?.cardHeaderColor) {
        //   this.renderer.setStyle(
        //     headerElement,
        //     'background',
        //     `${this.widgetData.theme.cardHeaderColor}`,
        //   );
        // }
        // console.log(
        //   'Widget data subscription ',
        //   data,
        //   this.widgetData,
        //   'policy id: ',
        //   this.policy._id,
        //   'id:',
        //   this.widgetData['_id'],
        // );
      });

    // let widgetData = this.commonService.getWidgetData()[this.policy._id];

    this.ctaListener = this.commonService
      .getCtaListener()
      .subscribe((ctaData: any) => {
        if (ctaData.cta) {
          if (ctaData.cta['click']?.type == 0) {
            this.ctaFunctionCaller(ctaData);
          }
        }
      });
    this.editMode = this.commonService.getEditModeToggle();

    this.socketDataListener = this.socketService
      .getEmitDataListener()
      .pipe(
        filter((data) => {
          return this.widgetInformation.realtimeupdate
            ? this.widgetInformation.mathOperation === 'last' ||
                (this.widgetInformation.timeRange &&
                  this.widgetInformation.timeRange[1] === 'C_1_D_X')
            : false;
        }),
      )
      .subscribe((data) => {
        console.log(
          'Socket data listener is here ',
          data,
          ' element ',
          this.element,
          ' widgetData ',
          this.widgetData,
          ' parameterFields ',
          this.parameterFields,
        );
        if (isNotPresent(data.data)) return;
        data = data.data;
        // if(this.parameterFields){
        // let parameterExists: any = {}
        // for(let parameterField of this.parameterFields){
        //   if(data[parameterField['key']]){
        //     parameterExists[parameterField['key']] = data[parameterField['key']]
        //   }
        // }
        if (
          this.widgetInformation.key === 'card' ||
          this.widgetInformation.key === 'digitaltwin'
        ) {
          if (this.widgetInformation.resourceId.includes(data._id)) {
            const dataKey = Object.keys(data);
            const exisitingData = this.widgetData.series.data;
            for (let dK of dataKey) {
              const keyIndex = exisitingData.findIndex(
                (existData: any) => dK === existData.key,
              );
              console.log(
                'Socket data listener is here keyIndex ',
                keyIndex,
                ' widgetData on index ',
                this.widgetData.series.data[keyIndex],
              );
              function formatDateFromEpoch(epoch: number): string {
                const date = new Date(epoch * 1000); // Convert seconds to milliseconds

                const day = date.getDate();
                const month = date.toLocaleString('en-GB', { month: 'long' }); // Full month name
                const year = date.getFullYear();

                let hours = date.getHours();
                const minutes = date.getMinutes().toString().padStart(2, '0');
                const ampm = hours >= 12 ? 'PM' : 'AM';

                hours = hours % 12 || 12; // Convert 24-hour format to 12-hour format

                return `${day} ${month} ${year} ${hours}:${minutes} ${ampm}`;
              }
              if (keyIndex != -1) {
                if (data[this.widgetData.series.data[keyIndex].key] != null) {
                  this.widgetData.series.data[keyIndex].value =
                    data[this.widgetData.series.data[keyIndex].key];
                  if (data._time) {
                    const formatedDate = formatDateFromEpoch(data._time);
                    this.widgetData.series.data[keyIndex].time = formatedDate;
                  }
                }
              }
            }
          }
        } else if (this.widgetInformation.key === 'image') {
          const dataKey = Object.keys(data);
          const parameterIndex = this.parameterFields.findIndex(
            (parameterField: any) => dataKey.includes(parameterField.key),
          );
          if (parameterIndex != -1) {
            this.widgetData.series.data.push({
              ...data,
              createdAt: data._time,
            });
            this.widgetData.series.data.sort(
              (a: any, b: any) => b.createdAt - a.createdAt,
            );
          }
        }
        // console.log("Parameter exists ", parameterExists)

        // for(let body in this.element.body){
        //   if(Array.isArray(this.element.body[body]['fValue'])){
        //     this.element.body[body]['fValue'].push(parameterExists)
        //   }else{

        //   }
        // }
        // }
        // this.element.fValue.push(data)
      });

    this.pageListenerSubscription = this.commonService
      .getGroupbyPagination()
      .pipe(debounceTime(300))
      .subscribe((page_data) => {
        // console.log('Page Listener Subscription ', page_data);
        // if (page_data.group.widget_id === this.widgetInformation['_id']) {
        //   this.activePageNumber = page_data.page;
        //   this.callReadWidget(this.widgetInformation);
        // }
      });
    console.log(
      'These are the header elements',
      structuredClone(this.widgetInformation),
      this.commonService.getWidgetInformation(),
      this.element.header,
      structuredClone(this.widgetData),
    );
    const widgetOpts = this.commonService.getWidgetOptions(
      this.widgetInformation._id,
    );
    if (
      this.widgetInformation &&
      typeof this.widgetInformation == 'object' &&
      Object.keys(this.widgetInformation).length > 0
    ) {
      this.nameElement.fValue =
        widgetOpts &&
        widgetOpts != undefined &&
        widgetOpts.hasOwnProperty('name')
          ? widgetOpts['name']
          : this.widgetInformation?.name != ''
            ? this.widgetInformation?.name
            : '';
      //   this.nameElement.fValue =
      // widgetOpts &&
      // widgetOpts != undefined &&
      // widgetOpts.hasOwnProperty('name')
      //   ? widgetOpts['name']
      //   : this.widgetInformation?.name != ''
      //   ? this.widgetInformation?.name
      //   : '';
    }
  }
  setGaugeColor(value: any) {
    function getGaugeGradient(input: any) {
      if (typeof input !== 'string') return [];

      // Not a gradient? Return single-color gradient stops with both offsets
      if (!input.startsWith('linear-gradient')) {
        return [
          [
            1,
            {
              type: 'linear',
              x: 0,
              y: 0,
              x2: 1,
              y2: 0,
              colorStops: [
                { offset: 0, color: input },
                { offset: 1, color: input },
              ],
            },
          ],
        ];
      }

      // Extract content inside the parentheses
      const content = input.match(/\((.*)\)/)?.[1];
      if (!content) return [];

      const parts = content.split(/,(?![^\(]*\))/).map((s) => s.trim());

      // First part is direction (optional)
      const direction = parts[0].toLowerCase();
      let x = 0,
        y = 0,
        x2 = 1,
        y2 = 0;
      //Keeping this code commented in case we need dynamic direction logic
      //   if (direction.includes('right')) { x2 = 1; y2 = 0; }
      //   else if (direction.includes('left')) { x = 1; y2 = 0; }
      //   else if (direction.includes('top')) { y = 1; y2 = 0; }
      //   else if (direction.includes('bottom')) { y = 0; y2 = 1; }

      const stops = parts
        .slice(1)
        .map((part) => {
          const match = part.match(
            /((#[0-9a-fA-F]{6,8})|(rgba?\([^)]+\)))\s*(\d+)%?/,
          );
          if (!match) return null;
          const color = match[1].trim();
          const offset = parseFloat(match[4]) / 100;
          return { offset, color };
        })
        .filter(Boolean);

      return [
        [
          1,
          {
            type: 'linear',
            x,
            y,
            x2,
            y2,
            colorStops: stops,
          },
        ],
      ];
    }
    if (this.widgetData?.series) {
      this.widgetData.series[0].axisLine.lineStyle.color = getGaugeGradient(
        value.colorThemeGauge,
      );
    }
  }
  setCardColor(value: any) {
    const themeObject = value['colorThemeCard'] || {
      0: 'black',
      1000: 'black',
    };

    const getThresholdColor = (value: any) => {
      const thresholds = Object.keys(themeObject)
        .map(Number)
        .sort((a, b) => a - b);
      if (value < thresholds[0]) {
        return themeObject[thresholds[0]];
      }

      for (let i = thresholds.length - 1; i >= 0; i--) {
        if (value >= thresholds[i]) {
          return themeObject[thresholds[i]];
        }
      }
      return '#000';
    };
    function hexToRgba(hex: any, opacity = 0.64) {
      // Remove the hash if present
      hex = hex.replace(/^#/, '');

      let r, g, b, a;

      if (hex.length === 3) {
        // Shorthand (#abc)
        r = parseInt(hex[0] + hex[0], 16);
        g = parseInt(hex[1] + hex[1], 16);
        b = parseInt(hex[2] + hex[2], 16);
        a = opacity;
      } else if (hex.length === 6) {
        // Standard hex
        r = parseInt(hex.slice(0, 2), 16);
        g = parseInt(hex.slice(2, 4), 16);
        b = parseInt(hex.slice(4, 6), 16);
        a = opacity;
      } else if (hex.length === 8) {
        // Hex with alpha
        r = parseInt(hex.slice(0, 2), 16);
        g = parseInt(hex.slice(2, 4), 16);
        b = parseInt(hex.slice(4, 6), 16);
        // Ignore original alpha and replace with new opacity
        a = opacity;
      } else {
        throw new Error('Invalid hex color format');
      }

      return `rgba(${r}, ${g}, ${b}, ${a})`;
    }
    console.log(
      'Value for setting card color',
      themeObject,
      this.widgetData?.series?.data[0].value,
    );
    if (value && this.widgetData && this.widgetData.series) {
      this.widgetData.series.data[0].color = getThresholdColor(
        this.widgetData?.series?.data[0].oldValue
          ? parseFloat(this.widgetData?.series?.data[0].oldValue)
          : this.widgetData?.series?.data[0].value,
      );
      this.widgetData.series.data[0].labelColor = hexToRgba(
        getThresholdColor(
          this.widgetData?.series?.data[0].oldValue
            ? parseFloat(this.widgetData?.series?.data[0].oldValue)
            : this.widgetData?.series?.data[0].value,
        ),
        0.64,
      );
      this.widgetData.series.data[0].timeColor = hexToRgba(
        getThresholdColor(
          this.widgetData?.series?.data[0].oldValue
            ? parseFloat(this.widgetData?.series?.data[0].oldValue)
            : this.widgetData?.series?.data[0].value,
        ),
        0.48,
      );
    }
  }

  updateGraphType(key: string, value: any): void {
    if (!key.startsWith('graphType')) return;

    const index = parseInt(key.replace('graphType', ''));
    // const position = this.widgetData.series.findIndex(
    //   (item: any) => item.resourceIdIndex === index
    // );

    const matchingIndexes = this.widgetData.series
      .map((item: any, i: number) => (item.resourceIdIndex === index ? i : -1))
      .filter((i: any) => i !== -1);

    console.log('matchingitems', matchingIndexes);

    for (const position of matchingIndexes) {
      if (isNaN(index) || index < 0) return;

      const graphType = value[key];

      // Ensure the series index exists
      if (!this.widgetData.series[position]) {
        this.widgetData.series[position] = { data: [] }; // Initialize if missing
      }

      if (graphType === 'area') {
        this.widgetData.series[position].type = 'line';
        this.widgetData.series[position].areaStyle = {};
      } else {
        console.log(`Removing areaStyle from series ${index + 1}`);
        this.widgetData.series[position].type = graphType;
        delete this.widgetData.series[position].areaStyle;
      }

      console.log('matchingitems final', this.widgetData.series[position]);
    }
  }
  updateShowBaseline(key: string, value: any): void {
    if (!key.startsWith('showBaseline')) return;

    const index = parseInt(key.replace('showBaseline', ''));
    if (isNaN(index) || index < 0) return;
    const globalFormValue = this.commonService.getGlobalFormValue();
    const differingValue = getNewValuesForDifferingKeys(
      globalFormValue.oldValue,
      globalFormValue.newValue,
    );
    const differingValueKeys = Object.keys(differingValue);
    const latestValue = mergeOldandNewValue(
      globalFormValue.oldValue,
      globalFormValue.newValue,
    );
    const position = this.widgetData?.series?.findIndex(
      (item: any) => item.resourceIdIndex === index,
    );
    console.log('Changing baseline here', position, index, this.widgetData);
    const showBaseline = value[`showBaseline${index}`] ?? false;
    const marklineType = latestValue[`baselineType${index}`] ?? 'average';

    // Ensure the series index exists
    if (!this.widgetData.series[position]) {
      this.widgetData.series[position] = { data: [] };
    }

    if (showBaseline) {
      this.widgetData.series[position].markLine = {
        data: [{ type: marklineType, name: 'MarkLine' }],
      };
    } else {
      delete this.widgetData.series[position].markLine;
    }
  }
  updateBaselineValue(key: string, value: any): void {
    if (!key.startsWith('baselineValue')) return;
    console.log('$baseLIneTYpe ', key);

    const index = parseInt(key.replace('baselineValue', ''));
    const position = this.widgetData.series.findIndex(
      (item: any) => item.resourceIdIndex === index,
    );
    if (isNaN(index) || index < 0) return;
    const globalFormValue = this.commonService.getGlobalFormValue();
    const differingValue = getNewValuesForDifferingKeys(
      globalFormValue.oldValue,
      globalFormValue.newValue,
    );
    const differingValueKeys = Object.keys(differingValue);
    const latestValue = mergeOldandNewValue(
      globalFormValue.oldValue,
      globalFormValue.newValue,
    );
    const showBaseline = latestValue[`showBaseline${index}`] ?? false;
    const marklineType = latestValue[`baselineType${index}`] ?? 'average';
    const fixed = value[`baselineValue${index}`] ?? 0;
    // Ensure the series index exists
    if (!this.widgetData.series[position]) {
      this.widgetData.series[position] = { data: [] };
    }
    console.log('$baseLIneTYpe ', marklineType);
    if (showBaseline && marklineType == 'fixedvalue') {
      this.widgetData.series[position].markLine = {
        data: [{ yAxis: fixed }],
      };
    } else if (showBaseline) {
      this.widgetData.series[position].markLine = {
        data: [{ type: marklineType, name: 'MarkLine' }],
      };
    } else {
      delete this.widgetData.series[position].markLine;
    }
  }
  updateBaselineType(key: string, value: any): void {
    if (!key.startsWith('baselineType')) return;
    console.log('$baseLIneTYpe ', key);

    const index = parseInt(key.replace('baselineType', ''));
    if (isNaN(index) || index < 0) return;
    const globalFormValue = this.commonService.getGlobalFormValue();
    const differingValue = getNewValuesForDifferingKeys(
      globalFormValue.oldValue,
      globalFormValue.newValue,
    );
    const differingValueKeys = Object.keys(differingValue);
    const latestValue = mergeOldandNewValue(
      globalFormValue.oldValue,
      globalFormValue.newValue,
    );
    const showBaseline = latestValue[`showBaseline${index}`] ?? false;
    const marklineType = value[`baselineType${index}`] ?? 'average';
    const position = this.widgetData.series.findIndex(
      (item: any) => item.resourceIdIndex === index,
    );
    // Ensure the series index exists
    if (!this.widgetData.series[position]) {
      this.widgetData.series[position] = { data: [] };
    }
    console.log('$baseLIneTYpe ', marklineType);
    if (showBaseline && marklineType == 'fixedvalue') {
      this.widgetData.series[position].markLine = {
        data: [{ yAxis: latestValue[`baselineValue${index + 1}`] || 0 }],
      };
    } else if (showBaseline) {
      this.widgetData.series[position].markLine = {
        data: [{ type: marklineType, name: 'MarkLine' }],
      };
    } else {
      delete this.widgetData.series[position].markLine;
    }
  }

  ngOnDestroy(): void {
    if (this.periodicTimeout) {
      console.log('CLEARING PERIODIC TIMEOUT ', this.periodicTimeout);
      clearTimeout(this.periodicTimeout);
    }
    if (this.periodicReadSubscription) {
      this.periodicReadSubscription.unsubscribe();
      console.log('Stopped periodic read.');
    }
    // this.commonService.setWidgetOptions({}, this.widgetId);

    this.widgetInformation = {};
    if (this.ctaListener) this.ctaListener?.unsubscribe();
    if (this.widgetDataSubscription) this.widgetDataSubscription.unsubscribe();
    if (this.socketDataListener) this.socketDataListener.unsubscribe();
    if (this.pageListenerSubscription)
      this.pageListenerSubscription.unsubscribe();
    this.socketService.leaveRoom(this.roomId, this.socketConnected);
    this.socketConnected = undefined;
    this.commonService.setSocketConnected(this.socketConnected);
    this.observer.disconnect();
    if (this.previewWidgetListener) {
      this.previewWidgetListener?.unsubscribe();
    }
  }

  callReadWidget(matchingWidget: any) {
    // const previewStatus = this.commonService.getPreviewOpenedStatus();
    // console.log('asd',previewStatus,this.isInitializing)
    // if((!this.isInitializing && !previewStatus)||previewStatus){

    console.log('$callReadWidget ', matchingWidget);

    const userCredentials = this.commonService.getUserCredentials();

    const readData: any = {
      orgs_id: userCredentials.orgId,
      users_id: userCredentials.userId,
      roles_id: userCredentials.roleId,
      widgetId:
        matchingWidget?._id !== 'readResource' &&
        matchingWidget?._id !== 'addResource'
          ? matchingWidget?._id
          : undefined,
      // fields: {},
      widgetTypeId:
        matchingWidget?._id == 'readResource' ||
        matchingWidget?._id == 'addResource'
          ? matchingWidget.type
          : undefined,
      timeZone: Intl.DateTimeFormat().resolvedOptions().timeZone,
      viewmapId: this.viewMapId,
    };

    if (matchingWidget?.timeRangeChanged) {
      readData.data = {};
      if (matchingWidget.timeRange[0] == 0) {
        readData.data['timeRange'] = matchingWidget?.timeRange;
      } else {
        readData.data['timeRange'] = [
          matchingWidget.timeRange[0],
          matchingWidget.timeRange[1],
          matchingWidget.timeRange[2],
        ];
      }
    }
    console.log(
      'matchingWidget ',
      structuredClone(readData),
      structuredClone(matchingWidget),
    );
    if (matchingWidget?.preview) {
      readData.data = {};
      PREVIEW_FIELDS.BE.forEach((key: string) => {
        readData.data[key] = matchingWidget[key];
      });
    }
    if (isNotPresent(readData.widgetId) && isNotPresent(readData.data)) {
      this.isLoading = false;
      console.log('This is setting the isError value to true', this.isError);

      this.isError = true;
      this.isCard = true;
      return;
    }

    this.isError = false;
    // if (
    //   matchingWidget?.periodicInterval != undefined &&
    //   matchingWidget?.periodicInterval != null &&
    //   matchingWidget?.periodicInterval != 0 &&
    //   !this.isPreview
    // ) {
    //   this.periodicReadWidget(readData, matchingWidget);
    // } else {
    this.apiCalled = true;
    this._backendService.readWidget(readData).subscribe(
      (read) => {
        console.log('redada ', read);
        if (read?.body?.result?.builderType) {
          if (read?.body?.result?.builderType == 1) {
            this.isCard = false;
          } else if (read?.body?.result?.builderType) {
            this.isCard = true;
          }
        }
        let fieldViews = this.commonService.getFieldViewsData();
        makeGridsterPolicy(
          this.element.header,
          read.body.result.fields,
          fieldViews,
          this.widgetData,
          0,
          0,
          0,
          this.commonService,
          null,
          null,
          null,
          'widgetHeader',
        );

        makeGridsterPolicy(
          this.element.body,
          read.body.result.fields,
          fieldViews,
          this.widgetData,
          0,
          0,
          0,
          this.commonService,
        );
        //Connect Socket
        // setTimeout(() => {
        this.processReadWidget(read, matchingWidget);
        // }, 5000);
        // this.connectWidgetSocket(matchingWidget);
        console.log(
          '$cALLPERIODIC ',
          read.body.result.widgetData?.periodicInterval,
          structuredClone(this.commonService.globalFormValue.newValue),
          Object.values(this.commonService.globalFormValue.newValue),
        );
        Object.values(this.commonService.globalFormValue.newValue).forEach(
          (obj: any) => {
            if (Object.keys(obj).length == 0) {
              return;
            } else {
              for (let key in Object.keys(obj)) {
                console.log(
                  'This is the key inside the form:',
                  Object.keys(obj),
                  obj,
                );
                if (Object.keys(obj).length > 0) {
                  for (const [key, value] of Object.entries(obj)) {
                    // console.log('setting somethinggg', obj, { [key]: value });
                    let previewFields = PREVIEW_FIELDS;
                    if (previewFields.FE.includes(key)) {
                      this.commonService.triggerPreviewWidget({ [key]: value });
                    }
                  }
                }
                // else if (Object.keys(obj).length == 1) {
                //   console.log('Preview trigger ', obj);
                //   // this.commonService.triggerPreviewWidget(obj);
                // }
              }
            }
          },
        );
        if (
          read.body.result.widgetData?.periodicInterval != undefined &&
          read.body.result.widgetData?.periodicInterval != null &&
          read.body.result.widgetData?.periodicInterval != 0 &&
          !this.isPreview
        ) {
          console.log('$cALLPERIODIC ', this.isPreview);
          this.periodicTimeout = setTimeout(() => {
            this.periodicReadWidget(readData, read.body.result.widgetData);
          }, read.body.result.widgetData.periodicInterval * 1000);
        }
      },
      (err) => {
        console.log('This is setting the isError value to true', this.isError);
        this.isLoading = false;
        this.isError = true;
        this.isCard = true;
        this.commonService.setWidgetOptions({}, this.widgetId);
      },
    );
    // }
    // else{
    //   this.isLoading = false
    // }
    // this.isInitializing = false
    // }
  }
  periodicReadWidget(readData: any, matchingWidget: any) {
    const intervalMs = (matchingWidget?.periodicInterval || 0) * 1000; // assuming interval in seconds

    this.periodicReadSubscription = interval(intervalMs)
      .pipe(
        switchMap(() => {
          const previewStatus = this.commonService.getPreviewOpenedStatus();
          console.log('This is the previewStatus', previewStatus);
          if (previewStatus) {
            return this._backendService.periodicReadWidget(
              readData,
              matchingWidget?.periodicInterval,
            );
          } else {
            return EMPTY; // skip the call
          }
        }),
      )
      .subscribe({
        next: (data) => {
          console.log('$periodicCall output ', data, this.widgetInformation);
          this.isError = false;
          this.processReadWidget(data, matchingWidget);
        },
        error: (err) => {
          this.isLoading = false;
          console.log(
            'This is setting the isError value to true',
            this.isError,
          );
          this.isError = true;

          this.isCard = true;
          console.log('setting isCard true here');
          this.commonService.setWidgetOptions({}, this.widgetId);
        },
      });
  }

  periodicCall(data: any, periodicInterval: number) {
    const previewStatus = this.commonService.getPreviewOpenedStatus();
    if (previewStatus) {
      return this._backendService.periodicReadWidget(data, periodicInterval);
    } else {
      return EMPTY;
    }
  }

  calculateBuilder() {
    console.log('$calcylate Builder ', this.widgetInformation);
    if (
      this.widgetInformation?.builderType == 2 ||
      this.widgetInformation?.buildertype == 2
    ) {
      this.isCard = true;
      console.log('setting isCard true here');
    } else if (
      this.widgetInformation?.builderType === 3 ||
      this.widgetInformation?.buildertype == 3
    ) {
      this.isUiBuilder = true;
    } else if (
      this.widgetInformation?.builderType === 4 ||
      this.widgetInformation?.buildertype == 4
    ) {
      this.isImageWidget = true;
    }
  }

  processReadWidget(read: any, matchingWidget: any) {
    this.widgetInformation = {
      ...read.body.result,
      ...read.body.result.widgetData,
      ...this.widgetInformation,
    };
    console.log(
      'UPDATE WDHET INFORM ',
      this.widgetInformation,
      this.policy,
      read.body,
    );
    if (!this.isPreview) {
      this.commonService.updateWidgetInformation({
        ...this.widgetInformation,
        _id: this.policy._id,
      });
    } else {
      if (matchingWidget?._id !== 'readResource')
        this.commonService.setWidgetInformation({
          ...this.widgetInformation,
          // _id: this.policy._id,
        });
    }

    this.calculateBuilder();

    // read=structuredClone(read);
    if (this.isCard) {
      makeGridsterPolicy(
        this.element.header,
        structuredClone(read.body.result.fields),
        structuredClone(this.widgetInformation.fieldViews),
        this.widgetInformation,
        // read.body.result.data,
        0,
        0,
        0,
        this.commonService,
        null,
        null,
        null,
        'widgetHeader',
      );
      makeGridsterPolicy(
        this.element.body,
        structuredClone(read.body.result.fields),
        structuredClone(this.widgetInformation.fieldViews),
        // { cardIconV2: 'users' },
        this.widgetInformation,
        // read.body.result.data,
        0,
        0,
        0,
        this.commonService,
        null,
        null,
        null,
        'widgetBody',
      );

      this.cardElement = findObjectWithValRepresentation(
        this.element.body,
        '1240',
        52,
        [],
      )[0];
    }

    let options = read.body.result.data[this.policy.key];
    if (isNotPresent(options?.series)) {
      options = { ...options, series: { data: {} } };
    }
    let widgetFieldKey = '';
    read.body.result.fields.forEach((field: FieldInterface) => {
      if (field.fType == 109) {
        widgetFieldKey = field.key as string;
      }
    });
    // console.log('$$ output of second read', read.body.result.data);
    this.widgetData = structuredClone(
      read.body.result.data[
        matchingWidget['widgetField']
          ? matchingWidget['widgetField']['key']
          : widgetFieldKey
      ],
    );

    this.widgetData = { ...this.widgetData, ...read.body.result.widgetData };
    console.log(
      'This is the widgetData on inittt',
      structuredClone(this.widgetData),
    );
    this.nameElement.fValue = this.widgetData?.name;

    // console.log('$widgetDATA ', this.widgetData);
    if (
      this.widgetData &&
      this.widgetData?.theme &&
      this.widgetData?.theme?.area
    ) {
      this.widgetData.theme.area = this.adjustCardLayout(
        this.widgetData?.theme?.area,
        this.widgetData?.series?.data?.length,
      );
    }
    this.commonService.setWidgetOptions(this.widgetData, this.widgetId);
    this.renderOptions();
    if (
      this.widgetInformation?.builderType === 2 &&
      this.widgetData?.series?.data?.length > 1
    ) {
      this.showIcon = false;
    }
    if (this.widgetData.parameterFields) {
      this.parameterFields = this.widgetData.parameterFields;
    }
    if (this.isUiBuilder) {
      // console.log('$UIBUILder ', this.element.body, this.widgetData);
      const headerIds = Object.keys(this.element.header);
      headerIds.forEach((id: string) => {
        if (
          this.element.header[id].key === 'tablePaginator' &&
          this.element.header[id].fType === REV_TYPE_ENUM['COUNT']
        ) {
          console.log('Header paginator key ', this.element.header[id]);
          this.element.header[id].fValue = this.widgetData.series.paginator;
          this.element.header[id].itemPerPage = 10;
          this.element.header[id].pageNumber = this.activePageNumber;
          this.element.header[id]['1240'].fValue =
            this.widgetData.series.paginator;
          this.element.header[id]['1240'].itemPerPage =
            matchingWidget.dataLimit;
          this.element.header[id]['1240'].pageNumber = this.activePageNumber;
          this.element.header[id]['1240'].widget_id = matchingWidget['_id'];
          this.element.header[id]['1240'].page_type = 'group';
          this.element.header = structuredClone(this.element.header);
        }
      });
      const bodyIds = Object.keys(this.element.body);
      bodyIds.forEach((id: string) => {
        // console.log('$setFVUALE ', this.element.body[id]);
        if (this.element.body[id].key == matchingWidget['widgetField']['key']) {
          this.element.body[id].widget_id = matchingWidget['_id'];
          this.element.body[id].fValue = structuredClone(
            this.widgetData?.series?.data,
          );
          this.element.body[id]['1240'].fValue = structuredClone(
            this.widgetData?.series?.data,
          );
        }
      });
    }
    // this.isLoading = false;
  }
  renderOptions() {
    const headerElement = document.getElementById(
      this.policy._id + (this.isMagicModal ? 'fullScreen' : '') + 'header',
    );
    const bodyElement = document.getElementById(
      this.policy._id +
        (this.isMagicModal ? 'fullScreen' : '') +
        'rendererBody',
    );
    if (this.widgetData?.theme?.cardBodyColor && this.renderer) {
      this.renderer.setStyle(
        bodyElement,
        'background',
        `${this.widgetData.theme.cardBodyColor}`,
      );
    }
    if (
      this.widgetData?.theme?.cardHeaderColor &&
      !this.isPreview &&
      this.renderer
    ) {
      if (headerElement) {
        this.renderer.setStyle(
          headerElement,
          'background',
          `${this.widgetData.theme.cardHeaderColor}`,
        );
      }
    }
    // setTimeout(() => {
    this.isLoading = false;
    // }, 10000);
    this.isError = false;
  }
  ctaFunctionCaller(element: FieldInterface) {
    if (element.cta) {
      if (element.cta['click'].detail?.url) {
        const functionName: string = element.cta['click'].detail?.url;
        switch (functionName) {
          case 'removeWidget':
            this.removeWidget(element);
            break;
          case 'toggleEditWidget':
            this.toggleEditWidget(element);
            break;
          case 'changeTimeRange':
            if (element['resourceId'] == this.widgetInformation._id) {
              this.widgetInformation.timeRange = element.fValue;

              this.widgetInformation.timeRangeChanged = true;
              this.isLoading = true;
              this.callReadWidget(this.widgetInformation);
            }
            break;
          case 'callUpdateApi':
            this.updateApi(element);
            break;
          case 'download':
            this.downloadFile(element);
            break;
        }
      }
    }
  }
  updateApi(element: any) {
    const userCredentials = this.commonService.getUserCredentials();
    const selectedElementDbConfig = this.commonService.getDbConfig();

    const commands: any[] = [];
    let value = element.fValue;
    console.log(
      'widgetData ',
      structuredClone(this.widgetData),
      structuredClone(this.widgetInformation),
    );
    if (
      this.widgetData.parameterFields &&
      this.widgetData.parameterFields[0].valueType != 0 &&
      this.widgetData.parameterFields[0].valueOptions
    ) {
      if (element.fValue) {
        value = this.widgetData.parameterFields[0].valueOptions[1].key;
      } else {
        value = this.widgetData.parameterFields[0].valueOptions[0].key;
      }
    }
    this.widgetInformation?.resourceId?.forEach((resourceId: string) => {
      if (this.widgetData.parameterFields) {
        commands.push({
          _id: resourceId,
          [this.widgetData.parameterFields[0].key]: value,
        });
      }
    });

    // const dataKeys = Object.keys(data);
    // dataKeys.forEach((key) => {
    //   if (isNotPresent(data[key])) {
    //     delete data[key];
    //   }
    // });
    // data['_id'] = this.commonService.getResourceID();
    const updateData: any = {
      orgs_id: userCredentials.orgId,
      users_id: userCredentials.userId,
      roles_id: userCredentials.roleId,
      data: commands,
      collection: 'devices',
      typeId: this.widgetInformation.deviceType[0],
      action: 1,
      viewMapId: this.viewMapId,
    };

    this.isLoading = true;
    this._backendService.updateAPI(updateData).subscribe(
      (result: any) => {
        console.log('UPDATE API RESULTS ', result);
        this.isLoading = false;
        this.snackBar.openFromComponent(
          ToasterComponent,
          showAPIStatus(
            result.data || [{ isSuccess: true }],
            result.message,
            'Update',
          ),
        );
      },
      (error) => {
        console.log('!! error from updateAPI', error);
        this.isLoading = false;

        if (this.isUiBuilder) {
          const bodyIds = Object.keys(this.element.body);
          bodyIds.forEach((id: string) => {
            if (
              this.element.body[id].key ==
              this.widgetInformation['widgetField']['key']
            ) {
              this.element.body[id].fValue = !element.fValue;
              this.element.body[id]['1240'].fValue = !element.fValue;
              // this.element.body=structuredClone(this.element.body)
            }
          });
        }
        this.snackBar.openFromComponent(
          ToasterComponent,
          showAPIStatus([], 'An error occured', 'Update'),
        );
      },
    );
  }

  ngAfterViewInit(): void {
    this.observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setTimeout(() => {
              const options = this.commonService.getWidgetOptions(
                this.widgetId,
              );
              // console.log(
              //   'Widget information is here ',
              //   this.widgetInformation,
              //   structuredClone(options)
              // );
              // this.calculateBuilder();
              if (isNotPresent(options) && !this.apiCalled) {
                // this.isLoading=true
                // this.isError = true;
                this.callReadWidget(this.widgetInformation);
                // this.periodicReadWidget(this.widgetInformation)
              } else if (Object.keys(options || {}).length == 0) {
                console.log(
                  'This is setting the isError value to true',
                  this.isError,
                );
                this.widgetData = {};
                this.isError = true;

                this.isLoading = false;
              } else {
                this.isLoading = false;
                this.widgetData = options;
                if (
                  this.widgetInformation?.builderType === 2 &&
                  this.widgetData.series.data.length > 1
                ) {
                  this.showIcon = false;
                  // this.isCard = true;
                }
                // console.log('trying to fix widgets', structuredClone(options));
                this.renderOptions();
                this.calculateBuilder();
                if (this.isCard) {
                  makeGridsterPolicy(
                    this.element.body,
                    structuredClone(this.widgetInformation.fields),
                    structuredClone(this.widgetInformation.fieldViews),
                    // { cardIconV2: 'users' },
                    this.widgetInformation,
                    // read.body.result.data,
                    0,
                    0,
                    0,
                    this.commonService,
                    null,
                    null,
                    null,
                    'widgetBody',
                  );
                  this.cardElement = findObjectWithValRepresentation(
                    this.element.body,
                    '1240',
                    52,
                    [],
                  )[0];
                  console.log('$cardEleemtnt ', this.cardElement);
                }
              }
            }, 1000);
          }
        });
      },
      {
        root: null, // Observe within the viewport
        threshold: 0.1, // Trigger if 10% of the element is visible
      },
    );
    console.log('trying to fix widgets', this.widgetElement.nativeElement);
    this.observer.observe(this.widgetElement.nativeElement);

    this.initializeGridStack();
    // setTimeout(() => {

    // }, 500);
  }
  toggleEditWidget(element: FieldInterface) {
    this.editMode = element.fValue;

    this.commonService.setCanvasState(
      this.policy.key as string,
      element.fValue,
    );
  }

  private initializeGridStack(): void {
    console.log('initializeGridStack ', this.element);

    let headerElement = document.getElementById(
      this.policy._id + (this.isMagicModal ? 'fullScreen' : '') + 'header',
    );

    if (headerElement) {
      if (this.gridHeader) {
        this.gridHeader.destroy(false); // Destroy the existing GridStack instance to reinitialize
      }

      this.headerOptions = {
        animate: false,
        handle: '.drag',
        staticGrid: false,
        disableDrag: true,
        disableResize: true,
        cellHeight: '48px',
        margin: 0,
        minRow: 1,
        maxRow: 1,
        float: true,
        acceptWidgets: function (el) {
          let id = el.getAttribute('id') || '0';
          return false;
        },
        draggable: {
          handle: '.drag',
          scroll: true,
        },
        resizable: {
          handles: 'e, se, s, sw, w',
        },
      };

      this.gridHeader = GridStack.init(this.headerOptions, headerElement);
      // this.grid.disable()

      this.gridHeader.column(12, 'none');

      // this.gridInitialized = true;
      // this.renderer.setStyle(
      //   element,
      //   'background-size',
      //   `100px 62px, calc(${
      //     100 / (this.grid.getColumn() as number)
      //   }% + 0px) 100px, 20px 20px, 20px 20px`
      // );

      // // if (this.magicModeEnabled && !this.listeningGridEvents) {
      // //   setTimeout(() => {
      this.gridstackHeaderEventListeners();
      // // }, 1500);
      // // }
      // // this.applyCustomColumnStyles(60);
    }

    let bodyELement = document.getElementById(
      this.policy._id + (this.isMagicModal ? 'fullScreen' : '') + 'body',
    );
    if (bodyELement) {
      if (this.gridBody) {
        this.gridBody.destroy(false); // Destroy the existing GridStack instance to reinitialize
      }

      this.bodyOptions = {
        animate: false,
        handle: '.drag',
        staticGrid: false,
        disableDrag: true,
        disableResize: true,
        cellHeight: 16,
        margin: 0,
        minRow: 5,
        maxRow: 5,
        float: true,
        acceptWidgets: function (el) {
          let id = el.getAttribute('id') || '0';
          return false;
        },
        draggable: {
          handle: '.drag',
          scroll: true,
        },
        resizable: {
          handles: ' se',
        },
      };

      this.gridBody = GridStack.init(this.bodyOptions, bodyELement);
      // this.grid.disable()

      this.gridBody.column(12, 'none');

      // this.renderer.setStyle(
      //   element,
      //   'background-size',
      //   `100px 62px, calc(${
      //     100 / (this.grid.getColumn() as number)
      //   }% + 0px) 100px, 20px 20px, 20px 20px`
      // );

      // // if (this.magicModeEnabled && !this.listeningGridEvents) {
      // //   setTimeout(() => {
      this.gridstackBodyEventListeners();
      this.gridInitialized = true;

      // // }, 1500);
      // // }
      // // this.applyCustomColumnStyles(60);
    }
  }
  gridstackHeaderEventListeners() {
    if (this.magicModeEnabled && this.gridHeader) {
      this.listeningGridEvents = true;
      this.gridHeader.setStatic(false);

      this.gridHeader.opts.disableDrag = false;

      this.gridHeader.on('change', (event: Event, items: GridStackNode[]) => {
        let changedItems: any = {};
        items.forEach((item: GridStackNode) => {
          let node: GridStackNode = item.el?.gridstackNode || {}; // {x, y, width, height, id, ....}
          let contentElement = item.el?.querySelector('.grid-stack-content');
          let id: string = contentElement
            ? contentElement.id.substring(0, 8)
            : '';
          changedItems[id] = node;
        });
        console.log('These are changed items', changedItems);
      });

      this.gridHeader.on(
        'dropped',
        (
          event: Event,
          previousWidget: GridStackNode,
          newWidget: GridStackNode,
        ) => {},
      );
      this.gridHeader.on(
        'dragstart',
        (event: Event, el: GridItemHTMLElement) => {
          console.log('entered grid dragstart', event, el);

          let node: GridStackNode = el.gridstackNode || {};
          let newClassStyles = '';
          const newClassName = 'grid-stack-placeholder';
          newClassStyles =
            ALLOWED_PLACEHOLDER +
            `
            height: 32px !important;
          `;
          const styleElement = this.renderer.createElement('style');
          styleElement.innerHTML = `.graphicalBody > .${newClassName} { ${newClassStyles} }`;
          this.renderer.appendChild(this.gridHeader.el, styleElement);

          this.dynamicallyAddedStyle = styleElement;
          // this.commonService.setWidgetDragStart(event, el);
        },
      );
      this.gridHeader.on(
        'dragstop',
        (event: Event, el: GridItemHTMLElement) => {
          // if (
          //   this.dynamicallyAddedStyle &&
          //   this.dynamicallyAddedStyle.parentNode === this.grid.el
          // ) {
          //   this.renderer.removeChild(this.grid.el, this.dynamicallyAddedStyle);
          //   this.dynamicallyAddedStyle = null; // Reset reference
          //   console.log('removed reorder placeholder');
          // }
        },
      );
    }
  }
  gridstackBodyEventListeners() {
    if (this.magicModeEnabled && this.gridBody) {
      setTimeout(() => {
        this.setBodyHeight();
      }, 0);

      this.listeningGridEvents = true;
      this.gridBody.setStatic(false);

      this.gridBody.opts.disableDrag = false;

      this.gridBody.on('change', (event: Event, items: GridStackNode[]) => {
        let changedItems: any = {};
        items?.forEach((item: GridStackNode) => {
          let node: GridStackNode = item.el?.gridstackNode || {}; // {x, y, width, height, id, ....}
          let contentElement = item.el?.querySelector('.grid-stack-content');
          let id: string = contentElement
            ? contentElement.id.substring(0, 8)
            : '';
          changedItems[id] = node;
        });
        console.log('These are changed items', changedItems);
      });

      this.gridBody.on(
        'dropped',
        (
          event: Event,
          previousWidget: GridStackNode,
          newWidget: GridStackNode,
        ) => {},
      );
      this.gridBody.on('dragstart', (event: Event, el: GridItemHTMLElement) => {
        console.log('entered grid dragstart', event, el);

        let node: GridStackNode = el.gridstackNode || {};
        let newClassStyles = '';
        const newClassName = 'grid-stack-placeholder';
        newClassStyles =
          ALLOWED_PLACEHOLDER +
          `
            height: 32px !important;
          `;
        const styleElement = this.renderer.createElement('style');
        styleElement.innerHTML = `.graphicalBody > .${newClassName} { ${newClassStyles} }`;

        this.renderer.appendChild(this.gridBody.el, styleElement);

        this.dynamicallyAddedStyle = styleElement;
        // this.commonService.setWidgetDragStart(event, el);
      });
      this.gridBody.on('dragstop', (event: Event, el: GridItemHTMLElement) => {
        // if (
        //   this.dynamicallyAddedStyle &&
        //   this.dynamicallyAddedStyle.parentNode === this.grid.el
        // ) {
        //   this.renderer.removeChild(this.grid.el, this.dynamicallyAddedStyle);
        //   this.dynamicallyAddedStyle = null; // Reset reference
        //   console.log('removed reorder placeholder');
        // }
      });
    }
  }

  removeWidget(element: FieldInterface) {
    if (
      element.resourceId == this.widgetId &&
      element.canvasId == this.canvasId
    ) {
      const deleteDialog = this.dialog.open(DeleteFilterModalComponent, {
        height: '10rem',
        width: '25rem',
        data: element,
      });
      deleteDialog.afterClosed().subscribe((result: any) => {
        console.log(
          'These are the info',
          result,
          element,
          this.widgetId,
          this.canvasId,
        );
        if (result && result != undefined) {
          let widgetCardObject = structuredClone(this.policy);
          widgetCardObject['resourceId'] = this.widgetId;
          widgetCardObject['canvasId'] = this.canvasId;
          this.commonService.setWidgetDeleteListener(widgetCardObject);
        }
      });
    }
  }
  calculateHeight(heightPercentage: number, id: string): number {
    // Get the body element which has the chart/widget
    const bodyElement = document.getElementById(
      this.policy._id +
        (this.isMagicModal ? 'fullScreen' : '') +
        'rendererBody',
    );
    // const headerElement =document.getElementById(this.policy._id + 'header')
    // Get the widget element whose height has to be fixed.
    // console.log("$headerElement ",headerElement)
    const widgetElement = document.querySelector(`[widgetId="${id}"]`);
    // widgetElement?.setStyle('height', `${heightPercentage}%`);
    const cellHeight = 16;
    if (!bodyElement) {
      console.error('Element with ID "rendererBody" not found');
      return 0;
    }
    const bodyHeight = bodyElement.clientHeight;
    const newHeight = Math.floor((bodyHeight * heightPercentage) / 100);
    if (widgetElement) {
      //Apply styles to the widget
      this.renderer.setStyle(widgetElement, 'height', `${newHeight}px`);
    }

    return 1;
  }

  trackByFieldView(index: number, item: any): any {
    // Assuming each item has a unique fieldviews_id or key
    return item.fieldviews_id;
  }

  connectWidgetSocket(widgetDetails: any) {
    if (widgetDetails.realtimeupdate) {
      if (
        widgetDetails.mathOperation === 'last' ||
        (widgetDetails.timeRange && widgetDetails.timeRange[1] === 'C_1_D_X')
      ) {
        const navbarPolicy = this.commonService.getNavbarPolicy();
        let source!: string;
        if (navbarPolicy['body']) {
          for (let id in navbarPolicy['body']) {
            if (id == widgetDetails.source) {
              source = navbarPolicy['body'][id]['key'] as string;
            }
          }
        }
        if (source) {
          this.roomId = source;
          this.socketConnected = this.commonService.getSocketConnected();
          if (!this.socketConnected) {
            this.socketConnected = this.socketService.connect(
              this.commonService,
              source,
            );
            this.commonService.setSocketConnected(this.socketConnected);
          } else {
            this.socketService.joinRoom(source, this.socketConnected);
          }
        }
        console.log(
          'Widget details in connectWidgetSocket ',
          widgetDetails,
          ' navbar policy ',
          navbarPolicy,
          ' source ',
          source,
        );
      }
    }
  }

  downloadFile(element: FieldInterface) {
    if (this.widgetInformation['_id'] === (element as any).widget_id) {
      const resourceId = element.resourceId;
      console.log(
        'Download File is here ',
        resourceId,
        ' recordByResourceId ',
        this.widgetInformation,
        ' element ',
        element,
      );
      const recordByResourceId = this.widgetData.series.data.find(
        (d: any) => d._id === resourceId,
      );
      // if(recordByResourceId){
      const url =
        recordByResourceId.faultimageurl != undefined
          ? recordByResourceId.faultimageurl
          : recordByResourceId.videourl != undefined
            ? recordByResourceId.videourl
            : null;
      if (url) {
        this._backendService.downloadFile(url).subscribe((blob) => {
          saveAs(
            blob,
            `${recordByResourceId.name}${recordByResourceId.ts}${url.slice(
              url.lastIndexOf('.'),
            )}`,
          );
        });
      } else {
        console.log('URL not present');
      }
      // }
    }
  }
}
