import { __decorate, __param } from "tslib";
import { Component, Inject, } from '@angular/core';
import { MAT_DIALOG_DATA } from '@angular/material/dialog';
import { isNotPresent } from 'src/app/utilities/helpers';
let RelatedModalComponent = class RelatedModalComponent {
    // elementData: any = {};
    constructor(cdr, elementData, dialogRef, commonService, backendService, activatedRoute) {
        this.cdr = cdr;
        this.elementData = elementData;
        this.dialogRef = dialogRef;
        this.commonService = commonService;
        this.backendService = backendService;
        this.activatedRoute = activatedRoute;
        this.pageNumber = 0;
        this.entityArrays = [];
        this.showDropdown = false;
        this.currentTitle = 'Related Field';
        this.currentSelectedId = 0;
        this.selectCount = 0;
        this.isLoading = false;
        this.showSubModal = false;
        this.query = [];
        this.breadcrumb = [
            { name: 'Related Field', key: 'Related Field' },
        ];
        this.labels = [
        // { id: 1, label: 'Option 1', key: 'Option1', type: 10, selected: false },
        // { id: 2, label: 'Option 2', key: 'Option2', type: 3, selected: false },
        // { id: 3, label: 'Option 3', key: 'Option3', type: 7, selected: false },
        // { id: 4, label: 'Option 4', key: 'Option4', type: 4, selected: false },
        // { id: 5, label: 'Option 5', key: 'Option5', type: 2, selected: false },
        // { id: 6, label: 'Option 6', key: 'Option6', type: 8, selected: false },
        // { id: 7, label: 'Option 7', key: 'Option7', type: 5, selected: false },
        // { id: 8, label: 'Option 8', key: 'Option8', type: 7, selected: false },
        // { id: 9, label: 'Option 9', key: 'Option9', type: 1, selected: false },
        // { id: 10,label: 'Device Type Name',key: 'Option10',type: 1,selected: false},
        ];
        this.subLabels = [
            { id: 1, name: 'Option 3.1', key: 'Option3.1', fType: 10, selected: false },
            { id: 2, name: 'Option 3.2', key: 'Option3.2', fType: 3, selected: false },
            { id: 3, name: 'Option 3.3', key: 'Option3.3', fType: 7, selected: false },
            { id: 4, name: 'Option 3.4', key: 'Option3.4', fType: 4, selected: false },
            { id: 5, name: 'Option 3.5', key: 'Option3.5', fType: 2, selected: false },
            { id: 6, name: 'Option 3.6', key: 'Option3.6', fType: 8, selected: false },
        ];
    }
    ngOnInit() {
        this.activatedRouteSubscription = this.activatedRoute.queryParams.subscribe((params) => {
            if (params['collection'] != undefined) {
                this.collection = params['collection'];
            }
        });
        let id = this.elementData.buttonId;
        this.butId = id;
        //Adding this logic for data table
        if (this.elementData?.m2mTableType != null) {
            this.m2mTableType = this.elementData.m2mTableType;
        }
        //setting modal title
        this.currentTitle =
            this.butId == '6'
                ? 'One to Many Field'
                : this.butId == '7'
                    ? 'Many to One Field'
                    : this.butId == '8'
                        ? 'Many to Many Field'
                        : this.butId == '9'
                            ? 'Related Field'
                            : 'Related Field';
        if (id == '6') {
            this.query = `relation.source eq '${this.collection}' and fType eq 7`;
        }
        if (id == '7') {
            this.query =
                "dbConfig.source eq 'navbars' and fType eq 12 and state eq 0";
        }
        if (id == '8') {
            this.query =
                "dbConfig.source eq 'navbars' and fType eq 12 and state eq 0";
            if (this.m2mTableType == 0) {
                this.query += ' and recordType eq 1';
            }
        }
        if (id == '9') {
            this.query = `dbConfig.source eq '${this.collection}' and fType in [7]`;
        }
        console.log('related modal opened, button id:', id, 'qurey', this.query);
        this.getExistingFields();
    }
    ngOnDestroy() {
        if (this.activatedRouteSubscription)
            this.activatedRouteSubscription.unsubscribe();
    }
    ngAfterViewInit() { }
    getExistingFields(source = 'devices') {
        //! OLD INPUT
        const userCredentials = this.commonService.getUserCredentials();
        const data = {
            orgs_id: userCredentials.orgId,
            // departments_id: '00000001',
            users_id: userCredentials.userId,
            roles_id: userCredentials.roleId,
            fields: {
                listTable: {
                    _id: 1,
                    name: 1,
                    key: 1,
                    fType: 1,
                    'dbConfig.dbType': 1,
                    'relation.source': 1,
                    'dbConfig.source': 1,
                    query: this.query,
                    // [['fieldListTable', 'skip', 0]],
                },
                query: '',
            },
            collection: 'fields',
        };
        this.isLoading = true;
        // this.existingFieldList = [];
        this.backendService.readv4(data).subscribe((result) => {
            if (result.result.data.listTable &&
                result.result.data.listTable.length > 0)
                result.result.data.listTable.forEach((field) => {
                    let existingField = {
                    // ...field,
                    // icon: TYPE_ENUM[field.fType as number] || 'string',
                    // action: 'existingField',
                    // field_id: field['_id'],
                    // selected: false
                    // key: field['_id'],
                    // help: VALUE_TYPE_ENUM[field.valueType as number],
                    };
                    // existingField['_id'] = field['_id'];
                    // existingField['name'] = field.name;
                    // existingField['key'] = field.key;
                    // existingField['type'] = field.type;
                    // existingField['dbConfig.source'] = field.dbConfig?.source;
                    // existingField['relation.source'] = field.relation?.source;
                    existingField = field;
                    existingField['dbConfig.source'] = {
                        key: field['dbConfig.source'].key,
                        label: field['dbConfig.source'].name,
                    };
                    let updatedExistingField = { ...existingField, selected: false };
                    // this.existingFieldList.push(existingField);
                    this.labels.push(updatedExistingField);
                });
            this.filteredLabels = this.labels;
            this.isLoading = false;
        }, (err) => {
            this.isLoading = false;
        });
    }
    applyFilter(filterValue) {
        filterValue = filterValue.trim(); // Remove whitespace
        filterValue = filterValue.toLowerCase(); // Convert to lowercase
        this.filteredLabels = this.labels.filter((item) => item.name.toLowerCase().includes(filterValue));
    }
    selectModel(id) {
        if (this.currentSelectedElement == id) {
            this.currentSelectedElement = null;
        }
        else {
            this.currentSelectedElement = id;
        }
        this.selectCount++;
        let index = this.filteredLabels.findIndex((label) => label._id == id);
        if (this.selectCount > 1) {
            this.filteredLabels[this.currentSelectedId].selected = false;
            this.selectCount--;
        }
        this.filteredLabels[index].selected = true;
        this.currentSelectedId = index;
    }
    dropDown() {
        this.showDropdown = !this.showDropdown;
    }
    showSubModel(label, key, relation, dbConfig, oneLabel) {
        console.log('$showSubModel ', relation);
        this.currentTitle = label;
        this.showSubModal = true;
        this.breadcrumb.push({ name: label, key: key });
        this.entityArrays.push({ model: this.filteredLabels, key: key });
        // this.filteredLabels = [...this.subLabels]; // update data here
        this.labels = [];
        this.filteredLabels = [];
        if (this.butId == '9') {
            this.query = [];
            // this.query.push(['fieldListTable', 'skip', 0]);
            this.query = `dbConfig.source eq '${relation.key}'`;
        }
        this.getExistingFields(relation.key);
    }
    goBack() {
        this.showSubModal = false;
        this.showDropdown = false;
        // console.log(this.entityArrays.find(model =>model.key == this.breadcrumb[this.breadcrumb.length-1].key),'milaaaaaaaa',)
        if (this.breadcrumb.length >= 2) {
            let updatedArray = this.entityArrays.find((models) => models.key == this.breadcrumb[this.breadcrumb.length - 1].key);
            if (updatedArray) {
                this.filteredLabels = [...updatedArray.model];
                this.labels = [...updatedArray.model];
                console.log('found');
            }
            else {
                this.filteredLabels = []; // or any default value
                // console.log(this.breadcrumb[this.breadcrumb.length - 1].key,'asdwadd');
                console.log('not found');
            }
            this.breadcrumb.pop();
            this.entityArrays.pop();
            this.currentTitle = this.breadcrumb[this.breadcrumb.length - 1].name;
        }
        else {
            this.close();
        }
    }
    breadcrumbNavigation(breadcrumbKey) {
        let updatedArray = this.entityArrays.find((models) => models.key == breadcrumbKey);
        if (updatedArray) {
            this.filteredLabels = [...updatedArray.model];
            this.labels = [...updatedArray.model];
        }
        else {
            this.filteredLabels = []; // or any default value
        }
        //find index of matching key in breadcrumb
        const index = this.breadcrumb.findIndex((obj) => obj.key === breadcrumbKey);
        if (index != 0) {
            this.showSubModal = false;
            this.showDropdown = false;
        }
        this.breadcrumb = this.breadcrumb.slice(0, index);
        this.entityArrays = this.entityArrays.slice(0, index - 1);
        // this.breadcrumb.pop();
        // this.entityArrays.pop();
        this.currentTitle = this.breadcrumb[index - 1].name;
    }
    onNoClick() {
        this.dialogRef.close();
    }
    action() {
        this.dialogRef.close({
            object: this.filteredLabels[this.currentSelectedId],
            breadcrumb: this.breadcrumb,
            buttonId: this.butId,
            m2mTableType: this.m2mTableType,
        }); //pass data here
    }
    close() {
        console.log('close called..');
        this.dialogRef.close();
    }
    callCta(item) {
        if (item['cta'] && item?.cta['click']) {
            this.commonService.callCta(item);
        }
        if (!isNotPresent(item.cta)) {
            this.commonService.callCta(item);
        }
    }
    trackById(index, item) {
        // Assuming each item has a unique fieldviews_id or key
        return item._id;
    }
};
RelatedModalComponent = __decorate([
    Component({
        selector: 'app-related-modal',
        templateUrl: './relatedModal.component.html',
        styleUrls: ['./relatedModal.component.scss'],
    }),
    __param(1, Inject(MAT_DIALOG_DATA))
], RelatedModalComponent);
export { RelatedModalComponent };
//# sourceMappingURL=relatedModal.component.js.map