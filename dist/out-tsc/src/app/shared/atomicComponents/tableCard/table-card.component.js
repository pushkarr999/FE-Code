import { __decorate } from "tslib";
import { Component, Input } from '@angular/core';
import { filter } from 'rxjs';
import { addAffectee, applyAffectedv2, findObjectByKey, getKeysFromViewMap, isPresent, localToUtc, makeGridsterPolicy, newGETFormat, returnAPIStatus, showAPIStatus, } from 'src/app/utilities/helpers';
import { ToasterComponent } from '../toaster/toaster.component';
import { DeleteFilterModalComponent } from '../deleteFilterModal/delete-filter-modal.component';
import { AddRecourceModalComponent } from '../addResourceModal/add-resource-modal.component';
import { AFFECTED_ACTION, CTA_ACCESS_ENUM, EMPTY_VALUES_PER_VALUETYPE, REV_TYPE_ENUM, REV_VAL_REPRESENTATION, VAL_REPRESENTATION, VALUE_TYPE_ENUM, } from 'src/app/utilities/constants/constants';
let TableCardComponent = class TableCardComponent {
    constructor(commonService, backendService, activatedRoute, router, snackBar, dialog, location) {
        this.commonService = commonService;
        this.backendService = backendService;
        this.activatedRoute = activatedRoute;
        this.router = router;
        this.snackBar = snackBar;
        this.dialog = dialog;
        this.location = location;
        this.isElementSelectedInMagicMode = false;
        this.tableCardLoading = false;
        this.isMagicModeEnabled = false;
        this.viewMapId = '';
        this.limitFromViewMap = 15;
        this.resourcePerPage = 15;
        this.sortInViewMap = '';
        this.activePage = 1;
        this.noAcesss = false;
        this.relatedCollectionName = '';
        this.tableKeys = [];
        this.fieldViewIds = [];
        this.fieldProjection = {};
        this.sfgData = {
            sfg_type: 'list', // 'list' 'group'
        };
        this.tableData = {};
        this.resourceId = '';
        this.viewMapSource = '';
        this.gridstackBodyOptions = {
            cellHeight: 24,
        };
        this.gridstackHeaderOptions = {
            column: 60,
            cellHeight: 24,
            acceptWidgets: false,
            float: true,
        };
        this.readAPIData = {};
        this.resourceType = '';
        this.collectionId = '';
        this.m2mRows = [];
        this.oldM2mRows = [];
        this.m2mIds = [];
        this.originalFValue = [];
        this.textTitleElement = {
            '500': {
                defaultView: 1,
                visible: false,
                valRepresentation: 0,
                visibility: 1,
                layout: {
                    x: 1,
                    y: 0,
                    rows: 2,
                    cols: 8,
                },
                theme: {
                    'font-size': '16px',
                    'font-weight': '500',
                    'line-height': '20.8px',
                    color: '#212529',
                },
            },
            '600': {
                defaultView: 1,
                visible: false,
                valRepresentation: 0,
                visibility: 1,
                layout: {
                    x: 1,
                    y: 0,
                    rows: 2,
                    cols: 8,
                },
                theme: {
                    'font-size': '16px',
                    'font-weight': '500',
                    'line-height': '20.8px',
                    color: '#212529',
                },
            },
            '900': {
                defaultView: 1,
                visible: false,
                valRepresentation: 0,
                visibility: 1,
                layout: {
                    x: 1,
                    y: 0,
                    rows: 2,
                    cols: 8,
                },
                theme: {
                    'font-size': '16px',
                    'font-weight': '500',
                    'line-height': '20.8px',
                    color: '#212529',
                },
            },
            '1240': {
                '1240': { isVisible: true },
                defaultView: 1,
                visible: {
                    isVisible: true,
                    condition: {
                        dependentField: [],
                        expr: '',
                    },
                },
                valRepresentation: 0,
                visibility: 1,
                layout: {
                    x: 0,
                    y: 0,
                    rows: 2,
                    cols: 15,
                },
                theme: {
                    'font-weight': '500 !important',
                    'line-height': '20.8px !important',
                    color: '#212529 !important',
                    'margin-right': '1.5rem !important',
                    'margin-left': '1.5rem !important',
                    'margin-top': '16px !important',
                },
                isVisible: true,
                name: this.element?.name ? this.element.name : 'PLACEHOLDER NAME',
                placeHolder: 'Text Title',
                fType: 3,
                key: 'textTitleManyToMany00061643',
                _id: '00061644',
                fieldviews_id: '00061458',
                edit: {
                    isEditable: false,
                    condition: {
                        dependentField: [],
                        expr: '',
                    },
                },
                access_view: true,
                access_control: true,
                accessControl: false,
                relation: {
                    source: '',
                    localKey: '',
                    queryKey: '',
                    projectionKey: '',
                    expr: null,
                    rfType: null,
                },
            },
            '1440': {
                defaultView: 1,
                visible: false,
                valRepresentation: 0,
                visibility: 1,
                layout: {
                    x: 1,
                    y: 0,
                    rows: 2,
                    cols: 8,
                },
                theme: {
                    'font-size': '16px',
                    'font-weight': '500',
                    'line-height': '20.8px',
                    color: '#212529',
                },
            },
            key: 'textTitleManyToMany00061643',
            fieldviews_id: '00061458',
            allowedView: [0, 1, 2],
            _id: '00061644',
            name: this.element?.name ? this.element.name : 'PLACEHOLDER NAME',
            valueType: 3,
            valueOptions: [{}],
            create: {
                canStore: false,
                condition: {
                    dependentField: [],
                    expr: '',
                },
            },
            edit: {
                isEditable: false,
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
                condition: {
                    dependentField: [],
                    expr: '',
                },
                conditionalSend: [],
            },
            onDelete: {
                dType: 3,
                value: null,
                type: 0,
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
            realTimeUpdate: true,
            read: {
                getSource: 0,
                condition: {
                    dependentField: [],
                    expr: '',
                },
            },
            fType: 3,
            copyValue: true,
            help: 'Text Title',
            typeId: ['00000000'],
            relation: {
                source: '',
                localKey: '',
                queryKey: '',
                projectionKey: '',
                expr: null,
                rfType: null,
            },
            dbConfig: {
                collectionType: false,
                dbType: 0,
                source: 'fields',
                idex: false,
                primaryKey: '_id',
            },
            orgs_id: ['00000039'],
            groups: [],
            groups_id: [],
            group: [],
            systemField: false,
            placeHolder: 'Text Title',
            logChanges: true,
            createdAt: 1741352183,
            createdBy: '00000000',
            updatedAt: 1741352183,
            updatedBy: '00000000',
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
                value: 0,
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
            __v: 0,
            access_view: true,
            access_control: true,
            originalValueOptions: [{}],
            originalHelp: 'Text Title',
            originalName: 'm2m droppeddd ',
            tempfValue: null,
            fValue: null,
        };
        this.fetchDataButton = {
            '500': {
                defaultView: 1,
                visible: false,
                valRepresentation: 24,
                visibility: 1,
                layout: {
                    x: 52,
                    y: 2,
                    rows: 2,
                    cols: 7,
                },
            },
            '600': {
                defaultView: 1,
                visible: false,
                valRepresentation: 24,
                visibility: 1,
                layout: {
                    x: 52,
                    y: 2,
                    rows: 2,
                    cols: 7,
                },
            },
            '900': {
                defaultView: 1,
                visible: false,
                valRepresentation: 24,
                visibility: 1,
                layout: {
                    x: 52,
                    y: 2,
                    rows: 2,
                    cols: 7,
                },
            },
            '1240': {
                defaultView: 1,
                visible: {
                    isVisible: true,
                    condition: {
                        dependentField: [],
                        expr: '',
                    },
                },
                valRepresentation: 7,
                fIcon: 'fetch',
                visibility: 1,
                layout: {
                    x: 57,
                    y: 0,
                    rows: 2,
                    cols: 3,
                },
                theme: {
                    width: '16px',
                    height: '16px',
                    stroke: '#6C757D',
                    'margin-top': '12px',
                    cursor: 'pointer',
                    'margin-left': '20%',
                },
                isVisible: true,
                name: 'fetch',
                cta: {
                    click: {
                        type: 0,
                        detail: {
                            url: 'fetchData',
                        },
                    },
                },
                placeHolder: 'Paginator',
                fType: 107,
                key: 'fetchInfluxTable00026101',
                _id: '00026103',
                fieldviews_id: '00025080',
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
            '1440': {
                defaultView: 1,
                visible: false,
                valRepresentation: 24,
                visibility: 1,
                layout: {
                    x: 52,
                    y: 2,
                    rows: 2,
                    cols: 7,
                },
            },
            fieldviews_id: '00025080',
            key: 'fetchInfluxTable00026101',
            cta: {
                click: {
                    type: 0,
                    detail: {
                        url: 'fetchData',
                    },
                },
            },
            allowedView: [0, 1, 2],
            _id: '00026103',
            name: 'fetch',
            valueType: 1,
            valueOptions: [{}],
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
                sendToDevice: true,
                conditionalSend: [],
                condition: {
                    dependentField: [],
                    expr: '',
                },
            },
            onDelete: {
                dType: 3,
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
            realTimeUpdate: true,
            read: {
                getSource: 0,
                condition: {
                    dependentField: [],
                    expr: '',
                },
            },
            fType: 107,
            copyValue: true,
            help: 'Paginator',
            typeId: ['00000000'],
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
                source: '00000019_pd',
                idex: false,
                primaryKey: '_id',
            },
            orgs_id: ['00000002'],
            groups: [],
            groups_id: [],
            group: [],
            systemField: false,
            placeHolder: 'Paginator',
            logChanges: true,
            createdAt: 1740561178,
            createdBy: '00000056',
            updatedAt: 1740561178,
            updatedBy: '00000056',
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
                isDefault: false,
                value: 0,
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
            __v: 0,
            access_view: true,
            access_control: true,
            originalValueOptions: [{}],
            originalHelp: 'Paginator',
            originalName: 'fetch',
        };
        this.toggleButtonElement = {
            '1240': {
                valRepresentation: 19,
                layout: {
                    rows: 2,
                    cols: 5,
                    x: 49,
                    y: 0,
                },
                theme: {
                    'margin-top': '12px',
                },
                visibility: 2,
                isVisible: true,
                name: 'Edit',
                cta: {
                    click: {
                        type: 0,
                        detail: {
                            url: 'editModeToggle',
                        },
                    },
                },
                visible: {
                    isVisible: true,
                    condition: {
                        dependentField: [],
                        expr: '',
                    },
                },
                placeHolder: 'Enter Value',
                fValue: false,
                fType: 106,
                key: 'toggleArrayOfObject00024225',
                _id: '00024229',
                fieldviews_id: '00023082',
                tempfValue: false,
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
                },
            },
            fieldviews_id: '00023082',
            key: 'toggleArrayOfObject00024225',
            cta: {
                click: {
                    type: 0,
                    detail: {
                        url: 'editModeToggle',
                    },
                },
            },
            _id: '00024229',
            name: 'Edit',
            valueType: 3,
            valueOptions: [{}],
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
                updateSource: 0,
                sendToDevice: false,
                condition: {
                    dependentField: [],
                    expr: '',
                },
                conditionalSend: [],
            },
            onDelete: {
                dType: 3,
                value: null,
                type: 0,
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
            fType: 106,
            copyValue: true,
            help: '',
            typeId: [],
            relation: {
                expr: null,
                source: null,
                localKey: '',
                queryKey: null,
                projectionKey: null,
            },
            dbConfig: {
                dbType: 0,
                source: 'devices',
                idex: false,
                primaryKey: '_id',
                collectionType: false,
            },
            orgs_id: ['00000002'],
            groups: [],
            group: [],
            systemField: false,
            placeHolder: 'Enter Value',
            logChanges: false,
            createdAt: 1738841656,
            createdBy: '00000000',
            updatedAt: 1738841656,
            updatedBy: '00000000',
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
                isDefault: false,
                value: 0,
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
            __v: 0,
            access_view: true,
            access_control: true,
            originalValueOptions: [{}],
            originalHelp: '',
            originalName: 'Edit',
            tempfValue: false,
            fValue: false,
        };
        this.paginatorElement = {
            '500': {
                defaultView: 1,
                visible: false,
                valRepresentation: 24,
                visibility: 1,
                layout: {
                    x: 52,
                    y: 2,
                    rows: 2,
                    cols: 7,
                },
            },
            '600': {
                defaultView: 1,
                visible: false,
                valRepresentation: 24,
                visibility: 1,
                layout: {
                    x: 52,
                    y: 2,
                    rows: 2,
                    cols: 7,
                },
            },
            '900': {
                defaultView: 1,
                visible: false,
                valRepresentation: 24,
                visibility: 1,
                layout: {
                    x: 52,
                    y: 2,
                    rows: 2,
                    cols: 7,
                },
            },
            '1240': {
                defaultView: 1,
                visible: {
                    isVisible: true,
                    condition: {
                        dependentField: [],
                        expr: '',
                    },
                },
                valRepresentation: 24,
                visibility: 1,
                layout: {
                    x: 50,
                    y: 0,
                    rows: 2,
                    cols: 8,
                },
                theme: {
                    margin: '1px',
                },
                isVisible: true,
                name: 'Paginator',
                itemCount: 1,
                placeHolder: 'Paginator',
                page_type: 'table_card',
                itemPerPage: 15,
                pageNumber: 1,
                fType: 20,
                key: 'paginator',
                _id: '00061645',
                fieldviews_id: '00061459',
                edit: {
                    isEditable: false,
                    condition: {
                        dependentField: [],
                        expr: '',
                    },
                },
                access_view: true,
                access_control: true,
                accessControl: false,
                relation: {
                    source: '',
                    localKey: '',
                    queryKey: '',
                    projectionKey: '',
                    expr: null,
                    rfType: null,
                },
            },
            '1440': {
                defaultView: 1,
                visible: false,
                valRepresentation: 24,
                visibility: 1,
                layout: {
                    x: 52,
                    y: 2,
                    rows: 2,
                    cols: 7,
                },
            },
            fieldviews_id: '00061459',
            key: 'paginator',
            allowedView: [0, 1, 2],
            _id: '00061645',
            name: 'Paginator',
            valueType: 1,
            valueOptions: [{}],
            create: {
                canStore: false,
                condition: {
                    dependentField: [],
                    expr: '',
                },
            },
            edit: {
                isEditable: false,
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
                condition: {
                    dependentField: [],
                    expr: '',
                },
                conditionalSend: [],
            },
            onDelete: {
                dType: 3,
                value: null,
                type: 0,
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
                sys: "orgs_id eq '$orgs_id'",
                default: '',
            },
            validation: [],
            realTimeUpdate: true,
            read: {
                getSource: 0,
                condition: {
                    dependentField: [],
                    expr: '',
                },
            },
            fType: 20,
            copyValue: true,
            help: 'Paginator',
            typeId: ['00000000'],
            relation: {
                source: '',
                localKey: '',
                queryKey: '',
                projectionKey: '',
                expr: null,
                rfType: null,
            },
            dbConfig: {
                collectionType: false,
                dbType: 0,
                source: 'fields',
                idex: false,
                primaryKey: '_id',
            },
            orgs_id: ['00000039'],
            groups: [],
            groups_id: [],
            group: [],
            systemField: false,
            placeHolder: 'Paginator',
            logChanges: true,
            createdAt: 1741352183,
            createdBy: '00000000',
            updatedAt: 1741352183,
            updatedBy: '00000000',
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
                value: 0,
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
            __v: 0,
            access_view: true,
            access_control: true,
            originalValueOptions: [{}],
            originalHelp: 'Paginator',
            originalName: 'Paginator',
            tempfValue: null,
            fValue: null,
            itemCount: 1,
            itemPerPage: 15,
            pageNumber: 1,
        };
        this.kebabMenuElement = {
            '1240': {
                layout: {
                    x: 58,
                    y: 0,
                    rows: 2,
                    cols: 1,
                },
                theme: {
                    width: '24px',
                    height: '24px',
                    'margin-top': '53%',
                },
                valRepresentation: 7,
                fIcon: 'kebab',
                visibility: 1,
                canEdit: false,
                isVisible: true,
                name: 'Options',
                visible: {
                    isVisible: true,
                    condition: {
                        dependentField: [],
                        expr: '',
                    },
                },
                placeHolder: 'Enter Value',
                childs: {},
                fType: 106,
                key: 'kebabMenuManyToMany00061643',
                _id: '00061646',
                fieldviews_id: '00061460',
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
            fieldviews_id: '00061460',
            key: 'kebabMenuManyToMany00061643',
            childs: {
                '00061647': {
                    '1240': {
                        theme: {
                            color: 'var(--body-regular)',
                            display: 'flex',
                            'justify-items': 'flex-start',
                            'justify-content': 'flex-start !important',
                        },
                        layout: {
                            x: 0,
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
                        name: 'Unassign',
                        cta: {
                            click: {
                                type: 0,
                                detail: {
                                    url: 'removeRelationManyToMany',
                                    view: '',
                                },
                            },
                        },
                        placeHolder: '',
                        fType: 0,
                        key: 'removeRelationManyToMany00061643',
                        _id: '00061647',
                        fieldviews_id: '00061461',
                        parent: 'Options',
                        parentGridKey: '00061646',
                        affected: [
                            {
                                action: [2, 0],
                                dependentFields: ['00061470', '00061456'],
                                expr: "function showBtn(data){\n    let show = false;\n    if(data.txfnuqjlhq){\n        for(let lT of data.txfnuqjlhq){\n            if(lT.check) show = true;\n        }\n    }\n    return { 'edit.isEditable': show };\n}",
                            },
                        ],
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
                    fieldviews_id: '00061461',
                    key: 'removeRelationManyToMany00061643',
                    affected: [
                        {
                            action: [2, 0],
                            dependentFields: ['00061470', '00061456'],
                            expr: "function showBtn(data){\n    let show = false;\n    if(data.txfnuqjlhq){\n        for(let lT of data.txfnuqjlhq){\n            if(lT.check) show = true;\n        }\n    }\n    return { 'edit.isEditable': show };\n}",
                        },
                    ],
                    cta: {
                        click: {
                            type: 0,
                            detail: {
                                url: 'removeRelationManyToMany',
                                view: '',
                            },
                        },
                    },
                    _id: '00061647',
                    name: 'Unassign',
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
                        updateSource: 0,
                        sendToDevice: false,
                        condition: {
                            dependentField: [],
                            expr: '',
                        },
                        conditionalSend: [],
                    },
                    onDelete: {
                        dType: 3,
                        value: null,
                        type: 0,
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
                    fType: 0,
                    copyValue: true,
                    help: '',
                    typeId: [],
                    relation: {
                        expr: null,
                        source: null,
                        localKey: '',
                        queryKey: null,
                        projectionKey: null,
                        rfType: null,
                    },
                    dbConfig: {
                        dbType: 0,
                        source: 'fields',
                        idex: false,
                        primaryKey: '_id',
                        collectionType: false,
                    },
                    orgs_id: ['00000039'],
                    groups: [],
                    groups_id: [],
                    group: [],
                    systemField: true,
                    placeHolder: '',
                    logChanges: false,
                    createdAt: 1741352183,
                    createdBy: '00000000',
                    updatedAt: 1741352183,
                    updatedBy: '00000000',
                    state: 0,
                    accessControl: false,
                    access: {
                        view: ['00000001'],
                        control: ['00000001'],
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
                        value: 0,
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
                    __v: 0,
                    parent: 'Options',
                    parentGridKey: '00061646',
                    access_view: true,
                    access_control: true,
                    originalValueOptions: [{}],
                    originalHelp: '',
                    originalName: 'Unassgin',
                    tempfValue: null,
                    fValue: null,
                },
                // '00061648': {
                //   '1240': {
                //     theme: {
                //       color: 'var(--body-regular)',
                //       display: 'flex',
                //       'justify-items': 'flex-start',
                //       'justify-content': 'flex-start !important',
                //     },
                //     layout: {
                //       x: 0,
                //       y: 4,
                //       rows: 2,
                //       cols: 1,
                //     },
                //     visible: {
                //       isVisible: true,
                //       condition: {
                //         dependentField: [],
                //         expr: '',
                //       },
                //     },
                //     valRepresentation: 2,
                //     fIcon: '',
                //     isVisible: true,
                //     name: 'Export',
                //     cta: {
                //       click: {
                //         type: 0,
                //         detail: {
                //           url: 'export',
                //           view: '',
                //         },
                //       },
                //     },
                //     placeHolder: '',
                //     fType: 0,
                //     key: 'exportManyToMany00061643',
                //     _id: '00061648',
                //     fieldviews_id: '00061462',
                //     parent: 'Options',
                //     parentGridKey: '00061646',
                //     edit: {
                //       isEditable: true,
                //       condition: {
                //         dependentField: [],
                //         expr: '',
                //       },
                //     },
                //     access_view: true,
                //     access_control: true,
                //     accessControl: false,
                //     relation: {
                //       expr: null,
                //       source: null,
                //       localKey: '',
                //       queryKey: null,
                //       projectionKey: null,
                //       rfType: null,
                //     },
                //   },
                //   fieldviews_id: '00061462',
                //   key: 'exportManyToMany00061643',
                //   cta: {
                //     click: {
                //       type: 0,
                //       detail: {
                //         url: 'export',
                //         view: '',
                //       },
                //     },
                //   },
                //   _id: '00061648',
                //   name: 'Export',
                //   valueType: 0,
                //   valueOptions: [{}],
                //   create: {
                //     canStore: false,
                //     condition: {
                //       dependentField: [],
                //       expr: '',
                //     },
                //   },
                //   edit: {
                //     isEditable: true,
                //     condition: {
                //       dependentField: [],
                //       expr: '',
                //     },
                //   },
                //   visible: {
                //     isVisible: true,
                //     condition: {
                //       dependentField: [],
                //       expr: '',
                //     },
                //   },
                //   updt: {
                //     updateSource: 0,
                //     sendToDevice: false,
                //     condition: {
                //       dependentField: [],
                //       expr: '',
                //     },
                //     conditionalSend: [],
                //   },
                //   onDelete: {
                //     dType: 3,
                //     value: null,
                //     type: 0,
                //   },
                //   parsing: {
                //     ui2db: {
                //       dependentField: [],
                //       parsing: '',
                //     },
                //     db2ui: {
                //       dependentField: [],
                //       parsing: '',
                //     },
                //     device2db: {
                //       dependentField: [],
                //       parsing: '',
                //     },
                //     db2device: {
                //       dependentField: [],
                //       parsing: '',
                //     },
                //   },
                //   expr: {
                //     user: '',
                //     sys: '',
                //     default: '',
                //   },
                //   validation: [],
                //   realTimeUpdate: false,
                //   read: {
                //     getSource: 0,
                //     condition: {
                //       dependentField: [],
                //       expr: '',
                //     },
                //   },
                //   fType: 0,
                //   copyValue: true,
                //   help: '',
                //   typeId: [],
                //   relation: {
                //     expr: null,
                //     source: null,
                //     localKey: '',
                //     queryKey: null,
                //     projectionKey: null,
                //     rfType: null,
                //   },
                //   dbConfig: {
                //     dbType: 0,
                //     source: 'fields',
                //     idex: false,
                //     primaryKey: '_id',
                //     collectionType: false,
                //   },
                //   orgs_id: ['00000039'],
                //   groups: [],
                //   groups_id: [],
                //   group: [],
                //   systemField: true,
                //   placeHolder: '',
                //   logChanges: false,
                //   createdAt: 1741352183,
                //   createdBy: '00000000',
                //   updatedAt: 1741352183,
                //   updatedBy: '00000000',
                //   state: 0,
                //   accessControl: false,
                //   access: {
                //     view: ['00000001'],
                //     control: ['00000001'],
                //     crt: [],
                //     updt: [],
                //     dlt: [],
                //   },
                //   parentId: [],
                //   value: null,
                //   isDefault: false,
                //   unit: {
                //     value: null,
                //     autoScalling: false,
                //     resolution: null,
                //     condition: {
                //       dependentField: [],
                //       expr: '',
                //     },
                //   },
                //   defv: {
                //     isDefault: false,
                //     value: 0,
                //     condition: {
                //       dependentField: [],
                //       expr: '',
                //     },
                //   },
                //   reqv: {
                //     isRequired: false,
                //     condition: {
                //       dependentField: [],
                //       expr: '',
                //     },
                //   },
                //   chkv: {
                //     isValueCheck: false,
                //     condition: {
                //       dependentField: [],
                //       expr: '',
                //     },
                //   },
                //   unqv: {
                //     isUnique: false,
                //     condition: {
                //       dependentField: [],
                //       expr: '',
                //     },
                //   },
                //   childOf: [],
                //   __v: 0,
                //   parent: 'Options',
                //   parentGridKey: '00061646',
                //   access_view: true,
                //   access_control: true,
                //   originalValueOptions: [{}],
                //   originalHelp: '',
                //   originalName: 'Export',
                //   tempfValue: null,
                //   fValue: null,
                // },
                '00061649': {
                    '1240': {
                        theme: {
                            color: 'var(--body-regular)',
                            display: 'flex',
                            'justify-items': 'flex-start',
                            'justify-content': 'flex-start !important',
                        },
                        affected: [
                            {
                                action: [2, 0],
                                dependentFields: ['00023082'],
                                expr: "function showBtn(data){        \n    let show = false;       \n    if(data.toggleArrayOfObject00024225){ //key of edit mode toggle\n        show = true       \n        }   \n    return { 'edit.isEditable': show }\n}",
                            },
                        ],
                        layout: {
                            x: 0,
                            y: 2,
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
                        name: 'Assign',
                        cta: {
                            click: {
                                type: 0,
                                detail: {
                                    url: 'addRelationManyToMany',
                                    view: '',
                                },
                            },
                        },
                        placeHolder: '',
                        fType: 0,
                        key: 'addManyToMany00061643',
                        _id: '00061649',
                        fieldviews_id: '00061463',
                        parent: 'Options',
                        parentGridKey: '00061646',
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
                    affected: [
                        {
                            action: [2, 0],
                            dependentFields: ['00023082'],
                            expr: "function showBtn(data){        \n    let show = false;       \n    if(data.toggleArrayOfObject00024225){ //key of edit mode toggle\n        show = true       \n        }   \n    return { 'edit.isEditable': show }\n}",
                        },
                    ],
                    fieldviews_id: '00061463',
                    key: 'addManyToMany00061643',
                    cta: {
                        click: {
                            type: 0,
                            detail: {
                                url: 'addRelationManyToMany',
                                view: '',
                            },
                        },
                    },
                    _id: '00061649',
                    name: 'Assign',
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
                        updateSource: 0,
                        sendToDevice: false,
                        condition: {
                            dependentField: [],
                            expr: '',
                        },
                        conditionalSend: [],
                    },
                    onDelete: {
                        dType: 3,
                        value: null,
                        type: 0,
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
                    fType: 0,
                    copyValue: true,
                    help: '',
                    typeId: [],
                    relation: {
                        expr: null,
                        source: null,
                        localKey: '',
                        queryKey: null,
                        projectionKey: null,
                        rfType: null,
                    },
                    dbConfig: {
                        dbType: 0,
                        source: 'fields',
                        idex: false,
                        primaryKey: '_id',
                        collectionType: false,
                    },
                    orgs_id: ['00000039'],
                    groups: [],
                    groups_id: [],
                    group: [],
                    systemField: true,
                    placeHolder: '',
                    logChanges: false,
                    createdAt: 1741352183,
                    createdBy: '00000000',
                    updatedAt: 1741352183,
                    updatedBy: '00000000',
                    state: 0,
                    accessControl: false,
                    access: {
                        view: ['00000001'],
                        control: ['00000001'],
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
                        value: 0,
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
                    __v: 0,
                    parent: 'Options',
                    parentGridKey: '00061646',
                    access_view: true,
                    access_control: true,
                    originalValueOptions: [{}],
                    originalHelp: '',
                    originalName: 'Add',
                    tempfValue: null,
                    fValue: null,
                },
            },
            _id: '00061646',
            name: 'Options',
            valueType: 3,
            valueOptions: [{}],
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
                updateSource: 0,
                sendToDevice: false,
                condition: {
                    dependentField: [],
                    expr: '',
                },
                conditionalSend: [],
            },
            onDelete: {
                dType: 3,
                value: null,
                type: 0,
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
            fType: 106,
            copyValue: true,
            help: '',
            typeId: [],
            relation: {
                expr: null,
                source: null,
                localKey: '',
                queryKey: null,
                projectionKey: null,
                rfType: null,
            },
            dbConfig: {
                dbType: 0,
                source: 'fields',
                idex: false,
                primaryKey: '_id',
                collectionType: false,
            },
            orgs_id: ['00000039'],
            groups: [],
            groups_id: [],
            group: [],
            systemField: false,
            placeHolder: 'Enter Value',
            logChanges: false,
            createdAt: 1741352183,
            createdBy: '00000000',
            updatedAt: 1741352183,
            updatedBy: '00000000',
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
                value: 0,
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
            __v: 0,
            access_view: true,
            access_control: true,
            originalValueOptions: [{}],
            originalHelp: '',
            originalName: 'Options',
            tempfValue: null,
            fValue: null,
        };
        this.removeElement = {
            '1240': {
                theme: {
                    color: 'var(--body-regular)',
                    display: 'flex',
                    'justify-items': 'flex-start',
                    'justify-content': 'flex-start !important',
                },
                layout: {
                    x: 0,
                    y: 3,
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
                name: 'Unassign',
                cta: {
                    click: {
                        type: 0,
                        detail: {
                            url: 'removeRelationManyToMany',
                            view: '',
                        },
                    },
                },
                placeHolder: '',
                fType: 0,
                key: 'removeRelationManyToMany00061643',
                _id: '00061647',
                fieldviews_id: '00061461',
                parent: 'Options',
                parentGridKey: '00061646',
                affected: [
                    {
                        action: [2, 0],
                        dependentFields: ['00062138', '00062146'],
                        expr: "function showBtn(data){\n    let show = false;\n    if(data.ayatepiitn){\n        for(let lT of data.ayatepiitn){\n            if(lT.check) show = true;\n        }\n    }\n    return { 'edit.isEditable': show };\n}",
                    },
                ],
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
            fieldviews_id: '00061461',
            key: 'removeRelationManyToMany00061643',
            affected: [
                {
                    action: [2, 0],
                    dependentFields: ['00062138', '00062146'],
                    expr: "function showBtn(data){\n    let show = false;\n    if(data.ayatepiitn){\n        for(let lT of data.ayatepiitn){\n            if(lT.check) show = true;\n        }\n    }\n    return { 'edit.isEditable': show };\n}",
                },
            ],
            cta: {
                click: {
                    type: 0,
                    detail: {
                        url: 'removeRelationManyToMany',
                        view: '',
                    },
                },
            },
            _id: '00061647',
            name: 'Unassign',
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
                updateSource: 0,
                sendToDevice: false,
                condition: {
                    dependentField: [],
                    expr: '',
                },
                conditionalSend: [],
            },
            onDelete: {
                dType: 3,
                value: null,
                type: 0,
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
            fType: 0,
            copyValue: true,
            help: '',
            typeId: [],
            relation: {
                expr: null,
                source: null,
                localKey: '',
                queryKey: null,
                projectionKey: null,
                rfType: null,
            },
            dbConfig: {
                dbType: 0,
                source: 'fields',
                idex: false,
                primaryKey: '_id',
                collectionType: false,
            },
            orgs_id: ['00000039'],
            groups: [],
            groups_id: [],
            group: [],
            systemField: true,
            placeHolder: '',
            logChanges: false,
            createdAt: 1741352183,
            createdBy: '00000000',
            updatedAt: 1741352183,
            updatedBy: '00000000',
            state: 0,
            accessControl: false,
            access: {
                view: ['00000001'],
                control: ['00000001'],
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
                value: 0,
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
            __v: 0,
            parent: 'Options',
            parentGridKey: '00061646',
            access_view: true,
            access_control: true,
            originalValueOptions: [{}],
            originalHelp: '',
            originalName: 'Unassign',
            tempfValue: null,
            fValue: null,
        };
        this.addElement = {
            '1240': {
                theme: {
                    color: 'var(--body-regular)',
                    display: 'flex',
                    'justify-items': 'flex-start',
                    'justify-content': 'flex-start !important',
                },
                layout: {
                    x: 0,
                    y: 2,
                    rows: 2,
                    cols: 1,
                },
                affected: [
                    {
                        action: [2, 0],
                        dependentFields: ['00023082'],
                        expr: "function showBtn(data){        \n    let show = false;       \n    if(data.toggleArrayOfObject00024225){ //key of edit mode toggle\n        show = true       \n        }   \n    return { 'edit.isEditable': show }\n}",
                    },
                ],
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
                name: 'Assign',
                cta: {
                    click: {
                        type: 0,
                        detail: {
                            url: 'addRelationManyToMany',
                            view: '',
                        },
                    },
                },
                placeHolder: '',
                fType: 0,
                key: 'addManyToMany00061643',
                _id: '00061649',
                fieldviews_id: '00061463',
                parent: 'Options',
                parentGridKey: '00061646',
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
            affected: [
                {
                    action: [2, 0],
                    dependentFields: ['00023082'],
                    expr: "function showBtn(data){        \n    let show = false;       \n    if(data.toggleArrayOfObject00024225){ //key of edit mode toggle\n        show = true       \n        }   \n    return { 'edit.isEditable': show }\n}",
                },
            ],
            fieldviews_id: '00061463',
            key: 'addManyToMany00061643',
            cta: {
                click: {
                    type: 0,
                    detail: {
                        url: 'addRelationManyToMany',
                        view: '',
                    },
                },
            },
            _id: '00061649',
            name: 'Assign',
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
                updateSource: 0,
                sendToDevice: false,
                condition: {
                    dependentField: [],
                    expr: '',
                },
                conditionalSend: [],
            },
            onDelete: {
                dType: 3,
                value: null,
                type: 0,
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
            fType: 0,
            copyValue: true,
            help: '',
            typeId: [],
            relation: {
                expr: null,
                source: null,
                localKey: '',
                queryKey: null,
                projectionKey: null,
                rfType: null,
            },
            dbConfig: {
                dbType: 0,
                source: 'fields',
                idex: false,
                primaryKey: '_id',
                collectionType: false,
            },
            orgs_id: ['00000039'],
            groups: [],
            groups_id: [],
            group: [],
            systemField: true,
            placeHolder: '',
            logChanges: false,
            createdAt: 1741352183,
            createdBy: '00000000',
            updatedAt: 1741352183,
            updatedBy: '00000000',
            state: 0,
            accessControl: false,
            access: {
                view: ['00000001'],
                control: ['00000001'],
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
                value: 0,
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
            __v: 0,
            parent: 'Options',
            parentGridKey: '00061646',
            access_view: true,
            access_control: true,
            originalValueOptions: [{}],
            originalHelp: '',
            originalName: 'Add',
            tempfValue: null,
            fValue: null,
        };
        this.deviceTypesAddRelationElement = {
            '1240': {
                theme: {
                    color: 'var(--body-regular)',
                    display: 'flex',
                    'justify-items': 'flex-start',
                    'justify-content': 'flex-start !important',
                },
                affected: [
                    {
                        action: [2, 0],
                        dependentFields: ['00023082'],
                        expr: "function showBtn(data){        \n    let show = false;       \n    if(data.toggleArrayOfObject00024225){ //key of edit mode toggle\n        show = true       \n        }   \n    return { 'edit.isEditable': show }\n}",
                    },
                ],
                layout: {
                    x: 0,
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
                name: 'Add',
                cta: {
                    click: {
                        type: 0,
                        detail: {
                            url: 'addRelationManyToManyDeviceTypes',
                            view: '',
                        },
                    },
                },
                placeHolder: '',
                fType: 0,
                key: 'addManyToMany00061643',
                _id: '00061649',
                fieldviews_id: '00061463',
                parent: 'Options',
                parentGridKey: '00061646',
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
            affected: [
                {
                    action: [2, 0],
                    dependentFields: ['00023082'],
                    expr: "function showBtn(data){        \n    let show = false;       \n    if(data.toggleArrayOfObject00024225){ //key of edit mode toggle\n        show = true       \n        }   \n    return { 'edit.isEditable': show }\n}",
                },
            ],
            fieldviews_id: '00061463',
            key: 'addManyToMany00061643',
            cta: {
                click: {
                    type: 0,
                    detail: {
                        url: 'addRelationManyToManyDeviceTypes',
                        view: '',
                    },
                },
            },
            _id: '00061649',
            name: 'Add',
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
                updateSource: 0,
                sendToDevice: false,
                condition: {
                    dependentField: [],
                    expr: '',
                },
                conditionalSend: [],
            },
            onDelete: {
                dType: 3,
                value: null,
                type: 0,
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
            fType: 0,
            copyValue: true,
            help: '',
            typeId: [],
            relation: {
                expr: null,
                source: null,
                localKey: '',
                queryKey: null,
                projectionKey: null,
                rfType: null,
            },
            dbConfig: {
                dbType: 0,
                source: 'fields',
                idex: false,
                primaryKey: '_id',
                collectionType: false,
            },
            orgs_id: ['00000039'],
            groups: [],
            groups_id: [],
            group: [],
            systemField: true,
            placeHolder: '',
            logChanges: false,
            createdAt: 1741352183,
            createdBy: '00000000',
            updatedAt: 1741352183,
            updatedBy: '00000000',
            state: 0,
            accessControl: false,
            access: {
                view: ['00000001'],
                control: ['00000001'],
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
                value: 0,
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
            __v: 0,
            parent: 'Options',
            parentGridKey: '00061646',
            access_view: true,
            access_control: true,
            originalValueOptions: [{}],
            originalHelp: '',
            originalName: 'Add',
            tempfValue: null,
            fValue: null,
        };
        this.addRowsElement = {
            '1240': {
                theme: {
                    color: 'var(--body-regular)',
                    display: 'flex',
                    'justify-items': 'flex-start',
                    'justify-content': 'flex-start !important',
                },
                layout: {
                    x: 0,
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
                name: 'Add',
                cta: {
                    click: {
                        type: 0,
                        detail: {
                            url: 'addRowsArrayOfObjects',
                            view: '',
                        },
                    },
                },
                placeHolder: '',
                fType: 0,
                key: 'addRows00061774',
                _id: '00061780',
                fieldviews_id: '00061701',
                parent: 'Options',
                parentGridKey: '00061777',
                affected: [
                    {
                        action: [2, 0],
                        dependentFields: ['00023082'],
                        expr: "function showBtn(data){        \n    let show = false;       \n    if(data.toggleArrayOfObject00024225){ //key of edit mode toggle\n        show = true       \n        }   \n    return { 'edit.isEditable': show }\n}",
                    },
                ],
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
            fieldviews_id: '00061701',
            key: 'addRows00061774',
            cta: {
                click: {
                    type: 0,
                    detail: {
                        url: 'addRowsArrayOfObjects',
                        view: '',
                    },
                },
            },
            affected: [
                {
                    action: [2, 0],
                    dependentFields: ['00023082'],
                    expr: "function showBtn(data){        \n    let show = false;       \n    if(data.toggleArrayOfObject00024225){ //key of edit mode toggle\n        show = true       \n        }   \n    return { 'edit.isEditable': show }\n}",
                },
            ],
            _id: '00061780',
            name: 'Add',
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
                updateSource: 0,
                sendToDevice: false,
                condition: {
                    dependentField: [],
                    expr: '',
                },
                conditionalSend: [],
            },
            onDelete: {
                dType: 3,
                value: null,
                type: 0,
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
            fType: 0,
            copyValue: true,
            help: '',
            typeId: [],
            relation: {
                expr: null,
                source: null,
                localKey: '',
                queryKey: null,
                projectionKey: null,
                rfType: null,
            },
            dbConfig: {
                dbType: 0,
                source: 'allvalrepresentationtests',
                idex: false,
                primaryKey: '_id',
                collectionType: false,
            },
            orgs_id: ['00000039'],
            groups: [],
            groups_id: [],
            group: [],
            systemField: true,
            placeHolder: '',
            logChanges: false,
            createdAt: 1741685953,
            createdBy: '00000088',
            updatedAt: 1741685953,
            updatedBy: '00000088',
            state: 0,
            accessControl: false,
            access: {
                view: ['00000001'],
                control: ['00000001'],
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
                value: 0,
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
            __v: 0,
            parent: 'Options',
            parentGridKey: '00061777',
            access_view: true,
            access_control: true,
            originalValueOptions: [{}],
            originalHelp: '',
            originalName: 'Add',
            tempfValue: null,
            fValue: null,
        };
        this.deleteRowsElement = {
            '1240': {
                theme: {
                    color: 'var(--body-regular)',
                    display: 'flex',
                    'justify-items': 'flex-start',
                    'justify-content': 'flex-start !important',
                },
                layout: {
                    x: 0,
                    y: 2,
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
                name: 'Delete',
                cta: {
                    click: {
                        type: 0,
                        detail: {
                            url: 'deleteRowsArrayOfObjects',
                            view: '',
                        },
                    },
                },
                placeHolder: '',
                fType: 0,
                key: 'deleteRows00061774',
                _id: '00061781',
                fieldviews_id: '00061702',
                parent: 'Options',
                parentGridKey: '00061777',
                affected: [
                    {
                        action: [2, 0],
                        dependentFields: ['00023082'],
                        expr: "function showBtn(data){        \n    let show = false;       \n    if(data.toggleArrayOfObject00024225){ //key of edit mode toggle\n        show = true       \n        }   \n    return { 'edit.isEditable': show }\n}",
                    },
                ],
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
            fieldviews_id: '00061702',
            key: 'deleteRows00061774',
            cta: {
                click: {
                    type: 0,
                    detail: {
                        url: 'deleteRowsArrayOfObjects',
                        view: '',
                    },
                },
            },
            affected: [
                {
                    action: [2, 0],
                    dependentFields: ['00023082'],
                    expr: "function showBtn(data){        \n    let show = false;       \n    if(data.toggleArrayOfObject00024225){ //key of edit mode toggle\n        show = true       \n        }   \n    return { 'edit.isEditable': show }\n}",
                },
            ],
            _id: '00061781',
            name: 'Delete',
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
                updateSource: 0,
                sendToDevice: false,
                condition: {
                    dependentField: [],
                    expr: '',
                },
                conditionalSend: [],
            },
            onDelete: {
                dType: 3,
                value: null,
                type: 0,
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
            fType: 0,
            copyValue: true,
            help: '',
            typeId: [],
            relation: {
                expr: null,
                source: null,
                localKey: '',
                queryKey: null,
                projectionKey: null,
                rfType: null,
            },
            dbConfig: {
                dbType: 0,
                source: 'allvalrepresentationtests',
                idex: false,
                primaryKey: '_id',
                collectionType: false,
            },
            orgs_id: ['00000039'],
            groups: [],
            groups_id: [],
            group: [],
            systemField: true,
            placeHolder: '',
            logChanges: false,
            createdAt: 1741685953,
            createdBy: '00000088',
            updatedAt: 1741685953,
            updatedBy: '00000088',
            state: 0,
            accessControl: false,
            access: {
                view: ['00000001'],
                control: ['00000001'],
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
                value: 0,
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
            __v: 0,
            parent: 'Options',
            parentGridKey: '00061777',
            access_view: true,
            access_control: true,
            originalValueOptions: [{}],
            originalHelp: '',
            originalName: 'Delete',
            tempfValue: null,
            fValue: null,
        };
        this.saveButtonElement = {
            '1240': {
                layout: {
                    x: 56,
                    y: 0,
                    rows: 2,
                    cols: 2,
                },
                theme: {
                    width: '24px',
                    height: '24px',
                    stroke: '#6C757D',
                    'margin-top': '12px',
                    cursor: 'pointer',
                    'margin-left': '20%',
                },
                valRepresentation: 7,
                fIcon: 'save',
                visibility: 1,
                canEdit: false,
                isVisible: true,
                name: 'Options',
                cta: {
                    click: {
                        type: 0,
                        detail: {
                            url: 'saveArrayOfObjects',
                            view: '',
                        },
                    },
                },
                visible: {
                    isVisible: true,
                    condition: {
                        dependentField: [],
                        expr: '',
                    },
                },
                placeHolder: 'Enter Value',
                fType: 106,
                key: 'saveArrayOfObject00024225',
                _id: '00024230',
                fieldviews_id: '00023083',
                affected: [
                    {
                        action: [2, 0],
                        dependentFields: ['00023082'],
                        expr: "function showBtn(data){        \n    let show = false;       \n    if(data.toggleArrayOfObject00024225){ //key of edit mode toggle\n        show = true       \n        }   \n    return { 'edit.isEditable': show }\n}",
                    },
                ],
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
                },
            },
            fieldviews_id: '00023083',
            key: 'saveArrayOfObject00024225',
            cta: {
                click: {
                    type: 0,
                    detail: {
                        url: 'saveArrayOfObjects',
                        view: '',
                    },
                },
            },
            affected: [
                {
                    action: [2, 0],
                    dependentFields: ['00023082'],
                    expr: "function showBtn(data){        \n    let show = false;       \n    if(data.toggleArrayOfObject00024225){ //key of edit mode toggle\n        show = true       \n        }   \n    return { 'edit.isEditable': show }\n}",
                },
            ],
            _id: '00024230',
            name: 'Options',
            valueType: 3,
            valueOptions: [{}],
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
                updateSource: 0,
                sendToDevice: false,
                condition: {
                    dependentField: [],
                    expr: '',
                },
                conditionalSend: [],
            },
            onDelete: {
                dType: 3,
                value: null,
                type: 0,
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
            fType: 106,
            copyValue: true,
            help: '',
            typeId: [],
            relation: {
                expr: null,
                source: null,
                localKey: '',
                queryKey: null,
                projectionKey: null,
            },
            dbConfig: {
                dbType: 0,
                source: 'devices',
                idex: false,
                primaryKey: '_id',
                collectionType: false,
            },
            orgs_id: ['00000002'],
            groups: [],
            group: [],
            systemField: false,
            placeHolder: 'Enter Value',
            logChanges: false,
            createdAt: 1738841656,
            createdBy: '00000000',
            updatedAt: 1738841656,
            updatedBy: '00000000',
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
                isDefault: false,
                value: 0,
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
            __v: 0,
            access_view: true,
            access_control: true,
            originalValueOptions: [{}],
            originalHelp: '',
            originalName: 'Options',
            tempfValue: null,
            fValue: null,
        };
        this.fetchForAoO = {
            '1240': {
                theme: {
                    color: 'var(--body-regular)',
                    display: 'flex',
                    'justify-items': 'flex-start',
                    'justify-content': 'flex-start !important',
                },
                layout: {
                    x: 0,
                    y: 6,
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
                name: 'Fetch',
                cta: {
                    click: {
                        type: 0,
                        detail: {
                            url: 'fetchData',
                            view: '',
                        },
                    },
                },
                placeHolder: '',
                fType: 0,
                key: 'fetchRows00024225',
                _id: '00025221',
                fieldviews_id: '00024468',
                parent: 'Options',
                parentGridKey: '00024228',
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
                },
            },
            fieldviews_id: '00024468',
            key: 'fetchRows00024225',
            cta: {
                click: {
                    type: 0,
                    detail: {
                        url: 'fetchData',
                        view: '',
                    },
                },
            },
            _id: '00025221',
            name: 'Fetch',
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
                updateSource: 0,
                sendToDevice: false,
                condition: {
                    dependentField: [],
                    expr: '',
                },
                conditionalSend: [],
            },
            onDelete: {
                dType: 3,
                value: null,
                type: 0,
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
            fType: 0,
            copyValue: true,
            help: '',
            typeId: [],
            relation: {
                expr: null,
                source: null,
                localKey: '',
                queryKey: null,
                projectionKey: null,
            },
            dbConfig: {
                dbType: 0,
                source: 'devices',
                idex: false,
                primaryKey: '_id',
                collectionType: false,
            },
            orgs_id: ['00000002'],
            groups: [],
            group: [],
            systemField: true,
            placeHolder: '',
            logChanges: false,
            createdAt: 1738841656,
            createdBy: '00000000',
            updatedAt: 1738841656,
            updatedBy: '00000000',
            state: 0,
            accessControl: false,
            access: {
                view: ['00000001'],
                control: ['00000001'],
                crt: [],
                updt: [],
                dlt: [],
            },
            parentId: [],
            value: null,
            isDefault: false,
            defv: {
                isDefault: false,
                value: 0,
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
            __v: 0,
            parent: 'Options',
            parentGridKey: '00024228',
            access_view: true,
            access_control: true,
            originalValueOptions: [{}],
            originalHelp: '',
            originalName: 'Fetch',
            tempfValue: null,
            fValue: null,
        };
        this.VAL_REPRESENTATION = VAL_REPRESENTATION;
        this.applyAffecteeSubscription = this.commonService
            .getApplyAffectee()
            .subscribe((data) => {
            if (data && data.field && !this.isMagicModeEnabled) {
                applyAffectedv2(data, this.gridstackPolicy, commonService, false, true);
            }
        });
        commonService.getTableCardValueChanges().subscribe((data) => {
            console.log('$tablecard $getTableCardValueChanges ', data);
            const rowId = data.id;
            const tableField = structuredClone(findObjectByKey(this.gridstackPolicy['body'], this.tableKeys[0].key));
            let rowValue = tableField['1240']?.fValue?.find((row) => {
                return row.idx == rowId || row._id == rowId;
            });
            if (isPresent(rowValue) && data && data.aff && !this.isMagicModeEnabled) {
                const affected = { field: data.aff };
                rowValue = applyAffectedv2(affected, this.gridstackPolicy, commonService, false, true, rowValue);
                tableField.fValue = tableField.fValue.map((row) => {
                    if ((row.idx !== undefined &&
                        rowValue.idx !== undefined &&
                        row.idx === rowValue.idx) ||
                        (row.idx === undefined &&
                            rowValue.idx === undefined &&
                            row._id === rowValue._id)) {
                        row = rowValue;
                    }
                    return row;
                });
                commonService.setTableCardAffectedChanges(tableField);
                // }
            }
        });
    }
    ngOnInit() {
        this.commonService.setGridInitialized(this.element.parentGridKey);
        //we need resource ID to fetch data of table
        this.activatedRouteSubscription = this.activatedRoute.queryParams.subscribe((params) => {
            if (params['resourceId'] != undefined) {
                this.resourceId = params['resourceId'];
            }
            if (params['collectionId'] != undefined) {
                this.collectionId = params['collectionId'];
            }
            if (this.router.url.includes('magic=true') &&
                this.commonService.getMagicModeAccess() == true) {
                this.isMagicModeEnabled = true;
            }
            else {
                this.isMagicModeEnabled = false;
            }
        });
        //this is a typical cta listener
        this.subscription = this.commonService
            .getCtaListener()
            .subscribe((element) => {
            // If headerContents is not present, run the subscribe logic directly
            if (!this.element.headerContents ||
                element.parentGridKey === this.element.fieldviews_id) {
                if (element.fieldviews_id &&
                    this.isFieldviewsIdPresent(this.viewMap.view, element.fieldviews_id)) {
                    if (element.cta) {
                        if (element.cta['click']?.type == 0 && !this.isMagicModeEnabled) {
                            this.ctaFunctionCaller(element);
                        }
                    }
                }
            }
        });
        //this is responsible for change page in table_card
        this.pageListenerSubscription = this.commonService
            .getPageListener()
            .pipe(filter((page) => typeof page !== 'object' ||
            (typeof page == 'object' && page.parentGridKey != undefined)))
            .subscribe((page) => {
            console.log('$tablecard THIS IS THE PAGE', page);
            if (!this.element.headerContents ||
                page.parentGridKey === this.element.fieldviews_id) {
                if (typeof page !== 'object') {
                    this.activePage = page;
                }
                else {
                    this.activePage = page.page;
                }
                this.callReadApi();
            }
        });
        //this selects table card
        this.selectedSubscription = this.commonService
            .getSelectedElement()
            .subscribe((elementKey) => {
            console.log('$tablecard This is a table card', elementKey);
            if (elementKey.key == this.element._id) {
                this.isElementSelectedInMagicMode =
                    !this.isElementSelectedInMagicMode;
            }
            else if (elementKey.key != 'addTab') {
                this.isElementSelectedInMagicMode = false;
            }
        });
        if (this.element.fType == 8) {
            if (this.saveButtonElement?.cta?.click?.detail?.url)
                this.saveButtonElement.cta.click.detail.url = 'saveM2M';
            if (this.saveButtonElement['1240']?.cta?.click?.detail?.url)
                this.saveButtonElement['1240'].cta.click.detail.url = 'saveM2M';
        }
        this.checkAccess();
    }
    checkAccess() {
        // this.fetchDataButton.
        this.handleAccessBasedonCta(this.toggleButtonElement);
        this.handleAccessBasedonCta(this.removeElement);
        this.handleAccessBasedonCta(this.addElement);
        this.handleAccessBasedonCta(this.addRowsElement);
        this.handleAccessBasedonCta(this.deleteRowsElement);
        this.handleAccessBasedonCta(this.saveButtonElement);
    }
    handleAccessBasedonCta(field) {
        const CTA_URL = this.toggleButtonElement.cta.click.detail.url;
        const CTA_OBJ = CTA_ACCESS_ENUM[CTA_URL];
        const navbarFieldsData = this.commonService?.getNavbarFieldsData();
        const roleId = this.commonService?.getUserCredentials().roleId;
        // 🔄 Find related modals for each source
        const relatedModals = CTA_OBJ?.map((sourceObj) => {
            let source = field?.dbConfig?.source;
            if (sourceObj.key === 1) {
                source = field.relation?.source;
            }
            else if (sourceObj.key === 2) {
                source = sourceObj.collection;
            }
            return navbarFieldsData?.find((field) => field.key === source);
        });
        console.log('$eidtable', roleId, relatedModals, field);
        const anyAccessDenied = relatedModals.some((relatedModal, index) => {
            if (relatedModal?.accessControl) {
                return CTA_OBJ[index].accessKeys.some((key) => !relatedModal?.access[key]?.includes(roleId));
            }
            return false;
        });
        // ❌ If any relatedModal has accessControl true AND denies access, disable editability
        if (anyAccessDenied) {
            field.edit.isEditable = false;
        }
    }
    ngAfterViewInit() {
        //this function calls read API
        if (this.element._id) {
            //fetch saved viewMap
            this.viewMap = this.commonService.getOtherViewMaps()[this.element._id];
            this.viewMapId =
                this.commonService.getOtherViewMaps()[this.element._id]._id;
            this.viewMapSource =
                this.commonService.getOtherViewMaps()[this.element._id].source;
            this.gridstackPolicy = structuredClone(this.viewMap.view);
            this.originalFValue = structuredClone(this.element.fValue);
            if (this.checkIfhasRelationSourceAccess()) {
                this.callReadApi();
            }
        }
    }
    checkIfhasRelationSourceAccess() {
        const navbarFieldsData = this.commonService?.getNavbarFieldsData();
        const roleId = this.commonService?.getUserCredentials().roleId;
        // 🔄 Find related modals for each source
        let source = this.element?.relation?.source;
        const relatedModal = navbarFieldsData?.find((field) => field.key === source);
        console.log('$checkIfhasRelationSourceAccess', roleId, relatedModal);
        const anyAccessDenied = !relatedModal?.access['view']?.includes(roleId);
        this.relatedCollectionName = relatedModal?.name || '';
        // ❌ If any relatedModal has accessControl true AND denies access, disable editability
        if (anyAccessDenied && relatedModal?.accessControl) {
            this.noAcesss = true;
            return false;
        }
        return true;
    }
    ngOnDestroy() {
        if (this.activatedRouteSubscription)
            this.activatedRouteSubscription.unsubscribe();
        if (this.selectedSubscription)
            this.selectedSubscription.unsubscribe();
        if (this.applyAffecteeSubscription)
            this.applyAffecteeSubscription.unsubscribe();
        if (this.pageListenerSubscription)
            this.pageListenerSubscription.unsubscribe();
        if (this.subscription)
            this.subscription.unsubscribe();
    }
    callReadApi() {
        if (this.viewMap) {
            this.limitFromViewMap = this.viewMap.lmt || 15;
            this.resourcePerPage = this.limitFromViewMap;
            let sortFromViewMap = this.viewMap.srt;
            this.sortInViewMap = sortFromViewMap;
            const [fieldKeys, fieldViewIDs, tableKeys, tableViewIDs, tableProjection,] = getKeysFromViewMap(this.viewMap.view, {}, [], [], [], {});
            let query = [];
            let projection = fieldKeys;
            let fieldviews_id = fieldViewIDs || [];
            this.tableKeys = tableKeys || [];
            this.fieldViewIds = fieldViewIDs || [];
            this.fieldProjection = projection;
            let limit = '', skip = '', sort = '';
            if (tableKeys !== undefined && tableKeys.length > 0) {
                let tablekey = tableKeys.find((tablekey) => {
                    return tablekey.elementType == 0;
                });
                let skipNum = (this.activePage - 1) * this.limitFromViewMap;
                if (skipNum < 0) {
                    skipNum = 0;
                }
                skip = `${tablekey.key} skip ${skipNum}`;
                //> update here to get skip, limit and sort from result of getView
                if (this.limitFromViewMap != undefined) {
                    limit = `${tablekey.key} limit ${this.limitFromViewMap}`;
                }
                else {
                    limit = '';
                }
                //skip = `${tableKeys[0]} skip 0`;
                if (sortFromViewMap != undefined) {
                    sort = sortFromViewMap;
                }
                else {
                    sort = '';
                }
                console.log('This is the newFieldFormat', structuredClone(projection));
                this.readAPIData = {
                    query,
                    projection,
                    fieldviews_id,
                    skip,
                    limit,
                    sort,
                };
                this.getViewData(query, projection, fieldviews_id, skip, limit, sort);
            }
        }
    }
    callFetchApi() {
        if (this.viewMap) {
            this.limitFromViewMap = this.viewMap.lmt || 15;
            this.resourcePerPage = this.limitFromViewMap;
            let sortFromViewMap = this.viewMap.srt;
            this.sortInViewMap = sortFromViewMap;
            const [fieldKeys, fieldViewIDs, tableKeys, tableViewIDs, tableProjection,] = getKeysFromViewMap(this.viewMap.view, {}, [], [], [], {});
            let query = [];
            let projection = fieldKeys;
            let fieldviews_id = fieldViewIDs || [];
            this.tableKeys = tableKeys || [];
            this.fieldViewIds = fieldViewIDs || [];
            this.fieldProjection = projection;
            let limit = '', skip = '', sort = '';
            if (tableKeys !== undefined && tableKeys.length > 0) {
                let tablekey = tableKeys.find((tablekey) => {
                    return tablekey.elementType == 0;
                });
                let skipNum = (this.activePage - 1) * this.limitFromViewMap;
                if (skipNum < 0) {
                    skipNum = 0;
                }
                skip = `${tablekey.key} skip ${skipNum}`;
                //> update here to get skip, limit and sort from result of getView
                if (this.limitFromViewMap != undefined) {
                    limit = `${tablekey.key} limit ${this.limitFromViewMap}`;
                }
                else {
                    limit = '';
                }
                //skip = `${tableKeys[0]} skip 0`;
                if (sortFromViewMap != undefined) {
                    sort = sortFromViewMap;
                }
                else {
                    sort = '';
                }
                console.log('This is the newFieldFormat', structuredClone(projection));
                this.readAPIData = {
                    query,
                    projection,
                    fieldviews_id,
                    skip,
                    limit,
                    sort,
                };
                this.getViewData(query, projection, fieldviews_id, skip, limit, sort, true);
            }
        }
    }
    fetchData() {
        if (this.viewMap) {
            this.limitFromViewMap = this.viewMap.lmt || 15;
            this.resourcePerPage = this.limitFromViewMap;
            let sortFromViewMap = this.viewMap.srt;
            this.sortInViewMap = sortFromViewMap;
            const [fieldKeys, fieldViewIDs, tableKeys, tableViewIDs, tableProjection,] = getKeysFromViewMap(this.viewMap.view, {}, [], [], [], {});
            let query = [];
            let projection = fieldKeys;
            let fieldviews_id = fieldViewIDs || [];
            this.tableKeys = tableKeys || [];
            this.fieldViewIds = fieldViewIDs || [];
            this.fieldProjection = projection;
            let limit = '', skip = '', sort = '';
            if (tableKeys !== undefined && tableKeys.length > 0) {
                let tablekey = tableKeys.find((tablekey) => {
                    return tablekey.elementType == 0;
                });
                let skipNum = (this.activePage - 1) * this.limitFromViewMap;
                if (skipNum < 0) {
                    skipNum = 0;
                }
                skip = `${tablekey.key} skip ${skipNum}`;
                //> update here to get skip, limit and sort from result of getView
                if (this.limitFromViewMap != undefined) {
                    limit = `${tablekey.key} limit ${this.limitFromViewMap}`;
                }
                else {
                    limit = '';
                }
                //skip = `${tableKeys[0]} skip 0`;
                if (sortFromViewMap != undefined) {
                    sort = sortFromViewMap;
                }
                else {
                    sort = '';
                }
                console.log('This is the newFieldFormat', structuredClone(projection));
                this.readAPIData = {
                    query,
                    projection,
                    fieldviews_id,
                    skip,
                    limit,
                    sort,
                };
                this.getViewData(query, projection, fieldviews_id, skip, limit, sort);
            }
        }
    }
    //calls the actual read API
    getViewData(query, projection, fieldviews_id, skip, limit, sort, conditionSource) {
        let projectionTemp = projection;
        let newFieldFormat = newGETFormat(projectionTemp, query, this.tableKeys, '', skip, limit, sort);
        if (this.element &&
            this.element.headerContents &&
            this.element.headerContents != undefined) {
            newFieldFormat = { ...newFieldFormat, paginator: 1 };
        }
        const userCredentials = this.commonService.getUserCredentials();
        console.log('This is the newFieldFormat', structuredClone(newFieldFormat));
        this.tableKeys.forEach((tableKey) => {
            if (newFieldFormat[tableKey.key] &&
                newFieldFormat[tableKey.key]['query'].length <= 0) {
                delete newFieldFormat[tableKey.key]['query'];
            }
            //for one to many
            if (this.resourceId != '' && this.element.fType == 6) {
                if (this.element.fValue == null) {
                    this.element.fValue = [];
                }
                if (newFieldFormat[tableKey.key]['query'] == '') {
                    newFieldFormat[tableKey.key]['query'] = `${this.element.relation?.localKey} in [${this.element.fValue.map((item) => {
                        return `'${item?._id}'`;
                    })}]`;
                }
                else if (newFieldFormat[tableKey.key]['query'] == undefined) {
                    newFieldFormat[tableKey.key]['query'] = `${this.element.relation?.localKey} in [${this.element.fValue.map((item) => {
                        return `'${item?._id}'`;
                    })}]`;
                }
                else {
                    newFieldFormat[tableKey.key]['query'] = ` and ${this.element.relation?.localKey} in [${this.element.fValue.map((item) => {
                        return `'${item?._id}'`;
                    })}]`;
                }
            }
            //for many to many
            else if (this.resourceId != '' && this.element.fType == 8) {
                if (this.element.fValue == null) {
                    this.element.fValue = [];
                }
                if (newFieldFormat[tableKey.key]['query'] == '') {
                    newFieldFormat[tableKey.key]['query'] = `${this.element.relation?.queryKey} in [${this.element.fValue.map((item) => {
                        return `'${item?._id}'`;
                    })}]`;
                }
                else if (newFieldFormat[tableKey.key]['query'] == undefined) {
                    newFieldFormat[tableKey.key]['query'] = `${this.element.relation?.queryKey} in [${this.element.fValue.map((item) => {
                        return `'${item?._id}'`;
                    })}]`;
                }
                else {
                    newFieldFormat[tableKey.key]['query'] = ` and ${this.element.relation?.queryKey} [${this.element.fValue.map((item) => {
                        return `'${item?._id}'`;
                    })}]`;
                }
            }
            //for aoo
            else if (this.resourceId != '' && this.element.fType == 19) {
                if (this.element.fValue == null) {
                    this.element.fValue = [];
                }
                if (newFieldFormat[tableKey.key]['query'] == '') {
                    newFieldFormat[tableKey.key]['query'] = `_id eq '${this.resourceId}' and ${this.element.key}.idx in [${this.element.fValue.map((item) => {
                        return `${item.idx}`;
                    })}]`;
                }
                else if (newFieldFormat[tableKey.key]['query'] == undefined) {
                    newFieldFormat[tableKey.key]['query'] = `_id eq '${this.resourceId}' and ${this.element.key}.idx in [${this.element.fValue.map((item) => {
                        return `${item.idx}`;
                    })}]`;
                }
                else {
                    newFieldFormat[tableKey.key]['query'] = ` and _id eq '${this.resourceId}' and ${this.element.key}.idx in [${this.element.fValue.map((item) => {
                        return `${item.idx}`;
                    })}]`;
                }
            }
        });
        if (this.tableKeys.length === 1) {
            const tableKey = this.tableKeys[0].key;
            //change key of table if array of object
            // if (this.element.fType == 19) {
            //   let query = structuredClone(newFieldFormat[tableKey]);
            //   if (this.element.key) {
            //     newFieldFormat[this.element.key] = query;
            //     newFieldFormat[tableKey] = 1;
            //   }
            // }
            if (this.element && this.element.headerContents == undefined) {
                if (!!newFieldFormat.paginator && !!newFieldFormat[tableKey]) {
                    newFieldFormat.paginator = { _id: 1 };
                    if (newFieldFormat[tableKey].query)
                        newFieldFormat.paginator.query = newFieldFormat[tableKey].query;
                    if (newFieldFormat[tableKey].search)
                        newFieldFormat.paginator.search = newFieldFormat[tableKey].search;
                    if (newFieldFormat[tableKey].groupBy)
                        newFieldFormat.paginator.groupBy = newFieldFormat[tableKey].groupBy;
                }
            }
        }
        let data = {
            orgs_id: userCredentials.orgId,
            users_id: userCredentials.userId,
            roles_id: userCredentials.roleId,
            fields: newFieldFormat,
            fieldViews: fieldviews_id,
            collection: this.element.relation?.source || this.element.dbConfig?.source,
            showHidden: false,
        };
        let readSource = this.element.readSource;
        if (readSource == 1) {
            data['conditionSource'] = 'getSource eq 1';
        }
        else if (readSource == 0) {
            data['conditionSource'] = 'getSource eq 0';
        }
        else {
            data['conditionSource'] = 'getSource eq 0';
        }
        if (this.element.fType == 8) {
            const modalFieldData = this.commonService.getNavbarFieldsData();
            const relatedModal = modalFieldData.find((field) => {
                return field.key == this.element.relation?.source;
            });
            if (relatedModal && relatedModal.recordType == 1) {
                const tableKey = this.tableKeys[0].key;
                if (isPresent(this.resourceId) && this.resourceId == '') {
                    newFieldFormat[tableKey].query = newFieldFormat[tableKey].query || '';
                }
                else if (newFieldFormat[tableKey].query) {
                    newFieldFormat[tableKey].query = "id eq '" + this.resourceId + "'";
                }
                else
                    newFieldFormat[tableKey].query = "id eq '" + this.resourceId + "'";
            }
        }
        console.log('This is the data API CALL', data);
        this.tableCardLoading = true;
        this.backendService.readv4(data).subscribe((result) => {
            for (let field of result.result.fields) {
                if (field.key.includes('textTitle')) {
                    //Setting the name of field
                    field.name = this.element.name;
                }
            }
            //store data for pagination
            this.fields = structuredClone(result.result.fields);
            this.fieldView = structuredClone(result.result.fieldView);
            this.data = structuredClone(result.result.data);
            let editModeToggle = {};
            let headerKeys = Object.keys(this.gridstackPolicy['header']);
            let paginatorValue;
            headerKeys.forEach((headerKey) => {
                //add one to paginator
                console.log('THIS IS THE KEYS', structuredClone(this.gridstackPolicy['header'][headerKey]['1240']
                    ?.valRepresentation));
                if (this.gridstackPolicy['header'][headerKey].key.includes('toggle') ||
                    this.gridstackPolicy['header'][headerKey]['1240']
                        ?.valRepresentation == 19) {
                    let fValue = structuredClone(this.gridstackPolicy['header'][headerKey]?.fValue);
                    console.log('THIS IS THE KEYS IF', structuredClone(this.gridstackPolicy['header'][headerKey]));
                    if (fValue == undefined || fValue == null) {
                        fValue = false;
                    }
                    editModeToggle = this.gridstackPolicy['header'][headerKey];
                    this.data[this.gridstackPolicy['header'][headerKey].key] = fValue;
                }
            });
            //append data to table if aoo is present
            if (this.element.fType == 19) {
                if (this.element.key && this.tableKeys.length == 1 && this.data) {
                    this.tablefValue = structuredClone(this.data[this.element.key]);
                }
            }
            console.log('this.data[this.element.key] ', this.data);
            if (this.tableKeys?.length == 1 &&
                this.data &&
                this.data[this.tableKeys[0].key]) {
                this.m2mRows = this.data[this.tableKeys[0].key];
                this.m2mRows.forEach((row) => {
                    this.m2mIds.push(row._id);
                });
                // this.oldM2mRows = structuredClone(this.m2mRows);
            }
            this.gridstackPolicy['header'] = structuredClone(this.viewMap.view.header);
            //set paginator manually for aoo
            let fValueLength = 0;
            if (this.element &&
                this.element.headerContents &&
                this.element.headerContents.length > 0) {
                // this.textTitleElement['1240'].name=this.element.name
                // this.paginatorElement['1240'].fValue=result?.result?.data?.paginator
                // this.kebabMenuElement._id=this.element.fieldviews_id
                // //setting parentGridKey for ctas for all the elements
                // this.addRowsElement.parentGridKey=this.element.fieldviews_id
                // this.addRowsElement['1240'].parentGridKey= this.element.fieldviews_id
                // this.toggleButtonElement.parentGridKey=this.element.fieldviews_id
                // this.toggleButtonElement['1240'].parentGridKey= this.element.fieldviews_id
                // this.fetchDataButton.parentGridKey= this.element.fieldviews_id
                // this.fetchDataButton['1240'].parentGridKey= this.element.fieldviews_id
                // this.paginatorElement.parentGridKey= this.element.fieldviews_id
                // this.paginatorElement['1240'].parentGridKey= this.element.fieldviews_id
                // this.removeElement.parentGridKey= this.element.fieldviews_id
                // this.removeElement['1240'].parentGridKey= this.element.fieldviews_id
                // this.exportElement.parentGridKey= this.element.fieldviews_id
                // this.exportElement['1240'].parentGridKey= this.element.fieldviews_id
                // this.saveButtonElement.parentGridKey= this.element.fieldviews_id
                // this.saveButtonElement['1240'].parentGridKey= this.element.fieldviews_id
                // this.deleteRowsElement.parentGridKey= this.element.fieldviews_id
                // this.deleteRowsElement['1240'].parentGridKey= this.element.fieldviews_id
                // this.fetchForAoO.parentGridKey= this.element.fieldviews_id
                // this.fetchForAoO['1240'].parentGridKey= this.element.fieldviews_id
                // this.addElement.parentGridKey=this.element.fieldviews_id
                // this.addElement['1240'].parentGridKey= this.element.fieldviews_id
                // console.log("LOGGING ALL THE ELEMENTS",this.element,this.addElement)
                // const elementMap: Record<number, { key: string; value: any }> = {
                //   0: { key: '00000000', value: this.textTitleElement },
                //   1: { key: '00000001', value: this.fetchDataButton },
                //   2: { key: '00000002', value: this.paginatorElement },
                //   3: { key: '00000003', value: this.kebabMenuElement },
                //   4: { key: '00000004', value: this.addElement  },
                //   5: { key: '00000005', value: this.removeElement },
                //   6: { key: '00000006', value: this.exportElement },
                //   7: { key: '00000007', value: this.toggleButtonElement },
                //   8: { key: '00000008', value: this.saveButtonElement },
                //   9: { key: '00000009', value: this.addRowsElement },
                //   10: { key: '00000010', value: this.deleteRowsElement },
                //   11: { key: '00000011', value: this.fetchForAoO }
                // };
                // const kebabChildMap: Record<number, any> = {
                //   4: this.addElement,
                //   5: this.removeElement,
                //   6: this.exportElement,
                //   9: this.addRowsElement,
                //   10: this.deleteRowsElement,
                //   11:this.fetchForAoO
                // };
                // this.gridstackPolicy['header'] = {}; // Initialize header
                // // Add elements from elementMap to the header
                // this.element.headerContents.forEach((num: number) => {
                //   if (elementMap[num]) {
                //     this.gridstackPolicy['header'][elementMap[num].key] = elementMap[num].value;
                //   }
                // });
                // // Check if 4, 5, or 6 is present in headerContents to add kebabMenu
                // const kebabKeys = [4, 5, 6, 9, 10,11].filter((key) => this.element.headerContents.includes(key));
                // if (kebabKeys.length > 0) {
                //   this.gridstackPolicy['header']['00000003'] = {
                //     ...this.kebabMenuElement,
                //     childs: {} // Initialize childs
                //   };
                //   kebabKeys.forEach((key) => {
                //     this.gridstackPolicy['header']['00000003']['1240'].childs[key] = kebabChildMap[key];
                //   });
                // }
                // if(this.viewMap?.view?.header){
                //   this.viewMap.view.header=this.gridstackPolicy['header']
                // }
                this.handleSoftCodeLogic();
                this.paginatorElement['1240'].pageNumber = this.activePage;
                this.paginatorElement['1240'].itemPerPage = this.limitFromViewMap;
                this.paginatorElement.fValue = result?.result?.data?.paginator;
                this.paginatorElement['1240'].fValue =
                    result?.result?.data?.paginator;
            }
            else {
                makeGridsterPolicy(this.gridstackPolicy['header'], result.result.fields, result.result.fieldView, this.data, fValueLength, //pass deviceCount here
                this.resourcePerPage, //pass items per page hardcode 50
                this.activePage, //always first page is 1 while init
                this.commonService);
            }
            console.log('LOGGING THE GRIDSTACK POLICY HEADER', structuredClone(this.gridstackPolicy), this.viewMap, this.element);
            this.gridstackPolicy['body'] = structuredClone(this.viewMap.view.body);
            console.log('list view data...', structuredClone(this.viewMap.view.body));
            //for aoo we take the parent elements data
            makeGridsterPolicy(this.gridstackPolicy['body'], result.result.fields, result.result.fieldView, result.result.data, 150, //pass deviceCount here
            this.resourcePerPage, //pass items per page hardcode 50
            this.activePage, //always first page is 1 while init
            this.commonService, 'list', {});
            addAffectee(this.commonService, this.gridstackPolicy);
            this.applyAffecteeInTable();
            this.tableCardLoading = false;
            //this logic sets readVisulization as default valRepresentation on load
            let bodyKeys = Object.keys(this.gridstackPolicy['body']);
            if (bodyKeys.length > 0) {
                let bodyPolicy = this.gridstackPolicy['body'][bodyKeys[0]];
                let columnKeys = Object.keys(bodyPolicy.childs);
                columnKeys.forEach((columnKey) => {
                    let columnPolicy = bodyPolicy.childs[columnKey];
                    if (columnPolicy.edit.isEditable && columnPolicy.key != 'check') {
                        let readRepresentation = columnPolicy['1240'].readRepresentation || 0;
                        columnPolicy['1240'].valRepresentation = readRepresentation;
                    }
                });
            }
            const tableField = findObjectByKey(this.gridstackPolicy['body'], this.tableKeys[0].key);
            if (this.gridstackPolicy['body'][tableField._id])
                this.oldM2mRows = structuredClone(this.gridstackPolicy['body'][tableField._id]['1240']['fValue']);
            if (Object.keys(editModeToggle).length > 0)
                this.editModeToggle(editModeToggle);
            // console.log("to be added in groupby element", result);
            // this.tableKeys.forEach((tableKey) => {
            //   this.groupByElements = result.result?.data
            //     ? result.result?.data[tableKey.key]
            //     : [];
            // });
            // Object.keys(this.gridsterPolicy['body']).forEach((bd: any) => {
            //   if (!!this.gridsterPolicy['body'][bd].groupChild) {
            //     const updatedFValue = addDataToFvalue(
            //       this.gridsterPolicy['body'][bd].fValue,
            //       this.commonService,
            //       this.gridsterPolicy['body'][bd].groupChild,
            //       this.sfgData.sfg_type,
            //       this.filterObj,
            //       this.activeGroupbyPage,
            //       this.groupResourceCount,
            //     );
            //     console.log(
            //       'Updated fValue in getViewData ',
            //       updatedFValue,
            //       this.activeGroupbyPage,
            //       this.groupResourceCount,
            //     );
            //     this.gridsterPolicy['body'][bd].fValue = updatedFValue;
            //   }
            // });
        }, (error) => {
            this.tableCardLoading = false;
            console.log('$tablecard !! error from read', error);
        });
    }
    applyAffecteeInTable() {
        console.log('$tablecard applyAffecteeInTable', this.gridstackPolicy['body']);
        for (let table in this.gridstackPolicy['body']) {
            console.log('$tablecard perPOl ', table);
            for (let pol in this.gridstackPolicy['body'][table].childs) {
                const perPol = this.gridstackPolicy['body'][table].childs[pol];
                console.log('$tablecard perPOl ', perPol);
                if ((!!perPol.affectee && perPol.affectee.length != 0) ||
                    (!!perPol['1240'] &&
                        !!perPol['1240'].affectee &&
                        perPol['1240'].affectee.length != 0)) {
                    const affectee = perPol.affectee;
                    console.log('$tablecard Per pol affectee is here $tablecard', affectee);
                    for (let aff of affectee) {
                        if (!!aff.action &&
                            aff.action.includes(AFFECTED_ACTION['onLoad'])) {
                            console.log('Logging the state of componentPolicy', this.gridstackPolicy);
                            const tableField = structuredClone(findObjectByKey(this.gridstackPolicy['body'], this.tableKeys[0].key));
                            tableField['1240']?.fValue?.find((rowValue) => {
                                // commonService.setApplyAffectee(aff);
                                if (this.gridstackPolicy != null && aff) {
                                    // setTimeout(() => {
                                    rowValue = applyAffectedv2({ field: aff }, this.gridstackPolicy, this.commonService, false, true, rowValue);
                                    tableField.fValue = tableField.fValue.map((row) => {
                                        if ((row.idx !== undefined &&
                                            rowValue.idx !== undefined &&
                                            row.idx === rowValue.idx) ||
                                            (row.idx === undefined &&
                                                rowValue.idx === undefined &&
                                                row._id === rowValue._id)) {
                                            row = rowValue;
                                        }
                                        return row;
                                    });
                                    console.log('$tablecard $rowID ', tableField._id, rowValue);
                                    this.commonService.setTableCardAffectedChanges(tableField);
                                    // }, 5000);
                                }
                            });
                            // if (!!genericPolicy) {
                            //   applyAffectedv2({ field: aff }, genericPolicy);
                            // }
                        }
                    }
                }
            }
        }
    }
    //calls cta function
    ctaFunctionCaller(element) {
        console.log('$tablecard This is the cta in tablecard', element);
        if (element.cta) {
            if (element.cta['click'].detail?.url) {
                const functionName = element.cta['click'].detail?.url;
                switch (functionName) {
                    case 'editModeToggle':
                        this.editModeToggle(element);
                        break;
                    case 'removeRelationOneToMany':
                        this.removeRelationOneToMany();
                        break;
                    case 'removeRelationManyToMany':
                        this.removeRelationManyToMany();
                        break;
                    case 'addRelationManyToMany':
                        this.addRelationManyToMany(element);
                        break;
                    case 'addRelationManyToManyDeviceTypes':
                        this.addRelationManyToManyDeviceTypes(element);
                        break;
                    case 'saveArrayOfObjects':
                        this.saveArrayOfObjects(element);
                        break;
                    case 'addRowsArrayOfObjects':
                        this.addRowsArrayOfObjects(element);
                        break;
                    case 'deleteRowsArrayOfObjects':
                        this.deleteRowsArrayOfObjects();
                        break;
                    case 'saveM2M':
                        this.saveM2M(element);
                        break;
                    case 'fetchData':
                        this.callFetchApi();
                        break;
                    case 'refreshDataTable':
                        this.callReadApi();
                        break;
                }
            }
        }
    }
    updateResource() {
        const userCredentials = this.commonService.getUserCredentials();
        const resourceData = {
            _id: this.resourceId,
            [this.element.key + '']: this.originalFValue.map((orgFValue) => orgFValue._id),
        };
        let updateData = {
            orgs_id: userCredentials.orgId,
            users_id: userCredentials.userId,
            roles_id: userCredentials.roleId,
            data: [resourceData],
            collection: 'devicetypes',
            viewMapId: [this.viewMapId.substring(0, 8), this.parentViewMapId],
            action: 1,
        };
        this.backendService.updateAPI(updateData).subscribe((result) => {
            this.tableCardLoading = false;
            console.log('$tablecard Update resource result ', result);
            if (result.data) {
                for (let d of result.data) {
                    if (d && d['data'] && d['data']['dataPoints']) {
                        this.originalFValue = d['data']['dataPoints'];
                        this.element.fValue = this.originalFValue;
                    }
                }
            }
            this.snackBar.openFromComponent(ToasterComponent, showAPIStatus(result.data || [{ isSuccess: true }], result.message, 'Update'));
        }, (err) => {
            this.tableCardLoading = false;
            this.snackBar.openFromComponent(ToasterComponent, showAPIStatus([], err.error.message, 'Update'));
        });
    }
    handleSoftCodeLogic() {
        this.textTitleElement['1240'].name = this.element.name;
        // this.paginatorElement['1240'].fValue=result?.result?.data?.paginator
        this.kebabMenuElement._id = this.element.fieldviews_id;
        //setting parentGridKey for ctas for all the elements
        this.addRowsElement.parentGridKey = this.element.fieldviews_id;
        this.addRowsElement['1240'].parentGridKey = this.element.fieldviews_id;
        this.toggleButtonElement.parentGridKey = this.element.fieldviews_id;
        this.toggleButtonElement['1240'].parentGridKey = this.element.fieldviews_id;
        this.fetchDataButton.parentGridKey = this.element.fieldviews_id;
        this.fetchDataButton['1240'].parentGridKey = this.element.fieldviews_id;
        this.paginatorElement.parentGridKey = this.element.fieldviews_id;
        this.paginatorElement['1240'].parentGridKey = this.element.fieldviews_id;
        this.removeElement.parentGridKey = this.element.fieldviews_id;
        this.removeElement['1240'].parentGridKey = this.element.fieldviews_id;
        //change CTA for one 2 many
        if (this.element.fType == 6) {
            this.removeElement['1240'].cta.click.detail.url =
                'removeRelationOneToMany';
            this.removeElement.cta.click.detail.url = 'removeRelationOneToMany';
        }
        // this.exportElement.parentGridKey = this.element.fieldviews_id;
        // this.exportElement['1240'].parentGridKey = this.element.fieldviews_id;
        this.saveButtonElement.parentGridKey = this.element.fieldviews_id;
        this.saveButtonElement['1240'].parentGridKey = this.element.fieldviews_id;
        this.deleteRowsElement.parentGridKey = this.element.fieldviews_id;
        this.deleteRowsElement['1240'].parentGridKey = this.element.fieldviews_id;
        this.fetchForAoO.parentGridKey = this.element.fieldviews_id;
        this.fetchForAoO['1240'].parentGridKey = this.element.fieldviews_id;
        this.addElement.parentGridKey = this.element.fieldviews_id;
        this.addElement['1240'].parentGridKey = this.element.fieldviews_id;
        this.deviceTypesAddRelationElement.parentGridKey =
            this.element.fieldviews_id;
        this.deviceTypesAddRelationElement['1240'].parentGridKey =
            this.element.fieldviews_id;
        console.log('LOGGING ALL THE ELEMENTS', this.element, this.data, structuredClone(this.gridstackPolicy));
        //logic for adding affected to remove button
        if (this.gridstackPolicy) {
            let affectedForRemoveButton = [{}];
            let dependentFields = [];
            let elementKey = '';
            if (this.gridstackPolicy && this.gridstackPolicy['body']) {
                let firstKey = Object.keys(this.gridstackPolicy['body'])[0];
                if (this.gridstackPolicy['body'] &&
                    this.gridstackPolicy['body'][firstKey] &&
                    this.gridstackPolicy['body'][firstKey].fieldviews_id) {
                    dependentFields.push(this.gridstackPolicy['body'][firstKey].fieldviews_id);
                }
                if (this.gridstackPolicy['body'] &&
                    this.gridstackPolicy['body'][firstKey] &&
                    this.gridstackPolicy['body'][firstKey].key) {
                    elementKey = this.gridstackPolicy['body'][firstKey].key;
                }
                if (firstKey && this.gridstackPolicy['body'][firstKey].childs) {
                    for (const childKey in this.gridstackPolicy['body'][firstKey]
                        .childs) {
                        if (this.gridstackPolicy['body'][firstKey].childs[childKey].key ===
                            'check') {
                            dependentFields.push(this.gridstackPolicy['body'][firstKey].childs[childKey]
                                .fieldviews_id);
                            break;
                        }
                    }
                }
            }
            affectedForRemoveButton = [
                {
                    action: [2, 0],
                    dependentFields: dependentFields,
                    expr: `function showBtn(data){\n    let show = false;\n    if(data.${elementKey}){\n        for(let lT of data.${elementKey}){\n            if(lT.check) show = true;\n        }\n    }\n    return { 'edit.isEditable': show };\n}`,
                },
            ];
            this.removeElement['1240'].affected = affectedForRemoveButton;
            this.removeElement.affected = affectedForRemoveButton;
            this.deleteRowsElement['1240'].affected = affectedForRemoveButton;
            this.deleteRowsElement.affected = affectedForRemoveButton;
        }
        const elementMap = {
            0: { key: '00000000', value: this.textTitleElement },
            1: { key: '00000001', value: this.fetchDataButton },
            2: { key: '00000002', value: this.paginatorElement },
            3: { key: '00000003', value: this.kebabMenuElement },
            4: { key: '00000004', value: this.addElement },
            5: { key: '00000005', value: this.removeElement },
            // 6: { key: '00000006', value: this.exportElement },
            7: { key: '00000007', value: this.toggleButtonElement },
            8: { key: '00000008', value: this.saveButtonElement },
            9: { key: '00000009', value: this.addRowsElement },
            10: { key: '00000010', value: this.deleteRowsElement },
            11: { key: '00000011', value: this.fetchForAoO },
            12: { key: '00000012', value: this.deviceTypesAddRelationElement },
        };
        const kebabChildMap = {
            4: this.addElement,
            5: this.removeElement,
            // 6: this.exportElement,
            9: this.addRowsElement,
            10: this.deleteRowsElement,
            11: this.fetchForAoO,
            12: this.deviceTypesAddRelationElement,
        };
        this.gridstackPolicy['header'] = {}; // Initialize header
        // Add elements from elementMap to the header
        this.element.headerContents.forEach((num) => {
            if (elementMap[num]) {
                this.gridstackPolicy['header'][elementMap[num].key] =
                    elementMap[num].value;
            }
        });
        // Check if 4, 5, or 6 is present in headerContents to add kebabMenu
        const kebabKeys = [4, 5, 6, 9, 10, 11, 12].filter((key) => this.element.headerContents.includes(key));
        if (kebabKeys.length > 0) {
            this.gridstackPolicy['header']['00000003'] = {
                ...this.kebabMenuElement,
                childs: {}, // Initialize childs
            };
            kebabKeys.forEach((key) => {
                this.gridstackPolicy['header']['00000003']['1240'].childs[key] =
                    kebabChildMap[key];
            });
        }
        if (this.viewMap?.view?.header) {
            this.viewMap.view.header = this.gridstackPolicy['header'];
        }
    }
    //this is used to add empty rows in array of objects
    addRowsArrayOfObjects(element) {
        //call an update API here
        const userCredentials = this.commonService.getUserCredentials();
        let updateData = [];
        if (this.element.key) {
            updateData[0] = {};
            updateData[0][this.element.key] = [{}];
            updateData[0]['_id'] = this.resourceId;
        }
        //!CHANGE TO ALL TYPE 12 FIELDS
        let typeId = this.isCollectionOfType();
        const apiData = {
            orgs_id: userCredentials.orgId,
            viewMapId: [this.parentViewMapId, this.viewMapId],
            users_id: userCredentials.userId,
            roles_id: userCredentials.roleId,
            action: 1,
            operation: 2,
            data: updateData,
            collection: this.element.dbConfig?.source,
        };
        if (typeId.length > 0 && this.element.dbConfig?.source != 'workflows') {
            let resourceType = this.commonService.getResourceType();
            if (resourceType && resourceType.length > 0) {
                apiData['typeId'] = resourceType;
            }
        }
        this.backendService.updateAPI(apiData).subscribe((result) => {
            console.log('THIS IS THE ELEMENT WHILE UPDATING THE DATA', structuredClone(this.element), this.gridstackPolicy);
            this.textTitleElement['1240'].name = this.element?.name;
            this.paginatorElement['1240'].fValue += 1;
            this.handleSoftCodeLogic();
            this.textTitleElement.name = this.element.name;
            //Triggering change detection for these elements
            this.textTitleElement = { ...structuredClone(this.textTitleElement) };
            this.paginatorElement = { ...structuredClone(this.paginatorElement) };
            this.gridstackPolicy = { ...structuredClone(this.gridstackPolicy) };
            let apiResponse = returnAPIStatus(result.data);
            if (apiResponse.success) {
                let data = [];
                let keys = Object.keys(this.gridstackPolicy['body']);
                let tableData = this.gridstackPolicy['body'][keys[0]].fValue;
                let insertObj = {};
                let columnKeys = Object.keys(this.gridstackPolicy['body'][keys[0]].childs);
                columnKeys.forEach((fieldId) => {
                    let valueType = this.gridstackPolicy['body'][keys[0]].childs[fieldId].valueType;
                    let nullValue = EMPTY_VALUES_PER_VALUETYPE[valueType];
                    insertObj[this.gridstackPolicy['body'][keys[0]].childs[fieldId].key] = nullValue;
                });
                let resultData = result.data[0].data[this.gridstackPolicy['body'][keys[0]].key];
                const max = resultData.reduce((prev, current) => prev.idx > current.idx ? prev : current, 0);
                insertObj['idx'] = max.idx;
                if (tableData != null && tableData.length > 0) {
                    tableData.splice(0, 0, insertObj);
                }
                else {
                    tableData = [insertObj];
                }
                if (tableData.length > this.resourcePerPage) {
                    tableData.pop();
                }
                //add 1 to paginator
                let headerKeys = Object.keys(this.gridstackPolicy['header']);
                let paginatorValue;
                let editModeToggleObject = {};
                headerKeys.forEach((headerKey) => {
                    //add one to paginator
                    if (this.gridstackPolicy['header'][headerKey].fType == 20) {
                        if (this.gridstackPolicy['header'][headerKey].fValue != undefined) {
                            this.gridstackPolicy['header'][headerKey].fValue += 1;
                            this.paginatorElement['1240'].fValue += 1;
                            this.textTitleElement['1240'].name = this.element.name;
                            paginatorValue =
                                this.gridstackPolicy['header'][headerKey].fValue;
                        }
                        else {
                            this.gridstackPolicy['header'][headerKey].fValue = 1;
                            paginatorValue = 1;
                        }
                        data[this.gridstackPolicy['header'][headerKey].key] =
                            paginatorValue;
                    }
                    if (this.gridstackPolicy['header'][headerKey].key.includes('toggle') ||
                        this.gridstackPolicy['header'][headerKey]['1240']
                            ?.valRepresentation == 19) {
                        const fValue = structuredClone(this.gridstackPolicy['header'][headerKey].fValue);
                        data[this.gridstackPolicy['header'][headerKey].key] = fValue;
                        editModeToggleObject = this.gridstackPolicy['header'][headerKey];
                    }
                });
                //append new row to fValue
                if (Array.isArray(this.element.fValue))
                    this.element.fValue = this.element.fValue.concat(result.data[0].data[this.element.key || '']);
                data[this.gridstackPolicy['body'][keys[0]].key] = tableData;
                this.tablefValue = structuredClone(tableData);
                console.log('This is the data now', data);
                makeGridsterPolicy(this.gridstackPolicy['header'], this.fields, this.fieldView, data, 150, //pass deviceCount here
                this.resourcePerPage, //pass items per page hardcode 50
                this.activePage, //always first page is 1 while init
                this.commonService, 'list', {});
                // this.element.fValue = result.data[0].data[this.element.key || ''];
                makeGridsterPolicy(this.gridstackPolicy['body'], this.fields, this.fieldView, data, 150, //pass deviceCount here
                this.resourcePerPage, //pass items per page hardcode 50
                this.activePage, //always first page is 1 while init
                this.commonService, 'list', {});
                addAffectee(this.commonService, this.gridstackPolicy);
                this.applyAffecteeInTable();
                if (Object.keys(editModeToggleObject).length > 0) {
                    this.editModeToggle(editModeToggleObject);
                }
                this.snackBar.openFromComponent(ToasterComponent, showAPIStatus(result.data || [{ isSuccess: true }], result.message, 'Update'));
            }
            else {
                this.snackBar.openFromComponent(ToasterComponent, showAPIStatus([], result.data[apiResponse.failedIndex || 0].message));
            }
        }, (error) => {
            this.snackBar.openFromComponent(ToasterComponent, showAPIStatus([], error.error.message));
        });
    }
    saveM2M(element) {
        const tableField = findObjectByKey(this.gridstackPolicy['body'], this.tableKeys[0].key);
        console.log('$tablecard $tableField ', tableField);
        this.m2mRows = structuredClone(this.gridstackPolicy['body'][tableField._id]['1240']['fValue']);
        const newRows = [];
        const oldRows = [];
        let keys = Object.keys(this.gridstackPolicy['body']);
        let policy = this.gridstackPolicy['body'][keys[0]].childs;
        let errorMsg = '';
        for (let row of this.m2mRows) {
            // console.log('$tablecard This is the row', row);
            for (let item in row) {
                // console.log('$tablecard This is the currKey', item);
                if (row[item] != undefined) {
                    for (const policyKey in policy) {
                        if (policy[policyKey].key === item) {
                            const policyItem = policy[policyKey];
                            if (policyItem.valueType != undefined) {
                                let inputValue = row[item];
                                if ((VALUE_TYPE_ENUM[policyItem.valueType] == 'integer' ||
                                    VALUE_TYPE_ENUM[policyItem.valueType] == 'float') &&
                                    inputValue.length == 0) {
                                    // console.log('$tablecard Inside int null case');
                                    // item[currKey] = null;
                                    this.snackBar.openFromComponent(ToasterComponent, showAPIStatus([], `${policyItem?.name} cannot be empty`, 'Update'));
                                    return;
                                }
                                if (VALUE_TYPE_ENUM[policyItem.valueType] == 'integer' &&
                                    inputValue.length > 0) {
                                    if (policyItem.fType == REV_TYPE_ENUM['DATETIME'] ||
                                        policyItem.fType == REV_TYPE_ENUM['DATE'] ||
                                        policyItem.fType == REV_TYPE_ENUM['TIME']) {
                                        //checking datetime format
                                        if (policyItem[1240].valRepresentation ==
                                            REV_VAL_REPRESENTATION['DATE_TIME_PICKER']) {
                                            const dateTimeRegex = /^(0[1-9]|[12]\d|3[01])\/(0[1-9]|1[0-2])\/\d{4}, (0[1-9]|1[0-2]):[0-5]\d:[0-5]\d ([Aa][Mm]|[Pp][Mm])$/;
                                            // Validate the format first using regex
                                            //&& inputValue.length !== 23  //! condition not met yet so keeping
                                            if (!dateTimeRegex.test(inputValue)) {
                                                console.log('$tablecard not passed regex');
                                                // console.error('Invalid format: should be DD/MM/YYYY, HH:MM:SS AM/PM');
                                                errorMsg = `${policyItem.name}: Invalid format`;
                                            }
                                            else {
                                                // Ensure the input has both date and time parts
                                                const [datePart, timePartWithPeriod] = inputValue.split(', '); // Split by comma and space
                                                if (!datePart || !timePartWithPeriod) {
                                                    // console.error('Invalid input format: missing date or time part');
                                                    errorMsg = `${policyItem.name}: Invalid format`;
                                                }
                                                const [day, month, year] = datePart.split('/'); // Keep these as strings for now
                                                const [timePart, period] = timePartWithPeriod.split(' '); // Split time and period (AM/PM)
                                                const [hours, minutes, seconds] = timePart.split(':'); // Keep these as strings for now
                                                // Ensure all parts are present
                                                if (!day ||
                                                    !month ||
                                                    !year ||
                                                    !hours ||
                                                    !minutes ||
                                                    !seconds ||
                                                    !period) {
                                                    // console.error('Incomplete date or time values');
                                                    errorMsg = `${policyItem.name}: Incomplete/Invalid date or time values`;
                                                }
                                                // Convert day, month, year, hours, minutes, and seconds to numbers
                                                const dayNum = parseInt(day, 10);
                                                const monthNum = parseInt(month, 10);
                                                const yearNum = parseInt(year, 10);
                                                const hoursNum = parseInt(hours, 10);
                                                const minutesNum = parseInt(minutes, 10);
                                                const secondsNum = parseInt(seconds, 10);
                                                // Validate month range
                                                if (monthNum < 1 || monthNum > 12) {
                                                    // console.error('Invalid month: must be between 1 and 12');
                                                    errorMsg = `${policyItem.name}: Invalid Date and Time`;
                                                }
                                                // Validate day range (considering leap years)
                                                const isLeapYear = (year) => (year % 4 === 0 && year % 100 !== 0) ||
                                                    year % 400 === 0;
                                                const daysInMonth = [
                                                    31,
                                                    isLeapYear(yearNum) ? 29 : 28,
                                                    31,
                                                    30,
                                                    31,
                                                    30,
                                                    31,
                                                    31,
                                                    30,
                                                    31,
                                                    30,
                                                    31,
                                                ];
                                                if (dayNum < 1 || dayNum > daysInMonth[monthNum - 1]) {
                                                    // console.error(
                                                    //   `Day must be between 1 and ${
                                                    //     daysInMonth[monthNum - 1]
                                                    //   } for month ${monthNum}`
                                                    // );
                                                    errorMsg = `${policyItem.name}: Invalid Date and Time`;
                                                }
                                                // Validate year range (optional, modify as per your requirement)
                                                if (yearNum < 1000 || yearNum > 3500) {
                                                    // console.error('Invalid year');
                                                    errorMsg = `${policyItem.name}: Invalid Date`;
                                                }
                                                // Validate hours, minutes, and seconds range
                                                if (hoursNum < 1 || hoursNum > 12) {
                                                    // console.error('Invalid hours: must be between 1 and 12');
                                                    errorMsg = `${policyItem.name}: Invalid Time`;
                                                }
                                                if (minutesNum < 0 || minutesNum >= 60) {
                                                    // console.error('Invalid minutes: must be between 0 and 59');
                                                    errorMsg = `${policyItem.name}: Invalid Time`;
                                                }
                                                if (secondsNum < 0 || secondsNum >= 60) {
                                                    // console.error('Invalid seconds: must be between 0 and 59');
                                                    errorMsg = `${policyItem.name}: Invalid Time`;
                                                }
                                                // Validate AM/PM
                                                if (period.toLowerCase() !== 'am' &&
                                                    period.toLowerCase() !== 'pm') {
                                                    // console.error('Invalid period: must be AM or PM');
                                                    errorMsg = `${policyItem.name}: Invalid Time`;
                                                }
                                                // Convert to 24-hour format based on AM/PM
                                                let hours24 = hoursNum;
                                                if (period.toLowerCase() === 'pm' && hoursNum < 12) {
                                                    hours24 += 12;
                                                }
                                                else if (period.toLowerCase() === 'am' &&
                                                    hoursNum === 12) {
                                                    hours24 = 0; // Midnight case
                                                }
                                                // If all validations pass, create the Date object
                                                let newDate = new Date(yearNum, monthNum - 1, dayNum, hours24, minutesNum, secondsNum);
                                                // Convert the date to UTC or use as needed
                                                inputValue = localToUtc(newDate);
                                            }
                                            if (inputValue === undefined || inputValue === null)
                                                errorMsg = `${policyItem.name}: Invalid Date and Time`;
                                        }
                                        else if (policyItem[1240].valRepresentation ==
                                            REV_VAL_REPRESENTATION['DATE_PICKER']) {
                                            // //console.log(
                                            //   'in validation of Date',
                                            //   policyItem[1240].valRepresentation,
                                            // );
                                            const dateRegex = /^(0[1-9]|[12]\d|3[01])\/(0[1-9]|1[0-2])\/\d{4}$/;
                                            // &&
                                            // inputValue.length !== 10  //! reverify
                                            if (!dateRegex.test(inputValue)) {
                                                errorMsg = `${policyItem.name}: Invalid format`;
                                            }
                                            else {
                                                // Split the date part
                                                const [day, month, year] = inputValue.split('/'); // Keep these as strings for now
                                                // Ensure all parts are present
                                                if (!day || !month || !year) {
                                                    errorMsg = `${policyItem.name}: Incomplete/Invalid Date`;
                                                }
                                                // Convert day, month, and year to numbers
                                                const dayNum = parseInt(day, 10);
                                                const monthNum = parseInt(month, 10);
                                                const yearNum = parseInt(year, 10);
                                                // Validate month range
                                                if (monthNum < 1 || monthNum > 12) {
                                                    errorMsg = `${policyItem.name}: Invalid Date`;
                                                }
                                                // Validate day range (considering leap years)
                                                const isLeapYear = (year) => (year % 4 === 0 && year % 100 !== 0) ||
                                                    year % 400 === 0;
                                                const daysInMonth = [
                                                    31,
                                                    isLeapYear(yearNum) ? 29 : 28,
                                                    31,
                                                    30,
                                                    31,
                                                    30,
                                                    31,
                                                    31,
                                                    30,
                                                    31,
                                                    30,
                                                    31,
                                                ];
                                                if (dayNum < 1 || dayNum > daysInMonth[monthNum - 1]) {
                                                    errorMsg = `${policyItem.name}: Invalid Date`;
                                                }
                                                // Validate year range (optional, modify as per your requirement)
                                                // if (yearNum < 900 || yearNum > 2500) {
                                                //   errorMsg = `${policyItem.label}: Invalid year`;
                                                // }
                                                // If all validations pass, create the Date object
                                                let newDate = new Date(yearNum, monthNum - 1, dayNum);
                                                // Convert the date to UTC or use as needed
                                                inputValue = localToUtc(newDate);
                                            }
                                            if (inputValue === undefined || inputValue === null)
                                                errorMsg = `${policyItem.name}: Invalid Date`;
                                            // this.valueChanged(this.element.fValue);
                                            //console.log(inputValue, 'successfully changed and saved');
                                        }
                                        else if (policyItem[1240].valRepresentation ==
                                            REV_VAL_REPRESENTATION['TIME_PICKER']) {
                                            const timeRegex = /^(0[0-9]|1[0-2]):([0-5][0-9]):([0-5][0-9]) ([Aa][Mm]|[Pp][Mm])$/;
                                            if (!timeRegex.test(inputValue)) {
                                                errorMsg = `${policyItem.name}: Invalid format`;
                                            }
                                            // Split the time into parts
                                            const [time, period] = inputValue.split(' ');
                                            const [hours, minutes, seconds] = time.split(':');
                                            // Ensure all parts are present
                                            if (!hours || !minutes || !seconds || !period) {
                                                errorMsg = `${policyItem.name}: Incomplete/Invalid Time`;
                                            }
                                            // Convert hours, minutes, and seconds to numbers
                                            const hoursNum = parseInt(hours, 10);
                                            const minutesNum = parseInt(minutes, 10);
                                            const secondsNum = parseInt(seconds, 10);
                                            // Validate hour range (01-12 for 12-hour format)
                                            if (hoursNum < 1 || hoursNum > 12) {
                                                errorMsg = `${policyItem.name}: Invalid Time`;
                                            }
                                            // Validate minute and second range (0-59)
                                            if (minutesNum < 0 || minutesNum > 59) {
                                                errorMsg = `${policyItem.name}: Invalid Time`;
                                            }
                                            if (secondsNum < 0 || secondsNum > 59) {
                                                errorMsg = `${policyItem.name}: Invalid Time`;
                                            }
                                            // Additional check for invalid characters like alphanumerics
                                            if (isNaN(hoursNum) ||
                                                isNaN(minutesNum) ||
                                                isNaN(secondsNum)) {
                                                errorMsg = `${policyItem.name}: Invalid Time`;
                                            }
                                            // Apply AM/PM conversion to 24-hour format
                                            let adjustedHours = hoursNum;
                                            if (period.toUpperCase() === 'PM' && hoursNum !== 12) {
                                                adjustedHours = hoursNum + 12; // Convert PM hours to 24-hour format
                                            }
                                            else if (period.toUpperCase() == 'AM' &&
                                                hoursNum === 12) {
                                                adjustedHours = 0; // Midnight case (12 AM)
                                            }
                                            // If all validations pass, convert the time into seconds
                                            if (!errorMsg) {
                                                inputValue =
                                                    adjustedHours * 3600 + minutesNum * 60 + secondsNum;
                                                // Use the validated time as needed
                                            }
                                            else {
                                                console.error(errorMsg);
                                            }
                                        }
                                        if (policyItem[1240].valRepresentation ==
                                            REV_VAL_REPRESENTATION['DATE_TIME_PICKER'] ||
                                            policyItem[1240].valRepresentation ==
                                                REV_VAL_REPRESENTATION['DATE_PICKER']) {
                                            inputValue = this.utcToEpoch(inputValue);
                                        }
                                        if (!(errorMsg.length > 0)) {
                                            row[item] = inputValue;
                                        }
                                    }
                                    if (!this.isNumeric(inputValue)) {
                                        if (!Number.isNaN(inputValue))
                                            if (policyItem.fType != 5)
                                                if (inputValue.includes('.') ||
                                                    !this.isNumeric(inputValue)) {
                                                    if (errorMsg.length > 0) {
                                                        errorMsg += `, ${policyItem.name} , should be an integer`;
                                                    }
                                                    else {
                                                        errorMsg += `${policyItem.name} should be an integer`;
                                                    }
                                                }
                                        // this.throwError(`not a number ${policyItem.label}`);
                                    }
                                    else {
                                        row[item] = parseInt(row[item]);
                                    }
                                }
                                else if (VALUE_TYPE_ENUM[policyItem.valueType] == 'float' &&
                                    inputValue !== null &&
                                    inputValue?.length > 0) {
                                    console.log('Float value is detected');
                                    if (this.isNumeric(inputValue)) {
                                        row[item] = parseFloat(inputValue);
                                        // console.log('Now parsing to float');
                                    }
                                    if (Number.isInteger(parseFloat(inputValue))) {
                                        //this was commented for some reason
                                        row[item] = parseFloat(row[item]);
                                        // console.log('converting to float', typeof row[item]);
                                    }
                                    else if (typeof inputValue == 'boolean' ||
                                        typeof inputValue == 'string') {
                                        if (typeof inputValue == 'string') {
                                            if (!isNaN(+inputValue)) {
                                                row[item] = +inputValue;
                                            }
                                            else {
                                                if (!inputValue.includes('.')) {
                                                    // console.log('$tablecard invalidfloat');
                                                }
                                                if (errorMsg.length > 0) {
                                                    errorMsg += `, ${policyItem.name} should be a float`;
                                                }
                                                else {
                                                    errorMsg += `${policyItem.name} should be a float`;
                                                }
                                            }
                                        }
                                        else {
                                            if (errorMsg.length > 0) {
                                                errorMsg += `, ${policyItem.name} should be a float`;
                                            }
                                            else {
                                                errorMsg += `${policyItem.name} should be a float`;
                                            }
                                        }
                                    }
                                }
                                else if (VALUE_TYPE_ENUM[policyItem.valueType] == 'boolean' &&
                                    inputValue !== null &&
                                    inputValue.length > 0) {
                                    //console.log('$tablecard in validation of boolean', typeof inputValue);
                                    if (inputValue !== 'true' && inputValue !== 'false') {
                                        if (errorMsg.length > 0) {
                                            errorMsg += `, ${policyItem.name} should be a boolean`;
                                        }
                                        else {
                                            errorMsg += `${policyItem.name} should be a boolean`;
                                        }
                                    }
                                }
                                else if (VALUE_TYPE_ENUM[policyItem.valueType] == 'string' &&
                                    inputValue?.length > 0) {
                                    // console.log('$tablecard in validation of string');
                                    row[item] = inputValue;
                                }
                                // console.log('$tablecard matching value type...', errorMsg);
                                if (errorMsg && errorMsg.length > 0) {
                                    this.throwError(errorMsg);
                                    return;
                                }
                            }
                        }
                    }
                }
            }
        }
        this.m2mRows.forEach((row, index) => {
            row.fType = row.valueType;
            // this.oldM2mRows[index].fType = row.valueType;
            console.log('$tablecard $row ', row, row.key != '');
            if ((row._id == null ||
                row._id == undefined ||
                row._id == '' ||
                row._id == '--') &&
                row.key != '') {
                row = structuredClone(row);
                delete row._id;
                newRows.push(row);
            }
            else if (row.key != '') {
                oldRows.push(row);
            }
        });
        console.log('$tablecard this.m2mRows ', this.m2mRows, newRows, oldRows);
        if (oldRows.length > 0) {
            // this.oldM2mRows = oldRows;
            this.updateM2M(oldRows);
        }
        if (newRows.length == 0)
            return;
        for (let row of newRows) {
            if (isPresent(row['ovride.pid'])) {
                row['ovride.ovtype'] = 2;
            }
            else {
                row['ovride.ovtype'] = 0;
            }
        }
        const userCredentials = this.commonService.getUserCredentials();
        const data = {
            orgs_id: userCredentials.orgId,
            users_id: userCredentials.userId,
            roles_id: userCredentials.roleId,
            data: newRows,
            // viewMapId: this.viewMapId.substring(0, 8),
            collection: 'fields',
            action: 1,
        };
        this.tableCardLoading = true;
        this.backendService.write(data).subscribe((result) => {
            let apiResponse = returnAPIStatus(result.data);
            if (!apiResponse.success) {
                // } else {
                this.commonService.setMagicModeLoaderListener(false);
                this.snackBar.openFromComponent(ToasterComponent, showAPIStatus([], result.data[apiResponse.failedIndex || 0].message, 'Create'));
            }
            console.log('$tablecard m2m ids ', result.data);
            result.data.forEach((eachField) => {
                this.m2mIds.push(eachField.data._id);
                this.originalFValue.push(eachField.data);
                const index = this.m2mRows.findIndex((r) => r.key === eachField.data.key);
                if (index != -1 && eachField.status < 400) {
                    this.m2mRows[index]['_id'] = eachField.data._id;
                }
            });
            const tableField = findObjectByKey(this.gridstackPolicy['body'], this.tableKeys[0].key);
            console.log('$tablecard $tableField ', tableField);
            if (isPresent(tableField)) {
                this.gridstackPolicy['body'][tableField._id]['1240']['fValue'] =
                    this.m2mRows;
            }
            if (this.element.key == 'configs') {
                this.updateResource();
            }
            else {
                this.createRelationalFieldforM2M(result.data);
            }
        }, (err) => {
            this.tableCardLoading = false;
            this.snackBar.openFromComponent(ToasterComponent, showAPIStatus([], err.error.message, 'Import'));
        });
    }
    updateM2M(rows) {
        let differingObjects = [];
        rows = structuredClone(rows);
        let oldRows = structuredClone(this.oldM2mRows);
        console.log('rows ', structuredClone(rows), structuredClone(this.oldM2mRows));
        for (let row of rows) {
            // this.parseValuesAsPerType(row);
            let rowKeys = Object.keys(row);
            for (let column of rowKeys) {
                if (typeof row[column] == 'object') {
                    row[column] = row[column]?._id;
                }
            }
        }
        for (let row of oldRows) {
            // this.parseValuesAsPerType(row);
            let rowKeys = Object.keys(row);
            for (let column of rowKeys) {
                if (typeof row[column] == 'object') {
                    row[column] = row[column]?._id;
                }
            }
        }
        for (let key in rows) {
            // if (this.tablefValue.length >= key) {
            if (oldRows[key]) {
                delete oldRows[key]['check'];
            }
            delete rows[key]['check'];
            delete rows[key].fType;
            let unequalObjects = this.areObjectsEqual(rows[key], oldRows[key] || []);
            if (Object.keys(unequalObjects).length > 0) {
                unequalObjects['_id'] = rows[key]._id;
                differingObjects.push(unequalObjects);
            }
            // }
        }
        console.log('$tablecard differingObjects ', differingObjects);
        if (differingObjects.length == 0) {
            return;
        }
        for (let row of differingObjects) {
            if (isPresent(row['ovride.pid'])) {
                row['ovride.ovtype'] = 2;
            }
            else {
                row['ovride.ovtype'] = 0;
            }
        }
        const userCredentials = this.commonService.getUserCredentials();
        const data = {
            orgs_id: userCredentials.orgId,
            users_id: userCredentials.userId,
            roles_id: userCredentials.roleId,
            data: differingObjects,
            // viewMapId: this.viewMapId.substring(0, 8),
            collection: 'fields',
            action: 1,
        };
        this.tableCardLoading = true;
        this.backendService.updateAPI(data).subscribe((result) => {
            this.tableCardLoading = false;
            let apiResponse = returnAPIStatus(result.data);
            if (!apiResponse.success) {
                // } else {
                this.snackBar.openFromComponent(ToasterComponent, showAPIStatus([], result.data[apiResponse.failedIndex || 0].message, 'Create'));
            }
            else {
                let keys = Object.keys(this.gridstackPolicy['body']);
                //re-assign values to tables
                if (keys.length > 0) {
                    let value = this.gridstackPolicy['body'][keys[0]]['1240'].fValue;
                    let resultData = result.data;
                    // Convert array to map using idx as key
                    const map = resultData.reduce((acc, item) => {
                        acc[item.data._id] = item.data; // Using _id as the key
                        return acc;
                    }, {});
                    value.forEach((val) => {
                        if (map[val._id]) {
                            let valueKeys = Object.keys(map[val._id]);
                            valueKeys.forEach((key) => {
                                // console.log("[UPDATE]THIS IS THE MAP",key, val[key]);
                                if (val[key] != undefined && key != '_id') {
                                    val[key] = map[val._id][key];
                                }
                            });
                        }
                    });
                    this.oldM2mRows = structuredClone(value);
                    this.gridstackPolicy['body'][keys[0]].fValue =
                        structuredClone(value);
                }
                this.snackBar.openFromComponent(ToasterComponent, showAPIStatus([{ isSuccess: true }], result.data[apiResponse.failedIndex || 0].message, 'Create'));
            }
        }, (err) => {
            this.tableCardLoading = false;
            this.snackBar.openFromComponent(ToasterComponent, showAPIStatus([], err.error.message, 'Create'));
        });
    }
    createRelationalFieldforM2M(fields) {
        const userCredentials = this.commonService.getUserCredentials();
        const relationalField = [];
        fields.forEach((field) => {
            console.log('$relational ', field);
            if (field.status < 400 && isPresent(field.data['_id'])) {
                const newField = {
                    name: field.data.name,
                    key: field.data.key + this.resourceId,
                    valueType: field.data.valueType,
                    realTimeUpdate: true,
                    'dbConfig.source': 'devices',
                    'dbConfig.primaryKey': '_id',
                    fType: 7,
                    typeId: [this.resourceId],
                    expr: {
                        user: `${field.data.key + this.resourceId} last ''`,
                    },
                    'dbConfig.dbType': 0,
                    // 'ParentId': 'abcd',
                    'edit.isEditable': false,
                    'create.canStore': true,
                    'relation.source': this.resourceId + '_pd',
                    'relation.queryKey': 'id',
                    'relation.localKey': '_id',
                    'relation.projectionKey': field.data.key,
                    'updt.sendToDevice': false,
                    'updt.updateSource': 1,
                    'read.getSource': 2,
                    'ovride.pid': field?.data?.ovride?.pid,
                    'ovride.ovtype': isPresent(field.data?.ovride?.pid) ? 2 : 0,
                };
                relationalField.push(newField);
            }
        });
        if (relationalField.length == 0) {
            this.tableCardLoading = false;
            return;
        }
        const data = {
            orgs_id: userCredentials.orgId,
            users_id: userCredentials.userId,
            roles_id: userCredentials.roleId,
            data: relationalField,
            // viewMapId: this.viewMapId.substring(0, 8),
            collection: 'fields',
            action: 1,
        };
        this.backendService.write(data).subscribe((result) => {
            this.updateResource();
        }, (err) => {
            this.snackBar.openFromComponent(ToasterComponent, showAPIStatus([], err.error.message, 'Update'));
        });
    }
    //this is used to add relations in many to many
    addRelationManyToManyDeviceTypes(element) {
        console.log('This is the element in tablecard', element, this.viewMap.view);
        // let data: any = {};
        // data['collection'] = this.element.relation?.source;
        // data['type'] = 'addRelation';
        // data['isFieldList'] = false;
        let keys = Object.keys(this.gridstackPolicy['body']);
        let fValueIds = this.gridstackPolicy['body'][keys[0]].fValue;
        this.tableCardLoading = true;
        // this.gridstackPolicy['body']['00026994']['fValue']=[{}]
        let newRow = {
            name: '',
            key: '',
            valueType: 2,
            realTimeUpdate: false,
            'dbConfig.source': this.resourceId + '_pd',
            'dbConfig.primaryKey': 'id',
            fType: 2,
            typeId: [this.resourceId],
            'dbConfig.dbType': 1,
            // 'ParentId': 'abcd',
            'edit.isEditable': true,
            'create.canStore': true,
        };
        if (this.element.key == 'configs') {
            newRow = {
                name: '',
                key: '',
                valueType: 3,
                realTimeUpdate: false,
                'dbConfig.source': 'devices',
                'dbConfig.primaryKey': '_id',
                fType: 3,
                typeId: [this.resourceId],
                'dbConfig.dbType': 0,
                // 'ParentId': 'abcd',
                'edit.isEditable': true,
                'create.canStore': true,
                'read.getSource': 2,
                'updt.sendToDevice': false,
                'updt.updateSource': 0,
            };
        }
        const tableField = findObjectByKey(this.gridstackPolicy['body'], this.tableKeys[0].key);
        console.log('$tableField ', tableField);
        // this.gridstackPolicy['body'][tableField._id]['1240']['fValue'].push(newRow);
        this.gridstackPolicy['body'][tableField._id]['1240']['fValue'].splice(0, 0, newRow);
        let data = [];
        let headerKeys = Object.keys(this.gridstackPolicy['header']);
        let paginatorValue;
        headerKeys.forEach((headerKey) => {
            //add one to paginator
            if (this.gridstackPolicy['header'][headerKey].fType == 20) {
                if (this.gridstackPolicy['header'][headerKey].fValue != undefined) {
                    this.gridstackPolicy['header'][headerKey].fValue += 1;
                    paginatorValue = this.gridstackPolicy['header'][headerKey].fValue;
                    this.paginatorElement['1240'].fValue += 1;
                    this.textTitleElement['1240'].name = this.element.name;
                }
                else {
                    this.gridstackPolicy['header'][headerKey].fValue = 1;
                    paginatorValue = 1;
                }
                data[this.gridstackPolicy['header'][headerKey].key] = paginatorValue;
            }
            if (this.gridstackPolicy['header'][headerKey].key.includes('toggle') ||
                this.gridstackPolicy['header'][headerKey]['1240']?.valRepresentation ==
                    19) {
                const fValue = structuredClone(this.gridstackPolicy['header'][headerKey].fValue);
                data[this.gridstackPolicy['header'][headerKey].key] = fValue;
            }
        });
        this.gridstackPolicy['body'][tableField._id]['1240']['fValue'] =
            this.gridstackPolicy['body'][tableField._id]['1240']['fValue'].splice(0, this.resourcePerPage);
        // this.gridstackPolicy['body'][tableField._id]['fValue'] =
        // this.gridstackPolicy['body'][tableField._id]['fValue']?.splice(
        //   0,
        //   this.resourcePerPage,
        // );
        if (isPresent(this.element?.headerContents) &&
            this.element.headerContents.length > 0) {
            this.handleSoftCodeLogic();
        }
        else {
            makeGridsterPolicy(this.gridstackPolicy['header'], this.fields, this.fieldView, data, 150, //pass deviceCount here
            this.resourcePerPage, //pass items per page hardcode 50
            this.activePage, //always first page is 1 while init
            this.commonService, 'list', {});
        }
        console.log('This is the current gridstack policy', structuredClone(this.gridstackPolicy));
        // this .m2mRows.push(newRo  w);
        setTimeout(() => {
            this.tableCardLoading = false;
        });
    }
    addRelationManyToMany(element) {
        console.log('This is the element in tablecard', element, this.viewMap.view);
        let data = {};
        data['collection'] = this.element.relation?.source;
        data['type'] = 'addRelation';
        data['isFieldList'] = false;
        data['resourceId'] = this.resourceId;
        data['element'] = element;
        let keys = Object.keys(this.gridstackPolicy['body']);
        let fValueIds = this.gridstackPolicy['body'][keys[0]].fValue;
        console.log('This is the add relation many to many');
        data['selectedValues'] = this.originalFValue;
        const openDialog = this.dialog.open(AddRecourceModalComponent, {
            height: '75vh',
            width: '60vw',
            data: data,
        });
        openDialog.afterClosed().subscribe((result) => {
            console.log('This is the selected elements', result);
            if (result && result.length > 0) {
                let updateSource = this.element.dbConfig?.source;
                let updateKey = this.element.key;
                let fValueManyToMany = this.originalFValue || this.element.fValue;
                let resultIds = [];
                let newIds = structuredClone(result);
                if (!fValueManyToMany) {
                    fValueManyToMany = [];
                }
                for (let value of fValueManyToMany) {
                    console.log('FValue M2m value ', value);
                    if (value)
                        resultIds.push(value['_id']);
                }
                resultIds = resultIds.concat(result);
                console.log('This is the selected elements resultIds ', resultIds);
                if (updateSource && updateKey && this.resourceId) {
                    let obj = {
                        _id: this.resourceId,
                    };
                    obj[updateKey] = resultIds;
                    let updateData = [obj];
                    //!CHANGE TO ALL TYPE 12 FIELDS
                    // let navBarPolicy = this.commonService.getNavbarPolicy();
                    let typeId = this.isCollectionOfType();
                    // if (navBarPolicy) {
                    //   let bodyKeys = Object.keys(navBarPolicy['body']);
                    //   for (let key of bodyKeys) {
                    //     if (navBarPolicy['body'][key]) {
                    //       let dbConfig = navBarPolicy['body'][key].dbConfig;
                    //       let collectionType = dbConfig?.collectionType;
                    //       if (this.collectionId && this.collectionId === key && collectionType) {
                    //         typeId = this.resourceId;
                    //       }
                    //     }
                    //   }
                    // }
                    const userCredentials = this.commonService.getUserCredentials();
                    const data = {
                        orgs_id: userCredentials.orgId,
                        viewMapId: this.parentViewMapId,
                        users_id: userCredentials.userId,
                        roles_id: userCredentials.roleId,
                        action: 1,
                        data: updateData,
                        collection: updateSource,
                    };
                    if (typeId.length > 0 && updateSource != 'workflows') {
                        let resourceType = this.commonService.getResourceType();
                        if (resourceType && resourceType.length > 0) {
                            data['typeId'] = resourceType;
                        }
                    }
                    console.log('This is the payload', data);
                    this.backendService.updateAPI(data).subscribe((result) => {
                        let apiResponse = returnAPIStatus(result.data);
                        if (apiResponse.success) {
                            // this.commonService.changePage(0);
                            //give response to table again
                            let data = [];
                            let keys = Object.keys(this.gridstackPolicy['body']);
                            let response = result.data[0].data[this.element.key || ''];
                            let responseLength = structuredClone(response.length);
                            let oldData = this.originalFValue;
                            // this.gridstackPolicy['body'][keys[0]]['1240']?.fValue;
                            let elementData = this.element.fValue;
                            this.originalFValue = structuredClone(response);
                            let newData = response.filter((item) => newIds.includes(item._id));
                            let finalData = newData.concat(oldData);
                            console.log('THIS IS THE DATA', oldData, newData, structuredClone(finalData));
                            this.element.fValue = structuredClone(finalData);
                            if (finalData.length > this.resourcePerPage) {
                                while (finalData.length > this.resourcePerPage) {
                                    finalData.pop();
                                }
                            }
                            data[this.gridstackPolicy['body'][keys[0]].key] = finalData;
                            console.log('This is the data now', data);
                            //add 1 to paginator
                            let headerKeys = Object.keys(this.gridstackPolicy['header']);
                            let paginatorValue;
                            headerKeys.forEach((headerKey) => {
                                //add one to paginator
                                if (this.gridstackPolicy['header'][headerKey].fType == 20) {
                                    if (this.gridstackPolicy['header'][headerKey].fValue !=
                                        undefined) {
                                        paginatorValue = responseLength;
                                    }
                                    else {
                                        paginatorValue = responseLength;
                                    }
                                    data[this.gridstackPolicy['header'][headerKey].key] =
                                        paginatorValue;
                                }
                                if (this.gridstackPolicy['header'][headerKey].key.includes('toggle') ||
                                    this.gridstackPolicy['header'][headerKey]['1240']
                                        ?.valRepresentation == 19) {
                                    const fValue = structuredClone(this.gridstackPolicy['header'][headerKey].fValue);
                                    data[this.gridstackPolicy['header'][headerKey].key] =
                                        fValue;
                                }
                            });
                            console.log('This is the data now', data);
                            // makeGridsterPolicy(
                            //   this.gridstackPolicy['header'],
                            //   this.fields,
                            //   this.fieldView,
                            //   data,
                            //   150, //pass deviceCount here
                            //   this.resourcePerPage, //pass items per page hardcode 50
                            //   this.activePage, //always first page is 1 while init
                            //   this.commonService,
                            //   'list',
                            //   {},
                            // );
                            // // this.element.fValue = result.data[0].data[this.element.key || ''];
                            // makeGridsterPolicy(
                            //   this.gridstackPolicy['body'],
                            //   this.fields,
                            //   this.fieldView,
                            //   data,
                            //   150, //pass deviceCount here
                            //   this.resourcePerPage, //pass items per page hardcode 50
                            //   this.activePage, //always first page is 1 while init
                            //   this.commonService,
                            //   'list',
                            //   {},
                            // );
                            // addAffectee(this.commonService, this.gridstackPolicy);
                            this.getViewData(this.readAPIData.query, this.readAPIData.projection, this.readAPIData.fieldviews_id, this.readAPIData.skip, this.readAPIData.limit, this.readAPIData.sort);
                            this.snackBar.openFromComponent(ToasterComponent, showAPIStatus(result.data || [{ isSuccess: true }], result.message, 'Update'));
                        }
                        else {
                            this.snackBar.openFromComponent(ToasterComponent, showAPIStatus([], result.data[apiResponse.failedIndex || 0].message, 'Error'));
                        }
                    }, (err) => {
                        this.snackBar.openFromComponent(ToasterComponent, showAPIStatus([], err.error.message));
                        console.log('search error: ', err);
                    });
                }
            }
        });
    }
    //this cta changes representation by edit mode toggle
    editModeToggle(element) {
        // this.tableCardBodyLoading = true;
        let bodyKeys = Object.keys(this.gridstackPolicy['body']);
        console.log('EDIT MODE TOGGLE CALLED', structuredClone(element));
        if (bodyKeys.length > 0) {
            let bodyPolicy = this.gridstackPolicy['body'][bodyKeys[0]];
            let columnKeys = Object.keys(bodyPolicy.childs);
            bodyPolicy.editMode = element.fValue;
            bodyPolicy['1240'].editMode = element.fValue;
            columnKeys.forEach((columnKey) => {
                let columnPolicy = bodyPolicy.childs[columnKey];
                if (columnPolicy.edit.isEditable && columnPolicy.key != 'check') {
                    let readRepresentation = columnPolicy['1240'].readRepresentation || 0;
                    let editRepresentation = columnPolicy['1240'].editRepresentation || 0;
                    let fType = columnPolicy.fType;
                    if (element.fValue) {
                        columnPolicy['1240'].valRepresentation = editRepresentation;
                    }
                    else {
                        columnPolicy['1240'].valRepresentation = readRepresentation;
                    }
                }
            });
        }
        // setTimeout(() => {
        //   this.tableCardBodyLoading = false;
        // }, 100);
    }
    //this calls update API in case of one to many
    removeRelationOneToMany() {
        const deleteDialog = this.dialog.open(DeleteFilterModalComponent, {
            height: '10rem',
            width: '25rem',
            data: {
                field: 'removeRelation',
            },
        });
        deleteDialog.afterClosed().subscribe((result) => {
            if (!!result) {
                let updateSource = this.element.relation?.source;
                let updateKey = this.element.relation?.queryKey;
                let removedIds = [];
                //find the removed IDs
                for (let key in this.gridstackPolicy['body']) {
                    let element = this.gridstackPolicy['body'][key];
                    if (element.elementType == 0) {
                        let fValue = element.fValue;
                        if (fValue && Array.isArray(fValue)) {
                            for (let obj of fValue) {
                                if (obj['check']) {
                                    removedIds.push(obj['_id']);
                                }
                            }
                        }
                    }
                }
                if (updateSource && updateKey && this.resourceId) {
                    let updateData = [];
                    for (let id of removedIds) {
                        let obj = {
                            _id: id,
                        };
                        //!HAVE TO SEND NULL HERE
                        obj[updateKey] = null;
                        updateData.push(obj);
                    }
                    console.log('This is the navBarInfo', updateSource, this.commonService.getNavbarPolicy(), this.commonService.getClickedNavbarField());
                    //!CHANGE TO ALL TYPE 12 FIELDS
                    let navBarPolicy = this.commonService.getNavbarFieldsData();
                    let relatedKey = this.element.relation?.source;
                    console.log('[TYPEID] in typeID', navBarPolicy);
                    let typeId = '';
                    if (navBarPolicy) {
                        for (let field of navBarPolicy) {
                            if (field['key']) {
                                let dbConfig = field.dbConfig;
                                let collectionType = dbConfig?.collectionType;
                                if (field.key === relatedKey && collectionType) {
                                    typeId = this.resourceId;
                                }
                            }
                        }
                    }
                    const userCredentials = this.commonService.getUserCredentials();
                    const data = {
                        orgs_id: userCredentials.orgId,
                        viewMapId: [this.viewMapId, this.parentViewMapId],
                        users_id: userCredentials.userId,
                        roles_id: userCredentials.roleId,
                        action: 1,
                        data: updateData,
                        collection: updateSource,
                    };
                    if (typeId.length > 0 && updateSource != 'workflows') {
                        data['typeId'] = typeId;
                    }
                    console.log('$tablecard This is the payload', data);
                    this.tableCardLoading = true;
                    this.backendService.updateAPI(data).subscribe((result) => {
                        let apiResponse = returnAPIStatus(result.data);
                        if (apiResponse.success) {
                            //call READ api again
                            let existingFValue = this.element.fValue;
                            if (result.data && result.data.length > 0) {
                                for (let resultData of result.data) {
                                    console.log('$tablecard This is data', resultData);
                                    const findIndex = existingFValue.findIndex((value) => value._id == resultData.data._id);
                                    findIndex !== -1 && existingFValue.splice(findIndex, 1);
                                }
                            }
                            this.element.fValue = existingFValue;
                            this.getViewData(this.readAPIData.query, this.readAPIData.projection, this.readAPIData.fieldviews_id, this.readAPIData.skip, this.readAPIData.limit, this.readAPIData.sort);
                            this.snackBar.openFromComponent(ToasterComponent, showAPIStatus(result.data || [{ isSuccess: true }], result.message, 'Update'));
                        }
                        else {
                            this.tableCardLoading = false;
                            this.snackBar.openFromComponent(ToasterComponent, showAPIStatus([], result.data[apiResponse.failedIndex || 0].message));
                            // console.log('$tablecard search error: ', err);
                        }
                    }, (err) => {
                        this.tableCardLoading = false;
                        this.snackBar.openFromComponent(ToasterComponent, showAPIStatus([], err.error.message));
                        console.log('$tablecard search error: ', err);
                    });
                }
            }
        });
    }
    //this calls update API in case of many to many
    removeRelationManyToMany() {
        const deleteDialog = this.dialog.open(DeleteFilterModalComponent, {
            height: '10rem',
            width: '25rem',
            data: {
                field: 'removeRelation',
            },
        });
        deleteDialog.afterClosed().subscribe((result) => {
            if (!!result) {
                let updateSource = this.element.dbConfig?.source;
                let updateKey = this.element.key;
                let fValueManyToMany = this.originalFValue || this.element.fValue;
                let resultIds = [];
                let removedIds = [];
                if (!fValueManyToMany) {
                    fValueManyToMany = [];
                }
                //find the removed IDs
                for (let key in this.gridstackPolicy['body']) {
                    let element = this.gridstackPolicy['body'][key];
                    if (element.elementType == 0) {
                        let fValue = element['1240'].fValue;
                        console.log('$tablecard $UNASSIGN -> ', element, fValue);
                        if (fValue && Array.isArray(fValue)) {
                            for (let obj of fValue) {
                                if (obj['check']) {
                                    removedIds.push(obj['_id']);
                                }
                            }
                        }
                    }
                }
                console.log('$tablecard $UNASSIGN -> ', fValueManyToMany, removedIds);
                for (let value of fValueManyToMany) {
                    if (!removedIds.includes(value['_id'])) {
                        resultIds.push(value['_id']);
                    }
                }
                if (updateSource && updateKey && this.resourceId) {
                    let obj = {
                        _id: this.resourceId,
                    };
                    obj[updateKey] = resultIds;
                    let updateData = [obj];
                    //!CHANGE TO ALL TYPE 12 FIELDS
                    // let navBarPolicy = this.commonService.getNavbarPolicy();
                    let typeId = this.isCollectionOfType();
                    // if (navBarPolicy) {
                    //   let bodyKeys = Object.keys(navBarPolicy['body']);
                    //   for (let key of bodyKeys) {
                    //     if (navBarPolicy['body'][key]) {
                    //       let dbConfig = navBarPolicy['body'][key].dbConfig;
                    //       let collectionType = dbConfig?.collectionType;
                    //       if (this.collectionId && this.collectionId === key && collectionType) {
                    //         typeId = this.resourceId;
                    //       }
                    //     }
                    //   }
                    // }
                    const userCredentials = this.commonService.getUserCredentials();
                    const data = {
                        orgs_id: userCredentials.orgId,
                        viewMapId: this.parentViewMapId,
                        users_id: userCredentials.userId,
                        roles_id: userCredentials.roleId,
                        action: 1,
                        data: updateData,
                        collection: updateSource,
                    };
                    if (typeId.length > 0 && updateSource != 'workflows') {
                        let resourceType = this.commonService.getResourceType();
                        if (resourceType && resourceType.length > 0) {
                            data['typeId'] = resourceType;
                        }
                    }
                    console.log('$tablecard This is the payload', data);
                    this.tableCardLoading = true;
                    this.backendService.updateAPI(data).subscribe((result) => {
                        let apiResponse = returnAPIStatus(result.data);
                        if (apiResponse.success) {
                            //call READ api again
                            this.element.fValue =
                                result.data[0].data[this.element.key || ''];
                            this.originalFValue = structuredClone(this.element.fValue);
                            this.activePage = 1;
                            this.callReadApi();
                            // this.getViewData(
                            //   this.readAPIData.query,
                            //   this.readAPIData.projection,
                            //   this.readAPIData.fieldviews_id,
                            //   this.readAPIData.skip,
                            //   this.readAPIData.limit,
                            //   this.readAPIData.sort,
                            // );
                            this.snackBar.openFromComponent(ToasterComponent, showAPIStatus(result.data || [{ isSuccess: true }], result.message, 'Update'));
                        }
                        else {
                            this.snackBar.openFromComponent(ToasterComponent, showAPIStatus([], result.data[apiResponse.failedIndex || 0].message, 'Update'));
                        }
                    }, (err) => {
                        this.tableCardLoading = false;
                        this.snackBar.openFromComponent(ToasterComponent, showAPIStatus([], err.error.message));
                        console.log('$tablecard search error: ', err);
                    });
                }
            }
        });
    }
    areObjectsEqual(obj1, obj2) {
        let keys1 = Object.keys(obj1);
        let keys2 = Object.keys(obj2);
        console.log('$tablecard These are received objs', obj1, obj2);
        //remove undefined and empty values from obj1
        for (const key of keys1) {
            if (obj1[key] == '--' || obj1[key] == undefined || obj1[key] == null) {
                delete obj1[key];
            }
        }
        for (const key of keys2) {
            if (obj2[key] == '--' || obj2[key] == undefined || obj2[key] == null) {
                delete obj2[key];
            }
        }
        keys1 = Object.keys(obj1);
        keys2 = Object.keys(obj2);
        let differences = {};
        // Check if the keys are the same
        if (keys1.length !== keys2.length) {
            // Add all obj1 keys and values to differences
            for (const key of keys1) {
                differences[key] = obj1[key];
            }
        }
        // Compare keys and values between obj1 and obj2
        for (const key of keys1) {
            if (!Array.isArray(obj1[key]) &&
                typeof obj1[key] != 'object' &&
                obj1[key] !== obj2[key] &&
                obj1[key] != '--') {
                differences[key] = obj1[key]; // Value is different, add to differences
            }
            else if (!Array.isArray(obj1[key]) &&
                typeof obj1[key] == 'object' &&
                obj1[key] != '--') {
                let id1 = '';
                let id2 = '';
                if (obj1[key]) {
                    id1 = obj1[key];
                }
                if (obj2[key]) {
                    id2 = obj2[key];
                }
                if (this.areObjectsEqual(id1, id2)) {
                    differences[key] = obj1[key];
                }
                // if (id1 != id2) {
                //   differences[key] = obj1[key]; // Value is different, add to differences
                // }
            }
            else if (Array.isArray(obj1[key])) {
                if (obj2[key] == null) {
                    obj2[key] = [];
                }
                if (obj1[key] == null) {
                    obj1[key] = [];
                }
                if (obj1[key].length !== obj2[key].length ||
                    obj1[key].sort().toString() !== obj2[key].sort().toString()) {
                    differences[key] = obj1[key]; // Arrays are different, add to differences
                }
            }
        }
        if (Object.keys(differences).length > 0) {
            differences['idx'] = obj1['idx'];
        }
        return differences;
    }
    //this calls update API for array of objects
    saveArrayOfObjects(element) {
        let keys = Object.keys(this.gridstackPolicy['body']);
        let fValue = this.gridstackPolicy['body'][keys[0]].fValue;
        let differingObjects = [];
        if (this.tablefValue == null) {
            this.tablefValue = [];
        }
        console.log('This is the tableFValue', fValue, this.tablefValue);
        let partialEdit = this.element.partialEdit;
        if (partialEdit) {
            for (let key in fValue) {
                if (this.tablefValue.length >= key) {
                    if (this.tablefValue[key]) {
                        delete this.tablefValue[key]['check'];
                    }
                    delete fValue[key]['check'];
                    let fValueTemp = structuredClone(fValue);
                    let tablefValueTemp = structuredClone(this.tablefValue);
                    this.parseValuesAsPerType(fValueTemp[key]);
                    this.parseValuesAsPerType(tablefValueTemp[key] || []);
                    let unequalObjects = this.areObjectsEqual(fValueTemp[key], tablefValueTemp[key] || []);
                    if (Object.keys(unequalObjects).length > 0) {
                        differingObjects.push(unequalObjects);
                    }
                }
            }
        }
        else {
            for (let value of fValue) {
                let valueObj = Object.keys(value);
                let insertObj = {};
                for (let key of valueObj) {
                    if (value[key] != '--' &&
                        value[key] != undefined &&
                        value[key] != null &&
                        key != 'check') {
                        insertObj[key] = value[key];
                    }
                }
                differingObjects.push(insertObj);
            }
        }
        // let differingObject = this.findDifferingObjectsByValues(this.tablefValue,fValue)
        console.log('$tablecard These are the fValues now', differingObjects);
        this.onSubmit(differingObjects);
    }
    //parses data as per type
    parseValuesAsPerType(data) {
        let keys = Object.keys(this.gridstackPolicy['body']);
        let childs = this.gridstackPolicy['body'][keys[0]].childs;
        let childKeys = Object.keys(this.gridstackPolicy['body'][keys[0]].childs);
        for (let key of childKeys) {
            let fType = childs[key]?.fType;
            let objKey = childs[key]?.key;
            if (fType == 7) {
                if (data[objKey] && typeof data[objKey] == 'object') {
                    data[objKey] = data[objKey]._id;
                }
            }
        }
    }
    //this calls delete in aoo
    deleteRowsArrayOfObjects() {
        const deleteDialog = this.dialog.open(DeleteFilterModalComponent, {
            height: '10rem',
            width: '25rem',
            data: {
                field: 'removeRelation',
            },
        });
        deleteDialog.afterClosed().subscribe((result) => {
            if (!!result) {
                let updateSource = this.element.dbConfig?.source;
                let updateKey = this.element.key;
                let removedIds = [];
                //find the removed IDs
                for (let key in this.gridstackPolicy['body']) {
                    let element = this.gridstackPolicy['body'][key];
                    if (element.elementType == 0) {
                        let fValue = element.fValue;
                        if (fValue && Array.isArray(fValue)) {
                            for (let obj of fValue) {
                                if (obj['check']) {
                                    removedIds.push({ idx: obj['idx'] });
                                }
                            }
                        }
                    }
                }
                if (updateSource && updateKey && this.resourceId) {
                    let obj = {
                        _id: this.resourceId,
                    };
                    obj[updateKey] = removedIds;
                    let updateData = [obj];
                    //!CHANGE TO ALL TYPE 12 FIELDS
                    // let navBarPolicy = this.commonService.getNavbarPolicy();
                    let typeId = this.isCollectionOfType();
                    // if (navBarPolicy) {
                    //   let bodyKeys = Object.keys(navBarPolicy['body']);
                    //   for (let key of bodyKeys) {
                    //     if (navBarPolicy['body'][key]) {
                    //       let dbConfig = navBarPolicy['body'][key].dbConfig;
                    //       let collectionType = dbConfig?.collectionType;
                    //       if (this.collectionId && this.collectionId === key && collectionType) {
                    //         typeId = this.resourceId;
                    //       }
                    //     }
                    //   }
                    // }
                    const userCredentials = this.commonService.getUserCredentials();
                    const data = {
                        orgs_id: userCredentials.orgId,
                        viewMapId: [this.parentViewMapId, this.viewMapId],
                        users_id: userCredentials.userId,
                        roles_id: userCredentials.roleId,
                        action: 1,
                        data: updateData,
                        operation: 0,
                        collection: updateSource,
                    };
                    if (typeId.length > 0 &&
                        this.element.dbConfig?.source != 'workflows') {
                        let resourceType = this.commonService.getResourceType();
                        if (resourceType && resourceType.length > 0) {
                            data['typeId'] = resourceType;
                        }
                    }
                    console.log('$tablecard This is the payload', data);
                    if (removedIds.length > 0) {
                        //if all elements are deleted from a page then do -1
                        let keys = Object.keys(this.gridstackPolicy['body']);
                        let policy = this.gridstackPolicy['body'][keys[0]];
                        if (removedIds.length == policy.fValue.length) {
                            this.activePage -= 1;
                            this.paginatorElement['1240'].pageNumber = this.activePage;
                            let skipNum = (this.activePage - 1) * this.limitFromViewMap;
                            if (skipNum < 0) {
                                skipNum = 0;
                            }
                            this.readAPIData.skip = `${policy.key} skip ${skipNum}`;
                        }
                        this.tableCardLoading = true;
                        this.backendService.updateAPI(data).subscribe((result) => {
                            let apiResponse = returnAPIStatus(result.data);
                            if (apiResponse.success) {
                                //call READ api again
                                this.element.fValue =
                                    result.data[0].data[this.element.key || ''];
                                this.getViewData(this.readAPIData.query, this.readAPIData.projection, this.readAPIData.fieldviews_id, this.readAPIData.skip, this.readAPIData.limit, this.readAPIData.sort);
                                this.snackBar.openFromComponent(ToasterComponent, showAPIStatus(result.data || [{ isSuccess: true }], result.message, 'Update'));
                            }
                            else {
                                this.tableCardLoading = false;
                                this.snackBar.openFromComponent(ToasterComponent, showAPIStatus([], result.data[apiResponse.failedIndex || 0].message, 'Update'));
                            }
                        }, (err) => {
                            this.tableCardLoading = false;
                            this.snackBar.openFromComponent(ToasterComponent, showAPIStatus([], err.error.message));
                            console.log('$tablecard search error: ', err);
                        });
                    }
                    else {
                        this.snackBar.openFromComponent(ToasterComponent, {
                            duration: 2000,
                            horizontalPosition: 'start',
                            verticalPosition: 'bottom',
                            data: {
                                isInfo: true,
                                title: 'No rows selected',
                            },
                        });
                    }
                }
            }
        });
    }
    //handles validation and calls update API
    onSubmit(fValue) {
        let keys = Object.keys(this.gridstackPolicy['body']);
        let policy = this.gridstackPolicy['body'][keys[0]].childs;
        let errorMsg = '';
        for (let row of fValue) {
            // console.log('$tablecard This is the row', row);
            for (let item in row) {
                // console.log('$tablecard This is the currKey', item);
                if (row[item] != undefined) {
                    for (const policyKey in policy) {
                        if (policy[policyKey].key === item) {
                            const policyItem = policy[policyKey];
                            if (policyItem.valueType != undefined) {
                                let inputValue = row[item];
                                if ((VALUE_TYPE_ENUM[policyItem.valueType] == 'integer' ||
                                    VALUE_TYPE_ENUM[policyItem.valueType] == 'float') &&
                                    inputValue.length == 0) {
                                    // console.log('$tablecard Inside int null case');
                                    // item[currKey] = null;
                                    this.snackBar.openFromComponent(ToasterComponent, showAPIStatus([], `${policyItem?.name} cannot be empty`, 'Update'));
                                    return;
                                }
                                if (VALUE_TYPE_ENUM[policyItem.valueType] == 'integer' &&
                                    inputValue.length > 0) {
                                    if (policyItem.fType == REV_TYPE_ENUM['DATETIME'] ||
                                        policyItem.fType == REV_TYPE_ENUM['DATE'] ||
                                        policyItem.fType == REV_TYPE_ENUM['TIME']) {
                                        //checking datetime format
                                        if (policyItem[1240].valRepresentation ==
                                            REV_VAL_REPRESENTATION['DATE_TIME_PICKER']) {
                                            const dateTimeRegex = /^(0[1-9]|[12]\d|3[01])\/(0[1-9]|1[0-2])\/\d{4}, (0[1-9]|1[0-2]):[0-5]\d:[0-5]\d ([Aa][Mm]|[Pp][Mm])$/;
                                            // Validate the format first using regex
                                            //&& inputValue.length !== 23  //! condition not met yet so keeping
                                            if (!dateTimeRegex.test(inputValue)) {
                                                console.log('$tablecard not passed regex');
                                                // console.error('Invalid format: should be DD/MM/YYYY, HH:MM:SS AM/PM');
                                                errorMsg = `${policyItem.name}: Invalid format`;
                                            }
                                            else {
                                                // Ensure the input has both date and time parts
                                                const [datePart, timePartWithPeriod] = inputValue.split(', '); // Split by comma and space
                                                if (!datePart || !timePartWithPeriod) {
                                                    // console.error('Invalid input format: missing date or time part');
                                                    errorMsg = `${policyItem.name}: Invalid format`;
                                                }
                                                const [day, month, year] = datePart.split('/'); // Keep these as strings for now
                                                const [timePart, period] = timePartWithPeriod.split(' '); // Split time and period (AM/PM)
                                                const [hours, minutes, seconds] = timePart.split(':'); // Keep these as strings for now
                                                // Ensure all parts are present
                                                if (!day ||
                                                    !month ||
                                                    !year ||
                                                    !hours ||
                                                    !minutes ||
                                                    !seconds ||
                                                    !period) {
                                                    // console.error('Incomplete date or time values');
                                                    errorMsg = `${policyItem.name}: Incomplete/Invalid date or time values`;
                                                }
                                                // Convert day, month, year, hours, minutes, and seconds to numbers
                                                const dayNum = parseInt(day, 10);
                                                const monthNum = parseInt(month, 10);
                                                const yearNum = parseInt(year, 10);
                                                const hoursNum = parseInt(hours, 10);
                                                const minutesNum = parseInt(minutes, 10);
                                                const secondsNum = parseInt(seconds, 10);
                                                // Validate month range
                                                if (monthNum < 1 || monthNum > 12) {
                                                    // console.error('Invalid month: must be between 1 and 12');
                                                    errorMsg = `${policyItem.name}: Invalid Date and Time`;
                                                }
                                                // Validate day range (considering leap years)
                                                const isLeapYear = (year) => (year % 4 === 0 && year % 100 !== 0) ||
                                                    year % 400 === 0;
                                                const daysInMonth = [
                                                    31,
                                                    isLeapYear(yearNum) ? 29 : 28,
                                                    31,
                                                    30,
                                                    31,
                                                    30,
                                                    31,
                                                    31,
                                                    30,
                                                    31,
                                                    30,
                                                    31,
                                                ];
                                                if (dayNum < 1 || dayNum > daysInMonth[monthNum - 1]) {
                                                    // console.error(
                                                    //   `Day must be between 1 and ${
                                                    //     daysInMonth[monthNum - 1]
                                                    //   } for month ${monthNum}`
                                                    // );
                                                    errorMsg = `${policyItem.name}: Invalid Date and Time`;
                                                }
                                                // Validate year range (optional, modify as per your requirement)
                                                if (yearNum < 1000 || yearNum > 3500) {
                                                    // console.error('Invalid year');
                                                    errorMsg = `${policyItem.name}: Invalid Date`;
                                                }
                                                // Validate hours, minutes, and seconds range
                                                if (hoursNum < 1 || hoursNum > 12) {
                                                    // console.error('Invalid hours: must be between 1 and 12');
                                                    errorMsg = `${policyItem.name}: Invalid Time`;
                                                }
                                                if (minutesNum < 0 || minutesNum >= 60) {
                                                    // console.error('Invalid minutes: must be between 0 and 59');
                                                    errorMsg = `${policyItem.name}: Invalid Time`;
                                                }
                                                if (secondsNum < 0 || secondsNum >= 60) {
                                                    // console.error('Invalid seconds: must be between 0 and 59');
                                                    errorMsg = `${policyItem.name}: Invalid Time`;
                                                }
                                                // Validate AM/PM
                                                if (period.toLowerCase() !== 'am' &&
                                                    period.toLowerCase() !== 'pm') {
                                                    // console.error('Invalid period: must be AM or PM');
                                                    errorMsg = `${policyItem.name}: Invalid Time`;
                                                }
                                                // Convert to 24-hour format based on AM/PM
                                                let hours24 = hoursNum;
                                                if (period.toLowerCase() === 'pm' && hoursNum < 12) {
                                                    hours24 += 12;
                                                }
                                                else if (period.toLowerCase() === 'am' &&
                                                    hoursNum === 12) {
                                                    hours24 = 0; // Midnight case
                                                }
                                                // If all validations pass, create the Date object
                                                let newDate = new Date(yearNum, monthNum - 1, dayNum, hours24, minutesNum, secondsNum);
                                                // Convert the date to UTC or use as needed
                                                inputValue = localToUtc(newDate);
                                            }
                                            if (inputValue === undefined || inputValue === null)
                                                errorMsg = `${policyItem.name}: Invalid Date and Time`;
                                        }
                                        else if (policyItem[1240].valRepresentation ==
                                            REV_VAL_REPRESENTATION['DATE_PICKER']) {
                                            // //console.log(
                                            //   'in validation of Date',
                                            //   policyItem[1240].valRepresentation,
                                            // );
                                            const dateRegex = /^(0[1-9]|[12]\d|3[01])\/(0[1-9]|1[0-2])\/\d{4}$/;
                                            // &&
                                            // inputValue.length !== 10  //! reverify
                                            if (!dateRegex.test(inputValue)) {
                                                errorMsg = `${policyItem.name}: Invalid format`;
                                            }
                                            else {
                                                // Split the date part
                                                const [day, month, year] = inputValue.split('/'); // Keep these as strings for now
                                                // Ensure all parts are present
                                                if (!day || !month || !year) {
                                                    errorMsg = `${policyItem.name}: Incomplete/Invalid Date`;
                                                }
                                                // Convert day, month, and year to numbers
                                                const dayNum = parseInt(day, 10);
                                                const monthNum = parseInt(month, 10);
                                                const yearNum = parseInt(year, 10);
                                                // Validate month range
                                                if (monthNum < 1 || monthNum > 12) {
                                                    errorMsg = `${policyItem.name}: Invalid Date`;
                                                }
                                                // Validate day range (considering leap years)
                                                const isLeapYear = (year) => (year % 4 === 0 && year % 100 !== 0) ||
                                                    year % 400 === 0;
                                                const daysInMonth = [
                                                    31,
                                                    isLeapYear(yearNum) ? 29 : 28,
                                                    31,
                                                    30,
                                                    31,
                                                    30,
                                                    31,
                                                    31,
                                                    30,
                                                    31,
                                                    30,
                                                    31,
                                                ];
                                                if (dayNum < 1 || dayNum > daysInMonth[monthNum - 1]) {
                                                    errorMsg = `${policyItem.name}: Invalid Date`;
                                                }
                                                // Validate year range (optional, modify as per your requirement)
                                                // if (yearNum < 900 || yearNum > 2500) {
                                                //   errorMsg = `${policyItem.label}: Invalid year`;
                                                // }
                                                // If all validations pass, create the Date object
                                                let newDate = new Date(yearNum, monthNum - 1, dayNum);
                                                // Convert the date to UTC or use as needed
                                                inputValue = localToUtc(newDate);
                                            }
                                            if (inputValue === undefined || inputValue === null)
                                                errorMsg = `${policyItem.name}: Invalid Date`;
                                            // this.valueChanged(this.element.fValue);
                                            //console.log(inputValue, 'successfully changed and saved');
                                        }
                                        else if (policyItem[1240].valRepresentation ==
                                            REV_VAL_REPRESENTATION['TIME_PICKER']) {
                                            const timeRegex = /^(0[0-9]|1[0-2]):([0-5][0-9]):([0-5][0-9]) ([Aa][Mm]|[Pp][Mm])$/;
                                            if (!timeRegex.test(inputValue)) {
                                                errorMsg = `${policyItem.name}: Invalid format`;
                                            }
                                            // Split the time into parts
                                            const [time, period] = inputValue.split(' ');
                                            const [hours, minutes, seconds] = time.split(':');
                                            // Ensure all parts are present
                                            if (!hours || !minutes || !seconds || !period) {
                                                errorMsg = `${policyItem.name}: Incomplete/Invalid Time`;
                                            }
                                            // Convert hours, minutes, and seconds to numbers
                                            const hoursNum = parseInt(hours, 10);
                                            const minutesNum = parseInt(minutes, 10);
                                            const secondsNum = parseInt(seconds, 10);
                                            // Validate hour range (01-12 for 12-hour format)
                                            if (hoursNum < 1 || hoursNum > 12) {
                                                errorMsg = `${policyItem.name}: Invalid Time`;
                                            }
                                            // Validate minute and second range (0-59)
                                            if (minutesNum < 0 || minutesNum > 59) {
                                                errorMsg = `${policyItem.name}: Invalid Time`;
                                            }
                                            if (secondsNum < 0 || secondsNum > 59) {
                                                errorMsg = `${policyItem.name}: Invalid Time`;
                                            }
                                            // Additional check for invalid characters like alphanumerics
                                            if (isNaN(hoursNum) ||
                                                isNaN(minutesNum) ||
                                                isNaN(secondsNum)) {
                                                errorMsg = `${policyItem.name}: Invalid Time`;
                                            }
                                            // Apply AM/PM conversion to 24-hour format
                                            let adjustedHours = hoursNum;
                                            if (period.toUpperCase() === 'PM' && hoursNum !== 12) {
                                                adjustedHours = hoursNum + 12; // Convert PM hours to 24-hour format
                                            }
                                            else if (period.toUpperCase() == 'AM' &&
                                                hoursNum === 12) {
                                                adjustedHours = 0; // Midnight case (12 AM)
                                            }
                                            // If all validations pass, convert the time into seconds
                                            if (!errorMsg) {
                                                inputValue =
                                                    adjustedHours * 3600 + minutesNum * 60 + secondsNum;
                                                // Use the validated time as needed
                                            }
                                            else {
                                                console.error(errorMsg);
                                            }
                                        }
                                        if (policyItem[1240].valRepresentation ==
                                            REV_VAL_REPRESENTATION['DATE_TIME_PICKER'] ||
                                            policyItem[1240].valRepresentation ==
                                                REV_VAL_REPRESENTATION['DATE_PICKER']) {
                                            inputValue = this.utcToEpoch(inputValue);
                                        }
                                        if (!(errorMsg.length > 0)) {
                                            row[item] = inputValue;
                                        }
                                    }
                                    if (!this.isNumeric(inputValue)) {
                                        if (!Number.isNaN(inputValue))
                                            if (policyItem.fType != 5)
                                                if (inputValue.includes('.') ||
                                                    !this.isNumeric(inputValue)) {
                                                    if (errorMsg.length > 0) {
                                                        errorMsg += `, ${policyItem.name} , should be an integer`;
                                                    }
                                                    else {
                                                        errorMsg += `${policyItem.name} should be an integer`;
                                                    }
                                                }
                                        // this.throwError(`not a number ${policyItem.label}`);
                                    }
                                    else {
                                        row[item] = parseInt(row[item]);
                                    }
                                }
                                else if (VALUE_TYPE_ENUM[policyItem.valueType] == 'float' &&
                                    inputValue !== null &&
                                    inputValue?.length > 0) {
                                    console.log('$tablecard Float value is detected');
                                    if (this.isNumeric(inputValue)) {
                                        row[item] = parseFloat(inputValue);
                                        // console.log('$tablecard Now parsing to float');
                                    }
                                    if (Number.isInteger(parseFloat(inputValue))) {
                                        //this was commented for some reason
                                        row[item] = parseFloat(row[item]);
                                        // console.log('$tablecard converting to float', typeof row[item]);
                                    }
                                    else if (typeof inputValue == 'boolean' ||
                                        typeof inputValue == 'string') {
                                        if (typeof inputValue == 'string') {
                                            if (!isNaN(+inputValue)) {
                                                row[item] = +inputValue;
                                            }
                                            else {
                                                if (!inputValue.includes('.')) {
                                                    // console.log('$tablecard invalidfloat');
                                                }
                                                if (errorMsg.length > 0) {
                                                    errorMsg += `, ${policyItem.name} should be a float`;
                                                }
                                                else {
                                                    errorMsg += `${policyItem.name} should be a float`;
                                                }
                                            }
                                        }
                                        else {
                                            if (errorMsg.length > 0) {
                                                errorMsg += `, ${policyItem.name} should be a float`;
                                            }
                                            else {
                                                errorMsg += `${policyItem.name} should be a float`;
                                            }
                                        }
                                    }
                                }
                                else if (VALUE_TYPE_ENUM[policyItem.valueType] == 'boolean' &&
                                    inputValue !== null &&
                                    inputValue.length > 0) {
                                    //console.log('$tablecard in validation of boolean', typeof inputValue);
                                    if (inputValue !== 'true' && inputValue !== 'false') {
                                        if (errorMsg.length > 0) {
                                            errorMsg += `, ${policyItem.name} should be a boolean`;
                                        }
                                        else {
                                            errorMsg += `${policyItem.name} should be a boolean`;
                                        }
                                    }
                                }
                                else if (VALUE_TYPE_ENUM[policyItem.valueType] == 'string' &&
                                    inputValue?.length > 0) {
                                    // console.log('$tablecard in validation of string');
                                    row[item] = inputValue;
                                }
                                // console.log('$tablecard matching value type...', errorMsg);
                                if (errorMsg && errorMsg.length > 0) {
                                    this.throwError(errorMsg);
                                    return;
                                }
                            }
                        }
                    }
                }
            }
        }
        if (fValue.length > 0 && !this.isMagicModeEnabled && !errorMsg) {
            console.log('$tablecard Call update API', fValue);
            this.callUpdateAPI(fValue);
        }
        else {
            // showAPIStatus()
            this.tableCardLoading = false;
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
    }
    //calls update API given fValue
    callUpdateAPI(fValue) {
        const userCredentials = this.commonService.getUserCredentials();
        let updateData = [];
        if (this.element.key) {
            updateData[0] = {};
            updateData[0][this.element.key] = fValue;
            updateData[0]['_id'] = this.resourceId;
        }
        // !CHANGE TO ALL TYPE 12 FIELDS
        // let navBarPolicy = this.commonService.getNavbarPolicy();
        let typeId = this.isCollectionOfType();
        // if (navBarPolicy) {
        //   let bodyKeys = Object.keys(navBarPolicy['body']);
        //   for (let key of bodyKeys) {
        //     if (navBarPolicy['body'][key]) {
        //       let dbConfig = navBarPolicy['body'][key].dbConfig;
        //       let collectionType = dbConfig?.collectionType;
        //       if (this.collectionId && this.collectionId === key && collectionType) {
        //         typeId = this.resourceId;
        //       }
        //     }
        //   }
        // }
        const data = {
            orgs_id: userCredentials.orgId,
            viewMapId: [this.parentViewMapId, this.viewMapId],
            users_id: userCredentials.userId,
            roles_id: userCredentials.roleId,
            action: 1,
            operation: 1,
            data: updateData,
            collection: this.element.dbConfig?.source,
        };
        console.log('Table card component typeId ', typeId, ' source ', this.element.dbConfig?.source);
        if (typeId.length > 0 && this.element.dbConfig?.source != 'workflows') {
            let resourceType = this.commonService.getResourceType();
            if (resourceType && resourceType.length > 0) {
                data['typeId'] = resourceType;
            }
        }
        this.tableCardLoading = true;
        this.backendService.updateAPI(data).subscribe((result) => {
            let apiResponse = returnAPIStatus(result.data);
            if (apiResponse.success) {
                let keys = Object.keys(this.gridstackPolicy['body']);
                //re-assign values to tables
                if (keys.length > 0) {
                    let value = this.gridstackPolicy['body'][keys[0]].fValue;
                    let resultData = result.data[0].data[this.gridstackPolicy['body'][keys[0]].key];
                    // Convert array to map using idx as key
                    const map = resultData.reduce((acc, item) => {
                        acc[item.idx] = item; // Using idx as the key
                        return acc;
                    }, {});
                    value.forEach((val) => {
                        if (map[val.idx]) {
                            let valueKeys = Object.keys(map[val.idx]);
                            valueKeys.forEach((key) => {
                                if (val[key] != undefined) {
                                    val[key] = map[val.idx][key];
                                }
                            });
                        }
                    });
                    this.tablefValue = structuredClone(value);
                }
                this.tableCardLoading = false;
                this.snackBar.openFromComponent(ToasterComponent, showAPIStatus(result.data || [{ isSuccess: true }], result.message, 'Update'));
            }
            else {
                this.tableCardLoading = false;
                this.snackBar.openFromComponent(ToasterComponent, showAPIStatus([], result.data[apiResponse.failedIndex || 0].message));
            }
        }, (error) => {
            this.tableCardLoading = false;
            this.snackBar.openFromComponent(ToasterComponent, showAPIStatus([], error.error.message));
        });
    }
    throwError(message) {
        this.snackBar.openFromComponent(ToasterComponent, showAPIStatus([], message));
    }
    utcToEpoch(datestring) {
        const date = new Date(datestring);
        return Math.floor(date.getTime() / 1000);
    }
    isNumeric(str) {
        // Regular expression to check if the string contains only digits
        const regex = /^\d+$/;
        return regex.test(str);
    }
    //used to navigate to the magic mode of the embedded viewMap
    openEditMode(event) {
        event.stopPropagation();
        console.log('setting urls', this.router.url, this.router, this.activatedRoute);
        this.commonService.setUrl(this.router.url);
        console.log('$tablecard setting urls2', this.commonService.getUrl());
        let developerMode = this.commonService.getDeveloperMode();
        let developerAccess = this.commonService.getDeveloperAccess();
        if (developerMode == true && developerAccess == false) {
            developerMode = false;
            this.commonService.setDeveloperModeSubscription(developerMode);
        }
        this.router.navigate(['list'], {
            queryParams: {
                collection: this.element.relation?.source || this.element.dbConfig?.source,
                tabId: this.element._id,
                collectionId: this.viewMapSource,
                magic: true,
                developer: developerMode,
            },
            state: {
                collection: this.element.relation?.source || this.element.dbConfig?.source,
                tabId: this.element._id,
                collectionId: this.viewMapSource,
                magic: true,
                developer: developerMode,
            },
            skipLocationChange: true,
        });
    }
    isFieldviewsIdPresent(obj, targetId) {
        // Base case: Check if the current object contains the fieldviews_id and matches the targetId
        if (obj.fieldviews_id === targetId) {
            return true;
        }
        // Recursive case: Iterate over the keys in the object
        for (const key in obj) {
            if (typeof obj[key] === 'object' && obj[key] !== null) {
                // Recursively check nested objects
                if (this.isFieldviewsIdPresent(obj[key], targetId)) {
                    return true;
                }
            }
        }
        // If no match is found
        return false;
    }
    isCollectionOfType() {
        let navBarPolicy = this.commonService.getNavbarFieldsData();
        // console.log("[TYPEID] in typeID", navBarPolicy);
        let typeId = '';
        if (navBarPolicy) {
            for (let field of navBarPolicy) {
                if (field['key']) {
                    let dbConfig = field.dbConfig;
                    let collectionType = dbConfig?.collectionType;
                    if (this.collectionId &&
                        this.collectionId == field['_id'] &&
                        collectionType) {
                        typeId = this.resourceId;
                    }
                }
            }
        }
        return typeId;
    }
};
__decorate([
    Input()
], TableCardComponent.prototype, "element", void 0);
__decorate([
    Input()
], TableCardComponent.prototype, "parentViewMapId", void 0);
__decorate([
    Input()
], TableCardComponent.prototype, "viewMapType", void 0);
TableCardComponent = __decorate([
    Component({
        selector: 'app-table-card',
        templateUrl: './table-card.component.html',
        styleUrls: ['./table-card.component.scss'],
    })
], TableCardComponent);
export { TableCardComponent };
//# sourceMappingURL=table-card.component.js.map