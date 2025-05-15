import { __decorate } from "tslib";
import { ComponentPortal } from '@angular/cdk/portal';
import { Component, HostListener } from '@angular/core';
import { CustomTooltipComponent } from 'src/app/shared/atomicComponents/customTooltip/custom-tooltip.component';
import { ToasterComponent } from 'src/app/shared/atomicComponents/toaster/toaster.component';
import { PopupComponent } from 'src/app/shared/atomicComponents/popup/popup.component';
import { getKeysFromViewMap, makeGridsterPolicy, newGETFormat, showAPIStatus, addAffectee, } from 'src/app/utilities/helpers';
import { MagicExpressionBuilderComponent } from '../../magic/magic-expression-builder/magic-expression-builder.component';
import { CTA_TYPE_ENUM, REV_TYPE_ENUM, VIEW_URL_ENUM, } from 'src/app/utilities/constants/constants';
import { ChangeOrgModalComponent } from 'src/app/shared/atomicComponents/change-org-modal/change-org-modal.component';
let MainComponent = class MainComponent {
    constructor(commonService, _overlay, snackBar, _overlayPositionBuilder, router, route, dialog, backendService, location) {
        this.commonService = commonService;
        this._overlay = _overlay;
        this.snackBar = snackBar;
        this._overlayPositionBuilder = _overlayPositionBuilder;
        this.router = router;
        this.route = route;
        this.dialog = dialog;
        this.backendService = backendService;
        this.location = location;
        this.isFullScreen = false;
        this.magicModeEnabled = false;
        this.selectedView = '';
        this.developerModeEnabled = false;
        this.sourceCollection = '';
        this.shouldRerender = false;
        this.isLoading = false;
        this.magicModeLoader = false;
        this.fieldViewIds = [];
        this.fieldProjection = {};
        //has the first collection in the navbar
        this.firstElement = null;
        this.firstAccordion = null;
        this.selectedElement = null;
        this.navbarPolicy = {
            header: {},
            body: {},
            footer: {},
        };
        this.viewMapRecordField = {
            key: 'systemField',
            fValue: false,
            name: 'Viewmap Mode',
            valRepresentation: 19,
            visibility: 2,
            edit: { isEditable: true },
        };
        this.codeModalPolicy = {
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
                    isVisible: true,
                    valRepresentation: 28,
                    fIcon: 'devices',
                    name: 'Devices',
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
                type: 0,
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
                groups: [],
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
        this.alertModalPolicy = {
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
                    isVisible: true,
                    valRepresentation: 0,
                    fIcon: 'devices',
                    name: 'Devices',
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
                type: 0,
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
                groups: [],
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
        this.fullScreenSubscription = this.commonService
            .getFullScreenSubscription()
            .subscribe(() => {
            this.toggleFullScreen();
        });
    }
    ngOnDestroy() {
        console.log('Main Destroyed');
        if (this.magicModeToggleSubscription)
            this.magicModeToggleSubscription.unsubscribe();
        if (this.getCtaSubscription)
            this.getCtaSubscription.unsubscribe();
        if (this.magicModeLoaderSubscription)
            this.magicModeLoaderSubscription.unsubscribe();
        if (this.invalidSessionSubscription)
            this.invalidSessionSubscription?.unsubscribe();
        if (this.activatedRouteSubscription)
            this.activatedRouteSubscription.unsubscribe();
        if (this.fullScreenSubscription) {
            this.fullScreenSubscription.unsubscribe();
        }
        window.removeEventListener('popstate', this.disableNavigation);
    }
    viewMapEditToggled(event) {
        console.log('$toggle ', event, this.viewMapRecordField);
        this.viewMapRecordField.fValue = event;
        this.commonService.setViewmapModeSubscription(event);
        localStorage.setItem('viewMapMode', event + '');
    }
    toggleDeveloperMode() {
        this.developerModeEnabled = !this.developerModeEnabled;
        const newQuery = {
            developer: this.developerModeEnabled,
        };
        this.viewMapRecordField.fValue = false;
        localStorage.setItem('viewMapMode', false + '');
        this.commonService.setViewmapModeSubscription(false);
        this.commonService.setDeveloperModeSubscription(this.developerModeEnabled);
        this.router.navigate(['/main'], {
            queryParams: { developer: this.developerModeEnabled },
        });
    }
    ngOnInit() {
        console.log('main component init', window.location.host);
        this.commonService.setUserVerified(false);
        //! Navigation logic to disable forward and back button
        // this.checkForwardBackward()
        this.invalidSessionSubscription = this.commonService
            .getInvalidSessionSubscription()
            .subscribe((data) => {
            if (!data) {
                this.DelayedLogout();
            }
        });
        // this.openExpressionBuilder();
        // const userDetails: UserDetailInterface = {
        //   roleId: '00000002',
        // };
        // this.commonService.setUserDetails(userDetails);
        this.magicModeLoaderSubscription = this.commonService
            .getMagicModeLoaderListener()
            .subscribe((data) => {
            this.magicModeLoader = data;
        });
        // this.breadcrumb = []; //{name: "pneumonoultramicroscopicsilicovolcanoconiosis", url: "/"}
        // this.commonService.setBreadcrumb(this.breadcrumb);
        if (this.router.url.includes('magic=true') &&
            this.commonService.getMagicModeAccess() == true) {
            this.commonService.setMagicModeToggle({
                isMagicEnabled: true,
            });
            this.magicModeEnabled = true;
        }
        else {
            this.commonService.setMagicModeToggle({
                isMagicEnabled: false,
            });
            this.magicModeEnabled = false;
        }
        if (this.router.url.includes('/detail?')) {
            this.selectedView = 'detail';
        }
        else if (this.router.url.includes('/list?')) {
            this.selectedView = 'list';
        }
        this.breadcrumb = this.commonService.breadcrumb;
        this.getCtaSubscription = this.commonService
            .getCtaListener()
            .subscribe((element) => {
            if (element.cta &&
                CTA_TYPE_ENUM[element?.cta['click']?.type] === 'ROUTE' &&
                !this.magicModeEnabled) {
                const url = element?.cta['click']?.detail?.view;
                //  +
                // '/' +
                // element?.cta['click']?.detail?.url;
                let queryParams = element?.cta['click']?.detail?.data?.params;
                if (queryParams.hasOwnProperty('collection') &&
                    typeof queryParams['collection'] === 'object') {
                    queryParams = {
                        ...queryParams,
                        collectionId: queryParams.collection['_id'],
                        collection: queryParams.collection['key'],
                    };
                }
                // queryParams
                if (this.magicModeEnabled) {
                    queryParams = { ...queryParams, magic: true };
                }
                if (url.includes('list')) {
                    const navbarBody = this.navbarPolicy['body'];
                    if (!!navbarBody) {
                        this.navbarPolicy['body'] = this.setSelectedModel(navbarBody, element._id, queryParams.collection['_id']);
                    }
                    queryParams = {
                        ...queryParams,
                        tabId: this.selectedElement
                            ? this.selectedElement._id
                            : this.firstElement?._id,
                    };
                    this.commonService.setNavigationKey(element.key);
                }
                else {
                    queryParams = {
                        ...queryParams,
                        // tabId: this.commonService.getNavigationKey(),
                        tabId: this.selectedElement
                            ? this.selectedElement._id
                            : this.firstElement
                                ? this.firstElement._id
                                : queryParams?.collectionId,
                    };
                }
                let developerMode = this.commonService.getDeveloperMode();
                let developerAccess = this.commonService.getDeveloperAccess();
                if (developerMode == true && developerAccess == false) {
                    developerMode = false;
                    this.commonService.setDeveloperModeSubscription(developerMode);
                }
                queryParams = { ...queryParams, developer: developerMode };
                const dashboardChanged = this.commonService.getDashboardChanged();
                if (dashboardChanged) {
                    this.commonService.setDashboardChanged(false);
                    this.snackBar.openFromComponent(ToasterComponent, {
                        duration: 2000,
                        horizontalPosition: 'start',
                        verticalPosition: 'bottom',
                        data: {
                            isInfo: true,
                            title: 'Unsaved Changes on Page',
                            message: 'There are few unsaved changes on the page. The changes will be lost if you proceed without saving',
                        },
                    });
                }
                else {
                    this.router
                        .navigateByUrl('/loader', { skipLocationChange: true })
                        .then(() => {
                        this.router.navigate([url], { queryParams });
                    });
                    // this.router.navigateByUrl(url);
                    //resetting breadcrumb on model and submodel fields and also checking for accordion parent then adding
                    if (!this.magicModeEnabled) {
                        if (element.fType == 12 || element.fType == 21) {
                            if ((this.commonService.poppedItem.length != 0 &&
                                queryParams.collection ==
                                    this.commonService?.poppedItem[this.commonService.poppedItem.length - 1]?.params.collection &&
                                url ==
                                    this.commonService?.poppedItem[this.commonService.poppedItem.length - 1].url) ||
                                this.commonService.poppedItem.length == 0) {
                                let poppeditems = this.breadcrumb;
                                this.commonService.poppedItem = poppeditems;
                            }
                            this.breadcrumb = [];
                            this.commonService.breadcrumb = this.breadcrumb;
                            if (element.parent &&
                                (element.fType == 12 || element.fType == 21)) {
                                let accordionElement = { name: element.parent };
                                this.setBreadCrumb(accordionElement, '', {});
                            }
                            this.setBreadCrumb(element, url, queryParams);
                            element['stroke'] = true;
                        }
                        else if (element.cta['click'].detail.url == 'addRecord') {
                            let poppedItems = [];
                            //push 'Add Record' to breadcrumb
                            this.setBreadCrumb({ name: 'Add Record' }, url, queryParams, poppedItems);
                            // {} as BreadcrumbInterface[]
                        }
                        else {
                            let poppedItems = JSON.parse(sessionStorage.getItem('poppedItem'));
                            this.setBreadCrumb(element, url, queryParams, poppedItems);
                            element['stroke'] = true;
                        }
                    }
                }
                // if (element.parent && element.fType == 12) {
                //   let accordionElement = { name: element.parent };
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
                if (element.cta['click']?.type == 0 && !this.magicModeEnabled) {
                    this.ctaFunctionCaller(element);
                }
            }
            if (element.cta) {
                if (element.cta['click']?.type == 0 &&
                    element.cta['click'].detail.url == 'filterExistingFields') {
                    this.ctaFunctionCaller(element);
                }
            }
            if (this.magicModeEnabled &&
                element.cta !== undefined &&
                element.cta['click'].detail.url == 'closeMagic') {
                this.ctaFunctionCaller(element);
            }
            if (this.magicModeEnabled &&
                element.cta !== undefined &&
                element.cta['click'].detail.url == 'getExistingFields') {
                this.ctaFunctionCaller(element);
            }
            if (element.cta) {
                if (element.cta['click']?.detail.url == 'toggleEditMode' &&
                    this.magicModeEnabled) {
                    this.ctaFunctionCaller(element);
                }
            }
        });
        this.magicModeToggleSubscription = this.commonService
            .getMagicModeToggle()
            .subscribe((element) => {
            this.commonService.setSelectedElementKey({
                key: '',
                grid: '',
                gridKey: '',
            });
            if (typeof element['isMagicEnabled'] == 'boolean') {
                this.isLoading = false;
                this.magicModeEnabled = element['isMagicEnabled'];
            }
            if (typeof element['source'] == 'string')
                this.sourceCollection = element['source'];
        });
        this.activatedRouteSubscription = this.route.queryParams.subscribe((params) => {
            let magicModeAccess = this.commonService.getMagicModeAccess();
            let developerAccess = this.commonService.getDeveloperAccess();
            if (params['developer'] == 'true' && developerAccess == true) {
                this.developerModeEnabled = true;
                const viewMapMode = localStorage.getItem('viewMapMode') == 'true';
                console.log('$checking developer mode  ');
                if (this.viewMapRecordField.fValue != viewMapMode) {
                    this.commonService.setViewmapModeSubscription(viewMapMode);
                }
                this.viewMapRecordField.fValue = viewMapMode;
                this.commonService.setDeveloperModeSubscription(this.developerModeEnabled);
            }
            if (params &&
                Object.keys(params).length != 0 &&
                params['magic'] == undefined &&
                this.magicModeEnabled &&
                !this.router.url.includes('/graphical?')) {
                let developerMode = this.commonService.getDeveloperMode();
                this.magicModeEnabled = false;
                if (developerMode == true && developerAccess == false) {
                    developerMode = false;
                    this.commonService.setDeveloperModeSubscription(developerMode);
                }
                this.router.navigate([], {
                    queryParams: { ...params, developer: developerMode },
                });
            }
            if (!this.router.url.includes('/loader'))
                this.commonService.setWholeUrl(this.router.url);
        });
        // if(!this.router.url.includes('/navbar?'))(was calling read two times for magic mode navbar, one already called in navbar-view.ts)
        this.getViewMap('');
    }
    toggleFullScreen() {
        if (this.isFullScreen)
            this.isFullScreen = false;
        else
            this.isFullScreen = true;
    }
    handleKeyboardEvent(event) {
        let magicModeAccess = this.commonService.getMagicModeAccess();
        if (event.ctrlKey &&
            event.shiftKey &&
            event.key.toLowerCase() === 'm' &&
            magicModeAccess === true) {
            event.preventDefault(); // Prevent default browser action
            if (this.magicModeEnabled) {
                this.closeMagicMode();
            }
            else {
                this.openMagicMode();
            }
        }
    }
    setBreadCrumb(element, url, queryParams, popped) {
        const crumb = { name: element.name, url: url, params: queryParams };
        this.breadcrumb = this.commonService.breadcrumb;
        const lastCrumb = this.breadcrumb[this.breadcrumb.length - 1];
        // let poppedItems : BreadcrumbInterface [] = []
        if (!this.breadcrumb.length ||
            (crumb.url != lastCrumb.url && lastCrumb.url != 'graphical')) {
            console.log('Main component.ts condition satisfied');
            this.breadcrumb.push(crumb);
            this.commonService.setBreadcrumb(this.breadcrumb, popped);
        }
    }
    serialize(obj) {
        return Object.keys(obj)
            .map((key) => `${encodeURIComponent(key)}=${encodeURIComponent(obj[key])}`)
            .join('&');
    }
    setSelectedModel(navbarBody, key, collectionId) {
        for (let bodyKey in navbarBody) {
            if (navbarBody[bodyKey].fType === 12 ||
                navbarBody[bodyKey].fType === 21) {
                if (key === navbarBody[bodyKey]._id) {
                    navbarBody[bodyKey]['1240'].selected = true;
                    navbarBody[bodyKey]['1240'].stroke = true;
                    this.selectedElement = navbarBody[bodyKey];
                    if (collectionId === key) {
                        this.commonService.setDbConfig(navbarBody[bodyKey].dbConfig);
                    }
                    this.commonService.setClickedNavbarField(navbarBody[bodyKey]);
                }
                else {
                    if (navbarBody &&
                        navbarBody[bodyKey] &&
                        navbarBody[bodyKey]['1240'] &&
                        navbarBody[bodyKey]['1240'].selected) {
                        navbarBody[bodyKey]['1240'].selected = false;
                        navbarBody[bodyKey]['1240'].stroke = false;
                    }
                }
                if (collectionId && collectionId === navbarBody[bodyKey]._id) {
                    this.commonService.setDbConfig(navbarBody[bodyKey].dbConfig);
                }
            }
            else {
                if (!!navbarBody[bodyKey].childs) {
                    this.setSelectedModel(navbarBody[bodyKey].childs, key, collectionId);
                    let childSelected = false;
                    for (let nbodychilds in navbarBody[bodyKey].childs) {
                        childSelected = navbarBody[bodyKey].childs[nbodychilds]['1240'].selected;
                        if (childSelected) {
                            navbarBody[bodyKey]['1240'].selected = true;
                            this.selectedElement = navbarBody[bodyKey];
                            break;
                        }
                    }
                    if (!childSelected)
                        navbarBody[bodyKey]['1240'].selected = false;
                }
            }
        }
        return navbarBody;
    }
    getViewMap(_id) {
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
            users_id: userCredentials.userId,
            roles_id: userCredentials.roleId,
            viewType: 0,
        };
        this.isLoading = true;
        this.backendService.getViewMap(data).subscribe((result) => {
            this.isLoading = false;
            this.viewMap = result.result.viewmaps[0].view;
            this.sourceCollection = result.result.viewmaps[0].source;
            // this.viewMap = result.result.data.view;
            // this.sourceCollection = result.result.data.source;
            this.commonService.setNavbarViewMap(structuredClone(result.result.viewmaps[0]));
            const [fieldKeys, fieldViewIDs, tableKeys, tableViewIDs, tableProjection,] = getKeysFromViewMap(this.viewMap, {}, [], [], [], {});
            let query = '';
            let projection = fieldKeys;
            let fieldviews_id = fieldViewIDs || [];
            this.fieldViewIds = fieldViewIDs || [];
            this.fieldProjection = projection;
            this.getViewData(query, projection, fieldviews_id);
        }, (err) => {
            this.logout();
            this.isLoading = false;
            this.snackBar.openFromComponent(ToasterComponent, showAPIStatus([], err.error & err.error.message ? err.error.message : 'Error', 'Load'));
            // this.redirectToChooseOrg();
        });
    }
    getViewData(query, projection, fieldviews_id) {
        let newFieldFormat = newGETFormat(projection, '', [], query, '', '', '');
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
        //       name: 1,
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
        this.backendService.readv4(data).subscribe((result) => {
            this.isLoading = false;
            const navbarFields = result.result.fields;
            const modalFields = {};
            const modalFieldData = [];
            const typesModalFields = [];
            navbarFields.forEach((field) => {
                if (field.fType == 12 || field.fType == 21) {
                    // to store keys of type true modal (e.g., devicetype)
                    if (field.fType === 12 &&
                        field?.dbConfig?.collectionType === true) {
                        let typeCollectionKey = field?.key;
                        // Modify the key to ensure it ends with 'types'
                        typeCollectionKey = typeCollectionKey?.endsWith('s')
                            ? typeCollectionKey.slice(0, -1) + 'types'
                            : typeCollectionKey + 'types';
                        typesModalFields.push(typeCollectionKey);
                    }
                    modalFields[field.key + ''] = field._id;
                    modalFieldData.push(field);
                }
            });
            this.commonService.setNavbarFieldsData(modalFieldData);
            this.commonService.setNavbarFields(modalFields);
            this.commonService.setTypesNavbarFields(typesModalFields);
            // ! softCode this later
            this.navbarPolicy['header'] = structuredClone(this.viewMap.header);
            makeGridsterPolicy(this.navbarPolicy['header'], result.result.fields, result.result.fieldView, {}, 0, 0, 0, this.commonService, null, null, null, 'navbarHeader');
            this.navbarPolicy['body'] = structuredClone(this.viewMap.body);
            makeGridsterPolicy(this.navbarPolicy['body'], result.result.fields, result.result.fieldView, {}, 0, 0, 0, this.commonService, null, null, null, 'navBarBody');
            const orgName = userCredentials.orgName;
            console.log('Logging orgname for navbar footer', userCredentials.orgName, userCredentials);
            this.navbarPolicy['footer'] = structuredClone(this.viewMap.footer);
            makeGridsterPolicy(this.navbarPolicy['footer'], result.result.fields, result.result.fieldView, { footerText: orgName }, //!FIX THIS LATER
            0, 0, 0, this.commonService, null, null, null, 'navbarFooter');
            this.commonService.setNavbarPolicy(this.navbarPolicy);
            let firstObj = Object.values(this.navbarPolicy.body)[0];
            addAffectee(this.commonService, this.navbarPolicy);
            const modelExists = this.checkModelExist(this.navbarPolicy['body']);
            if (modelExists) {
                if (this.router.url.includes('main')) {
                    let lowestYChild = null;
                    this.getFirstModel(this.navbarPolicy['body']);
                    if (this.firstElement != null) {
                        let urlView = VIEW_URL_ENUM[this.firstElement.defaultView];
                        // if(lowestYChild.defaultView=="1"){
                        //   urlView="list"
                        // }
                        // else if(lowestYChild.defaultView=="2"){
                        //   urlView="detail"
                        // }
                        // let queryParams: { [key: string]: string | boolean } = {
                        //   tabId: this.firstElement._id as string,
                        //   collection: this.firstElement.key as string,
                        // };
                        let queryParam = this.firstElement?.cta?.['click']?.detail?.data?.params;
                        if (this.magicModeEnabled &&
                            this.commonService.getMagicModeAccess() == true)
                            queryParam['magic'] = true;
                        // this.commonService.callCta(lowestYChild);
                        this.navbarPolicy['body'] = this.setSelectedModel(this.navbarPolicy['body'], queryParam['tabId'], queryParam['collectionId']);
                        if (queryParam.hasOwnProperty('collection') &&
                            typeof queryParam['collection'] === 'object') {
                            queryParam = {
                                ...queryParam,
                                collectionId: queryParam['collection']['_id'],
                                collection: queryParam['collection']['key'],
                            };
                        }
                        if (this.magicModeEnabled) {
                            queryParam = { ...queryParam, magic: true };
                        }
                        if (urlView.includes('list')) {
                            queryParam = {
                                ...queryParam,
                                tabId: this.firstElement._id,
                            };
                            this.commonService.setNavigationKey(this.firstElement.key);
                        }
                        else {
                            queryParam = {
                                ...queryParam,
                                key: this.commonService.getNavigationKey(),
                            };
                        }
                        // this.commonService.callCta(lowestYChild);
                        let poppeditem = [];
                        this.breadcrumb = [];
                        if (!this.magicModeEnabled) {
                            this.commonService.setBreadcrumb(this.breadcrumb, poppeditem);
                            if (this.firstElement._id) {
                                let elementKey = this.firstElement._id;
                                if (this.firstAccordion?.childs &&
                                    Object.keys(this.firstAccordion.childs).includes(elementKey)) {
                                    this.setBreadCrumb(this.firstAccordion, '', {});
                                }
                            }
                            this.setBreadCrumb(this.firstElement, urlView, queryParam);
                        }
                        this.router
                            .navigateByUrl('/loader', { skipLocationChange: true })
                            .then(() => {
                            let developerMode = this.commonService.getDeveloperMode();
                            let developerAccess = this.commonService.getDeveloperAccess();
                            if (developerMode == true && developerAccess == false) {
                                developerMode = false;
                                this.commonService.setDeveloperModeSubscription(developerMode);
                            }
                            queryParam = { ...queryParam, developer: developerMode };
                            this.router.navigate([urlView], { queryParams: queryParam });
                        });
                    }
                    else {
                        this.snackBar.openFromComponent(ToasterComponent, showAPIStatus([], 'No model to redirect', 'main'));
                        this.logout();
                    }
                }
                else {
                    if (!this.magicModeEnabled) {
                        this.selectModelAndSetBreadCrumb();
                    }
                    // for (let bodyKey in this.navbarPolicy['body']) {
                    //   if (this.navbarPolicy['body'][bodyKey].fType === 12) {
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
                    let magicModeAccess = this.commonService.getMagicModeAccess();
                    // console.log('checking magic mode access',params)
                    // if(params['magic']=='true'&& magicModeAccess == false){
                    //   const currentParams = { ...this.route.snapshot.queryParams }; // Get current query params
                    //   delete currentParams['magic']
                    //   this.magicModeEnabled =false
                    //   console.log('checking magic mode',params)
                    //   // Update the URL with the modified query parameter
                    //   this.router.navigate([], {
                    //     relativeTo: this.route,
                    //     queryParams: currentParams,
                    //     queryParamsHandling: 'merge' // This keeps other query parameters intact
                    //   });
                    // }
                    let developerAccess = this.commonService.getDeveloperAccess();
                    if (params['developer'] == 'true' && developerAccess == true) {
                        this.developerModeEnabled = true;
                        const viewMapMode = localStorage.getItem('viewMapMode') == 'true';
                        console.log('$checking developer mode  ');
                        if (this.viewMapRecordField.fValue != viewMapMode) {
                            this.commonService.setViewmapModeSubscription(viewMapMode);
                        }
                        this.viewMapRecordField.fValue = viewMapMode;
                        this.commonService.setDeveloperModeSubscription(this.developerModeEnabled);
                    }
                    if ((params['developer'] == 'true' && developerAccess == false) ||
                        (params['magic'] != undefined &&
                            params['magic'] == 'true' &&
                            magicModeAccess == false)) {
                        let queryParams = {};
                        if (params['magic'] != undefined &&
                            params['magic'] == 'true' &&
                            magicModeAccess == false) {
                            if (params['magic']) {
                                // Create a new queryParams object without 'magic'
                                // let { magic, ...newqueryParams } = params;
                                // queryParams = newqueryParams
                            }
                            // delete params['magic']
                            this.magicModeEnabled = false;
                            this.commonService.setMagicModeToggle({
                                isMagicEnabled: this.magicModeEnabled,
                            });
                            console.log('checking magic mode', params, queryParams);
                            queryParams['magic'] = 'false';
                        }
                        if (params['developer'] == 'true' && developerAccess == false) {
                            // let developerMode = this.commonService.getDeveloperMode
                            this.commonService.setDeveloperModeSubscription(false);
                            queryParams['developer'] = 'false';
                            console.log('no access to developer mode, revert to normal mode');
                        }
                        console.log('checking magic mode final', params, queryParams);
                        const currentParams = { ...this.route.snapshot.queryParams }; // Get current query params
                        this.router.navigate([], {
                            relativeTo: this.route,
                            queryParams: queryParams,
                            queryParamsHandling: 'merge', // This keeps other query parameters intact
                        });
                    }
                    this.commonService.setCanvasState('developerToggle', this.developerModeEnabled);
                    if (params['magic'] != undefined && magicModeAccess == true) {
                        this.magicModeEnabled = params['magic'];
                        if (this.magicModeEnabled) {
                            console.log('enabling mm');
                            setTimeout(() => {
                                this.openMagicMode();
                            }, 200);
                        }
                    }
                    if (params['collectionId'] && params['tabId']) {
                        this.setSelectedModel(this.navbarPolicy['body'], params['tabId'], params['collectionId']);
                    }
                });
                console.log(this.commonService.getNavbarFields(), 'checkingnavdata');
            }
            else {
                this.snackBar.openFromComponent(ToasterComponent, showAPIStatus([], 'Model does not exist', 'main'));
                this.logout();
            }
        }, (error) => {
            this.logout();
            this.snackBar.openFromComponent(ToasterComponent, showAPIStatus([], 'Something went wrong', 'main'));
        });
    }
    checkModelExist(navBody) {
        let found = false;
        for (let bKey in navBody) {
            if (!!navBody[bKey]) {
                if (navBody[bKey].fType == REV_TYPE_ENUM['ACCORDION']) {
                    found = this.checkModelExist(navBody[bKey].childs);
                    if (found)
                        return found;
                }
                else if (navBody[bKey].fType === REV_TYPE_ENUM['COLLECTION']) {
                    found = true;
                    break;
                }
            }
        }
        return found;
    }
    getFirstModel(navBarBody) {
        for (let nbody in navBarBody) {
            if (navBarBody[nbody] &&
                navBarBody[nbody]['1240'] &&
                navBarBody[nbody]['1240'].layout) {
                let currentChild = structuredClone(navBarBody[nbody]['1240']);
                if ((this.firstElement === null &&
                    currentChild.valRepresentation != 14) ||
                    (this.firstElement != null &&
                        currentChild.layout.y <
                            (this.firstElement?.layout).y &&
                        currentChild.valRepresentation != 14) // CHECK IF ACCORDION && currentChild.valRepresentation != 14
                ) {
                    //for filtering access/view
                    if (currentChild?.isVisible && currentChild.isVisible == true)
                        this.firstElement = currentChild;
                }
                else if (currentChild.valRepresentation === 14 &&
                    currentChild['childs'] &&
                    Object.keys(currentChild['childs']).length > 0) {
                    this.firstAccordion = navBarBody[nbody];
                    const sortedChildY = Object.keys(currentChild['childs']).sort((a, b) => currentChild['childs'][a]['1240'].layout.y -
                        currentChild['childs'][b]['1240'].layout.y);
                    for (let i = 0; i < sortedChildY.length; i++) {
                        if (i == 0) {
                            currentChild['childs'][sortedChildY[i]]['1240'].layout = {
                                ...currentChild['childs'][sortedChildY[i]]['1240'].layout,
                                y: currentChild.layout.y + 1,
                            };
                        }
                        else {
                            const previousLayout = currentChild['childs'][sortedChildY[i - 1]]['1240'].layout;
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
                message: 'locus INTERNATIONAL CENTRE FOR ENTREPRENEURSHIP DEV lorem ipsum locus INTERNATIONAL CENTRE FOR ENTREPRENEURSHIP DEV locus INTERNATIONAL CENTRE FOR ENTREPRENEURSHIP DEVlocus INTERNATIONAL CENTRE FOR ENTREPRENEURSHIP DEV',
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
    openInfoTooltip(id) {
        const element = document.getElementById(id);
        const positionStrategy = this._overlayPositionBuilder
            .flexibleConnectedTo(element)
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
            const tooltipRef = this._overlayRef.attach(new ComponentPortal(CustomTooltipComponent));
            tooltipRef.instance.title = 'Heading';
            tooltipRef.instance.isLeft = true;
            tooltipRef.instance.overLayRef = this._overlayRef;
            tooltipRef.instance.description =
                'This is testing tooltip for demo purposes only.';
            this._overlayRef.hostElement.addEventListener('click', () => {
                this._overlayRef.detach();
            });
            this._overlayRef.backdropClick().subscribe((clickEvent) => {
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
                title: `${this.codeModalPolicy['00000123']['1240'].name}`,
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
                title: `${this.alertModalPolicy['00000123']['1240'].name}`,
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
    ctaFunctionCaller(element) {
        if (element.cta) {
            if (element.cta['click'].detail?.url) {
                const functionName = element.cta['click'].detail?.url;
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
                    case 'changeOrgModal':
                        this.changeOrgModal();
                        break;
                    case 'accountSettings':
                        this.accountSettingsPage();
                        break;
                    case 'developerToggle':
                        this.toggleDeveloperMode();
                }
            }
        }
    }
    accountSettingsPage() {
        const userCredentials = this.commonService.getUserCredentials();
        let navbarfields = this.commonService.getNavbarFields();
        let id = '';
        for (const obj in navbarfields) {
            if ('users' == obj) {
                id = navbarfields[obj];
            }
        }
        let developerMode = this.commonService.getDeveloperMode();
        let developerAccess = this.commonService.getDeveloperAccess();
        if (developerMode == true && developerAccess == false) {
            developerMode = false;
            this.commonService.setDeveloperModeSubscription(developerMode);
        }
        console.log('Routing to user account page...', id);
        // this.router.navigate([`/detail?resourceId=${userCredentials.orgId}&collection=users&collectionId=${id}&tabId=${id}`])
        this.router
            .navigateByUrl('/loader', { skipLocationChange: true })
            .then(() => {
            this.router.navigateByUrl(`/detail?resourceId=${userCredentials.userId}&collection=users&collectionId=${id}&tabId=${id}&developer=${developerMode} `);
        });
    }
    changeOrgModal() {
        console.log('Change Org initialized');
        this.dialog.open(ChangeOrgModalComponent, {
            height: '75vh',
            width: '60vw',
        });
    }
    openMagicMode() {
        console.log('magic mode enabled??', this.magicModeEnabled);
        const magicModeAccess = this.commonService.getMagicModeAccess();
        if (magicModeAccess !== undefined &&
            magicModeAccess !== null &&
            magicModeAccess == true) {
            if (!this.magicModeEnabled) {
                // this.developerModeEnabled = false;
                this.viewMapRecordField.fValue = false;
                console.log('Setting into magic mode', this.developerModeEnabled);
                localStorage.setItem('viewMapMode', 'false');
                this.developerModeEnabled
                    ? this.commonService.setDeveloperModeSubscription(this.developerModeEnabled)
                    : this.commonService.setDeveloperModeSubscription(false);
                this.commonService.setViewmapModeSubscription(false);
                this.isLoading = true;
                // this.magicModeEnabled = true; // not needed
                let passObject = {
                    isMagicEnabled: true,
                };
                // this.location.go('magic' + this.router.url);
                this.commonService.setMagicModeToggle(passObject);
                if (this.router.url.includes('graphical?')) {
                    let url = this.router.url;
                    url = url.replaceAll('/graphical?', '/detail?');
                    // console.log("THIS IS THE ROUTE",this.route, this.router.url, url);
                    this.router
                        .navigateByUrl('/loader', { skipLocationChange: true })
                        .then(() => {
                        this.router.navigateByUrl(url);
                    });
                }
                else {
                    this.router.navigate([], {
                        relativeTo: this.route,
                        queryParams: {
                            magic: true,
                            developer: this.developerModeEnabled,
                        },
                        queryParamsHandling: 'merge',
                        // preserve the existing query params in the route
                        skipLocationChange: false,
                        // do not trigger navigation
                    });
                }
            }
            else {
                if (this.router.url.includes('graphical?')) {
                    let url = this.router.url;
                    url = url.replaceAll('/graphical?', '/detail?');
                    // console.log("THIS IS THE ROUTE",this.route, this.router.url, url);
                    this.router
                        .navigateByUrl('/loader', { skipLocationChange: true })
                        .then(() => {
                        this.router.navigateByUrl(url);
                    });
                }
                else {
                    this.router.navigate([], {
                        relativeTo: this.route,
                        queryParams: {
                            magic: true,
                            developer: this.developerModeEnabled, // Comment later
                        },
                        queryParamsHandling: 'merge',
                        // preserve the existing query params in the route
                        skipLocationChange: false,
                        // do not trigger navigation
                    });
                }
            }
        }
        else {
            this.snackBar.openFromComponent(ToasterComponent, {
                duration: 5000,
                horizontalPosition: 'start',
                verticalPosition: 'bottom',
                data: {
                    isError: true,
                    title: 'Access Denied',
                    message: "This User Doesn't have access to Magic Mode.",
                },
            });
        }
    }
    closeMagicMode() {
        if (this.magicModeEnabled) {
            // Parse the current URL into an UrlTree object
            let urlTree = this.router.parseUrl(this.router.url);
            // history.pushState(null, '', window.location.href)
            // history.replaceState(null, '', window.location.href)
            // window.addEventListener('popstate', this.disableNavigation)
            // Check if 'navbar' is in the URL segments and replace it with 'list'
            if (urlTree.root.children['primary'].segments.some((segment) => segment.path === 'navbar' || segment.path === 'flow')) {
                urlTree.root.children['primary'].segments.forEach((segment) => {
                    if (segment.path === 'navbar') {
                        segment.path = 'list';
                    }
                    if (segment.path === 'flow') {
                        segment.path = 'list';
                    }
                });
                // Remove the 'magic=true' query parameter
                if (urlTree.queryParams['magic'] === 'true') {
                    delete urlTree.queryParams['magic'];
                }
                // Update the URL and reload the page
                this.router
                    .navigateByUrl(urlTree.toString(), {
                    skipLocationChange: false,
                })
                    .then(() => {
                    // history.pushState(null, '', window.location.href);
                    // history.pushState(null, '', window.location.href);
                    // // Listen for 'popstate' events to prevent navigation
                    // window.addEventListener('popstate', this.disableNavigation);
                    // window.history.go(-1);
                    this.getViewMap('');
                });
                // Below logic is for when we go into list view from detail view and on exit of magic mode we want current detail view.
            }
            else if (this.router.url.includes('list?') &&
                this.location.path().includes('detail?')) {
                const navigateUrl = this.location.path();
                const path = navigateUrl.slice(navigateUrl.indexOf('#/') + 2, navigateUrl.indexOf('?'));
                const qParams = navigateUrl
                    .slice(navigateUrl.indexOf('?') + 1)
                    .split('&');
                const queryParam = {};
                for (let qP of qParams) {
                    const [key, value] = qP.split('=');
                    if (key !== 'magic') {
                        // && key !== 'developer'
                        queryParam[key] = value;
                    }
                }
                console.log('Main component.ts when url are different ', queryParam, ' path ', path);
                this.router.navigate([path], {
                    queryParams: queryParam,
                    skipLocationChange: false,
                });
            }
            else {
                // If 'navbar' is not in the URL, proceed with the existing logic
                if (this.router.url.includes('/detail?') &&
                    !this.router.url.includes('resourceId')) {
                    urlTree.root.children['primary'].segments.forEach((segment) => {
                        if (segment.path === 'detail') {
                            segment.path = 'list';
                        }
                    });
                    // Remove the 'magic=true' query parameter
                    if (urlTree.queryParams['magic'] === 'true') {
                        delete urlTree.queryParams['magic'];
                    }
                    // Update the URL and reload the page
                    this.router
                        .navigateByUrl(urlTree.toString(), {
                        skipLocationChange: false,
                    })
                        .then(() => {
                        // history.pushState(null, '', window.location.href);
                        //history.pushState(null, '', window.location.href);
                        // Listen for 'popstate' events to prevent navigation
                        //window.addEventListener('popstate', this.disableNavigation);
                        //window.history.go(-1);
                    });
                }
                else {
                    this.commonService.setCanvasState('developerToggle', this.developerModeEnabled);
                    this.router
                        .navigate([], {
                        relativeTo: this.route,
                        queryParams: {
                            magic: null,
                            typeId: null,
                            developer: this.developerModeEnabled,
                        },
                        queryParamsHandling: 'merge',
                        // preserve the existing query params in the route
                        skipLocationChange: false,
                        // do not trigger navigation
                    })
                        .then(() => {
                        //history.pushState(null, '', window.location.href);
                        //history.pushState(null, '', window.location.href);
                        // Listen for 'popstate' events to prevent navigation
                        //window.addEventListener('popstate', this.disableNavigation);
                        //window.history.go(-1);
                    });
                }
            }
            // Dispatch a resize event
            window.dispatchEvent(new Event('resize'));
            this.isLoading = true;
            // Update magic mode state
            let passObject = {
                isMagicEnabled: false,
            };
            this.commonService.setMagicModeToggle(passObject);
            //commenting this because we already have viewMap
            // this.getViewMap('');
        }
    }
    DelayedLogout() {
        console.log('$delayedLogout');
        const snackbarRef = this.snackBar.openFromComponent(ToasterComponent, {
            duration: 5000,
            horizontalPosition: 'start',
            verticalPosition: 'bottom',
            data: {
                isInfo: true,
                title: 'Invalid session',
                message: 'Org mismatch error',
            },
        });
        snackbarRef.afterDismissed().subscribe(() => {
            console.log('$snackbarRef.afterDismissed');
            this.logout();
        });
    }
    logout() {
        // localStorage.removeItem('accessToken');
        // localStorage.removeItem('refreshToken');
        // sessionStorage.removeItem('accessToken');
        // sessionStorage.removeItem('refreshToken');
        localStorage.clear();
        sessionStorage.clear();
        //resetting developer mode
        this.commonService.setDeveloperModeSubscription(false);
        this.router.navigate(['/login']);
    }
    getSearchViewBackgroundColor() {
        if (this.magicModeEnabled && this.router.url.includes('search')) {
            return 'search-view-background';
        }
        else {
            return '';
        }
    }
    redirectToChooseOrg() {
        this.router.navigate(['/chooseOrg']);
    }
    selectModelAndSetBreadCrumb() {
        const id = this.route.snapshot.queryParams['tabId'];
        const collectionId = this.route.snapshot.queryParams['collectionId'];
        //Check if id is visible then assign
        if (this.navbarPolicy['body']?.[id]?.visible &&
            this.navbarPolicy['body']?.[id]?.visible.isVisible == false) {
            console.log('curretchild, Alert', this.navbarPolicy['body'][id]);
        }
        else {
            console.log('curretchild, No Alert', this.navbarPolicy['body']?.[id], id, this.navbarPolicy);
        }
        // let navBarBody = this.navbarPolicy['body']
        // let firstItem:any;
        // for (let nbody in navBarBody) {
        //   if (
        //     navBarBody[nbody] &&
        //     navBarBody[nbody]['1240'] &&
        //     navBarBody[nbody]['1240'].layout
        //   ) {
        //     let currentChild = structuredClone(navBarBody[nbody]['1240']);
        //     if (
        //       (this.firstElement === null &&
        //         currentChild.valRepresentation != 14) ||
        //       (this.firstElement != null &&
        //         currentChild.layout.y <
        //           (
        //             this.firstElement?.layout as {
        //               x: number;
        //               y: number;
        //               rows: number;
        //               cols: number;
        //             }
        //           ).y &&
        //         currentChild.valRepresentation != 14) // CHECK IF ACCORDION && currentChild.valRepresentation != 14
        //     ) {
        //       //for filtering access/view
        //       if(currentChild?.visible && currentChild.visible?.isVisible == true)
        //       firstItem = currentChild;
        //       console.log(currentChild,'curretchild')
        //     }
        //   }
        // }
        // console.log(this.route.snapshot,'curretchild')
        // // const collectionId = this.route.snapshot.queryParams['collectionId'];
        // if(!!this.route.snapshot?.queryParams?.['developer']){
        // console.log(this.route.snapshot,'curretchild yes',firstItem)
        //   //unstable code
        //   this.navbarPolicy['body'] = this.setSelectedModel(
        //     this.navbarPolicy['body'],
        //     firstItem.key,
        //     firstItem._id,
        //   );
        // }
        // else{
        this.navbarPolicy['body'] = this.setSelectedModel(this.navbarPolicy['body'], id, collectionId);
        // }
        if (this.selectedElement != null) {
            const getLastBreadcrumb = sessionStorage.getItem('lastBreadcrumb');
            console.log('Breadcrumb component.ts common getLastBreadcrumb ', getLastBreadcrumb);
            // if(){
            let poppeditem = [];
            let parseGetBreadcrumb = JSON.parse(getLastBreadcrumb);
            if (parseGetBreadcrumb &&
                parseGetBreadcrumb[0] &&
                parseGetBreadcrumb[0].url == 'list') {
                parseGetBreadcrumb[0].name = this.selectedElement.name;
            }
            //  || view == 'list'
            this.breadcrumb =
                !parseGetBreadcrumb || parseGetBreadcrumb.length == 0
                    ? []
                    : parseGetBreadcrumb;
            this.commonService.setBreadcrumb(this.breadcrumb, poppeditem);
            console.log('Main component.ts router.url ', this.router.url, ' selectedElement ', this.selectedElement);
            this.setBreadCrumb(this.selectedElement, VIEW_URL_ENUM[this.selectedElement.defaultView || 1], {
                collection: this.route.snapshot.queryParams['collection'],
                collectionId: this.route.snapshot.queryParams['collectionId'],
                tabId: this.route.snapshot.queryParams['tabId'],
            });
            // }
        }
    }
    disableNavigation() {
        history.pushState(null, '', window.location.href);
    }
    //! Logic for disabling forward/backward button
    // checkForwardBackward(){
    //   history.pushState({direction: 'start'}, '', window.location.href)
    //   window.addEventListener('popstate', this.handleNavigation.bind(this))
    // }
    // handleNavigation(event: PopStateEvent){
    //   // const direction = this.getNavigationDirection();
    //   // console.log("forward count clicks ", this.forwardClick, " backward count clicks ", this.backwardClick)
    //   // if (direction === 'forward' && !this.isForwardClickDisable) {
    //     this.forwardClick++;
    //     // if(this.backwardClick > 0) this.backwardClick--;
    //     if (this.forwardClick >= this.maxClick) {
    //       this.isForwardClickDisable = true;
    //       // alert('Forward navigation is now disabled!');
    //     }
    //   // }
    //   // if (direction === 'backward' && !this.isBackwardClickDisable) {
    //     this.backwardClick++;
    //     // if(this.forwardClick > 0) this.forwardClick--;
    //     if (this.backwardClick >= this.maxClick) {
    //       this.isBackwardClickDisable = true;
    //       // alert('Backward navigation is now disabled!');
    //     }
    //   // }
    //   // Prevent further navigation by re-pushing state
    //   if (this.isForwardClickDisable || this.isBackwardClickDisable) {
    //     history.pushState(null, '', window.location.href);
    //   }
    // }
    getNavigationDirection() {
        const currentState = history.state;
        const newState = {
            direction: currentState?.direction === 'backward' ? 'forward' : 'backward',
        };
        history.replaceState(newState, '', window.location.href);
        return newState.direction;
    }
};
__decorate([
    HostListener('window:keydown', ['$event'])
], MainComponent.prototype, "handleKeyboardEvent", null);
MainComponent = __decorate([
    Component({
        selector: 'app-main',
        templateUrl: './main.component.html',
        styleUrls: ['./main.component.scss'],
    })
], MainComponent);
export { MainComponent };
//# sourceMappingURL=main.component.js.map