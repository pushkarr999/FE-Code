import { __decorate } from "tslib";
import { Component } from '@angular/core';
import { getKeysFromViewMap, makeGridsterPolicy, newGETFormat, unflattenObject, } from 'src/app/utilities/helpers';
let NavbarViewComponent = class NavbarViewComponent {
    constructor(commonService, backendService, route) {
        this.commonService = commonService;
        this.backendService = backendService;
        this.route = route;
        this.isLoading = false;
        this.viewMapId = '';
        this.navbarPolicy = {
            header: {},
            body: {},
            footer: {},
        };
    }
    ngOnDestroy() {
        this.commonService.setSelectedElementKey({
            key: '',
            grid: '',
            gridKey: '',
        });
        if (this.updateDataInPolicySubscription)
            this.updateDataInPolicySubscription.unsubscribe();
        if (this.pageListenerSubscription)
            this.pageListenerSubscription.unsubscribe();
    }
    ngOnInit() {
        // this.commonService.getNavbarPolicyListener().subscribe((data)=>{
        //   console.log("DATA ",data);
        //   this.navbarPolicy=data;
        // });
        // this.setNavbarViewMap('00000004');
        // this.route.queryParams.subscribe((params:any) => {
        //   if (params['magic'] != undefined) {
        //   }
        // });
        if (this.route.url.includes('magic=true') &&
            this.commonService.getMagicModeAccess() == true)
            this.magicModeEnabled = true;
        else
            this.magicModeEnabled = false;
        this.getViewMap();
        //when we update field, fieldview update it in policy
        this.updateDataInPolicySubscription = this.commonService
            .getUpdateDataInPolicyListener()
            .subscribe((element) => {
            console.log('This is the updated data', element);
            if (element.type == 'field' ||
                element.type == 'form_global_fields' ||
                element.type == 'form_fields') {
                const unflattenData = unflattenObject(element.data);
                for (let field of this.fieldData) {
                    if (field._id == element.data._id) {
                        let dataKeys = Object.keys(unflattenData);
                        for (let dataKey of dataKeys) {
                            if (typeof unflattenData[dataKey] === 'object' &&
                                !Array.isArray(unflattenData[dataKey])) {
                                for (let subDataKeys of Object.keys(unflattenData[dataKey])) {
                                    field[dataKey][subDataKeys] =
                                        unflattenData[dataKey][subDataKeys];
                                }
                            }
                            else {
                                field[dataKey] = unflattenData[dataKey];
                            }
                        }
                    }
                }
                makeGridsterPolicy(this.navbarPolicy['body'], this.fieldData, this.fieldViewData, {});
            }
            if (element.type == 'fieldView' ||
                element.type == 'form_global_fieldviews' ||
                element.type == 'form_fieldviews') {
                if (this.fieldViewData) {
                    for (let fieldView of this.fieldViewData) {
                        if (fieldView._id == element.data._id) {
                            if (fieldView.view)
                                fieldView.view = element.data.view;
                        }
                    }
                }
                makeGridsterPolicy(this.navbarPolicy['body'], this.fieldData, this.fieldViewData, {});
            }
            if (element.type == 'delete') {
                let viewMap = element.data.viewMap;
                this.navbarPolicy['body'] = structuredClone(viewMap.view.body);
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
                makeGridsterPolicy(this.navbarPolicy['body'], this.fieldData, this.fieldViewData, {});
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
                makeGridsterPolicy(this.navbarPolicy['body'], this.fieldData, this.fieldViewData, {});
                this.navbarPolicy['body'] = structuredClone(this.navbarPolicy['body']);
            }
            if (element.type == 'create') {
                let viewMap = element.data.viewMap;
                this.navbarPolicy['body'] = structuredClone(viewMap.view.body);
                //push field and fieldViews
                if (this.fieldData) {
                    let createdFields = element.data.field;
                    for (let fields of createdFields) {
                        this.fieldData.push(fields);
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
                makeGridsterPolicy(this.navbarPolicy['body'], this.fieldData, this.fieldViewData, {});
            }
        });
        this.pageListenerSubscription = this.commonService
            .getPageListener()
            .subscribe((data) => {
            this.getViewMap();
        });
        // this.commonService.getNavbarViewMapSubscription().subscribe((data:any)=>{
        //   console.log("VIEWMAP in NAVBARVIEW ",data);
        //   this.viewMap=data.view
        // })
    }
    getViewMap() {
        const userCredentials = this.commonService.getUserCredentials();
        const data = {
            orgs_id: userCredentials.orgId,
            users_id: userCredentials.userId,
            roles_id: userCredentials.roleId,
            source: 'viewmaps',
            // resourceId: '00000001',
            viewType: 0,
        };
        this.isLoading = true;
        this.backendService.getViewMap(data).subscribe((result) => {
            this.viewMap = result.result.viewmaps[0].view;
            this.viewMapId = result.result.viewmaps[0]._id;
            this.sourceCollection = result.result.viewmaps[0].source;
            // this.viewMap = result.result.data.view;
            // this.sourceCollection = result.result.data.source;
            this.commonService.setNavbarViewMap(structuredClone(result.result.viewmaps[0]));
            this.commonService.setCompleteViewMap(result.result.viewmaps[0]);
            const [fieldKeys, fieldViewIDs, tableKeys, tableViewIDs, tableProjection,] = getKeysFromViewMap(this.viewMap, {}, [], [], [], {});
            let query = '';
            let projection = fieldKeys;
            let fieldviews_id = fieldViewIDs || [];
            this.fieldViewIds = fieldViewIDs || [];
            this.fieldProjection = projection;
            this.getViewData(query, projection, fieldviews_id);
        }, (err) => {
            this.isLoading = false;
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
            // ! softCode this later
            this.navbarPolicy['header'] = structuredClone(this.viewMap.header);
            makeGridsterPolicy(this.navbarPolicy['header'], result.result.fields, result.result.fieldView, {});
            this.navbarPolicy['body'] = structuredClone(this.viewMap.body);
            makeGridsterPolicy(this.navbarPolicy['body'], result.result.fields, result.result.fieldView, {}, 0, 0, 0, this.commonService, null, null, null, 'navBarBody');
            this.navbarPolicy['footer'] = structuredClone(this.viewMap.footer);
            makeGridsterPolicy(this.navbarPolicy['footer'], result.result.fields, result.result.fieldView, {});
            this.fieldData = result.result.fields;
            this.fieldViewData = result.result.fieldView;
            this.navbarPolicy = structuredClone(this.navbarPolicy);
            this.commonService.setNavbarPolicy(this.navbarPolicy);
            this.commonService.setMagicModeLoaderListener(false);
        }, (error) => {
            this.isLoading = false;
        });
    }
    openMagicMode() {
        throw new Error('Method not implemented.');
    }
};
NavbarViewComponent = __decorate([
    Component({
        selector: 'app-navbar-view',
        templateUrl: './navbar-view.component.html',
        styleUrls: ['./navbar-view.component.scss'],
    })
], NavbarViewComponent);
export { NavbarViewComponent };
//# sourceMappingURL=navbar-view.component.js.map