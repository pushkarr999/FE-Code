import { __decorate, __param } from "tslib";
import { Component, Inject, ViewChild } from '@angular/core';
import { MAT_DIALOG_DATA, } from '@angular/material/dialog';
import { ADD_SIDEBAR_PER_VIEW } from 'src/app/utilities/constants/constants';
import { showAPIStatus } from 'src/app/utilities/helpers';
import { ToasterComponent } from '../toaster/toaster.component';
import { DetailViewModalComponent } from '../detail-view-modal/detail-view-modal.component';
let AddRecourceModalComponent = class AddRecourceModalComponent {
    constructor(router, backendService, commonService, dialogRef, activatedRoute, snackBar, data, dialog) {
        this.router = router;
        this.backendService = backendService;
        this.commonService = commonService;
        this.dialogRef = dialogRef;
        this.activatedRoute = activatedRoute;
        this.snackBar = snackBar;
        this.data = data;
        this.dialog = dialog;
        this.displayedColumns = ['check'];
        this.activepage = 1;
        this.searchText = '';
        this.itemsPerpage = 20;
        this.isLoading = true;
        this.isApiCalled = false;
        this.singleSelected = false;
        this.maxElementsSelected = false;
        this.singleSelectedID = '';
        this.isRelationalModal = false;
        //is the modal existing modal
        this.isAddExistingModal = false;
        this.typeCollection = '';
        this.filterElement = {
            valRepresentation: 10,
            placeHolder: 'Fields',
            page_type: 'modal',
            fValue: '',
        };
        this.chipElement = {
            fValue: 0,
            valRepresentation: 8,
            1240: {
                visibility: 2,
            },
        };
        this.ffilterElement = {
            edit: { isEditable: true },
            fIcon: 'search',
            placeholder: 'Search',
            page_type: 'modal',
        };
        this.closeButtonPolicy = {
            edit: { isEditable: true },
            '1240': {
                theme: {
                    color: '#6C757D',
                    '--button-background-color': '#EAF1F8',
                    '--button-hover-color': '#DEE2E6',
                    '--button-click-color': '#CED4DA',
                },
                // theme: {
                //   'background-color': '#282B2E',
                //   color: 'red',
                //   'margin-right': '1rem',
                // },
                valRepresentation: 2,
                fIcon: 'modalcross',
                name: '',
                visibility: 1,
                edit: { isEditable: true },
                isVisible: true,
                stroke: false,
                white: true,
                elementType: 11,
            },
        };
        this.sample = {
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
                x: 10,
                y: 3,
                rows: 2,
                cols: 2,
            },
            name: 'Devices',
            itemCount: 150,
            itemPerPage: 20,
            pageNumber: 1,
            fValue: 39,
            edit: { isEditable: false },
            key: 'paginator',
            _id: '00002106',
            fieldviews_id: '00002230',
        };
        this.addBtn = {
            '1240': {
                valRepresentation: 2,
                fIcon: 'addIcon',
                isVisible: true,
                theme: {
                    border: '#326EE9 1px solid !important',
                    'margin-left': '24px',
                    width: '61px !important',
                    height: '32px !important',
                    'border-radius': '4px !important',
                    color: '#326EE9',
                    'font-family': 'Poppins',
                    stroke: '#326EE9 !important',
                },
            },
            edit: { isEditable: true },
            name: 'Add',
            cta: {
                click: {
                    type: 1,
                    detail: {
                        url: 'addResource',
                        view: 'detail',
                        data: {
                            params: {
                                resourceId: 'addResource',
                                collection: 'devices',
                            },
                        },
                    },
                },
            },
            key: 'fields.addResource',
            _id: '00000000',
            fieldviews_id: '00000000',
        };
        this.dataSource = [
        // {
        //   name: 'ILM 2',
        //   check: false,
        // },
        // {
        //   name: 'ILM 3',
        //   check: false,
        // },
        ];
    }
    openDetail(element) {
        element['collection'] = 'widgets';
        element['element'] = this.singleSelectedElement;
        element['resourceId'] = 'addResource';
        element['addWidgetData'] = this.data.addWidgetData;
        this.commonService.setResourceType(this.singleSelectedElement._id);
        const openDialog = this.dialog.open(DetailViewModalComponent, {
            height: '75vh',
            width: '60vw',
            data: element,
        });
        openDialog.afterOpened().subscribe(() => {
            this.dialogRef.close();
        });
    }
    ngOnInit() {
        if (!this.data['isFieldList'] || this.data['type'] == 'addRelation') {
            this.displayedColumns.push('name');
        }
        else {
            this.displayedColumns.push('name');
            this.displayedColumns.push('key');
        }
        if (this.data['useImport']) {
            this.displayedColumns.push('version');
            if (this.data['collection'] == 'devices')
                this.displayedColumns.push('oemname');
            this.displayedColumns.push('installStatus');
        }
        if (this.data['type'] == 'addRelation') {
            this.isRelationalModal = true;
        }
        if (this.data['type'] == 'addExistingField') {
            this.isAddExistingModal = true;
        }
        else {
            this.isAddExistingModal = false;
        }
        this.getSearchTextSubscription = this.commonService
            .getResourceModalSearchListener()
            .subscribe((result) => {
            this.searchText = result;
            this.activepage = 1;
            this.filterElement['fValue'] = this.searchText;
            this.getTableData();
        });
        this.getTableData();
        this.groupByPaginationSubscription = this.commonService
            .getGroupbyPagination()
            .subscribe((data) => {
            this.activepage = data.page;
            this.getTableData();
        });
        console.log('This is the data in add resource modal', this.data);
        if (this.data.openInModal) {
            this.addBtn.name = 'Select';
        }
    }
    ngAfterViewInit() {
        // this.element = structuredClone(this.element);
        // this.filterElement.fValue = this.searchText;
    }
    ngOnChanges(changes) { }
    getTableData() {
        this.collectionTitle = this.data['collection'];
        if (!this.data['isFieldList'] && this.data['type'] != 'addRelation') {
            this.collectionTitle =
                this.collectionTitle.charAt(0).toUpperCase() +
                    this.collectionTitle.slice(1);
            this.filterElement.placeHolder = this.collectionTitle;
            if (this.collectionTitle.endsWith('s')) {
                this.collectionTitle = this.collectionTitle.slice(0, this.collectionTitle.length - 1);
            }
        }
        this.filterElement.name = this.collectionTitle;
        let collection = this.data['collection'];
        if (!this.data['isFieldList'] && this.data['type'] != 'addRelation') {
            this.typeCollection =
                collection.substring(0, collection.length - 1) + 'types';
        }
        else {
            this.typeCollection = collection;
        }
        console.log('Collection for add-resource', this.typeCollection, this.collectionTitle, this.data['collection']);
        this.collectionTitle = this.typeCollection;
        const userCredentials = this.commonService.getUserCredentials();
        let listPayload = {
            orgs_id: userCredentials.orgId,
            users_id: userCredentials.userId,
            roles_id: userCredentials.roleId,
            fields: {
                listTable: {
                    _id: 1,
                    check: 1,
                    childOf: 1,
                    sort: '',
                    uniqueCode: 1,
                    version: 1,
                    oemname: 1,
                    'dbConfig.dbType': 1,
                    limit: `listTable limit ${this.itemsPerpage}`,
                    skip: `listTable skip ${(this.activepage > 0 ? this.activepage - 1 : this.activepage) *
                        this.itemsPerpage}`,
                },
                paginator: {
                    sort: 'state sort -1',
                },
                query: '',
            },
            fieldViews: [],
            collection: this.data['collection'] == 'workflows'
                ? 'workflows'
                : this.typeCollection,
            showHidden: false,
        };
        if (!this.data['isFieldList'] && this.data['type'] != 'addRelation') {
            listPayload.fields.listTable['name'] = 1;
            listPayload.fields.listTable['query'] =
                `orgs_id in ['${userCredentials.orgId}'] and _id ne '00000000' and state eq 0`;
            listPayload.fields.paginator['query'] =
                `orgs_id in ['${userCredentials.orgId}'] and _id ne '00000000' and state eq 0`;
        }
        else if (!this.data['isFieldList'] &&
            this.data['type'] == 'addRelation') {
            listPayload.fields.listTable['name'] = 1;
            //do not include aleady selected ids
            if (this.data['selectedValues'] &&
                this.data['selectedValues'].length > 0) {
                listPayload.fields.listTable['query'] = `orgs_id in ['${userCredentials.orgId}'] and _id nin [${this.data['selectedValues'].map((item) => {
                    return `'${item._id}'`;
                })}] and state eq 0`;
                listPayload.fields.paginator['query'] = `orgs_id in ['${userCredentials.orgId}'] and _id nin [${this.data['selectedValues'].map((item) => {
                    return `'${item._id}'`;
                })}] and state eq 0`;
            }
            else {
                listPayload.fields.listTable['query'] =
                    `orgs_id in ['${userCredentials.orgId}'] and state eq 0`;
                listPayload.fields.paginator['query'] =
                    `orgs_id in ['${userCredentials.orgId}'] and state eq 0`;
            }
            if (this.data.element &&
                this.data.element.relation &&
                this.data.element.relation.expr &&
                this.data.resourceId) {
                listPayload.fields.listTable['query'] +=
                    ` and ${this.data.element.relation.expr.replace('$resourceId', `['${this.data.resourceId}']`)}`;
                listPayload.fields.paginator['query'] +=
                    ` and ${this.data.element.relation.expr.replace('$resourceId', `['${this.data.resourceId}']`)}`;
            }
        }
        else {
            let idsForQuery = [];
            let existingIds = this.commonService.getNavbarFields();
            let existingNavbarFields = this.commonService.getNavbarPolicy();
            console.log('existing ids to be pushed in navbar array', existingIds, existingNavbarFields);
            // for (let ids in existingIds) {
            //   idsForQuery.push(existingIds[ids]);
            // }
            if (this.data &&
                this.data.presentIds &&
                this.data.presentIds.length > 0) {
                idsForQuery = this.data.presentIds;
            }
            else {
                for (let id in existingNavbarFields['body']) {
                    idsForQuery.push(existingNavbarFields['body'][id]['_id']);
                }
            }
            let url = this.router.url;
            const match = url.match(/\/([^\/?#]+)/);
            if (match && match[1]) {
                let view = match[1];
                let navbarComponents = ADD_SIDEBAR_PER_VIEW[view];
                let magicNavExistingFieldsQuery = navbarComponents[2];
                listPayload.fields.listTable['name'] = 1;
                listPayload.fields.listTable['key'] = 1;
                listPayload.fields.listTable['fType'] = 1;
                listPayload.fields.listTable['typeId'] = 1;
                listPayload.fields.listTable['relation.source'] = 1;
                listPayload.fields.listTable['relation.dbType'] = 1;
                listPayload.collection = 'fields';
                listPayload.fields.listTable['query'] = `dbConfig.source eq '${this.data['collection']}' and fType in [${this.data.queryfType
                    ? this.data.queryfType
                    : magicNavExistingFieldsQuery}] and state eq 0 and key ne 'navbars'`;
                listPayload.fields.paginator['query'] = `dbConfig.source eq '${this.data['collection']}' and fType in [${this.data.queryfType
                    ? this.data.queryfType
                    : magicNavExistingFieldsQuery},19] and state eq 0 and key ne 'navbars'`;
                //send typeId query
                if (this.data['queryTypeId'] != undefined) {
                    if (this.data['queryTypeId'] != '00000000') {
                        listPayload.fields.listTable['query'] +=
                            ` and typeId in ['${this.data['queryTypeId']}','00000000'] `;
                        listPayload.fields.paginator['query'] +=
                            ` and typeId in ['${this.data['queryTypeId']}', '00000000'] `;
                    }
                    else {
                        listPayload.fields.listTable['query'] +=
                            ` and typeId in ['00000000'] `;
                        listPayload.fields.paginator['query'] +=
                            ` and typeId in ['00000000'] `;
                    }
                }
                if (idsForQuery.length > 0) {
                    listPayload.fields.listTable['query'] += `and _id nin [${idsForQuery
                        .map((id) => `'${id}'`)
                        .join(', ')}] `;
                    listPayload.fields.paginator['query'] += `and _id nin [${idsForQuery
                        .map((id) => `'${id}'`)
                        .join(', ')}] `;
                }
            }
            // `dbConfig.source eq '${this.collection}' and type in [${this.magicNavExistingFieldsQuery}]`
        }
        if (this.data && this.data.readSource != undefined) {
            listPayload.fields.listTable['query'] +=
                ` and read.getSource in [${this.data.readSource},2]`;
            listPayload.fields.paginator['query'] +=
                ` and read.getSource in [${this.data.readSource},2]`;
        }
        if (this.searchText && this.searchText.length > 0) {
            if (!this.data['isFieldList']) {
                listPayload.fields.listTable['search'] =
                    `name regex '${this.searchText}'`;
            }
            else {
                listPayload.fields.listTable['search'] =
                    `name regex '${this.searchText}'`;
            }
            listPayload.fields.paginator.search = listPayload.fields.listTable.search;
        }
        this.isLoading = true;
        if (this.data['useImport']) {
            listPayload.fields.paginator = 1;
            listPayload.fields.listTable['sort'] = 'installStatus sort -1';
            this.backendService.readResourceType(listPayload).subscribe((result) => {
                console.log('!! response from read');
                if (result.result.data.listTable == null ||
                    result.result.data.listTable == undefined) {
                    this.dataSource = [];
                }
                else {
                    let tableData = result.result.data.listTable;
                    tableData.forEach((element) => {
                        if (element._id == this.singleSelectedID) {
                            element['check'] = true;
                        }
                        else {
                            element['check'] = false;
                        }
                    });
                    // this.dataSource = [];
                    this.dataSource = tableData;
                }
                // this.filterElement.fValue = 'sad';
                this.page_element = {
                    fValue: result.result.data.paginator,
                    itemPerPage: this.itemsPerpage,
                    pageNumber: this.activepage,
                    page_type: 'modal',
                };
                // this.element.fValue = result.result.data.listTable.length;
                this.isLoading = false;
            }, (error) => {
                //!commenting this as even if search fails it was closing the dialog
                console.log('!! error from read ', error);
                // this.dialogRef.close();
                if (error.status == 401) {
                    this.dialogRef.close();
                }
                this.dataSource = [];
                this.isLoading = false;
            });
        }
        else {
            this.backendService.readv4(listPayload).subscribe((result) => {
                console.log('!! response from read');
                if (result.result.data.listTable == null ||
                    result.result.data.listTable == undefined) {
                    this.dataSource = [];
                }
                else {
                    let tableData = result.result.data.listTable;
                    tableData.forEach((element) => {
                        if (!Array.isArray(this.singleSelectedID)) {
                            if (element._id == this.singleSelectedID) {
                                element['check'] = true;
                            }
                            else {
                                element['check'] = false;
                            }
                        }
                        else {
                            if (this.singleSelectedID.includes(element._id)) {
                                element['check'] = true;
                            }
                            else {
                                element['check'] = false;
                            }
                        }
                    });
                    // this.dataSource = [];
                    this.dataSource = tableData;
                }
                // this.filterElement.fValue = 'sad';
                this.page_element = {
                    fValue: result.result.data.paginator,
                    itemPerPage: this.itemsPerpage,
                    pageNumber: this.activepage,
                    page_type: 'modal',
                };
                // this.element.fValue = result.result.data.listTable.length;
                this.isLoading = false;
            }, (error) => {
                //!commenting this as even if search fails it was closing the dialog
                console.log('!! error from read ', error);
                // this.dialogRef.close();
                this.dataSource = [];
                this.isLoading = false;
            });
        }
    }
    importResourceType(uniqueCode, addBtn, version) {
        const userCredentials = this.commonService.getUserCredentials();
        const importApiPayload = {
            orgs_id: userCredentials.orgId,
            users_id: userCredentials.userId,
            roles_id: userCredentials.roleId,
            source: this.data['collection'] == 'workflows'
                ? 'workflows'
                : this.typeCollection,
            unique_id: uniqueCode,
            version: version,
        };
        this.isApiCalled = true;
        this.backendService.importResourceType(importApiPayload).subscribe((result) => {
            // let apiResponse = returnAPIStatus(result.data);
            // if (apiResponse.success) {
            this.snackBar.openFromComponent(ToasterComponent, showAPIStatus([{ isSuccess: true }], result.body.message, 'Import'));
            // } else {
            this.isApiCalled = false;
            this.singleSelectedID = result.body.data[0]._id;
            if (this.data['collection'] == 'workflows') {
                const qParams = this.activatedRoute.snapshot.queryParams;
                addBtn['cta'] = {
                    click: {
                        type: 1,
                        detail: {
                            url: 'addResource',
                            view: 'detail',
                            data: {
                                params: {
                                    // resourceType: this.singleSelectedID,
                                    resourceId: result.body.data[0]._id,
                                    collection: qParams['collection'],
                                    collectionId: qParams['collectionId'],
                                    tabId: qParams['tabId'],
                                },
                            },
                        },
                    },
                };
                this.commonService.callCta(addBtn);
                this.dialogRef.close();
            }
            else {
                this.actionAfterAddBtnClicked(addBtn);
            }
            // }
        }, (err) => {
            this.isApiCalled = false;
            this.snackBar.openFromComponent(ToasterComponent, showAPIStatus([], err.error.message, 'Import'));
        });
    }
    onChecked(element) {
        //different expected behaviours for relational modal, existing modal and others
        if (!this.isRelationalModal && !this.isAddExistingModal) {
            if (element['check']) {
                this.singleSelected = false;
                this.singleSelectedID = '';
                element['check'] = false;
                this.singleSelectedElement = null;
            }
            else {
                this.singleSelected = true;
                this.singleSelectedID = element._id;
                element['check'] = true;
                this.singleSelectedElement = element;
            }
            this.commonService.setselectElementForAddResource(this.singleSelectedElement != null
                ? {
                    // key: this.singleSelectedElement.key,
                    _id: this.singleSelectedElement._id,
                    name: this.singleSelectedElement.name,
                    uniquecode: this.singleSelectedElement.uniqueCode,
                }
                : null);
        }
        else if (this.isAddExistingModal) {
            // console.log('SINGLE SELECTED ELEMENT', this.singleSelectedElement);
            if (this.singleSelectedID == '') {
                this.singleSelectedID = [];
            }
            if (this.singleSelectedElement == undefined) {
                this.singleSelectedElement = [];
            }
            if (element['check']) {
                const index = this.singleSelectedID.indexOf(element._id);
                if (index > -1) {
                    // only splice array when item is found
                    this.singleSelectedID.splice(index, 1); // 2nd parameter means remove one item only
                }
                this.singleSelectedElement = this.singleSelectedElement.filter((obj) => obj._id !== element._id);
                element['check'] = false;
                //write a condition here
                this.maxElementsSelected = false;
                // this.singleSelectedElement = null;
            }
            else {
                //defaultCols in table is 5
                if (this.data['availableSpace'] != undefined) {
                    let maxSelectable = this.data['availableSpace'];
                    if (this.data['gridType'] == 'table') {
                        maxSelectable = Math.floor(this.data['availableSpace'] / 5);
                    }
                    let currentLength = this.singleSelectedElement.length + 1;
                    console.log('THIS IS THE NOW', maxSelectable, currentLength, this.singleSelectedElement);
                    if (currentLength <= maxSelectable) {
                        this.singleSelectedID.push(element._id);
                        element['check'] = true;
                        this.singleSelectedElement.push(element);
                        console.log('TABLE CHECKED');
                        if (currentLength == maxSelectable) {
                            this.maxElementsSelected = true;
                            if (this.data['gridType'] == 'table') {
                                this.snackBar.openFromComponent(ToasterComponent, showAPIStatus([], 'Table is full'));
                            }
                            else if (this.data['gridType'] == 'form' ||
                                this.data['gridType'] == 'container') {
                                this.snackBar.openFromComponent(ToasterComponent, showAPIStatus([], `Cannot add more than ${maxSelectable} at a time`));
                            }
                        }
                    }
                    else {
                        // element['check'] = false;
                        this.maxElementsSelected = true;
                        if (this.data['gridType'] == 'table') {
                            this.snackBar.openFromComponent(ToasterComponent, showAPIStatus([], 'Table is full'));
                        }
                        else if (this.data['gridType'] == 'form' ||
                            this.data['gridType'] == 'container') {
                            this.snackBar.openFromComponent(ToasterComponent, showAPIStatus([], `Cannot add more than ${maxSelectable} at a time`));
                        }
                        console.log('TABLE FULL');
                    }
                }
                else {
                    this.singleSelectedID.push(element._id);
                    element['check'] = true;
                    this.singleSelectedElement.push(element);
                }
            }
            this.chipElement.fValue = this.singleSelectedElement.length;
            this.chipElement = { ...this.chipElement };
        }
        else {
            console.log('This is single selected', this.singleSelectedID);
            if (this.singleSelectedID == '') {
                this.singleSelectedID = [];
            }
            if (element['check']) {
                const index = this.singleSelectedID.indexOf(element._id);
                if (index > -1) {
                    // only splice array when item is found
                    this.singleSelectedID.splice(index, 1); // 2nd parameter means remove one item only
                }
                element['check'] = false;
            }
            else {
                this.singleSelectedID.push(element._id);
                element['check'] = true;
            }
        }
    }
    addBtnClicked(addBtn) {
        console.log('addBtnClicked', addBtn, this.data);
        if (this.data.openInModal && this.singleSelectedElement) {
            this.openDetail({});
            return;
        }
        else if (this.singleSelectedElement?.installStatus == 0) {
            this.importResourceType(this.singleSelectedElement.uniqueCode, addBtn, this.singleSelectedElement?.version);
            return;
        }
        this.actionAfterAddBtnClicked(addBtn);
    }
    actionAfterAddBtnClicked(addBtn) {
        const qParams = this.activatedRoute.snapshot.queryParams;
        if (this.singleSelectedID.length > 0) {
            if (!this.isRelationalModal) {
                if (!this.data['isFieldList'] && this.data['type'] != 'addRelation') {
                    addBtn['cta'] = {
                        click: {
                            type: 1,
                            detail: {
                                url: 'addResource',
                                view: 'detail',
                                data: {
                                    params: {
                                        resourceType: this.singleSelectedID,
                                        resourceId: 'addResource',
                                        collection: qParams['collection'],
                                        collectionId: qParams['collectionId'],
                                        tabId: qParams['tabId'],
                                    },
                                },
                            },
                        },
                    };
                }
                else if (this.data['isFieldList'] &&
                    this.data['type'] != 'addRelation') {
                    addBtn['cta'] = {
                        click: {
                            type: 0,
                            detail: {
                                url: 'addExistingField',
                                data: this.singleSelectedElement,
                                gridKey: this.data['gridKey'],
                                layout: this.data['layout'],
                            },
                        },
                    };
                }
                if (this.searchBar && this.searchBar.cleanUpSubscription)
                    this.searchBar.cleanUpSubscription(); // Unsubscribing all events in searchbar before calling
                if (addBtn.cta['click'].detail?.data?.params?.collection) {
                    addBtn.cta['click'].detail.data.params.collection = {
                        _id: qParams['collectionId'],
                        key: qParams['collection'],
                    };
                }
                this.commonService.callCta(addBtn);
                this.dialogRef.close();
            }
            else {
                this.dialogRef.close(this.singleSelectedID);
            }
        }
        else {
            this.snackBar.openFromComponent(ToasterComponent, {
                duration: 5000,
                horizontalPosition: 'start',
                verticalPosition: 'bottom',
                data: {
                    isError: true,
                    title: 'Error',
                    message: 'Please select one resource',
                },
            });
        }
    }
    close() {
        this.dialogRef.close();
    }
    ngOnDestroy() {
        this.groupByPaginationSubscription &&
            this.groupByPaginationSubscription.unsubscribe();
        this.getSearchTextSubscription &&
            this.getSearchTextSubscription.unsubscribe();
    }
};
__decorate([
    ViewChild('searchBar')
], AddRecourceModalComponent.prototype, "searchBar", void 0);
AddRecourceModalComponent = __decorate([
    Component({
        selector: 'app-add-resource-modal',
        templateUrl: './add-resource-modal.component.html',
        styleUrls: ['./add-resource-modal.component.scss'],
    }),
    __param(6, Inject(MAT_DIALOG_DATA))
], AddRecourceModalComponent);
export { AddRecourceModalComponent };
//# sourceMappingURL=add-resource-modal.component.js.map