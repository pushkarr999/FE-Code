import { __decorate } from "tslib";
import { Component } from '@angular/core';
import { REV_TYPE_ENUM, VAL_REPRESENTATION, VIEW_URL_ENUM, } from 'src/app/utilities/constants/constants';
let MagicNavigationComponent = class MagicNavigationComponent {
    constructor(router, commonService, activeRoute, backendService, location) {
        this.router = router;
        this.commonService = commonService;
        this.activeRoute = activeRoute;
        this.backendService = backendService;
        this.location = location;
        this.activeViewIndex = 0;
        this.views = [
            {
                icon: 'listview',
                name: 'List View',
                url: 'list',
            },
            {
                icon: 'detailview',
                name: 'Detail View',
                url: 'detail',
            },
            {
                icon: 'magicSearch',
                name: 'Search View',
                url: 'search',
            },
            {
                icon: 'flowView',
                name: 'Flow View',
                url: 'flow',
            },
            {
                icon: 'navbar',
                name: 'Nav View',
                url: 'navbar',
            },
        ];
        this.viewMapRecord = false;
        this.selectedCollection = 'devices';
        this.VAL_REPRESENTATION = VAL_REPRESENTATION;
        this.navigationType = {
            key: 'fType',
            fType: 7,
            // name: 'Types',
            // valRepresentation: 20,
            edit: { isEditable: true },
            valueOptions: [
                {
                    key: 'type1',
                    label: 'ILM',
                    canEdit: false,
                },
                {
                    key: 'type2',
                    label: 'RTU',
                    canEdit: false,
                },
            ],
        };
        this.viewMapList = {
            key: 'viewMaps',
            fType: REV_TYPE_ENUM['MANY2ONE'],
            // name: 'Types',
            // valRepresentation: 20,
            edit: { isEditable: true },
            valueOptions: [],
        };
        this.flowType = {
            key: 'flow',
            // label: 'Types',
            // valRepresentation: 20,
            fValue: '00000000',
            edit: { isEditable: false },
            valueOptions: [
                {
                    key: '00000000',
                    label: 'Common',
                },
            ],
        };
        this.hasWorkflowAccess = false;
        this.isLoading = false;
        this.collectionChangedFlag = false;
        this.isWorkFlow = false;
        this.workflowListFetched = false;
        this.developerMode = false;
        this.isNavigatedData = false;
        const navigationData = this.router.getCurrentNavigation();
        console.log('List view navigated data is here constructor magic-navigation component.ts ', navigationData);
        if (navigationData != null &&
            navigationData.extras != null &&
            navigationData.extras.state != null) {
            this.isNavigatedData = true;
        }
        else {
            this.isNavigatedData = false;
        }
    }
    ngOnInit() {
        this.hasWorkflowAccess = this.commonService.getWorkflowAccess();
        this.commonService.getNavbarPolicyListener().subscribe((nav) => {
            this.navbarPolicy = nav;
            this.populateNavigationType(this.navbarPolicy['body']);
        });
        this.completeViewMapSubscription = this.commonService
            .getCompleteViewMap()
            .subscribe((viewMap) => {
            console.log('Viewmap in magic navigation ', viewMap);
            const cloneViewmap = structuredClone(viewMap);
            delete cloneViewmap['view'];
            this.viewMapList.valueOptions = [
                {
                    ...viewMap,
                    source: { _id: viewMap.source },
                    key: viewMap._id,
                    label: viewMap.name,
                },
            ];
            if (!this.viewMapList.fValue)
                this.viewMapList.fValue = viewMap._id;
        });
        this.viewMapRecordSubscription = this.commonService
            .getViewmapModeSubscription()
            .subscribe((data) => {
            console.log('$getViewmapModeSubscription ', data);
            this.viewMapRecord = data;
            const viewMapId = this.commonService.getViewDetails().viewMapId;
            this.viewMapList.fValue = viewMapId;
            if (data &&
                this.viewMapList?.valueOptions &&
                this.viewMapList?.valueOptions?.length > 0) {
                // this.viewMapList.fValue=structuredClone(viewMapId)
                // const viewMapId = this.commonService.getViewDetails().viewMapId
                // this.viewMapSelected({value:viewMapId},false);
            }
            if (this.viewMapList?.valueOptions &&
                this.viewMapList?.valueOptions?.length <= 0 &&
                data) {
                this.getViewMapList();
            }
        });
        this.activatedRouteSubscription = this.activeRoute.queryParams.subscribe((params) => {
            const navigationData = this.router.getCurrentNavigation();
            if (navigationData != null &&
                navigationData.extras != null &&
                navigationData.extras.state != null) {
                this.isNavigatedData = true;
            }
            else {
                this.isNavigatedData = false;
            }
            if (params &&
                Object.keys(params).length != 0 &&
                !this.isNavigatedData) {
                this.selectedCollection = params['collection'];
                this.collectionId = params['collectionId'];
                this.tabId = params['tabId'];
                this.resourceId = params['resourceId'];
                if (this.selectedCollection == 'workflows' &&
                    (this.router.url.includes('detail?') ||
                        this.router.url.includes('flow?')) &&
                    !this.workflowListFetched) {
                    this.getWorkflowList();
                }
                else if (this.router.url.includes('list?') ||
                    this.router.url.includes('search?') ||
                    this.router.url.includes('navbar?')) {
                    this.workflowListFetched = false;
                }
                console.log('Navigation Type in magic-navigation activated route ', params);
                this.navigationType.fValue = params['tabId'];
                // if(params['developer'] == 'true' && localStorage.getItem('viewMapMode') == 'true'){
                //   this.getViewMapList()
                // }
                if (this.location.path().includes('list?')) {
                    this.flowType.edit.isEditable = false;
                    this.activeViewIndex = 0;
                }
                else if (this.location.path().includes('detail?')) {
                    this.flowType.edit.isEditable = true;
                    this.activeViewIndex = 1;
                }
                else if (this.location.path().includes('search?')) {
                    this.flowType.edit.isEditable = false;
                    this.activeViewIndex = 2;
                }
                else if (this.location.path().includes('flow?')) {
                    this.flowType.edit.isEditable = true;
                    this.activeViewIndex = 3;
                }
                else {
                    this.flowType.edit.isEditable = false;
                    this.activeViewIndex = 4;
                }
                // }
            }
        });
        //this.router;
        console.log('route selected ', this.router.url);
        if (this.location.path().includes('list?')) {
            //this.router.url.includes('list?') ||
            this.flowType.edit.isEditable = false;
            this.activeViewIndex = 0;
            this.workflowListFetched = false;
        }
        else if (this.location.path().includes('detail?')) {
            this.flowType.edit.isEditable = true;
            this.activeViewIndex = 1;
        }
        else if (this.location.path().includes('search?')) {
            this.flowType.edit.isEditable = false;
            this.activeViewIndex = 2;
            this.workflowListFetched = false;
        }
        else if (this.location.path().includes('flow?')) {
            this.flowType.edit.isEditable = true;
            this.activeViewIndex = 3;
        }
        else {
            this.flowType.edit.isEditable = false;
            this.activeViewIndex = 4;
            this.workflowListFetched = false;
        }
        this.router.events.subscribe((val) => {
            // see also
            // if (val instanceof NavigationEnd) {
            //   console.log('Router events NavigationEnd',this.activeViewIndex,this.location.path(),val,this.router.url);
            //   setTimeout(() => {
            //     console.log('Router events NavigationEnd AFTer', this.activeViewIndex, this.location.path(), val);
            //   }, 500);
            //   if (this.location.path().includes('list?')) {
            //     this.flowType.edit!.isEditable = false;
            //     this.activeViewIndex = 0;
            //   } else if (this.location.path().includes('detail?')) {
            //     this.flowType.edit!.isEditable = true;
            //     this.activeViewIndex = 1;
            //   } else if (this.location.path().includes('search?')) {
            //     this.flowType.edit!.isEditable = false;
            //     this.activeViewIndex = 2;
            //   } else if (this.location.path().includes('flow?')) {
            //     this.flowType.edit!.isEditable = true;
            //     this.activeViewIndex = 3;
            //   } else {
            //     this.flowType.edit!.isEditable = false;
            //     this.activeViewIndex = 4;
            //   }
            // }
        });
        function traverseNestedObject(data) {
            let result = {};
            // Iterate over the entries in the data object
            for (let key in data) {
                let node = data[key];
                // If the node is of type 12, add it to the result array
                if (node.fType === 12) {
                    result[`${key}`] = node;
                    // console.log("keee",key)
                }
                // If the node is of type 105, add its children (if any) to the result array
                if (node.fType === 105 && node.childs) {
                    for (let childKey in node.childs) {
                        let child = node.childs[childKey];
                        if (child.fType === 12) {
                            // console.log("Adding child:", child, 'key ',childKey)
                            result[`${childKey}`] = child;
                        }
                    }
                }
            }
            return result;
        }
        this.commonService
            .getNavbarPolicyListener()
            .subscribe((nav) => {
            const navModels = traverseNestedObject(structuredClone(nav['body']));
            if (typeof nav == 'object' && Object.keys(nav).length > 0)
                this.navbarPolicy = nav;
            this.populateNavigationType(navModels);
        });
    }
    ngOnDestroy() {
        this.viewMapRecordSubscription?.unsubscribe();
        this.activatedRouteSubscription?.unsubscribe();
    }
    selectView(index, url) {
        let developerMode = this.commonService.getDeveloperMode();
        let developerAccess = this.commonService.getDeveloperAccess();
        if (developerMode == true && developerAccess == false) {
            developerMode = false;
            this.commonService.setDeveloperModeSubscription(developerMode);
        }
        if (index === this.activeViewIndex && !this.collectionChangedFlag)
            return;
        console.log('navigationType ', this.navigationType, url);
        this.workflowListFetched = false;
        this.activeViewIndex = index;
        let queryParams = {
            collection: this.selectedCollection,
            magic: true,
            tabId: this.navigationType.fValue,
            collectionId: this.collectionId,
            developer: developerMode,
        };
        //!RESET SELECTED FLOW TO DEFAULT
        // this.flowType.fValue = '00000000';
        let policyBody = this.navbarPolicy['body'];
        let objectKeys = Object.keys(policyBody);
        objectKeys.forEach((key) => {
            if (policyBody[key]._id == this.collectionId) {
                this.commonService.setDbConfig(policyBody[key].dbConfig);
                this.commonService.setNavigationKey(this.selectedCollection);
            }
        });
        if (this.selectedCollection == 'workflows' &&
            (this.router.url.includes('detail?') || this.router.url.includes('flow?'))) {
            //! Don't know why it was added
            // queryParams.resourceId = this.flowType.fValue;
        }
        else {
            if (queryParams.resourceId)
                delete queryParams.resourceId;
        }
        if (this.selectedCollection == 'workflows' &&
            (url.includes('detail') || url.includes('flow')) &&
            !this.workflowListFetched) {
            // this.getWorkflowList();
        }
        this.router
            .navigateByUrl('/loader', { skipLocationChange: true })
            .then(() => {
            console.log('Router navigated', queryParams, url);
            //re-route to list view for other collections
            if (queryParams.collection != 'workflows' && url == 'flow') {
                url = 'list';
            }
            if (['list', 'search', 'navbar', 'flow'].includes(url) ||
                (queryParams.collection !== 'workflows' && url === 'detail')) {
                console.log('Router navigated is called!!');
                this.router.navigate([url], { queryParams });
            }
            else {
                const navigateUrl = `${url}?collection=${queryParams.collection}&collectionId=${queryParams.collectionId}&magic=true&tabId=${queryParams.tabId}&developer=${queryParams.developer}`;
                this.router.navigateByUrl(navigateUrl, { replaceUrl: true });
            }
        });
        this.collectionChangedFlag = false;
    }
    getViewMapList() {
        const userCredentials = this.commonService.getUserCredentials();
        const data = {
            orgs_id: userCredentials.orgId,
            users_id: userCredentials.userId,
            roles_id: userCredentials.roleId,
            fields: {
                _id: 1,
                key: 1,
                name: 1,
                listTable: {
                    // check: 1,
                    _id: 1,
                    name: 1,
                    // state: 1,
                    limit: 'listTable limit 6',
                    skip: 'listTable skip 0',
                    query: 'viewType ne 4', // and _id eq '00000058'
                    vType: 1,
                    source: 1,
                    viewType: 1,
                    tabId: 1,
                },
                paginator: { _id: 1 },
            },
            // fieldViews: fieldviews_id,
            collection: 'viewmaps',
            // showHidden: this.showHiddenElement,
        };
        console.log('input in read...', structuredClone(data));
        this.commonService.setMagicModeLoaderListener(true);
        this.backendService.readv4(data).subscribe((result) => {
            console.log('!! response from read', result);
            this.viewMapList.valueOptions = result.result.data.listTable.map((data) => {
                return {
                    key: data._id,
                    label: data.name,
                    ...data,
                };
            });
            // const viewMapId=this.commonService.getViewDetails().viewMapId
            // this.viewMapList.fValue=structuredClone(viewMapId)
            this.viewMapSelected({ value: this.viewMapList.fValue }, false);
            this.commonService.setMagicModeLoaderListener(false);
        }, (error) => {
            console.log('!! error from read', error);
        });
    }
    viewMapSelected(viewMap, fullViewMap) {
        console.log('viewMapSelected', viewMap, this.viewMapList.valueOptions);
        if (typeof viewMap.value === 'object') {
            this.viewMapList.valueOptions?.unshift(viewMap.value);
            viewMap.value = viewMap.value._id;
        }
        if (!fullViewMap) {
            viewMap = this.viewMapList.valueOptions?.find((view) => {
                return view.key == viewMap.value;
            });
            console.log('viewMapSelected after ', viewMap);
        }
        const navbarFields = this.commonService.getNavbarFields();
        const url = VIEW_URL_ENUM[viewMap.viewType];
        const navbarKeys = Object.keys(navbarFields);
        let collection = '';
        let tabId = viewMap.tabId;
        const collectionId = viewMap.source._id;
        const typeId = viewMap.vType;
        this.collectionId = collectionId;
        this.navigationType.fValue = collectionId;
        console.log('$navigationType ', structuredClone(this.navigationType));
        navbarKeys.forEach((key) => {
            if (navbarFields[key] === viewMap.source._id) {
                collection = key;
            }
        });
        console.log('$viewMapSelected ', url, collection, tabId, collectionId, navbarFields);
        // const collection=
        let policyBody = this.navbarPolicy['body'];
        let objectKeys = Object.keys(policyBody);
        objectKeys.forEach((key) => {
            if (policyBody[key]._id == collectionId) {
                console.log('$setDbConfig', policyBody[key].dbConfig);
                this.commonService.setDbConfig(policyBody[key].dbConfig);
                this.commonService.setNavigationKey(this.selectedCollection);
            }
        });
        let navigationUrl = `${url}?collection=${collection}&collectionId=${collectionId}&magic=true&developer=true`;
        if (tabId != null || tabId != undefined) {
            navigationUrl += `&tabId=${tabId}`;
        }
        else {
            tabId = collectionId;
            navigationUrl += `&tabId=${tabId}`;
        }
        if (typeId != null || typeId != undefined) {
            navigationUrl += `&typeId=${typeId}`;
        }
        this.router
            .navigateByUrl('/loader', { skipLocationChange: true })
            .then(() => {
            this.router.navigateByUrl(navigationUrl);
        });
    }
    collectionChanged(event) {
        let eventValue = event.value;
        this.navigationType?.valueOptions?.forEach((valueOption) => {
            if (eventValue == valueOption.key) {
                this.selectedCollection =
                    valueOption.cta?.click?.detail?.data?.params?.collection?.key;
                this.collectionId =
                    valueOption.cta?.click?.detail?.data?.params?.collection?._id;
            }
        });
        // this.selectedCollection = (event as any).value; //could cause problems
        console.log('Collection changes is triggered ', event);
        this.collectionChangedFlag = true;
        let url = this.activeViewIndex == 0
            ? 'list'
            : this.activeViewIndex == 1
                ? 'detail'
                : this.activeViewIndex == 2
                    ? 'search'
                    : this.activeViewIndex == 3
                        ? 'flow'
                        : 'navbar'; // ! IMPROVE THIS LOGIC
        this.selectView(this.activeViewIndex, url);
    }
    populateNavigationType(navBar) {
        if (typeof navBar == 'object' && Object.keys(navBar).length > 0) {
            const Keys = Object.keys(navBar);
            const navbarFieldsData = this.commonService?.getNavbarFieldsData();
            // 🔄 Find related modals for each source
            const roleId = this.commonService?.getUserCredentials().roleId;
            this.navigationType.valueOptions = [];
            Keys.forEach((key) => {
                if (!!navBar[key] && !!navBar[key][1240]) {
                    const newType = {
                        key: navBar[key]._id,
                        label: navBar[key][1240].name,
                        cta: navBar[key][1240].cta,
                    };
                    const relatedModal = navbarFieldsData?.find((field) => field.key === navBar[key].key);
                    console.log('$noACCESS ', roleId, relatedModal);
                    let typesModalKeys = this.commonService.getTypesNavbarFields();
                    let developerMode = this.commonService.getDeveloperMode();
                    if ((developerMode == false &&
                        !typesModalKeys?.includes(relatedModal?.key)) ||
                        developerMode == true)
                        if (relatedModal &&
                            relatedModal.accessControl &&
                            relatedModal?.access['view']?.includes(roleId)) {
                            this.navigationType.valueOptions?.push(newType);
                        }
                        else if (relatedModal && !relatedModal.accessControl) {
                            this.navigationType.valueOptions?.push(newType);
                        }
                    if (VAL_REPRESENTATION[navBar[key][1240].valRepresentation] ==
                        'ACCORDION') {
                        this.populateNavigationType(navBar[key].childs);
                    }
                }
            });
        }
    }
    getWorkflowList() {
        const userCredentials = this.commonService.getUserCredentials();
        let listPayload = {
            orgs_id: userCredentials.orgId,
            users_id: userCredentials.userId,
            roles_id: userCredentials.roleId,
            fields: {
                listTable: {
                    _id: 1,
                    name: 1,
                    query: `orgs_id in ['${userCredentials.orgId}'] and _id ne '00000000'`, // !&& _id ne [${this.alreadyAddedWidgets}] backend is not ready for not in
                    sort: '',
                },
                query: '',
            },
            fieldViews: [],
            collection: 'workflows',
            showHidden: false,
        };
        this.isLoading = true;
        this.backendService.readv4(listPayload).subscribe((result) => {
            let data = result.result.data.listTable;
            let valOptions = [];
            this.workflowListFetched = true;
            // valOptions.push({
            //   key: '00000000',
            //   label: 'Common',
            // });
            data.forEach((workflow) => {
                valOptions.push({
                    key: workflow._id,
                    label: workflow.name,
                });
            });
            let url = this.activeViewIndex == 0
                ? 'list'
                : this.activeViewIndex == 1
                    ? 'detail'
                    : this.activeViewIndex == 2
                        ? 'search'
                        : this.activeViewIndex == 3
                            ? 'flow'
                            : 'navbar';
            if (url == 'flow') {
                this.commonService.setTriggerFlowChange(valOptions[0].key);
            }
            else if (url == 'detail' && !this.resourceId) {
                console.log('Data for magic Navigation triggered');
                this.commonService.setTriggerGetViewMap([
                    { _id: '00000000' },
                    { _id: valOptions[0].key, label: valOptions[0].label },
                ]);
            }
            this.flowType.valueOptions = valOptions;
            this.flowType.fValue =
                this.resourceId != undefined &&
                    valOptions.find((valOp) => valOp.key === this.resourceId)
                    ? valOptions.find((valOp) => valOp.key === this.resourceId).key
                    : valOptions[0].key;
            // this.commonService.setTriggerFlowChange(queryParams.resourceId);
        }, (error) => { });
    }
    flowChanged(event) {
        this.flowType.fValue = event.value;
        let url = this.activeViewIndex == 0
            ? 'list'
            : this.activeViewIndex == 1
                ? 'detail'
                : this.activeViewIndex == 2
                    ? 'search'
                    : this.activeViewIndex == 3
                        ? 'flow'
                        : 'navbar';
        let queryParams = {
            collection: this.selectedCollection,
            magic: true,
            resourceId: event.value,
            tabId: this.navigationType.fValue,
            collectionId: this.navigationType.fValue,
        };
        if (url == 'detail') {
            this.router
                .navigateByUrl('/loader', { skipLocationChange: true })
                .then(() => {
                this.router.navigate([url], { queryParams });
            });
        }
        else if (url == 'flow') {
            this.commonService.setTriggerFlowChange(queryParams.resourceId);
        }
    }
};
MagicNavigationComponent = __decorate([
    Component({
        selector: 'app-magic-navigation',
        templateUrl: './magic-navigation.component.html',
        styleUrls: ['./magic-navigation.component.scss'],
    })
], MagicNavigationComponent);
export { MagicNavigationComponent };
//# sourceMappingURL=magic-navigation.component.js.map