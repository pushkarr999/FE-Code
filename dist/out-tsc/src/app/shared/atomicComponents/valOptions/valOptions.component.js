import { __decorate, __param } from "tslib";
import { Component, Inject, ViewChild, } from '@angular/core';
import { MAT_DIALOG_DATA } from '@angular/material/dialog';
import { REV_VALUETYPE_ENUM, } from 'src/app/utilities/constants/constants';
import { arraysAreDifferent, isNotPresent, showAPIStatus, } from 'src/app/utilities/helpers';
import { moveItemInArray } from '@angular/cdk/drag-drop';
import { ToasterComponent } from '../toaster/toaster.component';
let ValOptionsComponent = class ValOptionsComponent {
    constructor(snackBar, router, socketService, backendService, elementData, dialogRef, commonService) {
        this.snackBar = snackBar;
        this.router = router;
        this.socketService = socketService;
        this.backendService = backendService;
        this.elementData = elementData;
        this.dialogRef = dialogRef;
        this.commonService = commonService;
        this.labels = [];
        // tempLabels: { id: number; label: string; key: string; edit: boolean }[] = [];
        this.devMode = false;
        this.isLoading = true;
        this.inputBar = false;
        this.label = '';
        this.labelEdit = '';
        this.keyEdit = '';
        this.editMode = false;
        this.editCount = 0;
        this.currentEditLabel = [];
        this.isInvalidInput = false;
        this.invalidLabel = false;
        this.invalidEditLabel = false;
        this.invalidEditKey = false;
        this.magicModeEnabled = false;
        // keyTextboxClick: boolean = false;
        this.isDeveloperMode = false;
        this.changesStore = [];
        this.invalidDevLabel = false;
        this.invalidDevKey = false;
        this.noOfColumns = 30;
        this.fixedRowHeight = 16;
        this.headerFooterRowHeight = 40;
        this.inputValue = this.elementData.theme;
        this.currentInputValue = structuredClone(this.inputValue);
        this.title = this.elementData.key;
        this.buttonLabel = this.elementData.buttonLabel;
        this.buttonIcon = this.elementData.buttonIcon;
        this.labelTextboxElement = {
            key: 'label',
            name: 'Label',
            valRepresentation: 11,
            placeholder: 'Enter Label',
            fValue: '',
            edit: { isEditable: true },
            visibility: 3,
        };
        this.keyTextboxElement = {
            key: 'key',
            name: 'Key',
            valRepresentation: 11,
            placeholder: 'Enter Key',
            fValue: '',
            edit: { isEditable: true },
            visibility: 3,
            small: true,
        };
        this.bodyPolicy = this.elementData.modalPolicy;
        this.headerPolicy = {
            layout: {
                x: 0,
                y: 0,
                rows: 20,
                cols: 20,
            },
            theme: {
                color: 'red',
            },
            visible: {
                isVisible: true,
                condition: {
                    dependentField: [],
                    expr: '',
                },
            },
            valRepresentation: 28,
            fIcon: 'edit theme',
            name: this.title,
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
        };
        this.footerPolicy = {
            layout: {
                x: 0,
                y: 4,
                rows: 2,
                cols: 1,
            },
            theme: this.elementData.buttonStyle,
            // theme: {
            //   'background-color': '#282B2E',
            //   color: 'red',
            //   'margin-right': '1rem',
            // },
            visible: {
                isVisible: true,
                condition: {
                    dependentField: [],
                    expr: '',
                },
            },
            valRepresentation: 2,
            fIcon: this.buttonIcon,
            name: this.buttonLabel,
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
            edit: { isEditable: false },
            key: 'reportsSidebarLink',
            _id: '00000302',
            fieldviews_id: '00001302',
            stroke: false,
        };
    }
    // @HostListener('window:keydown.enter', ['$event'])
    // onEnter() {
    //   this.addValOption()
    // }
    getViewMap(_id) {
        return;
    }
    // readonly dialogRef = inject(MatDialogRef<PopupComponent>);
    // readonly data = inject<DialogData>(MAT_DIALOG_DATA);
    onNoClick() {
        this.dialogRef.close();
    }
    ngOnInit() {
        console.log('elementdata', this.elementData);
        if (this.router.url.includes('magic=true') &&
            this.commonService.getMagicModeAccess() == true) {
            this.magicModeEnabled = true;
        }
        else {
            this.magicModeEnabled = false;
        }
        const exisitingLabels = [];
        //store the value type in the variable for later use
        if (this.elementData != undefined &&
            this.elementData.valueType != undefined) {
            this.valueType = this.elementData.valueType;
        }
        if (this.elementData != undefined &&
            this.elementData.valOptions != undefined) {
            for (let valOpt = 0; valOpt < this.elementData?.valOptions.length; valOpt++) {
                if (Object.keys(this.elementData.valOptions[valOpt]).length != 0) {
                    exisitingLabels.push({
                        id: valOpt + 1, // Assign a count-numbered id starting from 1
                        label: this.elementData.valOptions[valOpt].label, // Keep the existing label
                        key: this.elementData.valOptions[valOpt].key, // Keep the existing key
                        edit: false, // Add the edit property with value false
                        isKeyError: false,
                        isLabelError: false,
                    });
                }
            }
        }
        this.labels = exisitingLabels ? exisitingLabels : [];
        //for boolean valtype, if no valueOptions present(in case of new dropped field), inserting true and false value options
        if (this.valueType == REV_VALUETYPE_ENUM['BOOLEAN'] &&
            (this.labels.length == 0 ||
                this.labels == null ||
                this.labels == undefined)) {
            this.labels.push({
                id: 1,
                label: 'True',
                key: true,
                edit: false,
                isKeyError: false,
                isLabelError: false,
            });
            this.labels.push({
                id: 2,
                label: 'False',
                key: false,
                edit: false,
                isKeyError: false,
                isLabelError: false,
            });
        }
        // //storing a copy of labels to check and save changes
        // this.tempLabels = JSON.parse(JSON.stringify(this.labels)); // Deep copy of the original array
        //calculating max key value
        this.maxKeyValue = this.calculateMaxKeys();
        setTimeout(() => this.scrollToBottom(), 0);
        console.log('element data in pop up component', exisitingLabels, this.labels);
        //setting visibility for devMode button
        let developerMode = this.commonService.getDeveloperMode();
        let developerAccess = this.commonService.getDeveloperAccess();
        if (developerMode == true && developerAccess == false) {
            developerMode = false;
            this.commonService.setDeveloperModeSubscription(developerMode);
        }
    }
    ngAfterViewInit() {
        setTimeout(() => {
            this.headerPolicy = structuredClone(this.headerPolicy);
            this.bodyPolicy = structuredClone(this.bodyPolicy);
            this.footerPolicy = structuredClone(this.footerPolicy);
        }, 20);
    }
    action() {
        if (!this.devMode) {
            // saving for normal mode
            //saving when save button is presed and edit mode is on and key and label has changed(depracated probably)
            if (this.editMode &&
                this.editCount > 0 &&
                (this.currentEditLabel.key != this.keyEdit ||
                    this.currentEditLabel.label != this.labelEdit)) {
                console.log('changes present without pressing the tickmark button, editing');
                this.addLabel(this.currentEditLabel);
            }
            if (!this.invalidEditKey && !this.invalidEditLabel) {
                this.currentEditLabel.edit = false;
                this.editMode = false;
                this.editCount = 0;
            }
            //saving if already typed in input box and pressed save button
            let duplicateFlag = this.checkDuplicates(this.label);
            if (this?.label != null &&
                this.label.length > 0 &&
                duplicateFlag == null) {
                // autogenerate keys based on valuetype
                let autogeneratedKey;
                if (this.valueType == REV_VALUETYPE_ENUM['INTEGER'] ||
                    this.valueType == REV_VALUETYPE_ENUM['ARRAY_OF_INTEGER']) {
                    autogeneratedKey = +this.maxKeyValue + 1;
                }
                else if (this.valueType == REV_VALUETYPE_ENUM['FLOAT'] ||
                    this.valueType == REV_VALUETYPE_ENUM['ARRAY_OF_FLOAT']) {
                    autogeneratedKey = (+this.maxKeyValue + 1).toFixed(1);
                }
                else if (this.valueType == REV_VALUETYPE_ENUM['STRING'] ||
                    this.valueType == REV_VALUETYPE_ENUM['ARRAY_OF_STRING']) {
                    autogeneratedKey = this.label.replace(/\s/g, '').toLowerCase();
                }
                const newLabel = {
                    id: this.labels.length + 1,
                    label: this.label,
                    key: autogeneratedKey,
                    edit: false,
                    isKeyError: false,
                    isLabelError: false,
                };
                this.labels.push(newLabel);
                this.label = '';
            }
            else if (duplicateFlag == 'key') {
                this.showToaster('Duplicate Key', 'This name is already exists as a Key in an option, Try giving the option a different name.');
                return;
            }
            else if (duplicateFlag == 'label') {
                this.showToaster('Duplicate Label', 'This name is already exists as a Label in an option, Try giving the option a different name.');
                return;
            }
        }
        else if (this.devMode) {
            // saving and validations for dev mode
            //if entered label and key in create field and not pressed enter or pressed tick mark button , pressed save button:
            if (this.labelTextboxElement.fValue.length > 0 &&
                String(this.keyTextboxElement.fValue).length > 0) {
                this.invalidDevLabel = false;
                this.invalidDevKey = false;
                let checkingDuplicateLabel = this.checkDuplicates(this.labelTextboxElement.fValue);
                let checkingDuplicateKey = this.checkDuplicates(this.keyTextboxElement.fValue);
                //checking for duplicate labels and keys when adding
                if (checkingDuplicateKey || checkingDuplicateLabel) {
                    if (checkingDuplicateLabel == 'label') {
                        this.invalidDevLabel = true;
                        this.showToaster('Duplicate Label', 'This name is already exists as a Label in an option, Try giving the option a different name.');
                    }
                    else if (checkingDuplicateLabel == 'key') {
                        this.invalidDevLabel = true;
                        this.showToaster('Duplicate Label', 'This name is already exists as a Key in an option, Try giving the option a different name.');
                    }
                    if (checkingDuplicateKey == 'label') {
                        this.invalidDevKey = true;
                        this.showToaster('Duplicate Key', 'This key is already exists as a Label in an option, Try giving the option a different key.');
                    }
                    else if (checkingDuplicateKey == 'key') {
                        this.invalidDevKey = true;
                        this.showToaster('Duplicate Key', 'This key is already exists as a Key in an option, Try giving the option a different key.');
                    }
                    return;
                }
                else if (this.valueType == REV_VALUETYPE_ENUM['BOOLEAN'] &&
                    !this.checkBoolean(String(this.keyTextboxElement.fValue))) {
                    //check keys if they contain either true, false
                    this.invalidDevKey = true;
                    this.showToaster('Invalid Key', 'Please Enter Boolean values only ');
                    return;
                }
                else if ((this.valueType == REV_VALUETYPE_ENUM['INTEGER'] ||
                    this.valueType == REV_VALUETYPE_ENUM['ARRAY_OF_INTEGER']) &&
                    !this.checkNumber(String(this.keyTextboxElement.fValue))) {
                    //check if label is integer
                    this.invalidDevKey = true;
                    this.showToaster('Invalid Key', 'Please Enter Integer values only ');
                    return;
                }
                else if ((this.valueType == REV_VALUETYPE_ENUM['FLOAT'] ||
                    this.valueType == REV_VALUETYPE_ENUM['ARRAY_OF_FLOAT']) &&
                    !this.checkFloat(String(this.keyTextboxElement.fValue))) {
                    //check if label is float
                    this.invalidDevKey = true;
                    this.showToaster('Invalid Key', 'Please Enter Float values only ');
                }
                else {
                    //all conditions satisfied
                    const newValOption = {
                        id: this.labels.length + 1,
                        label: this.labelTextboxElement.fValue,
                        key: this.keyTextboxElement.fValue,
                        edit: false,
                        isKeyError: false,
                        isLabelError: false,
                    };
                    this.labels.push(newValOption);
                    this.labelTextboxElement.fValue = '';
                    this.keyTextboxElement.fValue = '';
                    // const activeElement = document.activeElement as HTMLElement;
                    // if (activeElement) {
                    //   activeElement.blur();
                    // }
                    // setTimeout(() => this.scrollToBottom(), 0);
                }
            }
            // Step 1: Create a temporary copy of tempLabels to test changes without modifying the original array
            const tempLabelsCopy = [...this.labels];
            // Reset all .isError flags in tempLabels
            tempLabelsCopy.forEach((item) => {
                item.isKeyError = false;
                item.isLabelError = false;
            });
            const allErrors = []; // Collect errors for this save attempt
            // Step 2: Process each change
            for (const change of this.changesStore) {
                const tempItem = tempLabelsCopy.find((item) => item.id === change.id);
                if (tempItem) {
                    const itemErrors = []; // Collect errors for this specific item
                    // Check if the new label introduces a duplicate (excluding itself)
                    if (change.newLabel &&
                        tempLabelsCopy.some((item) => item.label === change.newLabel && item.id !== tempItem.id)) {
                        itemErrors.push(`Duplicate label "${change.newLabel}" detected for item with ID ${tempItem.id}.`);
                        tempItem.isLabelError = true; // Mark the item as having an error
                    }
                    // Check if the new key introduces a duplicate (excluding itself)
                    if (change.newKey &&
                        tempLabelsCopy.some((item) => item.key == change.newKey && item.id !== tempItem.id)) {
                        itemErrors.push(`Duplicate key "${change.newKey}" detected for item with ID ${tempItem.id}.`);
                        tempItem.isKeyError = true; // Mark the item as having an error
                    }
                    //validations for valuetype
                    if (change.newKey &&
                        (this.valueType == REV_VALUETYPE_ENUM['INTEGER'] ||
                            this.valueType == REV_VALUETYPE_ENUM['ARRAY_OF_INTEGER']) &&
                        !this.checkNumber(String(change.newKey))) {
                        itemErrors.push(`Invalid key "${change.newKey}" detected for item with ID ${tempItem.id}. Only integer values are allowed.`);
                        tempItem.isKeyError = true; // Mark the item as having an error
                    }
                    if (change.newKey &&
                        (this.valueType == REV_VALUETYPE_ENUM['FLOAT'] ||
                            this.valueType == REV_VALUETYPE_ENUM['ARRAY_OF_FLOAT']) &&
                        !this.checkFloat(String(change.newKey))) {
                        itemErrors.push(`Invalid label "${change.newKey}" detected for item with ID ${tempItem.id}. Only float values are allowed.`);
                        tempItem.isKeyError = true; // Mark the item as having an error
                    }
                    // Collect all errors for this item
                    allErrors.push(...itemErrors);
                }
            }
            // Step 3: Display errors and abort save if any errors were found
            if (allErrors.length > 0) {
                let keyError = false;
                let labelError = false;
                // Set the errors back to the original tempLabels
                this.labels.forEach((item) => {
                    const copyItem = tempLabelsCopy.find((copy) => copy.id === item.id);
                    if (copyItem) {
                        // item.isError = copyItem.isError; // Update the isError flag
                        if (copyItem.isKeyError) {
                            item.isKeyError = copyItem.isKeyError;
                            keyError = true;
                        }
                        if (copyItem.isLabelError) {
                            item.isLabelError = copyItem.isLabelError;
                            labelError = true;
                        }
                    }
                });
                // let errorMessage = keyError && labelError ? 'Duplicate Keys and Labels present': keyError && !labelError ? 'Duplicate Keys present': !keyError && labelError? 'Duplicate labels present':''
                let errorTitle = 'Error';
                this.showToaster(errorTitle, allErrors[0]);
                return; // Stop processing further changes for this save attempt
            }
            // Step 4: Apply changes if no errors
            for (const change of this.changesStore) {
                const tempItem = this.labels.find((item) => item.id === change.id);
                if (tempItem) {
                    if (change.newLabel) {
                        tempItem.label = change.newLabel;
                    }
                    if (change.newKey) {
                        tempItem.key = change.newKey;
                    }
                }
            }
            // Step 5: Clear the changes store
            this.changesStore = [];
            console.log('Changes saved to Labels:', this.labels);
        }
        //convert keys according to valueType
        if (this.valueType == REV_VALUETYPE_ENUM['INTEGER'] ||
            this.valueType == REV_VALUETYPE_ENUM['ARRAY_OF_INTEGER']) {
            //code to update the keys of lables array to be converted to numbers
            this.labels.forEach((item, index) => {
                if (this.checkNumber(String(item.key))) {
                    this.labels[index].key = Number(item.key);
                }
            });
        }
        else if (this.valueType == REV_VALUETYPE_ENUM['FLOAT'] ||
            this.valueType == REV_VALUETYPE_ENUM['ARRAY_OF_FLOAT']) {
            //code to update the keys of lables array to be converted to float point values
            this.labels.forEach((item, index) => {
                if (this.checkFloat(String(item.key))) {
                    this.labels[index].key = parseFloat(item.key);
                }
            });
        }
        else if (this.valueType == REV_VALUETYPE_ENUM['BOOLEAN']) {
            //code to update the keys of lables array to be converted to boolean values
            // this.labels.forEach((item, index) => {
            //   if(item.key === 'true' || item.key === 'false'){
            //     this.labels[index].key = item.key === 'true';
            //   }
            // });
        }
        //After all processing, saving changes,setting and updating labels
        if (this.labels.length > 0) {
            // this.commonService.setCodeUpdate(this.labels);
            if (!this.invalidEditKey && !this.invalidEditLabel)
                if (this.elementData.apiData && this.elementData.apiData != undefined) {
                    const userCredentials = this.commonService.getUserCredentials();
                    let newValOpts = this.transformData(this.labels);
                    let newKey = this.elementData.apiData.fieldKey;
                    if (newKey.includes('magicModal')) {
                        newKey = newKey.slice(10);
                    }
                    let id = this.commonService.getResourceID();
                    console.log('elementData ', this.elementData, this.elementData.apiData._id, id);
                    if (this.elementData.apiData.fieldKey.includes('magicModal')) {
                        id = this.commonService.getMagicModalData().resourceId;
                    }
                    let newData = [
                        {
                            [newKey]: newValOpts,
                            // _id: id || this.elementData.apiData._id,
                            _id: this.magicModeEnabled && !this.elementData.inMagicModal
                                ? this.elementData.apiData._id
                                : id,
                        },
                    ];
                    let data = {
                        orgs_id: userCredentials.orgId,
                        // departments_id: '00000001',
                        users_id: userCredentials.userId,
                        roles_id: userCredentials.roleId,
                        data: newData,
                        collection: this.elementData.apiData.collectionKey,
                        action: 1,
                    };
                    let valOpts;
                    if (this.magicModeEnabled) {
                        valOpts = this.extractKeyValue(this.elementData.valOptions);
                    }
                    else {
                        valOpts = this.elementData.valOptions;
                    }
                    let arraysDIff = arraysAreDifferent(newValOpts, valOpts);
                    console.log('Logging the labels for valoptions', this.labels, this.elementData, data, newValOpts, arraysDIff, valOpts);
                    if (this.elementData.viewmapId != null) {
                        data = {
                            ...data,
                            viewMapId: parseInt(this.elementData?.viewmapId ? this.elementData?.viewmapId : '')
                                .toString()
                                .padStart(8, '0'),
                        };
                    }
                    if (arraysDIff) {
                        this.backendService.updateAPI(data).subscribe((response) => {
                            this.commonService.setCodeUpdate(this.labels);
                            this.socketService.emitData((newData = {
                                [this.elementData.apiData.fieldKey]: newValOpts,
                                _id: this.elementData.apiData._id,
                            }));
                            if (!this.magicModeEnabled) {
                                this.commonService.mergeNewValueIntoGlobalForm(this.elementData.apiData.fieldKey, newValOpts);
                            }
                            this.snackBar.openFromComponent(ToasterComponent, showAPIStatus(response.data, response.message, 'update'));
                            this.dialogRef.close({
                                labels: this.labels,
                                action: this.elementData.action,
                            });
                        }, (error) => {
                            this.isLoading = false;
                            this.snackBar.openFromComponent(ToasterComponent, showAPIStatus([], error.error.message, 'Update'));
                        });
                    }
                    else {
                        this.dialogRef.close({
                            labels: this.labels,
                            action: this.elementData.action,
                        });
                    }
                }
                else {
                    //Handling for create field logic
                    this.commonService.setCodeUpdate(this.labels);
                    this.dialogRef.close({
                        labels: this.labels,
                        action: this.elementData.action,
                    });
                }
        }
        else {
            this.isInvalidInput = this.label.trim() === '' && this.labels.length == 0;
            console.log('Modal cant be empty!!');
            this.showToaster('Empty Label', 'You need to enter a label in the field or else it cannot be added in the selection.');
        }
        console.log('>>>>>>>>', this.bodyPolicy);
    }
    extractKeyValue(data) {
        return data.map(({ label, key }) => ({ label, key }));
    }
    transformData(inputArray) {
        return inputArray.map(({ label, key }) => ({ label, key }));
    }
    addLabel(label) {
        if (label != null) {
            const newLabel = {
                id: this.labels.length + 1,
                label: this.label,
                key: this.label,
            };
            const index = this.labels.findIndex((e) => e.id === label.id);
            console.log('hello' + this.labels[index].label);
            let excludingSelf = this.labels.filter((item) => item.key !== label.key);
            if (excludingSelf.some((item) => {
                const labelString = item.label != null ? String(item.label) : '';
                return (labelString.toLowerCase() === String(this.labelEdit).toLowerCase());
            }) ||
                excludingSelf.some((item) => {
                    const keyString = item.key != null ? String(item.key) : '';
                    return (keyString.toLowerCase() === String(this.labelEdit).toLowerCase());
                })) {
                this.invalidEditLabel = true;
                this.invalidEditKey = false;
                console.log('duplcate edit label, editlabel flag: ', this.invalidEditLabel);
                this.showToaster('Name already exists', 'This name is already used by a option. Try giving the option a different name.');
            }
            else if (excludingSelf.some((item) => {
                const keyString = item.key != null ? String(item.key) : '';
                return keyString.toLowerCase() === String(this.keyEdit).toLowerCase();
            }) ||
                excludingSelf.some((item) => {
                    const labelString = item.label != null ? String(item.label) : '';
                    console.log('labelString', labelString);
                    return (labelString.toLowerCase() === String(this.keyEdit).toLowerCase());
                })) {
                console.log('duplicate edit key');
                this.invalidEditKey = true;
                this.invalidEditLabel = false;
                this.showToaster('Key already exists', 'This key is already used by a option. Try giving the option a different key.');
            }
            else if (this.valueType == REV_VALUETYPE_ENUM['BOOLEAN'] &&
                !this.checkBoolean(String(this.keyEdit))) {
                //check keys if they contain either true, false
                this.invalidEditKey = true;
                this.showToaster('Invalid Key', 'Please Enter Boolean values only ');
            }
            else if ((this.valueType == REV_VALUETYPE_ENUM['INTEGER'] ||
                this.valueType == REV_VALUETYPE_ENUM['ARRAY_OF_INTEGER']) &&
                !this.checkNumber(String(this.keyEdit))) {
                //check if label is integer
                this.invalidEditKey = true;
                this.showToaster('Invalid Key', 'Please Enter Integer values only ');
            }
            else if ((this.valueType == REV_VALUETYPE_ENUM['FLOAT'] ||
                this.valueType == REV_VALUETYPE_ENUM['ARRAY_OF_FLOAT']) &&
                !this.checkFloat(String(this.keyEdit))) {
                //check if label is float
                this.invalidEditKey = true;
                this.showToaster('Invalid Key', 'Please Enter Float values only ');
            }
            else {
                console.log('no duplicates found');
                this.invalidEditLabel = false;
                this.invalidEditKey = false;
                this.labels[index] = {
                    ...label,
                    label: this.labelEdit,
                    key: this.keyEdit,
                    edit: false,
                };
                // edit logic
                console.log(label);
                this.editCount = 0;
                this.editMode = false;
                label.edit = false;
                this.maxKeyValue = this.calculateMaxKeys();
            }
        }
        if (this.label.trim() !== '') {
            // for (const item of this.labels) {
            //   if (item.label == this.label) {
            //     console.log(item.label,this.label)
            //   }
            // }
            console.log('Labels on add Label ', this.labels);
            console.log('Labels in some');
            if (this.labels.some((item) => {
                const labelString = item.label != null ? String(item.label) : '';
                return labelString.toLowerCase() === String(this.label).toLowerCase();
            })) {
                console.log('duplicate inputlabel matching label');
                this.invalidLabel = true;
                this.showToaster('Name already exists', 'This name is already used by a option. Try giving the option a different name.');
            }
            else if (this.labels.some((item) => {
                const keyString = item.key != null ? String(item.key) : '';
                return keyString.toLowerCase() === String(this.label).toLowerCase();
            })) {
                console.log('duplicate inputlabel matching key');
                this.invalidLabel = true;
                this.showToaster('Invalid Input', 'This key is already used by a option. Try giving the option a different key.');
            }
            // else if (this.valueType == 0 && !this.checkBoolean(this.label)) {
            //   //check keys if they contain either true, false
            //   console.log('duplicate inputlabel matching key');
            //   this.invalidLabel = true;
            //   this.showToaster('Invalid Input','Please Enter Boolean values only ')
            // } else if (this.valueType == 1 && !this.checkNumber(this.label)) {
            //   //check if label is integer
            //   this.invalidLabel = true;
            //   this.showToaster('Invalid Input','Please Enter Integer values only ')
            // } else if (this.valueType == 2 && !this.checkFloat(this.label)) {
            //   //check if label is float
            //   this.invalidLabel = true;
            //   this.showToaster('Invalid Input','Please Enter Float values only ')
            // }
            else {
                console.log('no duplicate labels or keys found while adding new label');
                // autogenerate keys based on valuetype
                let autogeneratedKey;
                if (this.valueType == REV_VALUETYPE_ENUM['INTEGER'] ||
                    this.valueType == REV_VALUETYPE_ENUM['ARRAY_OF_INTEGER']) {
                    autogeneratedKey = +this.maxKeyValue + 1;
                }
                else if (this.valueType == REV_VALUETYPE_ENUM['FLOAT'] ||
                    this.valueType == REV_VALUETYPE_ENUM['ARRAY_OF_FLOAT']) {
                    autogeneratedKey = (+this.maxKeyValue + 1).toFixed(1);
                }
                else if (this.valueType == REV_VALUETYPE_ENUM['STRING'] ||
                    this.valueType == REV_VALUETYPE_ENUM['ARRAY_OF_STRING']) {
                    autogeneratedKey = this.label.replace(/\s/g, '').toLowerCase();
                }
                const newLabel = {
                    id: this.labels.length + 1,
                    label: this.label,
                    key: autogeneratedKey,
                    edit: false,
                    isKeyError: false,
                    isLabelError: false,
                };
                this.labels.push(newLabel);
                this.label = ''; // Clear input field after adding label
                this.isInvalidInput = false;
                this.invalidLabel = false;
                this.maxKeyValue = this.calculateMaxKeys();
                setTimeout(() => this.scrollToBottom(), 0);
            }
        }
    }
    deleteLabel(id) {
        this.labels = this.labels.filter((label) => label.id !== id);
        this.maxKeyValue = this.calculateMaxKeys();
    }
    editLabel(label) {
        console.log(this.editCount);
        this.invalidEditKey = false;
        this.invalidEditLabel = false;
        this.label = '';
        this.currentEditLabel = label;
        label.edit = true;
        this.editMode = true;
        this.editCount++;
        if (this.editCount > 1) {
            this.labelEdit = label.label;
            this.keyEdit = label.key;
            for (const item of this.labels) {
                if (item.edit && item.id != label.id) {
                    item.edit = false;
                }
            }
            label.edit = true;
            this.editMode = true;
            --this.editCount;
        }
        if (this.editCount > 1) {
            label.edit = false;
        }
        else {
            this.labelEdit = label.label;
            this.keyEdit = label.key;
            this.maxKeyValue = this.calculateMaxKeys();
        }
    }
    drop(event) {
        moveItemInArray(this.labels, event.previousIndex, event.currentIndex);
    }
    scrollToBottom() {
        try {
            // console.log(this.scrollMe.nativeElement.scrollTop,":top  height: ", this.scrollMe.nativeElement.scrollHeight)
            this.scrollMe.nativeElement.scrollTop =
                this.scrollMe.nativeElement.scrollHeight;
        }
        catch (err) {
            console.error('Error scrolling to bottom:', err);
        }
    }
    clickInput() {
        this.inputBar = true;
        this.currentEditLabel.edit = false;
        this.editMode = false;
        this.editCount = 0;
        console.log('inputboxclicked!');
    }
    close() {
        console.log('close called..');
        this.dialogRef.close();
    }
    cancel(label) {
        if (label == null) {
            this.label = '';
        }
        else {
            label.edit = false;
            this.editMode = false;
        }
    }
    callCta(item) {
        if (item['cta'] && item?.cta['click']) {
            this.commonService.callCta(item);
        }
        if (!isNotPresent(item.cta) && !this.magicModeEnabled) {
            this.commonService.callCta(item);
        }
    }
    //function that returns 'label' if input string is present as label, returns 'key' if input string is present as key, or returns null on no duplicates
    checkDuplicates(input) {
        // Normalize the input to string (case-insensitive)
        const normalizedInput = String(input).toLowerCase();
        for (const item of this.labels) {
            // Normalize label and key to string (case-insensitive)
            const normalizedLabel = String(item.label).toLowerCase();
            const normalizedKey = String(item.key).toLowerCase();
            // Check if the input matches the label or key
            if (normalizedLabel === normalizedInput) {
                return 'label';
            }
            if (normalizedKey === normalizedInput) {
                return 'key';
            }
        }
        return null; // Return null if no match is found
    }
    //fucntion to check if input is true or false and unique
    checkBoolean(inputStr) {
        const inputBool = inputStr.toLowerCase();
        if (inputBool !== 'true' && inputBool !== 'false') {
            return false;
        }
        // Check if the inputBool already exists in the labels array
        for (const label of this.labels) {
            if (label.key === inputBool) {
                return false; // Value already exists, return false
            }
        }
        return true;
    }
    checkNumber(str) {
        const parsed = parseInt(str, 10);
        return !isNaN(parsed) && parsed.toString() === str.trim();
    }
    // checkFloat(str: string) {
    //   const trimmed = str.trim();
    //   const floatRegex = /^[+-]?\d+$/;
    //   return floatRegex.test(trimmed);
    // }
    checkFloat(str) {
        const trimmed = str.trim();
        // Regex to match only floating-point numbers
        const floatRegex = /^[+-]?\d*\.\d+$/;
        return floatRegex.test(trimmed);
    }
    toggleDevMode() {
        this.label = '';
        this.isInvalidInput = false;
        this.invalidLabel = false;
        this.currentEditLabel.edit = false;
        this.editMode = false;
        this.editCount = 0;
        this.devMode = !this.devMode;
        setTimeout(() => this.scrollToBottom(), 0);
    }
    clearCreateFieldContent() {
        this.labelTextboxElement.fValue = '';
        this.keyTextboxElement.fValue = '';
    }
    //add new key and label for devmode
    addValOption() {
        console.log('inaddvaloption', this.keyTextboxElement, this.labelTextboxElement);
        if (this.labelTextboxElement.fValue.length > 0 &&
            String(this.keyTextboxElement.fValue).length > 0) {
            this.invalidDevLabel = false;
            this.invalidDevKey = false;
            let checkingDuplicateLabel = this.checkDuplicates(this.labelTextboxElement.fValue);
            let checkingDuplicateKey = this.checkDuplicates(this.keyTextboxElement.fValue);
            //checking for duplicate labels and keys when adding
            if (checkingDuplicateKey || checkingDuplicateLabel) {
                if (checkingDuplicateLabel == 'label') {
                    this.invalidDevLabel = true;
                    this.showToaster('Duplicate Label', 'This name is already exists as a Label in an option, Try giving the option a different name.');
                }
                else if (checkingDuplicateLabel == 'key') {
                    this.invalidDevLabel = true;
                    this.showToaster('Duplicate Label', 'This name is already exists as a Key in an option, Try giving the option a different name.');
                }
                if (checkingDuplicateKey == 'label') {
                    this.invalidDevKey = true;
                    this.showToaster('Duplicate Key', 'This key is already exists as a Label in an option, Try giving the option a different key.');
                }
                else if (checkingDuplicateKey == 'key') {
                    this.invalidDevKey = true;
                    this.showToaster('Duplicate Key', 'This key is already exists as a Key in an option, Try giving the option a different key.');
                }
            }
            else if (0) {
                //checking for valueType
            }
            else if (this.valueType == REV_VALUETYPE_ENUM['BOOLEAN'] &&
                !this.checkBoolean(String(this.keyTextboxElement.fValue))) {
                //check keys if they contain either true, false
                this.invalidDevKey = true;
                this.showToaster('Invalid Key', 'Please Enter Boolean values only ');
            }
            else if ((this.valueType == REV_VALUETYPE_ENUM['INTEGER'] ||
                this.valueType == REV_VALUETYPE_ENUM['ARRAY_OF_INTEGER']) &&
                !this.checkNumber(String(this.keyTextboxElement.fValue))) {
                //check if label is integer
                this.invalidDevKey = true;
                this.showToaster('Invalid Key', 'Please Enter Integer values only ');
            }
            else if ((this.valueType == REV_VALUETYPE_ENUM['FLOAT'] ||
                this.valueType == REV_VALUETYPE_ENUM['ARRAY_OF_FLOAT']) &&
                !this.checkFloat(String(this.keyTextboxElement.fValue))) {
                //check if label is float
                this.invalidDevKey = true;
                this.showToaster('Invalid Key', 'Please Enter Float values only ');
            }
            else {
                //all conditions satisfied
                const newValOption = {
                    id: this.labels.length + 1,
                    label: this.labelTextboxElement.fValue,
                    key: this.keyTextboxElement.fValue,
                    edit: false,
                    isKeyError: false,
                    isLabelError: false,
                };
                this.labels.push(newValOption);
                this.labelTextboxElement.fValue = '';
                this.keyTextboxElement.fValue = '';
                const activeElement = document.activeElement;
                if (activeElement) {
                    activeElement.blur();
                }
                this.maxKeyValue = this.calculateMaxKeys();
                setTimeout(() => this.scrollToBottom(), 0);
            }
            // //focusing on the label element again after adding valoption
            // const inputs = Array.from(document.querySelectorAll('input[matInput]')) as HTMLInputElement[];
            // const activeElement = document.activeElement as HTMLInputElement;
            // // Find the index of the currently focused element
            // const currentIndex = inputs.findIndex(input => input === activeElement);
            // // Focus the previous input if it exists
            // if (currentIndex > 0 && this.keyTextboxClick) {
            //   inputs[currentIndex - 1].focus();
            //   this.keyTextboxClick= false
            // }
        }
    }
    //function to save the edited field on press of tick mark button
    editField(id) {
        const changeIndex = this.changesStore.findIndex((change) => change.id === id);
        if (changeIndex !== -1) {
            const change = this.changesStore[changeIndex];
            // Find the corresponding label in labels
            const item = this.labels.find((label) => label.id === id);
            if (item) {
                let checkingDuplicateLabel;
                let checkingDuplicateKey;
                if (change.newLabel)
                    checkingDuplicateLabel = this.checkDuplicates(change.newLabel);
                if (change.newKey)
                    checkingDuplicateKey = this.checkDuplicates(change.newKey);
                item.isKeyError = false;
                item.isLabelError = false;
                //checking for duplicate labels and keys when adding
                if (checkingDuplicateKey || checkingDuplicateLabel) {
                    if (checkingDuplicateLabel == 'label') {
                        // this.invalidDevLabel = true
                        item.isLabelError = true;
                        this.showToaster('Duplicate Label', 'This name is already exists as a Label in an option, Try giving the option a different name.');
                    }
                    else if (checkingDuplicateLabel == 'key') {
                        // this.invalidDevLabel = true
                        item.isLabelError = true;
                        this.showToaster('Duplicate Label', 'This name is already exists as a Key in an option, Try giving the option a different name.');
                    }
                    if (checkingDuplicateKey == 'label') {
                        // this.invalidDevKey = true
                        item.isKeyError = true;
                        this.showToaster('Duplicate Key', 'This key is already exists as a Label in an option, Try giving the option a different key.');
                    }
                    else if (checkingDuplicateKey == 'key') {
                        // this.invalidDevKey = true
                        item.isKeyError = true;
                        this.showToaster('Duplicate Key', 'This key is already exists as a Key in an option, Try giving the option a different key.');
                    }
                }
                else if (0) {
                    //checking for valueType
                }
                else if (this.valueType == REV_VALUETYPE_ENUM['BOOLEAN'] &&
                    change.newKey &&
                    !this.checkBoolean(String(change.newKey))) {
                    //check keys if they contain either true, false
                    // this.invalidDevKey = true
                    item.isKeyError = true;
                    this.showToaster('Invalid Key', 'Please Enter Boolean values only ');
                }
                else if ((this.valueType == REV_VALUETYPE_ENUM['INTEGER'] ||
                    this.valueType == REV_VALUETYPE_ENUM['ARRAY_OF_INTEGER']) &&
                    change.newKey &&
                    !this.checkNumber(String(change.newKey))) {
                    //check if label is integer
                    // this.invalidDevKey = true
                    item.isKeyError = true;
                    this.showToaster('Invalid Key', 'Please Enter Integer values only ');
                }
                else if ((this.valueType == REV_VALUETYPE_ENUM['FLOAT'] ||
                    this.valueType == REV_VALUETYPE_ENUM['ARRAY_OF_FLOAT']) &&
                    change.newKey &&
                    !this.checkFloat(String(change.newKey))) {
                    //check if label is float
                    // this.invalidDevKey = true
                    item.isKeyError = true;
                    this.showToaster('Invalid Key', 'Please Enter Float values only ');
                }
                else {
                    // Apply updates
                    if (change.newLabel)
                        item.label = change.newLabel;
                    if (change.newKey)
                        item.key = change.newKey;
                    // Remove the processed change from changeStore
                    this.changesStore.splice(changeIndex, 1);
                    this.maxKeyValue = this.calculateMaxKeys();
                }
            }
        }
    }
    //to save changes in exisiting labels of valueoptions in an array of key and label changes
    labelInputChanged(changes, index, id) {
        console.log('label input changed ', changes, id, index);
        let change = changes.target.value;
        // Find the existing change entry for this id
        const existingChange = this.changesStore.find((item) => item.id === id);
        if (existingChange) {
            // Update the key if it exists
            existingChange.newLabel = change;
        }
        else {
            // Add a new entry if no change exists for this id
            this.changesStore.push({ id, newLabel: change });
        }
        console.log('Stored label Changes:', this.changesStore);
    }
    //to save changes in exisiting keys of valueoptions in an array of key and label changes
    keyInputChanged(changes, index, id) {
        console.log('key input changed ', changes, id, index);
        const change = changes.target.value;
        // Find the existing change entry for this id
        const existingChange = this.changesStore.find((item) => item.id === id);
        if (existingChange) {
            // Update the key if it exists
            existingChange.newKey = change;
        }
        else {
            // Add a new entry if no change exists for this id
            this.changesStore.push({ id, newKey: change });
        }
        console.log('Stored Key Changes:', this.changesStore);
    }
    // saveChanges() {
    //   // Iterate over changesStore to apply the changes
    //   this.changesStore.forEach(change => {
    //     const tempItem = this.labels.find(item => item.id === change.id);
    //     if (tempItem) {
    //       // Apply the label change if it exists
    //       if (change.newLabel) {
    //         tempItem.label = change.newLabel;
    //       }
    //       // Apply the key change if it exists
    //       if (change.newKey) {
    //         tempItem.key = change.newKey;
    //       }
    //     }
    //   });
    //   // After saving, clear the changes store
    //   this.changesStore = [];
    //   console.log('Changes saved to Labels:', this.labels);
    // }
    saveChanges() {
        // Step 1: Create a temporary copy of tempLabels to test changes without modifying the original array
        const tempLabelsCopy = [...this.labels];
        // Reset all .isError flags in tempLabels
        tempLabelsCopy.forEach((item) => {
            item.isKeyError = false;
            item.isLabelError = false;
        });
        const allErrors = []; // Collect errors for this save attempt
        // Step 2: Process each change
        for (const change of this.changesStore) {
            const tempItem = tempLabelsCopy.find((item) => item.id === change.id);
            if (tempItem) {
                const itemErrors = []; // Collect errors for this specific item
                // Check if the new label introduces a duplicate (excluding itself)
                if (change.newLabel &&
                    tempLabelsCopy.some((item) => item.label === change.newLabel && item.id !== tempItem.id)) {
                    itemErrors.push(`Duplicate label "${change.newLabel}" detected for item with ID ${tempItem.id}.`);
                    tempItem.isLabelError = true; // Mark the item as having an error
                }
                // Check if the new key introduces a duplicate (excluding itself)
                if (change.newKey &&
                    tempLabelsCopy.some((item) => item.key === change.newKey && item.id !== tempItem.id)) {
                    itemErrors.push(`Duplicate key "${change.newKey}" detected for item with ID ${tempItem.id}.`);
                    tempItem.isKeyError = true; // Mark the item as having an error
                }
                //validations for valuetype
                if (change.newKey &&
                    (this.valueType == REV_VALUETYPE_ENUM['INTEGER'] ||
                        this.valueType == REV_VALUETYPE_ENUM['ARRAY_OF_INTEGER']) &&
                    !this.checkNumber(String(change.newKey))) {
                    itemErrors.push(`Invalid key "${change.newKey}" detected for item with ID ${tempItem.id}. Only integer values are allowed.`);
                    tempItem.isKeyError = true; // Mark the item as having an error
                }
                if (change.newKey &&
                    (this.valueType == REV_VALUETYPE_ENUM['FLOAT'] ||
                        this.valueType == REV_VALUETYPE_ENUM['ARRAY_OF_FLOAT']) &&
                    !this.checkFloat(String(change.newKey))) {
                    itemErrors.push(`Invalid label "${change.newKey}" detected for item with ID ${tempItem.id}. Only float values are allowed.`);
                    tempItem.isKeyError = true; // Mark the item as having an error
                }
                // Collect all errors for this item
                allErrors.push(...itemErrors);
            }
        }
        // Step 3: Display errors and abort save if any errors were found
        if (allErrors.length > 0) {
            let keyError = false;
            let labelError = false;
            // Set the errors back to the original tempLabels
            this.labels.forEach((item) => {
                const copyItem = tempLabelsCopy.find((copy) => copy.id === item.id);
                if (copyItem) {
                    // item.isError = copyItem.isError; // Update the isError flag
                    if (copyItem.isKeyError) {
                        item.isKeyError = copyItem.isKeyError;
                        keyError = true;
                    }
                    if (copyItem.isLabelError) {
                        item.isLabelError = copyItem.isLabelError;
                        labelError = true;
                    }
                }
            });
            // let errorMessage = keyError && labelError ? 'Duplicate Keys and Labels present': keyError && !labelError ? 'Duplicate Keys present': !keyError && labelError? 'Duplicate labels present':''
            let errorTitle = 'Error';
            this.showToaster(errorTitle, allErrors[0]);
            return; // Stop processing further changes for this save attempt
        }
        // Step 4: Apply changes if no errors
        for (const change of this.changesStore) {
            const tempItem = this.labels.find((item) => item.id === change.id);
            if (tempItem) {
                if (change.newLabel) {
                    tempItem.label = change.newLabel;
                }
                if (change.newKey) {
                    tempItem.key = change.newKey;
                }
            }
        }
        // Step 5: Clear the changes store
        this.changesStore = [];
        console.log('Changes saved to Labels:', this.labels);
    }
    enterPressed(event) {
        this.addValOption();
        // this.saveChanges()
        console.log('enterPressed', event);
    }
    autoGenerateKeys(event) {
        if (this.valueType == REV_VALUETYPE_ENUM['INTEGER'] ||
            this.valueType == REV_VALUETYPE_ENUM['ARRAY_OF_INTEGER']) {
            // this.keyTextboxElement.fValue = event.target.value
            // this.keyTextboxElement.fValue = this.labels.length + 1
            this.keyTextboxElement.fValue = +this.maxKeyValue + 1;
        }
        else if (this.valueType == REV_VALUETYPE_ENUM['FLOAT'] ||
            this.valueType == REV_VALUETYPE_ENUM['ARRAY_OF_FLOAT']) {
            // this.keyTextboxElement.fValue = (this.labels.length+1).toFixed(1);  // Ensures 1 decimal place
            this.keyTextboxElement.fValue = (+this.maxKeyValue + 1).toFixed(1); // Ensures 1 decimal place
        }
        else if (this.valueType == REV_VALUETYPE_ENUM['STRING'] ||
            this.valueType == REV_VALUETYPE_ENUM['ARRAY_OF_STRING']) {
            //formattting string to have no spaces and all lowercase
            let formattedKey = event.target.value.replace(/\s/g, '').toLowerCase();
            this.keyTextboxElement.fValue = formattedKey;
            console.log('autogenerated', formattedKey);
        }
    }
    calculateMaxKeys() {
        if (this.valueType === REV_VALUETYPE_ENUM['INTEGER'] ||
            this.valueType === REV_VALUETYPE_ENUM['ARRAY_OF_INTEGER']) {
            const maxKey = Math.max(...this.labels.map((item) => item.key));
            // If maxKey is -Infinity, return 1 instead
            return maxKey === -Infinity ? 0 : maxKey;
        }
        else if (this.valueType === REV_VALUETYPE_ENUM['FLOAT'] ||
            this.valueType === REV_VALUETYPE_ENUM['ARRAY_OF_FLOAT']) {
            const maxKey = Math.max(...this.labels.map((item) => item.key));
            // If maxKey is -Infinity, return 1 instead, else return max with 1 decimal place
            return maxKey === -Infinity ? '0' : maxKey.toFixed(1);
        }
        else {
            return;
        }
    }
    showToaster(title, message) {
        this.snackBar.openFromComponent(ToasterComponent, {
            duration: 5000,
            horizontalPosition: 'start',
            verticalPosition: 'bottom',
            data: {
                isError: true,
                title: title,
                message: message,
                source: 'valOptions',
            },
        });
    }
};
__decorate([
    ViewChild('scrollMe')
], ValOptionsComponent.prototype, "scrollMe", void 0);
__decorate([
    ViewChild('popupContainer')
], ValOptionsComponent.prototype, "popupContainer", void 0);
ValOptionsComponent = __decorate([
    Component({
        selector: 'app-valOptions',
        templateUrl: './valOptions.component.html',
        styleUrls: ['./valOptions.component.scss'],
    }),
    __param(4, Inject(MAT_DIALOG_DATA))
], ValOptionsComponent);
export { ValOptionsComponent };
//# sourceMappingURL=valOptions.component.js.map