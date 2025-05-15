import { __decorate, __param } from "tslib";
import { Component, Inject, HostListener, } from '@angular/core';
import { MAT_DIALOG_DATA } from '@angular/material/dialog';
// import {
//   DisplayGrid,
//   GridType,
//   CompactType,
//   GridsterConfig,
// } from 'angular-gridster2';
// import { BackendService } from 'src/app/core/commonServices/backend.service';
// import { CommonService } from 'src/app/core/commonServices/common.service';
import { TYPE_ENUM_ICON, } from 'src/app/utilities/constants/constants';
import { showAPIStatus } from 'src/app/utilities/helpers';
// import {
//   CdkDragDrop,
//   CdkDropList,
//   CdkDragPreview,
//   CdkDrag,
//   CdkDragHandle,
//   moveItemInArray,
// } from '@angular/cdk/drag-drop';
import { ToasterComponent } from '../toaster/toaster.component';
// enum Mode {
//   select = 1,
//   add = 2,
//   display = 3,
// }
let NewFieldModalComponent = class NewFieldModalComponent {
    constructor(
    // @Inject(MAT_DIALOG_DATA) public elementData: any,wwe
    dialogRef, 
    // private commonService: CommonService,
    snackBar, data) {
        this.dialogRef = dialogRef;
        this.snackBar = snackBar;
        this.data = data;
        this.elementData = {};
        this.isLoading = false;
        this.title = 'Create New Field';
        this.labelField = {
            name: 'Name',
            edit: { isEditable: true },
            fValue: '',
            placeholder: 'Enter Label',
        };
        this.keyField = {
            name: 'Key',
            edit: { isEditable: true },
            fValue: '',
            placeholder: 'Enter key',
        };
        this.closePolicyUC = {
            edit: { isEditable: false },
            name: '',
            '1240': {
                theme: {
                    color: '#6C757D',
                    '--button-background-color': '#EAF1F8',
                    '--button-hover-color': '#DEE2E6',
                    '--button-click-color': '#CED4DA',
                    '--button-disabled-color': '#636363',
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
                edit: { isEditable: false },
                stroke: false,
                elementType: 11,
            },
        };
        this.formHeaderContentField = {
            name: 'Header Content',
            edit: { isEditable: true },
            fValue: [0],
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
        };
        this.o2mHeader = {
            name: 'Header Content',
            edit: { isEditable: true },
            fValue: [0],
            valueOptions: [
                {
                    key: 5,
                    label: 'Remove',
                },
            ],
            isMultiSelect: true,
            placeHolder: 'Choose form header',
        };
        this.m2mTypeHeader = {
            name: 'Choose a table type',
            edit: { isEditable: true },
            fValue: '',
            valueOptions: [
                {
                    key: 0,
                    label: 'Data Table',
                },
                {
                    key: 1,
                    label: 'Normal M2M',
                },
            ],
            isMultiSelect: false,
            placeHolder: 'Choose Table Type',
        };
        this.m2mHeader = {
            name: 'Header Content',
            edit: { isEditable: false },
            fValue: [0],
            valueOptions: [
                {
                    key: 4,
                    label: 'Assign',
                },
                {
                    key: 5,
                    label: 'Unassign',
                },
            ],
            isMultiSelect: true,
            placeHolder: 'Choose form header',
        };
        this.aooHeader = {
            name: 'Header Content',
            edit: { isEditable: true },
            fValue: [0],
            valueOptions: [
                {
                    key: 7,
                    label: 'Edit',
                },
                {
                    key: 8,
                    label: 'Save',
                },
                {
                    key: 11,
                    label: 'Fetch',
                },
                {
                    key: 9,
                    label: 'Add',
                },
                // {
                //   key: 4,
                //   label: 'Add',
                // },
                // {
                //   key: 5,
                //   label: 'Remove',
                // },
                {
                    key: 10,
                    label: 'Remove',
                },
            ],
            isMultiSelect: true,
            placeHolder: 'Choose form header',
        };
        this.formFetchSource = {
            name: 'Source For Fetch',
            edit: { isEditable: false },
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
        };
        this.tableFetchSource = {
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
        };
        this.tablePartialEdit = {
            name: 'Partial Edit',
            edit: { isEditable: true },
            fValue: false,
            visibility: 2,
            placeHolder: '',
        };
        this.formPartialEdit = {
            name: 'Partial Edit',
            edit: { isEditable: false },
            fValue: false,
            visibility: 2,
            placeHolder: '',
        };
        this.sendToDevice = {
            name: 'Send To Device',
            edit: { isEditable: false },
            fValue: false,
            visibility: 2,
            placeHolder: '',
        };
        this.fieldFetchSource = {
            name: 'Read Source',
            edit: { isEditable: true },
            valueOptions: [
                {
                    key: 1,
                    label: 'Hardware',
                },
                {
                    key: 2,
                    label: 'Both',
                },
            ],
            fValue: undefined,
            placeHolder: 'Choose read source',
        };
        this.dataTypeField = {
            name: 'Data Type',
            edit: { isEditable: true },
            fValue: '',
            placeHolder: 'Choose a Data Type',
        };
        this.selectValueOptions = [
            {
                key: '0',
                label: 'Boolean',
            },
            {
                key: '1',
                label: 'Integer',
            },
            {
                key: '2',
                label: 'Float',
            },
            {
                key: '3',
                label: 'String',
            },
        ];
        this.multiSelectValueOptions = [
            {
                key: '4',
                label: 'Array of String',
            },
            {
                key: '7',
                label: 'Array of Integer',
            },
            {
                key: '8',
                label: 'Array of Float',
            },
        ];
        this.headerContentField = {
            name: 'Data Type',
            edit: { isEditable: true },
            fValue: '',
            placeholder: 'Choose a Data Type',
            valueOptions: [
                {
                    key: '0',
                    label: 'Boolean',
                },
                {
                    key: '1',
                    label: 'Integer',
                },
            ],
        };
        this.buttonId = '';
        this.componentType = '';
        this.saveOrNext = false;
        this.keyFieldChanged = false;
        this.transformedKey = '';
        this.isHardwareForm = false;
        // private activatedRoute: ActivatedRoute,
    }
    ngOnInit() {
        this.buttonId = this.data?.id;
        this.componentType = this.data?.componentType;
        this.isHardwareForm = this.data?.isHardwareForm;
        if ((this.buttonId == '5' && this.componentType != 'components') ||
            this.buttonId == '16' ||
            this.buttonId == '6' ||
            this.buttonId == '7' ||
            this.buttonId == '8' ||
            this.buttonId == '9') {
            this.saveOrNext = true;
        }
        if (this.buttonId === '5' && this.componentType != 'components') {
            this.dataTypeField['valueOptions'] = this.selectValueOptions;
        }
        else if (this.buttonId == '16' && this.componentType != 'components') {
            this.dataTypeField['valueOptions'] = this.multiSelectValueOptions;
        }
        if (this.componentType === 'newFields' && !this.isHardwareForm) {
            this.fieldFetchSource['valueOptions'] = [{ key: 0, label: 'Software' }];
        }
        setTimeout(() => { }, 0);
    }
    ngAfterViewInit() {
        console.log('elementData.buttonId', this.data?.item?.data?.[0].fType, structuredClone(this.data));
        if (this.data &&
            this.data.item &&
            this.data.item.data &&
            this.data.item.data[0]) {
            this.title = TYPE_ENUM_ICON[this.data.item.data[0].fType];
            // this.title = this.title.charAt(0).toUpperCase() + this.title.slice(1).toLowerCase();
            if (this.title)
                this.title = this.title
                    ?.replace(/\bfield\b/gi, '') // Remove 'field' regardless of case
                    .split(' ') // Split the string into words
                    .filter(Boolean) // Remove empty entries after the replacement
                    .map((word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase()) // Capitalize the first letter of each word
                    .join(' ');
        }
        if (this.buttonId == '5' && this.componentType == 'components') {
            this.title = 'Table';
        }
        if (this.buttonId == '6' && this.componentType == 'o2mm2m') {
            this.title = 'One To Many Table';
        }
        if (this.buttonId == '8' && this.componentType == 'o2mm2m') {
            this.title = 'Many To Many Table';
        }
        if (this.buttonId == '1' && this.componentType == 'tab') {
            this.title = 'Tab';
        }
    }
    onDialogClick(event) {
        this.action();
    }
    valueChanged(event, key) {
        // console.log('valueChanged', event, key);
        if (key == 'key') {
            event.target.value = event.target.value.replace(/\s/g, '');
        }
        if (key == 'key') {
            this.keyFieldChanged = true;
        }
        else if (key == 'label') {
            if (this.keyFieldChanged == false) {
                this.keyField.fValue = this.labelField.fValue
                    .toLowerCase()
                    .replace(/[^a-z]/g, '');
            }
        }
    }
    onOptionSelected(event, dropdown) {
        const value = event.value;
        if (dropdown == 'formHeader') {
            if (event.value && event.value.includes(2)) {
                this.formFetchSource.edit.isEditable = true;
            }
            else {
                this.formFetchSource.edit.isEditable = false;
            }
            if (event.value && event.value.includes(1)) {
                this.formPartialEdit.edit.isEditable = true;
            }
            else {
                this.formPartialEdit.edit.isEditable = false;
            }
        }
        if (dropdown == 'fieldFetch') {
            this.sendToDevice.edit.isEditable = true;
        }
        if (dropdown == 'tableHeader') {
            if (event.value && event.value == '1') {
                this.m2mHeader.edit.isEditable = true;
            }
            else {
                this.m2mHeader.edit.isEditable = false;
            }
        }
    }
    onNoClick() {
        this.dialogRef.close();
    }
    action() {
        let data = [];
        let fieldItem = this.data.item.data[0];
        let isError = false;
        console.log('save of new-field-modal', fieldItem);
        if (this.labelField?.fValue?.length > 0 &&
            this.keyField?.fValue?.length > 0) {
            this.data.item.data[0]['name'] = this.labelField.fValue;
            this.data.item.data[0]['key'] = this.keyField.fValue.replace(/\s/g, '');
            console.log('$data ', this.data);
            if ((this.buttonId === '5' || this.buttonId === '16') &&
                this.componentType != 'components') {
                if (this.dataTypeField?.fValue != null &&
                    this.dataTypeField.fValue !== '') {
                    this.data.item.data[0]['valueType'] = parseInt(this.dataTypeField.fValue, 10);
                    if (this.componentType == 'newFields') {
                        if (this.fieldFetchSource.fValue == undefined) {
                            this.snackBar.openFromComponent(ToasterComponent, showAPIStatus([], 'Please select Read source', 'mail'));
                            return;
                        }
                        else {
                            let fValue = this.fieldFetchSource.fValue;
                            this.data.item.data[0]['read'] = {
                                getSource: fValue,
                            };
                            this.data.item.data[0]['updt'] = {
                                sendToDevice: this.sendToDevice.fValue,
                            };
                        }
                    }
                    this.dialogRef.close(this.data);
                    return;
                }
                else {
                    this.snackBar.openFromComponent(ToasterComponent, showAPIStatus([], 'Invalid Data Type', 'mail'));
                    return;
                }
            }
            if (this.buttonId === '0' && this.componentType == 'components') {
                if (this.formHeaderContentField.fValue == '' ||
                    this.formHeaderContentField.fValue == undefined) {
                    let fValue = this.formHeaderContentField.fValue;
                    if (Object.keys(fValue).length == 0) {
                        this.snackBar.openFromComponent(ToasterComponent, showAPIStatus([], 'Please select header content', 'mail'));
                        return;
                    }
                }
                else {
                    //if fetch is selected ensure fetch source is selected
                    let fValue = this.formHeaderContentField.fValue;
                    this.data.item.data[1]['formType'] = fValue;
                    this.data.item.data[1]['partialEdit'] = this.formPartialEdit.fValue;
                    if (fValue.includes(2)) {
                        if (this.formFetchSource.fValue == undefined) {
                            this.snackBar.openFromComponent(ToasterComponent, showAPIStatus([], 'Please select fetch source', 'mail'));
                            return;
                        }
                        else {
                            this.data.item.data[1]['readSource'] =
                                this.formFetchSource.fValue;
                        }
                    }
                }
            }
            if (this.buttonId == '5' && this.componentType == 'components') {
                this.data.item.data[0]['headerContents'] = this.aooHeader.fValue;
                this.data.item.data[0]['headerContents'].push(0, 2);
                this.data.item.data[0]['partialEdit'] = this.tablePartialEdit.fValue;
                if (this.tableFetchSource.fValue == undefined) {
                    this.snackBar.openFromComponent(ToasterComponent, showAPIStatus([], 'Please select fetch source', 'mail'));
                    return;
                }
                else {
                    this.data.item.data[0]['readSource'] = this.tableFetchSource.fValue;
                }
                console.log('Dropping aoo field', this.data);
            }
            if ((this.buttonId == '6' && this.o2mHeader.fValue != null) ||
                (this.buttonId == '8' && this.m2mHeader.fValue != null))
                if (this.buttonId == '6' && this.componentType == 'o2mm2m') {
                    console.log('Dropping o2m field');
                    this.data.item.data[0]['headerContents'] = this.o2mHeader.fValue;
                    this.data.item.data[0]['headerContents'].push(0, 2); //+ [0,2]
                }
                else if (this.buttonId == '8' && this.componentType == 'o2mm2m') {
                    this.data.item.data[0]['headerContents'] = this.m2mHeader.fValue;
                    this.data.item.data[0]['headerContents'].push(0); //+ [0]
                    console.log('Dropping o2m field', this.m2mHeader.fValue, this.data, this.m2mTypeHeader.fValue);
                    if (this.m2mTypeHeader.fValue == 1) {
                        this.data.item.data[0]['headerContents'].push(2);
                        this.data.item.data[0]['m2mTableType'] = 1;
                    }
                    else if (this.m2mTypeHeader.fValue == 0) {
                        this.data.item.data[0]['headerContents'].push(1);
                        this.data.item.data[0]['m2mTableType'] = 0;
                    }
                }
            if (this.componentType == 'newFields') {
                if (this.fieldFetchSource.fValue == undefined) {
                    this.snackBar.openFromComponent(ToasterComponent, showAPIStatus([], 'Please select Read source', 'mail'));
                    return;
                }
                else {
                    let fValue = this.fieldFetchSource.fValue;
                    this.data.item.data[0]['read'] = {
                        getSource: fValue,
                    };
                    this.data.item.data[0]['updt'] = {
                        sendToDevice: this.sendToDevice.fValue,
                    };
                }
            }
            this.dialogRef.close(this.data);
        }
        else {
            this.snackBar.openFromComponent(ToasterComponent, showAPIStatus([], 'Invalid Label or Key', 'mail'));
        }
    }
    close() {
        console.log('close called..');
        this.dialogRef.close();
    }
    throwError(message) {
        this.snackBar.openFromComponent(ToasterComponent, showAPIStatus([], message));
    }
    trackById(index, item) {
        // Assuming each item has a unique fieldviews_id or key
        return item.id;
    }
};
__decorate([
    HostListener('window:keyup.Enter', ['$event'])
], NewFieldModalComponent.prototype, "onDialogClick", null);
NewFieldModalComponent = __decorate([
    Component({
        selector: 'app-new-field-modal',
        templateUrl: './new-field-modal.component.html',
        styleUrls: ['./new-field-modal.component.scss'],
    }),
    __param(2, Inject(MAT_DIALOG_DATA))
], NewFieldModalComponent);
export { NewFieldModalComponent };
//# sourceMappingURL=new-field-modal.component.js.map