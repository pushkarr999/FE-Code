import { __decorate } from "tslib";
import { Component, EventEmitter, Output, } from '@angular/core';
import { NavigationEnd } from '@angular/router';
import { Subject } from 'rxjs';
import { GridStack, } from 'gridstack';
import { PopupComponent } from 'src/app/shared/atomicComponents/popup/popup.component';
import { ToasterComponent } from 'src/app/shared/atomicComponents/toaster/toaster.component';
import { ADD_SIDEBAR_PER_VIEW, COMPONENT_LIST, FIELDVIEW_PROPERTIES, NEW_COMPONENT_DATA, NEW_FIELD_LIST, REV_TYPE_ENUM, REV_VAL_REPRESENTATION, SELECTED_ELEMENT_TYPE_ENUM, } from 'src/app/utilities/constants/constants';
import { flattenObj, getPartialEditValue, isNotPresent, returnAPIStatus, showAPIStatus, unflattenObject, } from 'src/app/utilities/helpers';
import { MagicModalComponent } from '../magic-modal/magic-modal.component';
let MagicNavbarComponent = class MagicNavbarComponent {
    showHiddenElements(event, key) {
        if (key == 'showHiddenElements') {
            this.commonService.setHiddenElements(event);
        }
    }
    constructor(cdr, commonService, backendService, snackBar, router, dialog, dialogRef, activatedRoute, renderer, el) {
        this.cdr = cdr;
        this.commonService = commonService;
        this.backendService = backendService;
        this.snackBar = snackBar;
        this.router = router;
        this.dialog = dialog;
        this.dialogRef = dialogRef;
        this.activatedRoute = activatedRoute;
        this.renderer = renderer;
        this.el = el;
        this.isLoading = false;
        this.isColumn = false;
        this.disableDelete = false;
        this.disableBack = true;
        this.activeTabIndex = 0;
        this.selectedElementType = 3;
        this.SELECTED_ELEMENT_TYPE_ENUM = SELECTED_ELEMENT_TYPE_ENUM;
        this.ViewMapArray = [];
        this.isDetailPage = this.router.url.includes('detail');
        this.isListPage = this.router.url.includes('list');
        this.valRepresentationChanged = new EventEmitter();
        this.saveFieldViewSubject = new Subject();
        this.viewMapModeEnabled = false;
        this.magicNavLoader = false;
        this.newFieldListLength = 0;
        this.rowOptionsComponents = {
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
        this.footerPolicy = {
            edit: { isEditable: this.disableBack },
            name: 'Exit',
            key: 'reportsSidebarLink',
            _id: '00000302',
            fieldviews_id: '00001302',
            '1240': {
                layout: {
                    x: 0,
                    y: 0,
                    rows: 1,
                    cols: 1,
                },
                disabled: !this.disableBack,
                edit: { isEditable: this.disableBack },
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
                    width: '60px',
                },
                // theme: {
                //   'background-color': '#282B2E',
                //   color: 'red',
                //   'margin-right': '1rem',
                // },
                isVisible: true,
                valRepresentation: 2,
                fIcon: 'exit',
                name: 'Exit',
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
                key: 'reportsSidebarLink',
                _id: '00000302',
                fieldviews_id: '00001302',
                stroke: false,
            },
        };
        this.backButttonPolicy = {
            disabled: false,
            edit: { isEditable: true },
            name: 'Back',
            key: 'back',
            theme: {
                'margin-top': '4px',
                'border-radius': '4px !important',
                'padding-inline': '8px',
                'margin-right': '-8px',
                'margin-left': '6px',
                stroke: 'red',
                color: '#fff',
                fill: 'red',
                disabledFill: 'red',
                '--disabled-color': '',
                '--button-hover-color': '#F8F9FA',
                '--button-click-color': '#E9ECEF',
                '--button-disabled-color': '#DEE2E6',
                width: '70px !important',
                'justify-content': 'space-around !important',
            },
            fIcon: 'modalBack',
            valRepresentation: 2,
        };
        this.rowOptionsNewFields = {
            animate: false,
            staticGrid: false,
            disableDrag: false,
            disableResize: true,
            cellHeight: 40,
            margin: 0,
            float: true,
            minRow: 1,
            maxRow: 10,
            acceptWidgets: false,
            draggable: {
                handle: '.drag',
                scroll: true,
            },
        };
        this.tabs = [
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
        this.newFieldList = [];
        this.componentList = [];
        this.disableFieldDeleteBtn = false;
        this.previousWidgetNewFields = [];
        this.allNewFields = NEW_FIELD_LIST;
        this.allComponentList = COMPONENT_LIST;
        this.magicNavExistingFieldsQuery = [];
        this.existingFieldList = [
        // {
        //   name: 'Integer',
        //   icon: 'integer',
        //   data: [
        //     {
        //       fType: 1,
        //       dbConfig: {
        //         source: this.collection,
        //         idex: false,
        //         dbType: 0,
        //       },
        //     },
        //     {
        //       // !SCREEN SIZE HARDCODED
        //       isVisible: true,
        //       '1240': {
        //         valRepresentation: 11,
        //         name: 'Search',
        //         visible: {
        //           isVisible: true,
        //         },
        //         visibility: 3,
        //         layout: {
        //           rows: 5,
        //           cols: 10,
        //         },
        //         key: 'Text123',
        //       },
        //     },
        //   ],
        // },
        ];
        this.fieldsViewProperties = [
            // {
            //   key: 'cta.click.detail.url',
            //   name: 'CTA',
            //   valRepresentation: 11,
            //   // fValue: 'xyz',
            //   edit: {isEditable: true,}
            //   visibleType: [12],
            // },
            {
                key: '1240.fIcon',
                name: 'Icon',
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
                edit: { isEditable: true },
                visibleType: [12, 105],
            },
            {
                key: 'readSource',
                valRepresentation: 20,
                visibleType: [103, 19],
                name: 'Source For Fetch',
                edit: { isEditable: true },
                valueOptions: [
                    {
                        key: 0,
                        label: 'Software',
                    },
                    {
                        key: 1,
                        label: 'Hardware',
                    },
                ],
                fValue: undefined,
                placeHolder: 'Choose fetch source',
            },
            {
                key: 'formType',
                valRepresentation: 20,
                fType: 16,
                visibleType: [103],
                name: 'Header Content',
                edit: { isEditable: true },
                fValue: [],
                valueOptions: [
                    {
                        key: 0,
                        label: 'Label',
                    },
                    {
                        key: 1,
                        label: 'Save Button',
                    },
                    {
                        key: 2,
                        label: 'Fetch Button',
                    },
                ],
                isMultiSelect: true,
                placeHolder: 'Choose form header',
            },
            {
                key: 'headerContents',
                valRepresentation: 20,
                fType: 16,
                visibleType: [19, 8, 6],
                name: 'Header Content',
                edit: { isEditable: true },
                fValue: [],
                valueOptions: [
                // { key: 0, label: 'Name' },
                // { key: 1, label: 'Fetch button' },
                // { key: 2, label: 'Paginator' },
                // { key: 3, label: 'Kebab Menu' },
                // { key: 4, label: 'Add' },
                // { key: 5, label: 'Remove' },
                // { key: 6, label: 'Export' },
                // { key: 7, label: 'Edit toggle' },
                // { key: 8, label: 'Save button' },
                // { key: 9, label: 'Add Rows' },
                // { key: 10, label: 'Delete Rows' }
                ],
                isMultiSelect: true,
                placeHolder: 'Choose form header',
            },
            {
                key: 'partialEdit',
                valRepresentation: 6,
                visibleType: [103, 19],
                name: 'Partial Edit',
                edit: { isEditable: true },
                fValue: false,
                visibility: 2,
                placeHolder: '',
            },
            // !TEMPORARILY DISABLING EDITING OF CHECKBOX
            {
                key: 'allowedView',
                name: 'Supported views',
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
                edit: { isEditable: true },
            },
        ];
        this.headerContentsValueOptions = [
            { key: 0, label: 'Name', visibleTypes: [] },
            { key: 1, label: 'Refresh button', visibleTypes: [] },
            { key: 2, label: 'Paginator', visibleTypes: [] },
            { key: 3, label: 'Kebab Menu', visibleTypes: [] },
            { key: 4, label: 'Add', visibleTypes: [] },
            { key: 5, label: 'Remove', visibleTypes: [6, 8] },
            { key: 6, label: 'Export', visibleTypes: [6, 8] },
            { key: 7, label: 'Edit toggle', visibleTypes: [19] },
            { key: 8, label: 'Save button', visibleTypes: [19] },
            { key: 9, label: 'Add Rows', visibleTypes: [19] },
            { key: 10, label: 'Delete Rows', visibleTypes: [19] },
            { key: 11, label: 'Fetch ', visibleTypes: [19] },
        ];
        this.fieldsTabProperties = [
            {
                key: 'name',
                name: 'Name',
                valRepresentation: 11,
                fValue: 'xyz',
                edit: { isEditable: true },
            },
            {
                key: 'key',
                // fValue: 'x1yz',
                name: 'Key',
                // visibleType: [12],
                valRepresentation: 11,
                edit: { isEditable: false },
            },
            {
                key: 'valueOptions',
                fValue: '',
                name: 'Value Options',
                placeholder: 'Add Options',
                //valueOptions should be visible for boolean type and selection type
                visibleType: [0, 4, 16],
                valRepresentation: 32,
                edit: { isEditable: true },
                fIcon: 'fullscreen',
            },
            {
                key: 'dbConfig.primaryKey',
                visibleType: [12],
                name: 'Foreign Key',
                valRepresentation: 11,
                // fValue: 'xyz',
                edit: { isEditable: false },
            },
            {
                key: 'dbConfig.dbType',
                visibleType: [12],
                // fValue: 'access.view',
                name: 'Database Type',
                valRepresentation: 20,
                edit: { isEditable: false },
                // elementType: 8,
                placeholder: 'Select type',
                valueOptions: [
                    { key: 0, label: 'Application' },
                    { key: 1, label: 'Time Series' },
                ],
            },
            {
                key: 'dbConfig.collectionType',
                visibleType: [12],
                fValue: false,
                name: 'Type',
                valRepresentation: 20,
                edit: { isEditable: false },
                // elementType: 8,
                placeholder: 'Select type',
                valueOptions: [
                    { key: false, label: 'No' },
                    { key: true, label: 'Yes' },
                ],
            },
            {
                key: 'placeHolder',
                name: 'Place Holder',
                placeholder: 'Enter Place Holder',
                valRepresentation: 11,
                fValue: '',
                edit: { isEditable: true },
                visibleType: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 16, 17, 18],
            },
            {
                key: 'help',
                fValue: 'xy2z',
                name: 'Help text',
                placeholder: 'Enter Help Text',
                valRepresentation: 11,
                edit: { isEditable: true },
                visibleType: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 16, 17, 18],
            },
            // {
            //   key: 'systemField',
            //   fValue: true,
            //   name: 'System Field',
            //   valRepresentation: 19,
            //   edit: {isEditable: false},
            //   visibility: 2,
            //   visibleType: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 16, 17, 18],
            // },
            //below code can temporarily be commented in case of wrong data passed due to expression builder
            {
                key: 'expr.user',
                fValue: '',
                name: 'Expression',
                placeholder: 'Add Condition',
                valRepresentation: 12,
                edit: { isEditable: true },
                fIcon: 'fullscreen',
                visibleType: [14, 12, 21],
            },
            {
                key: 'access.view',
                fValue: '',
                name: 'Roles with view access',
                valRepresentation: 20,
                edit: { isEditable: true },
                fType: 8,
                elementType: 8,
                placeHolder: 'Select a Role',
                visibleType: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 16, 17, 18],
            },
            {
                key: 'access.control',
                fValue: 'access.control',
                name: 'Roles with control access',
                valRepresentation: 20,
                edit: { isEditable: true },
                fType: 8,
                elementType: 8,
                placeHolder: 'Select a Role',
                visibleType: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 16, 17, 18],
            },
            {
                key: 'reqv.isRequired',
                fValue: false,
                name: 'Required',
                valRepresentation: 19,
                edit: { isEditable: true },
                visibility: 2,
                visibleType: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 16, 17, 18],
            },
            {
                key: 'edit.isEditable',
                fValue: false,
                name: 'Editable',
                valRepresentation: 19,
                edit: { isEditable: true },
                visibility: 2,
                visibleType: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 16, 17, 18],
            },
            {
                key: 'visible.isVisible',
                fValue: false,
                name: 'Visible',
                valRepresentation: 19,
                edit: { isEditable: true },
                visibility: 2,
                visibleType: [], //0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 16, 17, 18
            },
        ];
        this.viewMapTabProperties = [
            {
                key: 'vType',
                // fValue: '00000000',
                name: 'Types',
                valRepresentation: 20,
                edit: { isEditable: true },
                isVisible: this.isDetailPage,
                valueOptions: [],
            },
            {
                key: 'name',
                // fValue: this.completeViewMap?.name,
                fValue: 'hard coded name',
                name: 'Name',
                valRepresentation: 11,
                isVisible: true,
                edit: { isEditable: true },
            },
            {
                key: 'lmt',
                // fValue: this.completeViewMap?.name,
                fValue: '',
                name: 'Limit',
                valRepresentation: 20,
                valueOptions: [
                    {
                        key: 15,
                        label: '15',
                        // canEdit: false,
                    },
                    {
                        key: 25,
                        label: '25',
                        // canEdit: false,
                    },
                    {
                        key: 50,
                        label: '50',
                        // canEdit: false,
                    },
                    {
                        key: 75,
                        label: '75',
                        // canEdit: false,
                    },
                    {
                        key: 100,
                        label: '100',
                        // canEdit: false,
                    },
                ],
                isVisible: this.isListPage,
                edit: { isEditable: true },
                // showClearSelection: true,
            },
            {
                key: 'sortBy',
                fValue: '00000000',
                name: 'Sort by',
                placeHolder: 'Sort by',
                valRepresentation: 20,
                edit: { isEditable: true },
                isVisible: this.isListPage,
                valueOptions: [],
                // showClearSelection: true,
            },
            {
                key: 'sortOrder',
                fValue: '00000000',
                placeHolder: 'Sort Order',
                name: 'Sort Order',
                valRepresentation: 20,
                edit: { isEditable: true },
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
                // showClearSelection: true,
            },
            {
                key: 'saveSearch',
                fValue: '',
                placeHolder: 'Select Search',
                name: 'Default Search',
                fType: REV_TYPE_ENUM['MANY2ONE'],
                valRepresentation: 20,
                edit: { isEditable: true },
                isVisible: this.isListPage,
                valueOptions: [],
                showClearSelection: true,
            },
        ];
        this.fieldsNewCopy = {};
        this.fieldsOldCopy = {};
        this.viewMapTabCopy = {};
        this.isError = false;
        this.isDataTable = false;
        this.alertModalPolicy = {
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
                        color: 'var(--text-body-2-color) !important',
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
                    isVisible: true,
                    valRepresentation: 0,
                    fIcon: 'devices',
                    name: 'Are you sure you want to delete this field?',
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
                    edit: { isEditable: false },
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
                name: 'Devices',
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
                updt: {
                    updateSource: 0,
                    sendToDevice: false,
                    condition: {
                        dependentField: [],
                        expr: '',
                    },
                },
                onDelete: {
                    dType: 0,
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
                fType: 0,
                copyValue: true,
                help: 'This is code',
                relation: {},
                dbConfig: {
                    dbType: 0,
                    source: 'some source',
                    idex: false,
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
                isVisible: true,
            },
        };
        this.componentRow = [];
        this.isTypeCollection = false;
        this.isNavBarPage = this.router.url.includes('navbar');
        this.MAGIC_TAB = {
            VIEWMAPS: 2,
            FIELDVIEWS: 3,
            FIELDS: 4,
        };
    }
    selectTab(index, isDisabled) {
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
            this.tabs.forEach((tab, i) => {
                if (i == index) {
                    tab.active = true;
                    tab.icon = tab.selectedIcon;
                }
                else if (tab.disabled) {
                    tab.active = false;
                    tab.icon = tab.disabledIcon;
                }
                else {
                    tab.active = false;
                    tab.icon = tab.defaultIcon;
                }
            });
        }
    }
    getTypes() {
        // const typeKey=this.collection - 's'+'types_id';
        const typeKey = this.collection.slice(0, -1);
        let typecollection = `${typeKey}types`;
        if (this.collection == 'workflows') {
            typecollection = 'workflows';
        }
        const userCredentials = this.commonService.getUserCredentials();
        const apitInput = {
            orgs_id: userCredentials.orgId,
            users_id: userCredentials.userId,
            roles_id: userCredentials.roleId,
            fields: {
                listTable: {
                    _id: 1,
                    name: 1,
                    sort: '_id sort 1',
                    query: "state eq 0 and _id ne '00000000'",
                },
            },
            collection: typecollection,
        };
        this.backendService.readv4(apitInput).subscribe((result) => {
            const urlTypeId = this.activatedRoute.snapshot.queryParams['typeId'];
            const typeData = [];
            if (result.result.data && result.result.data.listTable) {
                this.viewMapTabProperties.forEach((property) => {
                    if (property.key == 'vType') {
                        const options = [
                        //   { key: '00000000', label: 'Generic View Map' },
                        ];
                        result.result.data.listTable.forEach((value) => {
                            options.push({
                                key: value._id,
                                label: value.name,
                            });
                        });
                        property.valueOptions = options;
                        if (options.length == 0 ||
                            !this.isDetailPage ||
                            this.viewMapModeEnabled) {
                            property.isVisible = false;
                        }
                        else {
                            property.isVisible = true;
                        }
                        // property.fValue = '00000000';
                        if (options.length > 0)
                            property.fValue = options.find((op) => op.key === urlTypeId)
                                ? options.find((op) => op.key === urlTypeId).key
                                : options[0].key;
                    }
                });
                typeData.push(urlTypeId != undefined
                    ? { _id: urlTypeId }
                    : result.result.data.listTable[0]);
            }
            if (this.resourceId == undefined &&
                this.router.url.includes('/detail?')) {
                typeData.unshift({ _id: '00000000' });
                this.commonService.setTriggerGetViewMap(typeData);
            }
        }, (err) => {
            this.viewMapTabProperties.forEach((property) => {
                if (property.key == 'vType') {
                    property.isVisible = false;
                }
            });
        });
    }
    changeType(event, key) {
        console.log('event:', event);
        if (key == 'vType') {
            if (event.value != '00000000') {
                this.commonService.setCommonViewMap(false, event.value);
            }
            else {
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
            // Map indices to values in the original list
            this.componentList = navbarComponents[0].map((index) => COMPONENT_LIST[parseInt(index, 10)]);
            this.newFieldList = navbarComponents[1].map((index) => NEW_FIELD_LIST[parseInt(index, 10)]);
            this.newFieldListLength = Math.ceil(this.newFieldList.length / 4);
            if (navbarComponents.length < 2) {
                this.existingFieldList = [];
            }
            if (view == 'flow') {
                this.tabs[1].disabled = true;
                this.tabs[1].icon = 'disabledViewMap';
            }
            else {
                this.tabs[1].disabled = false;
                this.tabs[1].icon = 'viewMap';
            }
        }
        this.activeTabIndex = 0;
        this.viewMapModeSubscription = this.commonService
            .getViewmapModeSubscription()
            .subscribe((mode) => {
            this.viewMapModeEnabled = mode;
        });
        this.isDetailPage = this.router.url.includes('detail');
        this.isNavBarPage = this.router.url.includes('navbar');
        this.dataInMagicNavBarSubscription = this.commonService
            .getDatainMagicNavbar()
            .subscribe((magicData) => {
            if (this.selectedElement) {
                // if(magicData.key === '1240.theme'){
                //   (this.selectedElement as any)[
                //     magicData.key
                //   ]=JSON.stringify(magicData.value);
                // }else{
                this.selectedElement[magicData.key] = magicData.value;
                // }
            }
            if (magicData.type === 'update') {
                this.saveFieldView();
            }
        });
        this.commonService.getPageListener().subscribe((data) => { });
        this.updateDataInPolicySubscription = this.commonService
            .getUpdateDataInPolicyListener()
            .subscribe((element) => {
            if (element.type == 'form_fields' ||
                element.type == 'form_global_fields') {
                this.fieldsTabProperties.forEach((field) => {
                    if (element['data'][field.key + ''] != undefined) {
                        field.fValue = element['data'][field.key + ''];
                        this.fieldsNewCopy[field.key + ''] = field.fValue;
                    }
                });
            }
            else if (element.type == 'form_fieldviews' ||
                element.type == 'form_global_fieldviews') {
                this.fieldsViewProperties.forEach((field) => {
                    if (element['data'][field.key + ''] != undefined)
                        field.fValue = element['data'][field.key + ''];
                });
            }
            else if (element.type == 'form_viewmaps' ||
                element.type == 'form_global_viewmaps') {
                this.viewMapTabProperties.forEach((field) => {
                    if (element['data'][field.key + ''])
                        field.fValue = element['data'][field.key + ''];
                });
            }
        });
        this.tableColumListenerSubscription = this.commonService
            .getTableColumnsListener()
            .subscribe((data) => {
            this.sortByFields = data;
            this.viewMapTabProperties.forEach((viewTab) => {
                if (viewTab.key == 'sortBy') {
                    viewTab.valueOptions = this.sortByFields;
                }
            });
        });
        this.queryParamsSubscription = this.activatedRoute.queryParams.subscribe((params) => {
            this.ViewMapArray = [];
            console.log('getting url', this.commonService.getUrl());
            let urlObj = this.commonService.getUrl();
            if ((urlObj?.view != undefined || urlObj?.view != null) &&
                (urlObj?.queryParams != undefined || urlObj?.queryParams != null)) {
                console.log('getting url back true');
                this.disableBack = false;
            }
            this.isDetailPage = this.router.url.includes('detail?');
            this.isNavBarPage = this.router.url.includes('navbar?');
            this.isListPage = this.router.url.includes('list?');
            setTimeout(() => {
                if (this.isDetailPage || this.isNavBarPage) {
                    if (this.isDetailPage) {
                        if (this.isTypeCollection) {
                            this.viewMapTabProperties[0].isVisible = true;
                        }
                        else {
                            this.viewMapTabProperties[0].isVisible = false;
                        }
                    }
                    this.viewMapTabProperties[2].isVisible = false;
                    this.viewMapTabProperties[3].isVisible = false;
                    this.viewMapTabProperties[4].isVisible = false;
                    this.viewMapTabProperties[5].isVisible = false;
                }
            }, 500);
            if (this.isListPage) {
                this.viewMapTabProperties[0].isVisible = false;
                this.viewMapTabProperties[2].isVisible = true;
                this.viewMapTabProperties[3].isVisible = true;
                this.viewMapTabProperties[4].isVisible = true;
                this.viewMapTabProperties[5].isVisible = true;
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
            }
            else {
                this.resourceId = undefined;
            }
            if (params['tabId'] != undefined) {
                this.paramsKey = params['tabId'];
            }
            if (params['collectionId'] != undefined) {
                this.collectionId = params['collectionId'];
            }
        });
        //! Make it conditional according to type exists or not
        // this.getTypes();
        this.routerEventSubscription = this.router.events.subscribe((val) => {
            // see also
            if (val instanceof NavigationEnd) {
                let editMode = this.router.url.includes('magic=true') &&
                    this.commonService.getMagicModeAccess() == true;
                const match = val.url.match(/\/([^\/?#]+)/);
                if (editMode && match && match[1] && match[1] !== 'loader') {
                    this.changeNavGrid(val.url);
                    this.disbaleFieldsBasedonUrl(val.url);
                    this.activeTabIndex = 0;
                    this.isDetailPage = this.router.url.includes('detail');
                    this.isNavBarPage = this.router.url.includes('navbar');
                    if (match[1] == 'flow') {
                        this.tabs[1].disabled = true;
                        this.tabs[1].icon = 'disabledViewMap';
                    }
                    else {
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
        this.navigationBarSubscription = this.commonService
            .getNavbarPolicyListener()
            .subscribe((navbar) => {
            this.navBarBodyPolicy = navbar['body'];
            if (this.checkTypeExist() &&
                !this.isNavBarPage &&
                Object.keys(navbar).length != 0 &&
                !this.router.url.includes('navbar?') &&
                !this.router.url.includes('list?')) {
                this.getTypes();
            }
            //extra API call here
            else {
                if (!this.router.url.includes('navbar?') &&
                    !this.router.url.includes('list?') &&
                    !this.collection.includes('workflows')) {
                    // && !this.activatedRoute.snapshot.params['developer']
                    this.commonService.setTriggerGetViewMap([
                        {
                            _id: '00000000',
                        },
                    ]);
                }
            }
        });
        this.getCompleteViewMapSubscription = this.commonService
            .getCompleteViewMap()
            .subscribe((completeViewMap) => {
            let sort = completeViewMap.srt;
            // Split the string by spaces
            let sortBy = '';
            let sortOrder = '';
            let itemPerPage = 0;
            let saveSearch = '';
            if (sort && sort != undefined && typeof sort == 'string') {
                let parts = sort.split(' ');
                // Extract the left part and the right part
                sortBy = parts[0]; // "name"
                sortOrder = parts[parts.length - 1]; // "1"
            }
            this.completeViewMap = completeViewMap;
            if (typeof completeViewMap == 'object' &&
                completeViewMap.view &&
                (completeViewMap.view.header ||
                    completeViewMap.view.body ||
                    completeViewMap.view.footer)) {
                //set ItemPerPage and saveSearch
                itemPerPage = completeViewMap.lmt;
                saveSearch = completeViewMap?.saveSearch;
                // Find the index of the item with the same _id
                const index = this.ViewMapArray.findIndex((existingItem) => existingItem._id === completeViewMap._id);
                if (index !== -1) {
                    // If found, replace the item at that index
                    this.ViewMapArray[index] = completeViewMap;
                }
                else {
                    // If not found, you can push the item or handle it differently
                    this.ViewMapArray.push(completeViewMap);
                }
            }
            //check if completeViewMap is an array of viewmaps
            else if (Array.isArray(completeViewMap)) {
                //setting itemPerPage and saveSearch
                itemPerPage = completeViewMap[0].lmt;
                saveSearch = completeViewMap[0]?.saveSearch;
                // Iterate through viewmap in the array and check if _id is present in viewmap array
                completeViewMap.forEach((viewmapResponse) => {
                    const index = this.ViewMapArray.findIndex((existingItem) => existingItem._id === viewmapResponse.data._id);
                    //if present check the keys in the viewmap response data and update that data only at the matching viewmap array index
                    if (index !== -1) {
                        Object.keys(viewmapResponse.data).forEach((key) => {
                            this.ViewMapArray[index][key] = viewmapResponse.data[key];
                        });
                    }
                    //if not present just push viewmap response data
                    else {
                        this.ViewMapArray.push(viewmapResponse.data);
                    }
                });
            }
            this.viewMapTabProperties.forEach((field) => {
                if (field.key == 'name') {
                    field.fValue = completeViewMap.name;
                }
                // else if (field.key == 'type') {
                // // field.fValue = completeViewMap[field.key as string];
                if (field.key == 'lmt') {
                    field.fValue = itemPerPage;
                }
                if (field.key == 'saveSearch') {
                    console.log('saving searches', field);
                    field.fValue = '';
                    field.valueOptions =
                        Array.isArray(saveSearch) && saveSearch.length != 0
                            ? saveSearch.map((ss) => ({
                                ...ss,
                                key: ss._id,
                                label: ss.name,
                            }))
                            : [];
                    field.fValue =
                        Array.isArray(saveSearch) &&
                            saveSearch.length != 0 &&
                            typeof saveSearch[0] === 'object' &&
                            Object.keys(saveSearch[0]).length > 0
                            ? saveSearch[0]._id
                            : saveSearch?.length > 0 && typeof saveSearch == 'string'
                                ? saveSearch
                                : null;
                    // field.valueOptions = []
                }
                if (field.key == 'sortBy') {
                    field.fValue = sortBy;
                }
                if (field.key == 'sortOrder') {
                    field.fValue = sortOrder;
                }
                //storing a copy of viewmaptab properties for comparing while saving
                this.viewMapTabProperties.forEach((property) => {
                    if (property.key != undefined &&
                        property.fValue != undefined &&
                        property.hidden != true)
                        this.viewMapTabCopy[property.key] = property.fValue;
                });
                // }
            });
        });
        this.widgetDroppedSubscription = this.commonService
            .getWidgetDropped()
            .subscribe((draggedItem) => {
            // Create a new element for the widget
            const widgetElement = this.renderer.createElement('div');
            widgetElement.classList.add('grid-stack-item');
            widgetElement.classList.add('componentsCards');
            widgetElement.classList.add('ng-star-inserted');
            let contentElement = draggedItem.querySelector('.grid-stack-content');
            let content_id = '';
            let content_idx = '';
            if (contentElement) {
                const contentWrapper = this.renderer.createElement('div');
                contentWrapper.classList.add('grid-stack-item-content');
                contentWrapper.classList.add('fillParent');
                this.renderer.appendChild(widgetElement, contentElement.cloneNode(true));
                content_id = contentElement.id != undefined ? contentElement.id : '';
                content_idx =
                    contentElement.getAttribute('data-idx') != undefined
                        ? contentElement.getAttribute('data-idx')
                        : '';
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
                const componentTab = this.el.nativeElement.querySelector('#gridComponents');
                const componentChild = componentTab.children;
                if (content_idx >= componentChild.length) {
                    this.renderer.appendChild(componentTab, widgetElement);
                }
                else {
                    const referenceChild = componentChild[content_idx];
                    this.renderer.insertBefore(componentTab, widgetElement, referenceChild);
                }
                this.gridComponents.makeWidget(widgetElement);
                this.componentGrid = this.gridComponents.getGridItems();
            }
            else if (id == 'newFields') {
                // Append the new div to gridNewFields
                // Add the new element to the grid
                widgetElement.id = 'newFields';
                widgetElement.setAttribute('data-target', `newFields_${content_id}`);
                const fieldsTab = this.el.nativeElement.querySelector('#gridNewFields');
                const fieldChildren = fieldsTab.children;
                if (content_idx >= fieldChildren.length) {
                    this.renderer.appendChild(fieldsTab, widgetElement);
                }
                else {
                    const referenceChild = fieldChildren[content_idx];
                    this.renderer.insertBefore(fieldsTab, widgetElement, referenceChild);
                }
                this.gridNewFields.makeWidget(widgetElement);
                this.newFieldGrid = this.gridNewFields.getGridItems();
            }
            this.loadNavGrid();
        });
        this.disbaleFieldsBasedonUrl(this.router.url);
        //! Commenting it for now because access.view and access.control is hidden on magic navbar
        // this.getRoles();
        this.ctaListenerSubscription = this.commonService
            .getSelectListener()
            .subscribe((element) => {
            this.previousFieldView = element.field;
            this.completeElement = element;
            let headerOptions = this.headerContentsValueOptions.filter((item) => item.visibleTypes.includes(this.completeElement?.field?.fType));
            let modelFields = this.commonService.getNavbarFieldsData();
            const matchedField = modelFields.find((field) => field.key === this.completeElement?.field?.relation?.source);
            const recordType = matchedField ? matchedField.recordType : null; // Return recordType if found, otherwise null
            if (recordType != null && recordType == 1) {
                this.isDataTable = true;
            }
            else {
                this.isDataTable = false;
            }
            console.log('PRINTING HEADEROPTIONS', headerOptions, matchedField);
            this.fieldsViewProperties = this.fieldsViewProperties.map((item) => item.key === 'headerContents'
                ? { ...item, valueOptions: headerOptions }
                : item);
            //to conditionally show edit visualization and read visualization dropdown for table columns only
            if (element?.gridType == 'column') {
                this.isColumn = true;
            }
            else {
                this.isColumn = false;
            }
            if (!isNotPresent(element.type))
                this.selectedElementType = element.type;
            else
                this.selectedElementType = 3;
            if (element.action == 'deselect') {
                this.selectTab(0, false);
            }
            else if (!isNotPresent(element.field)) {
                this.selectedElement = element.field;
                console.log('selectedElement ', structuredClone(this.selectedElement), element);
                let parentGridKey = this.selectedElement['parentGridKey'] || '';
                if (this.selectedElement && this.selectedElement['field_id']) {
                    this.selectedElement._id = this.selectedElement['field_id'];
                }
                if (this.router.url.includes('list?') &&
                    (element.field.key == 'check' || element.field.key == '_id') &&
                    this.paramsKey == this.collectionId) {
                    this.disableDelete = true;
                }
                else {
                    this.disableDelete = false;
                }
                if ((this.router.url.includes('list?') &&
                    this.paramsKey != this.collectionId) ||
                    element.field.systemField) {
                    this.disableFieldDeleteBtn = true;
                }
                else {
                    this.disableFieldDeleteBtn = false;
                }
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
                        name: 1,
                        // name: 1,
                        key: 1,
                        fType: 1,
                        'dbConfig.collectionType': 1,
                        valueOptions: 1,
                        'access.control': 1,
                        'access.view': 1,
                        'expr.user': 1,
                        systemField: 1,
                        valueType: 1,
                        help: 1,
                        'dbConfig.dbType': 1,
                        'dbConfig.primaryKey': 1,
                        'visible.isVisible': 1,
                        'edit.isEditable': 1,
                        'reqv.isRequired': 1,
                        placeHolder: 1,
                        query: `_id eq '${this.selectedElement._id}'`,
                    },
                    fieldViews: [this.selectedElement.fieldviews_id],
                    collection: 'fields',
                };
                this.populateFieldAndFieldViewTab(element.field, parentGridKey);
                // this.isLoading = true;
                // this.magicNavLoader = true;
                // this.backendService.readv4(input).subscribe(
                //   (data: any) => {
                //     let editingFieldView = {
                //       ...flattenObj(data.result.fieldView[0].view),
                //       fieldviews_id: structuredClone(data.result.fieldView[0]._id),
                //     };
                //     const editingField = flattenObj(data.result.data);
                //     editingFieldView = flattenObj(editingFieldView);
                //     this.selectedElement = {
                //       ...editingFieldView,
                //       ...editingField,
                //       fieldviews_id: structuredClone(data.result.fieldView[0]._id),
                //     };
                //     this.selectedElement['parentGridKey'] = parentGridKey;
                //     if (
                //       (this.router.url.includes('list?') &&
                //         this.paramsKey != this.collectionId) ||
                //       element.field.systemField
                //     ) {
                //       this.disableFieldDeleteBtn = true;
                //     } else {
                //       this.disableFieldDeleteBtn = false;
                //     }
                //     const selectedKeys = Object.keys(this.selectedElement);
                //     this.fieldsViewProperties.forEach((field: any) => {
                //       if (
                //         field.key != undefined &&
                //         selectedKeys.includes(field.key as string)
                //       ) {
                //         field.fValue = (this.selectedElement as any)[field.key];
                //       }
                //       if (
                //         field.visibleType &&
                //         !field.visibleType?.includes(this.selectedElement.fType)
                //       ) {
                //         field.hidden = true;
                //       } else {
                //         field.hidden = false;
                //       }
                //     });
                //     this.fieldsTabProperties.forEach((field: FieldInterface) => {
                //       // field.fValuex` = '';
                //       if (
                //         field.key != undefined &&
                //         selectedKeys.includes(field.key as string)
                //       ) {
                //         if (
                //           !Array.isArray((this.selectedElement as any)[field.key])
                //         ) {
                //           if (
                //             (this.selectedElement as any)[field.key] == undefined ||
                //             (this.selectedElement as any)[field.key] == null
                //           ) {
                //             field.fValue = '';
                //           } else {
                //             field.fValue = (this.selectedElement as any)[field.key];
                //           }
                //           // this.cdr.detectChanges();
                //         } else if (
                //           Array.isArray((this.selectedElement as any)[field.key]) &&
                //           field.key == 'valueOptions'
                //         ) {
                //           field.fValue = (this.selectedElement as any)[field.key];
                //         } else if (
                //           Array.isArray((this.selectedElement as any)[field.key])
                //         ) {
                //           //Commenting below code for assigning fvalue for multiselect Dropdown
                //           // field.fValue = (this.selectedElement as any)[field.key]
                //           //   .map((item: any) => item.name)
                //           //   .join(', ');
                //           field.fValue = (this.selectedElement as any)[
                //             field.key
                //           ].map((item: any) => item._id);
                //           //  this.cdr.detectChanges();
                //         }
                //       }
                //       if (
                //         field.key != undefined &&
                //         // (field.key == 'key' ||
                //         field.key == 'primaryKey' &&
                //         // )
                //         // ||
                //         // field.key == 'dbConfig.dbType')
                //         element.action == 'create'
                //       ) {
                //         field.edit!.isEditable = true;
                //       } else if (field.key != undefined && field.key == 'key') {
                //         field.edit!.isEditable = false;
                //       }
                //       if (
                //         field.visibleType &&
                //         !field.visibleType?.includes(
                //           this.selectedElement.fType as number
                //         )
                //       ) {
                //         field.hidden = true;
                //       } else {
                //         field.hidden = false;
                //       }
                //       if (
                //         field.key != undefined &&
                //         (field.key == 'access.view' ||
                //           field.key == 'access.control')
                //       ) {
                //         const roles: any = [];
                //         this.roleList?.forEach((role: any) => {
                //           roles.push({
                //             key: role['_id'],
                //             label: role['name'],
                //           });
                //         });
                //         field.valueOptions = roles;
                //       }
                //     });
                //     //keeping a copy of feilds properties to compare changes while saving
                //     this.fieldsTabProperties.forEach((field) => {
                //       if (
                //         field.key != undefined &&
                //         field.fValue != undefined &&
                //         field.hidden != true
                //       ) {
                //         // if(field.key != 'valueOptions')
                //         this.fieldsNewCopy[field.key] = field.fValue;
                //         // if(field.key == 'valueOptions')
                //         // console.log('fieldsnewcopyval',field,field.fValue)
                //       }
                //     });
                //     this.cdr.detectChanges();
                //     this.magicNavLoader = false;
                //     this.isLoading = false;
                //     this.commonService.setMagicModeLoaderListener(false);
                //   },
                //   (err) => {
                //     this.isLoading = false;
                //     this.magicNavLoader = false;
                //     this.commonService.setMagicModeLoaderListener(false);
                //   }
                // );
                // this.toggleDisabledTabs(false);
                // // this.fieldsTabProperties[4].fValue =
                // // this.selectedElement?.query?.userQuery;
                // // this.fieldsTabProperties[4].fValue =
                // //   '_id == 1 and fields.desc == True and ( country_id == 001 or phone_sanitized == "" or ( email == "" and lang == "en_IN" ) or type == "contact" )';
                // this.selectTab(3, false);
            }
        }, (error) => {
            console.log('error while subscribing', error);
        });
    }
    loadNavGrid() {
        let hashmapNewField = this.newFieldList.reduce((acc, item) => {
            acc[item.id] = item;
            return acc;
        }, {});
        let hashmapComponents = this.componentList.reduce((acc, item) => {
            acc[item.id] = item;
            return acc;
        }, {});
        let i = 0;
        // console.log('Component grid ', this.componentGrid);
        if (!!this.componentGrid) {
            this.componentGrid.forEach((item) => {
                let contentElement = item.querySelector('.grid-stack-content');
                let id = '';
                if (contentElement !== null)
                    id = contentElement.id;
                if (hashmapComponents[id]) {
                    this.gridComponents.update(item, {
                        y: ((i - (i % 4)) / 4) * 2,
                        x: (i % 4) * 3,
                    });
                    i++;
                    const component = this.el.nativeElement.querySelector(`[data-target='components_${id}']`);
                    // item.style.visibility = 'visible';
                    this.renderer.setStyle(component, 'visibility', 'visible');
                }
                else {
                    // item.style.visibility = 'hidden';
                    const component = this.el.nativeElement.querySelector(`[data-target='components_${id}']`);
                    this.renderer.setStyle(component, 'visibility', 'hidden');
                }
                // console.log('These are grid', id, hashmapNewField, hashmapComponents);
            });
        }
        i = 0;
        if (!!this.newFieldGrid) {
            this.newFieldGrid.forEach((item) => {
                let contentElement = item.querySelector('.grid-stack-content');
                let id = '';
                if (contentElement !== null)
                    id = contentElement.id;
                if (hashmapNewField[id]) {
                    this.gridNewFields.update(item, {
                        y: ((i - (i % 4)) / 4) * 2,
                        x: (i % 4) * 3,
                    });
                    i++;
                    const element = this.el.nativeElement.querySelector(`[data-target='newFields_${id}']`);
                    this.renderer.setStyle(element, 'visibility', 'visible');
                }
                else {
                    const element = this.el.nativeElement.querySelector(`[data-target='newFields_${id}']`);
                    this.renderer.setStyle(element, 'visibility', 'hidden');
                }
            });
        }
    }
    changeNavGrid(url) {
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
                // Map indices to values in the original list
                this.componentList = navbarComponents[0].map((index) => COMPONENT_LIST[parseInt(index, 10)]);
                this.newFieldList = navbarComponents[1].map((index) => NEW_FIELD_LIST[parseInt(index, 10)]);
                this.newFieldListLength = Math.ceil(this.newFieldList.length / 4);
                if (navbarComponents.length < 2) {
                    this.existingFieldList = [];
                }
            }
            if (view == 'flow') {
                this.tabs[1].disabled = true;
                this.tabs[1].icon = 'disabledViewMap';
            }
            else {
                this.tabs[1].disabled = false;
                this.tabs[1].icon = 'viewMap';
            }
        }
        if (this.checkTypeExist() &&
            !this.router.url.includes('navbar?') &&
            !this.router.url.includes('list?'))
            this.getTypes();
        else {
            console.log(this.activatedRoute.snapshot.queryParams['developer'], ' developer');
            if (this.router.url.includes('detail?') &&
                !this.collection.includes('workflows')) {
                console.log('Data for changeNavGrid triggered');
                this.commonService.setTriggerGetViewMap([{ _id: '00000000' }]);
            }
        }
        this.loadNavGrid();
        // console.log(
        //   'These are grid items updated',
        //   this.gridComponents.getGridItems()
        // );
    }
    findViewMapbyFieldId(objects, fieldIdToFind) {
        function searchInObject(obj) {
            if (obj.view?.body) {
                for (let fieldId in obj.view.body) {
                    if (fieldId === fieldIdToFind) {
                        return obj;
                    }
                    // Recursively search within children
                    if (obj.view.body[fieldId].childs) {
                        const result = searchInChilds(obj.view.body[fieldId].childs, fieldIdToFind);
                        if (result) {
                            return obj;
                        }
                    }
                }
            }
            return null;
        }
        function searchInChilds(childs, fieldIdToFind) {
            for (let childId in childs) {
                if (childId === fieldIdToFind) {
                    return true; // Field ID found in children
                }
                if (childs[childId].childs) {
                    const foundInChilds = searchInChilds(childs[childId].childs, fieldIdToFind);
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
            if (this.navBarBodyPolicy[navbarKey]._id == this.paramsKey &&
                this.navBarBodyPolicy[navbarKey].dbConfig?.collectionType) {
                typeExists = true;
            }
            else {
            }
        }
        console.log('Type Exists', typeExists);
        if (typeExists) {
            this.isTypeCollection = true;
        }
        else {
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
        this.backendService.readv4(data).subscribe((result) => {
            this.isLoading = false;
            this.roleList = result.result.data.listTable;
        }, (err) => {
            this.isLoading = false;
        });
    }
    disbaleFieldsBasedonUrl(url) {
        if (url.includes('detail')) {
            this.isDetailPage = true;
            this.componentList.forEach((component) => {
                component.disabled = true;
            });
            this.newFieldList.forEach((component) => {
                component.disabled = true;
            });
        }
        else {
            this.isDetailPage = false;
            this.componentList.forEach((component) => {
                if (component.defaultDisabled)
                    component.disabled = true;
            });
            this.newFieldList.forEach((component) => {
                if (component.defaultDisabled)
                    component.disabled = true;
            });
        }
    }
    toggleDisabledTabs(disabled) {
        this.tabs.forEach((tab) => {
            if (tab.canBeDisabled) {
                tab.disabled = disabled;
            }
        });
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
        if (this.router.url.includes('search?') ||
            this.router.url.includes('navbar?')) {
            let url = this.router.url;
            url = url.replace('search?', 'list?');
            url = url.replace('navbar?', 'list?');
            url = url.replace('&magic=true', '');
            // url = url.replace(/&developer=(true|false)/, '');
            this.router.navigateByUrl(url);
        }
    }
    createDeviceTypeObjects(data) {
        const result = data.devicetypes_id.map((item, index) => ({
            key: item._id,
            label: item.devicetypes_id,
            // deviceTypeId: item._id,
        }));
        return result;
    }
    viewNameChange(event) {
        this.currentViewMapName = event.target.value;
    }
    saveViewMap() {
        let viewMapTabNew = {};
        // making a new copy to compare with viewmaptabcopy
        this.viewMapTabProperties.forEach((property) => {
            if (property.key != undefined &&
                property.fValue !== undefined &&
                property.hidden != true)
                viewMapTabNew[property.key] = property.fValue;
        });
        let changedData = getPartialEditValue(viewMapTabNew, this.viewMapTabCopy);
        let keys = Object.keys(changedData);
        const data = {};
        let sort = '';
        let sortOrder = '';
        this.viewMapTabProperties.forEach((value) => {
            if (value.isVisible) {
                if (value.key == 'sortBy') {
                    sort = value.fValue + ' sort ';
                }
                else if (value.key == 'sortOrder') {
                    sortOrder = value.fValue;
                }
                else if (value.key == 'lmt' && keys.includes('lmt')) {
                    console.log('fvalue of lmt ', parseInt(value.fValue));
                    if (parseInt(value.fValue) == 0) {
                        this.snackBar.openFromComponent(ToasterComponent, showAPIStatus([], 'Items Per Page must be greater than 0'));
                        this.isError = true;
                    }
                    else {
                        this.isError = false;
                    }
                    data[value.key] = parseInt(value.fValue);
                }
                else if (value.key != 'showHiddenElements' &&
                    !keys.includes('showHiddenElements') &&
                    keys.includes(value.key)) {
                    data[value.key] = value.fValue;
                }
            }
        });
        sort += sortOrder;
        if (sort.length > 0 &&
            (keys.includes('sortBy') || keys.includes('sortOrder')))
            data['srt'] = sort;
        //resetting oldproperties with new properties
        this.viewMapTabCopy = viewMapTabNew;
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
        if (data._id && Object.keys(data).length == 1) {
            this.snackBar.openFromComponent(ToasterComponent, {
                duration: 2000,
                horizontalPosition: 'start',
                verticalPosition: 'bottom',
                data: {
                    isInfo: true,
                    title: 'No changes to save',
                },
            });
        }
        else {
            if (!this.isError) {
                this.commonService.setMagicModeLoaderListener(true);
                this.backendService.updateAPI(viewMapData).subscribe((result) => {
                    let apiResponse = returnAPIStatus(result.data);
                    if (apiResponse.success) {
                        this.snackBar.openFromComponent(ToasterComponent, showAPIStatus(result.data || [{ isSuccess: true }], result.message || result.body?.message));
                        //updating viewmap with new data and calling setCompleteViewMap
                        Object.keys(data).forEach((key) => {
                            if (result.data[0].data.saveSearch) {
                                this.completeViewMap[key] = [result.data[0].data.saveSearch];
                            }
                            else {
                                this.completeViewMap[key] = data[key];
                            }
                        });
                        this.commonService.setCompleteViewMap(this.completeViewMap);
                        this.commonService.setMagicModeLoaderListener(false);
                        // this.commonService.changePage(0);
                    }
                    else {
                        this.commonService.setMagicModeLoaderListener(false);
                        this.snackBar.openFromComponent(ToasterComponent, showAPIStatus([], result.data[apiResponse.failedIndex || 0].message));
                    }
                }, (error) => {
                    this.commonService.setMagicModeLoaderListener(false);
                    this.snackBar.openFromComponent(ToasterComponent, showAPIStatus([], error.error.message));
                });
            }
        }
    }
    saveFieldView() {
        let fieldviews = {};
        let fieldsViewsOld = {};
        this.fieldsViewProperties.forEach((field) => {
            if (field.key != undefined &&
                field.fValue != undefined &&
                field.hidden != true)
                fieldsViewsOld[field.key] = field.fValue;
        });
        const selectedElementKeys = Object.keys(this.selectedElement);
        selectedElementKeys.forEach((key) => {
            if (FIELDVIEW_PROPERTIES.includes(key)) {
                fieldviews[key] = this.selectedElement[key];
            }
            if (key.includes('theme') &&
                !(typeof this.selectedElement[key] == 'string')) {
                //!WHY IS THIS COMMENTED?
                // fieldviews[key] = JSON.parse((this.selectedElement as any)[key]);
            }
        });
        fieldviews = unflattenObject(fieldviews);
        // fieldviews['1240'].theme = JSON.parse(fieldviews['1240'].theme || {});
        this.fieldsViewProperties.forEach((fieldview) => {
            fieldviews[fieldview.key] = fieldview.fValue;
        });
        fieldviews = unflattenObject(fieldviews);
        // return;
        // this.previousFieldView= unflattenObject(previousFieldView)
        if (fieldviews['1240']?.valRepresentation == 12 ||
            fieldviews['1240']?.valRepresentation == 28) {
            fieldviews['1240'].layout.rows = 2;
        }
        else {
            fieldviews['1240'].layout.rows = 1;
        }
        if (this.previousFieldView['1240']?.valRepresentation !==
            fieldviews['1240']?.valRepresentation) {
            // this.valRepresentationChanged.emit({
            let oldValue = this.previousFieldView;
            let newValue = fieldviews;
            // });
            this.commonService.setFieldViewValRep(oldValue, newValue);
        }
        //!WHY IS THIS
        if (fieldviews['1240'].valRepresentation === REV_VAL_REPRESENTATION['CHIP']) {
            // fieldviews['1240'].visibility = 3; //Only value
        }
        console.log('$fieldVIWEvalue ', structuredClone(fieldviews));
        if (fieldviews['_id']) {
            delete fieldviews['_id'];
        }
        if (![12, 21].includes(this.selectedElement.fType) &&
            fieldviews['allowedView']) {
            //if field is type modal or submodal
            delete fieldviews['allowedView'];
        }
        if (this.selectedElement.fType != 103 && fieldviews['formType']) {
            delete fieldviews['formType'];
        }
        if (this.selectedElement.fType != 19 &&
            this.selectedElement.fType != 8 &&
            this.selectedElement.fType != 6 &&
            fieldviews['headerContents']) {
            delete fieldviews['headerContents'];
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
        console.log('Fieldviews for update in navbar', fieldviews);
        if (fieldviews && fieldviews.headerContents) {
            switch (this.selectedElement.fType) {
                case 19:
                    // fieldviews.headerContents.push(0,2)
                    fieldviews.headerContents = Array.from(new Set([...fieldviews.headerContents, ...[0, 2]]));
                    break;
                case 8:
                    if (!this.isDataTable) {
                        // fieldviews.headerContents.push(0,2)
                        fieldviews.headerContents = Array.from(new Set([...fieldviews.headerContents, ...[0, 2]]));
                    }
                    break;
                case 6:
                    // fieldviews.headerContents.push(0,2)
                    fieldviews.headerContents = Array.from(new Set([...fieldviews.headerContents, ...[0, 2]]));
                    break;
            }
        }
        this.commonService.setMagicModeLoaderListener(true);
        this.backendService.updateAPI(fieldViewData).subscribe((fieldResult) => {
            let apiResponse = returnAPIStatus(fieldResult.data);
            if (apiResponse.success) {
                if (isNotPresent(this.selectedElement.isTable)) {
                    this.commonService.setUpdateDataInPolicyListener({
                        type: 'fieldView',
                        data: fieldResult.data[0].data,
                    });
                    // this.commonService.changePage(0);
                }
                this.commonService.setMagicModeLoaderListener(false);
                this.autoResizeTable(this.selectedElement.fieldviews_id || '');
                // this.notifyMain();
                this.snackBar.openFromComponent(ToasterComponent, showAPIStatus(fieldResult.data || [{ isSuccess: true }], fieldResult.message || fieldResult.body.message));
            }
            else {
                this.commonService.setMagicModeLoaderListener(false);
                this.snackBar.openFromComponent(ToasterComponent, showAPIStatus([], fieldResult.data[apiResponse.failedIndex || 0].message));
            }
        }, (error) => {
            this.commonService.setMagicModeLoaderListener(false);
            this.snackBar.openFromComponent(ToasterComponent, showAPIStatus([], error.error.message));
        });
    }
    setSelectedElementProperty(value, key) {
        if (value?.value) {
            this.selectedElement[key] = value.value;
        }
        else {
            this.selectedElement[key] = value;
        }
        this.selectedElement = structuredClone(this.selectedElement);
    }
    autoResizeTable(id) {
        this.commonService.setAutoResizeTable(id);
    }
    deleteViewMap() { }
    deleteFieldView() {
        this.alertModalPolicy['00000123']['1240']['name'] =
            'Are you sure you want to delete this fieldview?';
        const deleteFieldViewAlert = this.dialog.open(PopupComponent, {
            height: '15rem', // 55rem
            width: '28rem', // 35rem
            data: {
                key: 'Delete Field View',
                title: `Delete Fieldview`,
                theme: {
                    color: 'red',
                    height: '2rem',
                },
                selectedElement: this.selectedElement,
                elementType: 7,
                buttonLabel: 'Delete',
                buttonIcon: 'magicDelete',
                buttonStyle: {
                    width: '4.5rem !important',
                    'justify-content': 'space-evenly !important',
                    height: '2rem !important',
                    color: '#F36565',
                    'border-radius': '4px !important',
                    'padding-inline-start': '4px',
                    position: 'absolute',
                    right: '1.5rem',
                },
                fType: 'deleteFieldView',
                modalPolicy: this.alertModalPolicy,
            },
        });
        console.log('This is the selected element', this.selectedElement);
        this.deleteFieldViewSubscription = deleteFieldViewAlert
            .afterClosed()
            .subscribe((data) => {
            if (data == 'deleteFieldView') {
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
        let fields = {};
        this.fieldsTabProperties.forEach((field) => {
            if (field.key != undefined &&
                field.fValue != undefined &&
                field.hidden != true)
                fields[field.key] = field.fValue;
        });
        //storing a backup of fields
        this.fieldsOldCopy = fields;
        fields = getPartialEditValue(fields, this.fieldsNewCopy);
        let keys = Object.keys(fields);
        if ((fields['access.view'] && fields['access.view'].length > 0) ||
            (fields['access.control'] &&
                fields['access.control'].length > 0 &&
                (keys.includes('access.view') || keys.includes('access.control')))) {
            fields['accessControl'] = true;
        }
        else if ((fields['access.view'] && fields['access.view'].length == 0) ||
            (fields['access.control'] && fields['access.control'].length == 0)) {
            fields['accessControl'] = false;
        }
        fields = unflattenObject(fields);
        //if key is changed for m2o for m2m change localKey of relation as well
        if (fields.key &&
            (this.selectedElement.fType == 7 || this.selectedElement.fType == 8)) {
            fields['relation.localKey'] = fields.key;
        }
        //storing fields id to track in viewmap
        this.updateFieldId = this.selectedElement._id;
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
        if (fields._id && Object.keys(fields).length == 1) {
            this.snackBar.openFromComponent(ToasterComponent, {
                duration: 2000,
                horizontalPosition: 'start',
                verticalPosition: 'bottom',
                data: {
                    isInfo: true,
                    title: 'No changes to save',
                },
            });
        }
        else {
            // return;
            this.commonService.setMagicModeLoaderListener(true);
            this.backendService.updateAPI(fieldData).subscribe((fieldResult) => {
                let apiResponse = returnAPIStatus(fieldResult.data);
                if (apiResponse.success) {
                    this.commonService.setMagicModeLoaderListener(false);
                    //updating original values with user entered values
                    Object.keys(this.fieldsOldCopy).forEach((eachKey) => {
                        let origKey = 'original' + eachKey.charAt(0).toUpperCase() + eachKey.slice(1);
                        if (this.selectedElement[origKey] !== undefined &&
                            Object.keys(fieldResult.data[0].data).includes(eachKey)) {
                            fieldResult.data[0].data[origKey] =
                                this.fieldsOldCopy[eachKey];
                        }
                    });
                    console.log('final field data with original updated ', fieldResult.data[0]);
                    //notify view that policy has changed
                    this.commonService.setUpdateDataInPolicyListener({
                        type: 'field',
                        data: fieldResult.data[0].data,
                    });
                    //CAN REMOVE THIS
                    this.commonService.setUpdate(this.completeViewMap.view);
                    this.snackBar.openFromComponent(ToasterComponent, showAPIStatus(fieldResult.data || [{ isSuccess: true }], fieldResult.message || fieldResult.body.message));
                }
                else {
                    this.snackBar.openFromComponent(ToasterComponent, showAPIStatus([], fieldResult.data[apiResponse.failedIndex || 0].message));
                    this.commonService.setMagicModeLoaderListener(false);
                }
                // this.notifyMain();
            }, (error) => {
                this.commonService.setMagicModeLoaderListener(false);
                this.snackBar.openFromComponent(ToasterComponent, showAPIStatus([], error.error.message));
            });
        }
    }
    deleteField() {
        this.alertModalPolicy['00000123']['1240']['name'] =
            'Are you sure you want to delete this field?';
        const deleteFieldAlert = this.dialog.open(PopupComponent, {
            height: '15rem', // 55rem
            width: '28rem', // 35rem
            data: {
                key: 'Delete Field',
                title: `Delete Field`,
                theme: {
                    color: 'red',
                    height: '2rem',
                },
                selectedElement: this.selectedElement,
                elementType: 7,
                buttonLabel: 'Delete',
                buttonIcon: 'magicDelete',
                buttonStyle: {
                    width: '4.5rem !important',
                    'justify-content': 'space-evenly !important',
                    height: '2rem !important',
                    color: '#F36565',
                    'border-radius': '4px !important',
                    'padding-inline-start': '4px',
                    position: 'absolute',
                    right: '1.5rem',
                },
                fType: 'deleteField',
                modalPolicy: this.alertModalPolicy,
            },
        });
        this.deleteFieldSubscription = deleteFieldAlert
            .afterClosed()
            .subscribe((data) => {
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
    initializeGridStack() {
        const components = document.getElementById('gridComponents');
        const newFields = document.getElementById('gridNewFields');
        if (components) {
            if (this.gridComponents) {
                this.gridComponents.destroy();
            }
            this.gridComponents = GridStack.init(this.rowOptionsComponents, components);
            this.gridComponents.column(12);
            this.gridComponents.enableResize(false, true);
            this.componentGrid = this.gridComponents.getGridItems();
            this.gridComponents.on('dragstart', (event, el) => {
                const componentData = NEW_COMPONENT_DATA;
                let node = el.gridstackNode || {};
                this.draggedItem = {
                    x: structuredClone(node.x),
                    y: structuredClone(node.y),
                    w: node.w,
                    h: node.h,
                };
                let isCanvas = false;
                if (el.getAttribute('id') == 'components') {
                    const componentId = el.childNodes[0].getAttribute('id');
                    if (componentData[componentId][0].fType == '8') {
                        isCanvas = true;
                    }
                }
                if (el.getAttribute('id') == 'components') {
                    const componentId = el.childNodes[0].getAttribute('id');
                    if (componentData[componentId][0].fType == '101') {
                        node.h = 1;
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
            });
            this.gridComponents.on('dragstop', (event, el) => {
                this.gridComponents.update(el, {
                    w: 1,
                    x: this.draggedItem.x,
                    y: this.draggedItem.y,
                    h: 1,
                });
                this.commonService.setWidgetDragStop(event, el);
                this.loadNavGrid();
            });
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
            gridItems.forEach((item) => {
                this.gridNewFields.update(item, { noResize: true });
            });
            this.gridNewFields.on('dragstart', (event, el) => {
                let node = el.gridstackNode || {};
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
                    node.w = 12;
                    node.h = 1;
                }
                this.commonService.setWidgetDragStart(event, el);
            });
            this.gridNewFields.on('dragstop', (event, el) => {
                this.gridNewFields.update(el, {
                    w: 1,
                    x: this.draggedItem.x,
                    y: this.draggedItem.y,
                    h: 1,
                });
                this.commonService.setWidgetDragStop(event, el);
                this.loadNavGrid();
            });
        }
        this.loadNavGrid();
    }
    toggleHiddenElements(event) {
        this.commonService.setHiddenElements(event);
    }
    ngAfterViewInit() {
        setTimeout(() => {
            this.initializeGridStack();
        }, 50);
    }
    ngOnDestroy() {
        if (this.updateDataInPolicySubscription)
            this.updateDataInPolicySubscription.unsubscribe();
        if (this.navigationBarSubscription)
            this.navigationBarSubscription.unsubscribe();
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
        if (this.getMagicNavbarDataSubscription) {
            this.getMagicNavbarDataSubscription.unsubscribe();
        }
        this.dataInMagicNavBarSubscription &&
            this.dataInMagicNavBarSubscription.unsubscribe();
        this.tableColumListenerSubscription &&
            this.tableColumListenerSubscription.unsubscribe();
        this.queryParamsSubscription && this.queryParamsSubscription.unsubscribe();
        this.routerEventSubscription && this.routerEventSubscription.unsubscribe();
    }
    trackByIndex(index, item) {
        // Assuming each item has a unique fieldviews_id or key
        return index;
    }
    trackByKey(index, item) {
        // Assuming each item has a unique fieldviews_id or key
        return item.key;
    }
    openAdvanceProperties(activeTab) {
        const openMagicModal = this.dialog.open(MagicModalComponent, {
            height: '75vh',
            width: '75vw',
            data: {
                currentTab: activeTab,
                field: this.selectedElement,
            },
        });
    }
    openAdvanceViewMapProperties(activeTab) {
        const viewMapId = this.commonService.getViewDetails().viewMapId;
        const openMagicModal = this.dialog.open(MagicModalComponent, {
            height: '75vh',
            width: '75vw',
            data: {
                currentTab: activeTab,
                field: { _id: viewMapId, name: this.completeViewMap.name },
            },
        });
    }
    navigateBack() {
        let urlObj = this.commonService.getUrl();
        if ((urlObj?.view != undefined || urlObj?.view != null) &&
            (urlObj?.queryParams != undefined || urlObj?.queryParams != null)) {
            this.disableBack = true;
            this.commonService.setUrl(null);
            this.router.navigate([urlObj?.view], {
                queryParams: urlObj?.queryParams,
            });
            console.log('getting url back true', urlObj, this.disableBack);
        }
    }
    populateFieldAndFieldViewTab(element, parentGridKey) {
        let fields = {};
        let fieldViews = {};
        let extra = {};
        // getBifurcatedDataFromField(flattenObj(element), fields, fieldViews, extra);
        let flattenedElement = flattenObj(element);
        console.log('THIS IS THE SELECTED ELEMENT', flattenedElement);
        this.isLoading = true;
        this.magicNavLoader = true;
        // let editingFieldView = {
        //   ...flattenObj(data.result.fieldView[0].view),
        //   fieldviews_id: structuredClone(data.result.fieldView[0]._id),
        // };
        // const editingField = flattenObj(data.result.data);
        // editingFieldView = flattenObj(editingFieldView);
        this.selectedElement = flattenedElement;
        this.selectedElement['parentGridKey'] = parentGridKey;
        if ((this.router.url.includes('list?') &&
            this.paramsKey != this.collectionId) ||
            element.systemField) {
            this.disableFieldDeleteBtn = true;
        }
        else {
            this.disableFieldDeleteBtn = false;
        }
        const selectedKeys = Object.keys(this.selectedElement);
        this.fieldsViewProperties.forEach((field) => {
            if (field.key != undefined &&
                selectedKeys.includes(field.key)) {
                field.fValue = this.selectedElement[field.key];
            }
            console.log('THIS IS THE FIELD', field);
            if ((field.key == 'readSource' || field.key == 'partialEdit') &&
                !selectedKeys.includes(field.key)) {
                field.fValue = undefined;
            }
            if (field.key == 'formType' &&
                !selectedKeys.includes(field.key)) {
                field.fValue = [];
            }
            if (field.visibleType &&
                !field.visibleType?.includes(this.selectedElement.fType)) {
                field.hidden = true;
            }
            else {
                field.hidden = false;
            }
        });
        this.fieldsTabProperties.forEach((field) => {
            // field.fValuex` = '';
            if (field.key != undefined &&
                selectedKeys.includes(field.key)) {
                if (!Array.isArray(this.selectedElement[field.key])) {
                    if (this.selectedElement[field.key] == undefined ||
                        this.selectedElement[field.key] == null) {
                        field.fValue = '';
                    }
                    else {
                        field.fValue = this.selectedElement[field.key];
                        // assigning orignal value eg. originalTheme, originalName if present
                        let key = field.key.charAt(0).toUpperCase() + field.key.slice(1);
                        if (this.selectedElement[`original${key}`] !=
                            undefined) {
                            field.fValue =
                                this.selectedElement[`original${key}`];
                            console.log('copy of original for affecteds', this.selectedElement, key, field.key);
                        }
                    }
                    // this.cdr.detectChanges();
                }
                else if (Array.isArray(this.selectedElement[field.key]) &&
                    field.key == 'valueOptions') {
                    field.fValue = this.selectedElement[field.key];
                    // assigning orignal value if present
                    let key = field.key.charAt(0).toUpperCase() + field.key.slice(1);
                    if (this.selectedElement[`original${key}`] !=
                        undefined) {
                        field.fValue =
                            this.selectedElement[`original${key}`];
                        console.log('copy of original for affected', this.selectedElement, key, field.key);
                    }
                }
                else if (Array.isArray(this.selectedElement[field.key])) {
                    //Commenting below code for assigning fvalue for multiselect Dropdown
                    // field.fValue = (this.selectedElement as any)[field.key]
                    //   .map((item: any) => item.name)
                    //   .join(', ');
                    field.fValue = this.selectedElement[field.key].map((item) => item._id);
                    //  this.cdr.detectChanges();
                }
            }
            if (field.key != undefined &&
                // (field.key == 'key' ||
                field.key == 'primaryKey' &&
                // )
                // ||
                // field.key == 'dbConfig.dbType')
                element.action == 'create') {
                field.edit.isEditable = true;
            }
            else if (field.key != undefined && field.key == 'key') {
                field.edit.isEditable = false;
            }
            if ((field.visibleType &&
                !field.visibleType?.includes(this.selectedElement.fType)) ||
                (field.key === 'visible.isVisible' &&
                    (this.selectedElement.key === '_id' ||
                        this.selectedElement.key === 'name')) ||
                field.key === 'access.view' ||
                field.key === 'access.control') {
                field.hidden = true;
            }
            else {
                field.hidden = false;
            }
            if (field.key != undefined &&
                (field.key == 'access.view' || field.key == 'access.control')) {
                const roles = [];
                this.roleList?.forEach((role) => {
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
            if (field.key != undefined &&
                field.fValue != undefined &&
                field.hidden != true) {
                // if(field.key != 'valueOptions')
                this.fieldsNewCopy[field.key] = field.fValue;
                // if(field.key == 'valueOptions')
                // console.log('fieldsnewcopyval',field,field.fValue)
            }
        });
        this.cdr.detectChanges();
        this.magicNavLoader = false;
        this.isLoading = false;
        this.commonService.setMagicModeLoaderListener(false);
        this.toggleDisabledTabs(false);
        this.selectTab(3, false);
    }
};
__decorate([
    Output()
], MagicNavbarComponent.prototype, "valRepresentationChanged", void 0);
MagicNavbarComponent = __decorate([
    Component({
        selector: 'app-magic-navbar',
        templateUrl: './magic-navbar.component.html',
        styleUrls: ['./magic-navbar.component.scss'],
    })
], MagicNavbarComponent);
export { MagicNavbarComponent };
//# sourceMappingURL=magic-navbar.component.js.map