import { __decorate, __param } from "tslib";
import { Component, Inject, } from '@angular/core';
import { MAT_DIALOG_DATA } from '@angular/material/dialog';
import { isNotPresent, showAPIStatus } from 'src/app/utilities/helpers';
import { ToasterComponent } from '../toaster/toaster.component';
var Mode;
(function (Mode) {
    Mode[Mode["select"] = 1] = "select";
    Mode[Mode["add"] = 2] = "add";
    Mode[Mode["display"] = 3] = "display";
})(Mode || (Mode = {}));
let NavBarModalComponent = class NavBarModalComponent {
    constructor(
    // @Inject(MAT_DIALOG_DATA) public elementData: any,wwe
    dialogRef, commonService, snackBar, backendService, data, activatedRoute) {
        this.dialogRef = dialogRef;
        this.commonService = commonService;
        this.snackBar = snackBar;
        this.backendService = backendService;
        this.data = data;
        this.activatedRoute = activatedRoute;
        this.elementData = {};
        this.isLoading = false;
        this.keyFieldChanged = false;
        this.isDropdownLoaded = true;
        this.labelField = {
            name: 'Name',
            edit: {
                isEditable: true,
            },
            fValue: '',
            placeholder: 'Enter Label',
        };
        this.keyField = {
            name: 'Key',
            edit: {
                isEditable: true,
            },
            fValue: '',
            placeholder: 'Enter key',
        };
        this.dataBaseField = {
            name: 'Database Type',
            edit: {
                isEditable: false,
            },
            fValue: 'application',
            valueOptions: [
                {
                    key: 'application',
                    label: 'Application',
                },
                {
                    label: 'Time Series',
                    key: 'timeSeries',
                },
            ],
        };
        this.collectionTypeField = {
            name: 'Type',
            edit: {
                isEditable: true,
            },
            fValue: 'no',
            valueOptions: [
                {
                    key: 'no',
                    label: 'No',
                },
                {
                    key: 'yes',
                    label: 'Yes',
                },
            ],
        };
        this.foreignKeyField = {
            name: 'Foreign Key',
            edit: {
                isEditable: false,
            },
            fValue: '_id',
            valueOptions: [
                {
                    key: '_id',
                    label: '_id',
                },
            ],
        };
        // editMode: boolean = false;
        this.transformedKey = '';
        this.query = [];
        this.inputLabel = '';
        this.existingFieldClicked = false;
        this.currentMode = 1;
        this.currentSelected = 0;
        this.selectCount = 0;
        this.selectedType = 'no';
        this.selectedForeignKey = '_id';
        this.selectedDatabase = 'application';
        this.labels = [];
        this.filteredLabels = this.labels;
    }
    ngOnInit() {
        // console.log("DATAAAAA",this.data);
        // if(this.data.dropId=='newFields'){
        //   this.currentMode=2;
        //   console.log("KUCH TOH AAYA",this.data.dropId,this.currentMode)
        // }
        this.activatedRouteSubscription = this.activatedRoute.queryParams.subscribe((params) => {
            if (params['collection'] != undefined) {
                this.collection = params['collection'];
            }
        });
        let id = this.elementData.buttonId;
        let idsForQuery = [];
        let existingIds = this.commonService.getNavbarFields();
        let existingNavbarFields = this.commonService.getNavbarPolicy();
        for (let id in existingNavbarFields['body']) {
            idsForQuery.push(existingNavbarFields['body'][id]['_id']);
        }
        // for (let ids in existingIds) {
        //   idsForQuery.push(existingIds[ids]);
        // }
        this.query = `dbConfig.source eq 'navbars' and fType in [12] and state eq 0 `;
        // if (idsForQuery.length > 0) {
        //   this.query += `and _id nin [${idsForQuery
        //     .map((id) => `'${id}'`)
        //     .join(', ')}] `;
        // }
        if (this.currentMode == 3) {
            this.isLoading = true;
            this.getExistingFields();
        }
    }
    ngOnDestroy() {
        if (this.activatedRouteSubscription)
            this.activatedRouteSubscription.unsubscribe();
    }
    next() {
        this.currentMode = 2;
    }
    ngAfterViewInit() { }
    getExistingFields(source = 'devices') {
        //! OLD INPUT
        this.isLoading = true;
        const userCredentials = this.commonService.getUserCredentials();
        const data = {
            orgs_id: userCredentials.orgId,
            // departments_id: '00000001',
            users_id: userCredentials.userId,
            roles_id: userCredentials.roleId,
            fields: {
                listTable: {
                    name: 1,
                    key: 1,
                    fType: 1,
                    'dbConfig.dbType': 1,
                    'dbConfig.primaryKey': 1,
                    'dbConfig.collectionType': 1,
                    // 'relation.source': 1,
                    // 'dbConfig.source': 1,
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
            console.log('this is new result');
            if (result.result.data.listTable &&
                result.result.data.listTable.length > 0)
                this.labels = [];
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
                let updatedExistingField = { ...existingField, selected: false };
                // this.existingFieldList.push(existingField);
                this.labels.push(updatedExistingField);
            });
            // this.filteredLabels=[]
            this.filteredLabels = this.labels;
            this.isLoading = false;
        }, (err) => {
            this.isLoading = false;
            console.log('getExistingFields error: ');
        });
    }
    applyFilter(filterValue) {
        filterValue = filterValue.trim(); // Remove whitespace
        filterValue = filterValue.toLowerCase(); // Convert to lowercase
        this.filteredLabels = this.labels.filter((item) => item.name.toLowerCase().includes(filterValue));
    }
    backButtonClicked(event) {
        // if(this.currentMode!=1){
        //   this.currentMode--
        // }
        if (this.existingFieldClicked) {
            if (this.currentMode == 2) {
                this.currentMode = 3;
                this.labelField.fValue = '';
                this.keyField.fValue = '';
                this.transformedKey = '';
                this.inputLabel = '';
                this.selectedDatabase = '';
                this.selectedForeignKey = '';
            }
            else if (this.currentMode == 3) {
                this.currentMode = 1;
                this.dataBaseField.edit.isEditable = true;
                this.collectionTypeField.edit.isEditable = true;
                this.foreignKeyField.edit.isEditable = true;
                this.filteredLabels = [];
            }
        }
        else {
            if ((this.currentMode = 2)) {
                this.currentMode = 1;
                this.collectionTypeField.fValue = 'no';
                this.foreignKeyField.fValue = '_id';
                this.dataBaseField.fValue = 'application';
            }
        }
    }
    valueChanged(event, key) {
        if (key == 'key') {
            this.keyFieldChanged = true;
            this.transformedKey = event.target.value;
        }
        else if (key == 'label') {
            if (this.keyFieldChanged == false) {
                this.keyField.fValue = this.labelField.fValue
                    .toLowerCase()
                    .replace(/[^a-z]/g, '');
                this.transformedKey = this.keyField.fValue;
            }
            this.inputLabel = event.target.value;
        }
    }
    newModel() {
        this.currentMode = 2;
        this.existingFieldClicked = false;
        this.collectionTypeField.fValue = 'no';
        this.foreignKeyField.fValue = '_id';
        this.dataBaseField.fValue = 'application';
    }
    displayModel() {
        //! now it is disabled so commented.
        this.currentMode = 3;
        this.existingFieldClicked = true;
        if (!this.filteredLabels || this.filteredLabels.length == 0) {
            this.isDropdownLoaded = false;
        }
        if (this.currentMode == 3) {
            this.getExistingFields();
        }
        // this.currentMode = 2;
    }
    selectModel(id) {
        this.selectCount++;
        if (this.selectCount > 1) {
            // this.labels[this.currentSelected].selected = false;
            this.filteredLabels[this.currentSelected].selected = false;
            this.selectCount--;
        }
        // this.labels[id].selected = true;
        this.filteredLabels[id].selected = true;
        this.currentSelected = id;
        // this.transformedKey = this.labels[id].key;
        this.transformedKey = this.filteredLabels[id].key;
        // this.inputLabel = this.labels[id].name;
        this.inputLabel = this.filteredLabels[id].name;
        this.selectedDatabase =
            // this.labels[id]['dbConfig.dbType'] == 0 ? 'application' : 'timeSeries';
            this.filteredLabels[id]['dbConfig.dbType'] == 0 ||
                this.filteredLabels[id]['dbConfig.dbType'] == 'application'
                ? 'application'
                : 'timeSeries';
        // this.labels[id]['dbConfig.dbType'] = this.selectedDatabase;
        this.filteredLabels[id]['dbConfig.dbType'] = this.selectedDatabase;
        // this.selectedForeignKey = this.labels[id]['dbConfig.primaryKey'];
        this.selectedForeignKey = this.filteredLabels[id]['dbConfig.primaryKey'];
        // this.labels[id]['dbConfig.primaryKey'] = this.selectedForeignKey;
        this.filteredLabels[id]['dbConfig.primaryKey'] = this.selectedForeignKey;
        // this.keyField.fValue=this.labels[id].key;
        this.dataBaseField.fValue = this.selectedDatabase;
        this.foreignKeyField.fValue = this.selectedForeignKey;
        // this.labelField.fValue=this.labels[id].name
        this.collectionTypeField.fValue =
            // this.labels[id]['dbConfig.collectionType'] == false ? 'no' : 'yes';
            this.filteredLabels[id]['dbConfig.collectionType'] == false
                ? 'no'
                : 'yes';
        if (this.existingFieldClicked) {
            this.dataBaseField.edit.isEditable = false;
            this.collectionTypeField.edit.isEditable = false;
            this.foreignKeyField.edit.isEditable = false;
        }
    }
    transformLabel() {
        // const regex = /^[a-zA-Z]+(\s[a-zA-Z]*)?$/;
        // if (regex.test(this.inputLabel)) {
        //   let parts = this.inputLabel.toLowerCase().split(' ');
        //   if (parts.length > 1 && parts[1]) {
        //     parts[1] = parts[1].endsWith('s') ? parts[1] : parts[1] + 's';
        //   }
        //   this.transformedKey = parts.join('_');
        // } else {
        //   this.transformedKey = '';
        // }
    }
    onOptionSelected(event, dropdown) {
        const value = event.value;
        console.log('OPTION SELECTED ', value, dropdown);
        switch (dropdown) {
            case 'type':
                this.selectedType = value;
                break;
            case 'database':
                this.selectedDatabase = value;
                break;
            case 'foreignKey':
                this.selectedForeignKey = value;
                break;
            default:
                break;
        }
    }
    onNoClick() {
        this.dialogRef.close();
    }
    action() {
        let isError = false;
        if (this.currentMode == 2 &&
            this.inputLabel != '' &&
            this.transformedKey != '' &&
            this.selectedDatabase == 'timeSeries') {
            let newModelData = {
                name: this.inputLabel,
                key: this.transformedKey,
                type: this.selectedType,
                databaseType: this.selectedDatabase,
                foreignKey: this.selectedForeignKey,
            };
            if (isNotPresent(newModelData) && newModelData.name.length < 2) {
                this.throwError('Invalid Name Format');
                isError = true;
                return;
            }
            else if (!/^[a-zA-Z]+$/.test(newModelData.key) ||
                newModelData.key.length < 2) {
                this.throwError('Invalid key Format');
                isError = true;
                return;
            }
            else {
                this.dialogRef.close(newModelData);
            }
        }
        else if (this.currentMode == 2 &&
            this.inputLabel != '' &&
            this.transformedKey != '' &&
            this.selectedDatabase == 'application') {
            let newModelData = {
                name: this.inputLabel,
                key: this.transformedKey,
                type: this.selectedType,
                databaseType: this.selectedDatabase,
                foreignKey: this.selectedForeignKey,
            };
            if (isNotPresent(newModelData) && newModelData.name.length < 2) {
                isError = true;
                this.throwError('Invalid Name Format');
            }
            else if (!/^[a-zA-Z]+$/.test(newModelData.key) ||
                newModelData.key.length < 2) {
                this.throwError('Invalid Key Format');
                isError = true;
            }
            else {
                if (this.existingFieldClicked) {
                    let newerData = {
                        name: this.inputLabel,
                        key: this.transformedKey,
                        isExisting: true,
                        // source: this.labels[this.currentSelected].key,
                        source: this.filteredLabels[this.currentSelected].key,
                    };
                    this.dialogRef.close(newerData);
                }
                else if (!this.existingFieldClicked) {
                    this.dialogRef.close(newModelData);
                }
            }
        }
        else if (this.transformedKey == '' || this.inputLabel == '') {
            if (this.transformedKey == '' && this.inputLabel == '') {
                isError = true;
                this.throwError('Name and Key is required');
            }
            else if (this.transformedKey == '') {
                isError = true;
                this.throwError('Key is required');
            }
            else {
                this.throwError('Name is required');
                isError = true;
            }
        }
        if (this.currentMode == 3 && !isError) {
            let newData = {
                // databaseType: this.labels[this.currentSelected]['dbConfig.dbType'],
                // foreignKey: this.labels[this.currentSelected]['dbConfig.primaryKey'],
                // key: this.labels[this.currentSelected]['key'],
                // name: this.labels[this.currentSelected]['name'],
                // type: this.labels[this.currentSelected]['dbConfig.collectionType'],
                databaseType: this.filteredLabels[this.currentSelected]['dbConfig.dbType'],
                foreignKey: this.filteredLabels[this.currentSelected]['dbConfig.primaryKey'],
                key: this.filteredLabels[this.currentSelected]['key'],
                name: this.filteredLabels[this.currentSelected]['name'],
                type: this.filteredLabels[this.currentSelected]['dbConfig.collectionType'],
            };
            this.currentMode = 2;
            this.transformedKey = '';
            this.inputLabel = '';
            // this.dialogRef.close(newData); //pass data here
        }
    }
    close() {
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
    throwError(message) {
        this.snackBar.openFromComponent(ToasterComponent, showAPIStatus([], message));
    }
    trackById(index, item) {
        // Assuming each item has a unique fieldviews_id or key
        return item.id;
    }
};
NavBarModalComponent = __decorate([
    Component({
        selector: 'app-nav-bar-modal',
        templateUrl: './navBarModal.component.html',
        styleUrls: ['./navBarModal.component.scss'],
    }),
    __param(4, Inject(MAT_DIALOG_DATA))
], NavBarModalComponent);
export { NavBarModalComponent };
//# sourceMappingURL=navBarModal.component.js.map