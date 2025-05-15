import { __decorate } from "tslib";
import { Component, Input, Output, ViewChild, EventEmitter, } from '@angular/core';
import { NG_VALUE_ACCESSOR } from '@angular/forms';
import { VISIBILITY_ENUM, KEYS_WITH_BINDING_ON_KEY, REV_VALUETYPE_ENUM, AFFECTED_ACTION, HARDCODE_AFFECTED, } from 'src/app/utilities/constants/constants';
import { SeeMoreModalComponent } from '../seeMoreModal/seeMoreModal.component';
import { isNotPresent, isPresent, updateJSON, } from 'src/app/utilities/helpers';
let DropdownComponent = class DropdownComponent {
    constructor(backendService, commonService, activatedRoute, dialog) {
        this.backendService = backendService;
        this.commonService = commonService;
        this.activatedRoute = activatedRoute;
        this.dialog = dialog;
        this.element = {};
        this.insideTableCard = false;
        this.inMagicModal = false;
        this.isLoading = false;
        this.isTimeDropDown = false;
        this.VISIBILITY_ENUM = VISIBILITY_ENUM;
        this.isIcon = false;
        this.resourceId = '';
        this.selectEmitter = new EventEmitter();
        this.valueChange = new EventEmitter();
        this.tooltipText = '';
        this.filteredOptions = [];
        this.keyToMap = '_id';
        this.isError = false;
        this.isDropdownLoaded = false;
        this.selectedIds = [];
        // getModel: any = ['brand1'];
        this.dropdownValue = [];
        this.fValueCount = 0; //number of items present in fvalue
        this.isMultiple = false; //for multiselect dropdown
        this.totalCount = 0; //total items present in (dropdown api call from paginator)/valueoptions
        this.dropDownApiLimit = 0; //limit of items to call in dropdown api or rendering value options
        this.showSeeMore = false; //see more button ngIf
        this.unselectedOptions = []; // to store and render unselected options
        this.isDropdownValueArray = false;
        this.idNameMap = {}; //mapping _id with label to render label by providing id
        this.runAffectedOnce = false;
        this.onChange = (input) => { };
        this.onTouched = () => { };
    }
    ngOnInit() {
        this.isDropdownValueArray = this.checkDropdownValueisArray();
        // console.log('$dropdownAPiLIMIT ', structuredClone(this.dropDownApiLimit), structuredClone(this.fValueCount), this.element.name, this.element.fValue);
        //setting fvalue count, isMultiple and dropdownApiLimit depeding on ftype
        if ((Array.isArray(this.element.fValue) || this.element.fValue == null) &&
            (this.element.fType == 8 ||
                this.element.fType == 9 ||
                this.element.fType == 16)) {
            this.isMultiple = true;
            this.fValueCount = this.element.fValue?.length;
            this.dropDownApiLimit = 6 - this.fValueCount;
            if (this.element.fType == 16)
                this.totalCount = this.element.valueOptions?.length; //get total count of items from valueOptions (ftype multiselection)
        }
        //(this.element.valueType == 1 || this.element.valueType == 2 || this.element.valueType == 3 || this.element.valueType == 0) &&
        else if (this.element.fType == 4 || //typeof this.element.fValue == 'string' &&
            this.element.fType == 7 //typeof this.element.fValue == 'object' &&
        ) {
            this.isMultiple = false;
            if (this.element.fValue != null)
                this.fValueCount = 1;
            this.dropDownApiLimit = 6 - this.fValueCount;
            //handling null fvalues
            if (this.element.fValue == null &&
                this.element.fType == 7 &&
                this.element.valueOptions &&
                this.element?.valueOptions?.length == 0) {
                this.fValueCount = 0;
                this.dropDownApiLimit = 6;
            }
            if (this.element.fValue == null && this.element.fType == 4) {
                this.fValueCount = 0;
                this.dropDownApiLimit = 6;
            }
            if (this.element.fType == 4 && this.element.valueOptions) {
                this.totalCount = this.element.valueOptions?.length;
                this.showSeeMore = this.totalCount > 6;
            }
        }
        if (this.element.fType == 16 && this.element.valueOptions) {
            this.totalCount = this.element.valueOptions?.length;
            this.showSeeMore = this.totalCount > 6;
        }
        //storing fvalue for check changes
        // this.fvalueCopy = structuredClone(this.element.fValue)
        // search bar filtered search
        this.filteredOptions = structuredClone(this.element.valueOptions);
        if (this.filteredOptions && Array.isArray(this.filteredOptions))
            this.filteredOptions.forEach((obj) => (obj.hidden = false));
        //change selected collection
        this.activatedRouteSubscription = this.activatedRoute.queryParams.subscribe((params) => {
            if (params['collection']) {
                this.selectedCollection = params['collection'];
            }
        });
        if (this.element.fType == 4 ||
            this.element.fType == 16 ||
            this.element.fType == 0) {
            this.keyToMap = 'key';
        }
        //set to empty if it is null
        if (this.element.fValue == null) {
            if (this.element.valueType == REV_VALUETYPE_ENUM['ARRAY_OF_STRING'] ||
                this.element.valueType == REV_VALUETYPE_ENUM['ARRAY_OF_INTEGER'] ||
                this.element.valueType == REV_VALUETYPE_ENUM['ARRAY_OF_FLOAT']) {
                this.element.fValue = [];
            }
        }
        if (Array.isArray(this.element.fValue) ||
            this.element.fType == 6 ||
            this.element.fType == 8 ||
            this.element.valueType == REV_VALUETYPE_ENUM['ARRAY_OF_STRING'] ||
            this.element.valueType == REV_VALUETYPE_ENUM['ARRAY_OF_INTEGER'] ||
            this.element.valueType == REV_VALUETYPE_ENUM['ARRAY_OF_FLOAT']) {
            //stores the fValue
            if (this.element.fValue.length > 0 &&
                typeof this.element.fValue[0] == 'object') {
                this.idFvalue = structuredClone(this.element.fValue).map((item) => {
                    return item?._id || item;
                });
                //assign empty if already undefined
                if (this.idFvalue == null || this.idFvalue == undefined) {
                    this.idFvalue = [];
                }
            }
            else {
                this.idFvalue = structuredClone(this.element.fValue);
            }
        }
        else {
            this.idFvalue = structuredClone(this.element.fValue);
        }
        //insert _id in valueOptions
        // if (this.element.fType == 7) {
        if (this.element.valueOptions && Array.isArray(this.element.valueOptions))
            console.log('valueOps before', this.element.key, structuredClone(this.element.valueOptions), this.element);
        this.element.valueOptions = this.element.valueOptions?.map((valueOption) => {
            return {
                _id: valueOption._id,
                ...valueOption,
                label: valueOption.name || valueOption.label,
                oldKey: valueOption['key'],
                key: valueOption[this.keyToMap],
            };
        });
        // }
        console.log('valueOps after', structuredClone(this.element.valueOptions));
        //if for types m2o,m2m,o2m
        if (this.element.fType == 6 ||
            this.element.fType == 7 ||
            this.element.fType == 8) {
            this.placeHolder = this.element.placeHolder + '';
            //tells if we have to map valueOptions with key or _id
            this.keyToMap = '_id';
            const keyArray = KEYS_WITH_BINDING_ON_KEY;
            //for keys like dbConfig.source map with key
            if (keyArray[this.selectedCollection] &&
                keyArray[this.selectedCollection].includes(this.element.key)) {
                this.keyToMap = 'key';
            }
        }
        //multi-select for type o2m,m2m and multi-select
        if (this.element.fType == 6 ||
            this.element.fType == 8 ||
            this.element.fType == 16) {
            this.element['isMultiSelect'] = true;
        }
        else {
            this.element['isMultiSelect'] = false;
        }
        //these types do not fetch dropdown valueOptions from read API so they are already loaded
        if (this.element.fType != 9 &&
            this.element.fType != 6 &&
            this.element.fType != 8 &&
            this.element.fType != 7) {
            this.isDropdownLoaded = true;
        }
        if (this.element.fType != 6 && this.element.fType != 8) {
            //change the keys of type number to string so that dropdown can work
            if (typeof this.element.fValue == 'number' &&
                this.element.valueType != 2) {
                this.dropdownValue = this.element.fValue + '';
            }
            else {
                this.dropdownValue = this.element.fValue;
            }
        }
        else if (this.element.fType == 8) {
            if (this.idFvalue == undefined) {
                this.idFvalue = [];
            }
            //handles condition and inserts correct value in idFvalue array
            // if (Array.isArray(this.idFvalue)) {
            //   this.idFvalue = this.element.fValue.map((value: any) => {
            //     return value[this.keyToMap] || value;
            //   });
            // }
            // this.element.fValue = this.idFvalue;
            //ngModel is binded on this
            this.dropdownValue = this.element.fValue;
        }
        if (this.element.relation?.queryKey != null &&
            this.element.relation?.queryKey != undefined &&
            this.element.relation?.queryKey) {
            this.keyToMap = this.element.relation?.queryKey || this.keyToMap;
        }
        //calculate unselected options on init for selection type
        if (this.element.fType == 16 ||
            this.element.fType == 4 ||
            this.element.fType == 0) {
            this.unselectedOptions = this.getUnselectedOptions();
        }
        //recalculating idnameMap
        if (((Array.isArray(this.element.fValue) || this.element.fValue == null) &&
            this.element.fType == 8) ||
            this.element.fType == 9 ||
            this.element.fType == 7) {
            this.idNameMap = {};
            if (this.element.valueOptions && Array.isArray(this.element.valueOptions))
                this.element.valueOptions?.forEach((item) => {
                    if (this.element.relation?.queryKey != null &&
                        this.element.relation?.queryKey != undefined &&
                        this.element.relation?.queryKey) {
                        this.keyToMap =
                            this.element.relation?.queryKey || this.keyToMap;
                        if (this.keyToMap == 'key') {
                            this.keyToMap = 'oldKey';
                        }
                    }
                    this.idNameMap[item[this.keyToMap]] = item.label
                        ? item.label
                        : item.name;
                });
        }
        else if (this.element.fType == 4 || this.element.fType == 16) {
            this.idNameMap = {};
            if (this.element.valueOptions &&
                Array.isArray(this.element.valueOptions)) {
                this.element.valueOptions?.forEach((item) => {
                    this.idNameMap[item.key] = item.label;
                });
            }
        }
        else if (this.element.fType == 0) {
            this.idNameMap = {};
            this.element.valueOptions?.forEach((item) => {
                this.idNameMap[item.key] = item.label;
            });
        }
        //THIS IS FOR HARDCODE AFFECTED
        let objectKeys = Object.keys(HARDCODE_AFFECTED);
        let isHardCodeAffected = false;
        for (let key of objectKeys) {
            if (HARDCODE_AFFECTED[key].change.includes(this.element.key)) {
                isHardCodeAffected = true;
            }
        }
        if (isHardCodeAffected) {
            this.hardcodeAffectedSubscription = this.commonService
                .getHardCodeAffected()
                .subscribe((value) => {
                if (value.type == 'valuechange' && value.key == this.element.key) {
                    this.element.fValue = value.value;
                    this.dropdownValue = value.value;
                    this.onChange(value.value);
                    this.valueChange.emit({
                        value: value.value,
                        key: this.element.key,
                    });
                    this.elementChanged();
                }
            });
        }
        this.tableCardAffectedChangesSubscription = this.commonService
            .getTableCardAffectedChanges()
            .subscribe((table) => {
            if (table._id == this.tableId) {
                table?.fValue?.forEach((row) => {
                    if ((row.idx == this.rowId || row._id == this.rowId) &&
                        isPresent(row?.$affected)) {
                        console.log('$VALUS SET ', row, this.element);
                        row?.$affected?.forEach((aff) => {
                            if (aff.key == this.element.key) {
                                this.element = structuredClone(this.element);
                                this.element = updateJSON(this.element, aff);
                                this.dropdownValue = this.element.fValue;
                                this.idFvalue = this.element.fValue;
                            }
                        });
                    }
                });
            }
        });
    }
    ngOnDestroy() {
        if (this.activatedRouteSubscription)
            this.activatedRouteSubscription.unsubscribe();
        if (this.hardcodeAffectedSubscription)
            this.hardcodeAffectedSubscription.unsubscribe();
        if (this.tableCardAffectedChangesSubscription) {
            this.tableCardAffectedChangesSubscription.unsubscribe();
        }
    }
    elementChanged() {
        if (this.element.fType != 6 &&
            this.element.fType != 8 &&
            this.element.fValue != null) {
            //change the keys of type number to string so that dropdown can work
            if (typeof this.element.fValue == 'number' &&
                this.element.valueType != 2) {
                this.dropdownValue = this.element.fValue + '';
            }
            else if (typeof this.element.fValue == 'object' &&
                !Array.isArray(this.element.fValue) &&
                this.element.fType == 7) {
                if (this.element.fValue._id) {
                    this.dropdownValue = this.element.fValue._id;
                }
            }
            else if (this.element.fValue == '--') {
                this.dropdownValue = '';
            }
            else {
                this.dropdownValue = this.element.fValue;
            }
        }
        else if (this.element.fType == 8) {
            if (this.idFvalue == undefined) {
                this.idFvalue = [];
            }
            //handles condition and inserts correct value in idFvalue array
            // if (
            //   Array.isArray(this.idFvalue) &&
            //   Array.isArray(this.element?.fValue)
            // ) {
            //   this.idFvalue = this.element?.fValue.map((value: any) => {
            //     return value[this.keyToMap];
            //   });
            // }
            // this.element.fValue = this.idFvalue;
            //ngModel is binded on this
            this.dropdownValue = this.element.fValue;
        }
    }
    ngOnChanges(changes) {
        if (changes['tableInput']) {
            if (this.tableInput != undefined) {
                this.rowId = structuredClone(this.rowId);
                this.element = structuredClone(this.element);
                this.element.fValue = structuredClone(this.tableInput);
                this.idFvalue = structuredClone(this.tableInput);
                if (Array.isArray(this.valueOptions) &&
                    this.valueOptions.length > 0 &&
                    typeof this.valueOptions[0] == 'object') {
                    let valOptions = [];
                    if (this.element.fType == 8) {
                        this.valueOptions.forEach((input) => {
                            let obj = {
                                [this.keyToMap]: this.keyToMap === '_id' ? input._id : input.key,
                                label: input.name,
                            };
                            if (this.keyToMap === '_id') {
                                obj['key'] = input.key;
                            }
                            else {
                                obj['_id'] = input._id;
                            }
                            valOptions.push(obj);
                        });
                        this.element.valueOptions = valOptions;
                    }
                }
                else {
                    if (this.element.fType == 7) {
                        if (this.valueOptions._id && this.valueOptions.name) {
                            let obj = {
                                [this.keyToMap]: this.keyToMap === '_id'
                                    ? this.valueOptions._id
                                    : this.valueOptions.key,
                                label: this.valueOptions.name,
                            };
                            if (this.keyToMap === '_id') {
                                obj['key'] = this.valueOptions.key;
                            }
                            else {
                                obj['_id'] = this.valueOptions._id;
                            }
                            this.element.valueOptions = [JSON.parse(JSON.stringify(obj))];
                        }
                    }
                }
                //recalculating idnameMap
                if (((Array.isArray(this.element.fValue) ||
                    this.element.fValue == null) &&
                    this.element.fType == 8) ||
                    this.element.fType == 9 ||
                    this.element.fType == 7) {
                    this.idNameMap = {};
                    this.element.valueOptions?.forEach((item) => {
                        if (this.element.relation?.queryKey != null &&
                            this.element.relation?.queryKey != undefined &&
                            this.element.relation?.queryKey) {
                            this.keyToMap =
                                this.element.relation?.queryKey || this.keyToMap;
                            if (this.keyToMap == 'key') {
                                this.keyToMap = 'oldKey';
                            }
                        }
                        this.idNameMap[item[this.keyToMap]] = item.label
                            ? item.label
                            : item.name;
                    });
                }
                else if (this.element.fType == 4 || this.element.fType == 16) {
                    this.idNameMap = {};
                    if (this.element.valueOptions &&
                        Array.isArray(this.element.valueOptions)) {
                        this.element.valueOptions?.forEach((item) => {
                            this.idNameMap[item.key] = item.label;
                        });
                    }
                }
                else if (this.element.fType == 0) {
                    this.idNameMap = {};
                    this.element.valueOptions?.forEach((item) => {
                        this.idNameMap[item.key] = item.label;
                    });
                }
            }
            if (this.tableInput == undefined) {
                this.element = structuredClone(this.element);
                this.element.fValue = this.tableInput;
            }
        }
        if (changes['element']) {
            //change the keys of type number to string so that dropdown can work
            this.elementChanged();
            if (!this.runAffectedOnce) {
                // for affected triggering
                if (this.element.key) {
                    this.runAffectedOnce = true;
                    if (HARDCODE_AFFECTED.hasOwnProperty(this.element.key)) {
                        this.commonService.setHardCodeAffected({
                            changed: this.element.key,
                            type: this.element.type,
                            value: this.element.fValue,
                            action: 'load',
                        });
                    }
                }
            }
        }
    }
    ngAfterViewInit() {
        setTimeout(() => {
            if (this.labelContent?.nativeElement?.scrollWidth >
                this.labelContent?.nativeElement?.clientWidth ||
                this.labelContent?.nativeElement?.scrollWidth >
                    this.labelContent?.nativeElement?.offsetWidth) {
                this.tooltipText = this.element.name;
            }
            else {
                this.tooltipText = undefined;
            }
        }, 1000);
    }
    //this calls read API for type o2m,m2o,m2m,related
    callAPI(element, isDropdownOpen) {
        if (isDropdownOpen) {
            if (element.affectee) {
                for (let aff of element.affectee) {
                    if (!!aff.action && aff.action.includes(AFFECTED_ACTION['onClick'])) {
                        this.commonService.setApplyAffectee(aff);
                    }
                }
            }
            //if condition to check if dropdown is not already loaded or there was an error before
            //and there are relation types
            //! commenting below condition to call everytime on open of dropdown
            // (this.isError || !this.isDropdownLoaded) &&
            if (element.fType == 6 ||
                element.fType == 7 ||
                element.fType == 8 ||
                element.fType == 9) {
                //start loader
                this.isDropdownLoaded = false;
                const userCredentials = this.commonService.getUserCredentials();
                this.apiInput = {
                    orgs_id: userCredentials.orgId,
                    users_id: userCredentials.userId,
                    roles_id: userCredentials.roleId,
                    fields: {},
                    collection: element.relation?.source,
                    showHidden: false,
                };
                this.apiInput.fields['listTable'] = {};
                if (element.relation?.projectionKey) {
                    this.apiInput.fields['listTable'][element.relation.projectionKey] = 1;
                }
                //make query from expr in relation
                if (element.relation?.expr) {
                    if (element.dbConfig?.source) {
                        this.apiInput.fields['listTable']['query'] =
                            element.relation.expr.replace('${dbConfig.source}', `'${element.dbConfig.source}'`);
                    }
                    else {
                        this.apiInput.fields['listTable']['query'] = element.relation.expr;
                    }
                }
                //!ADDING EXTRA ORGS CONDITION
                if (this.apiInput.fields['listTable']['query']) {
                    if (this.apiInput.fields['listTable']['query'] != '') {
                        if (element.relation?.source == 'users') {
                            this.apiInput.fields['listTable']['query'] +=
                                ` and orgs.orgs_id eq '${userCredentials.orgId}'`;
                        }
                        else {
                            this.apiInput.fields['listTable']['query'] +=
                                ` and orgs_id eq '${userCredentials.orgId}'`;
                        }
                    }
                    else {
                        if (element.relation?.source == 'users') {
                            this.apiInput.fields['listTable']['query'] =
                                `orgs.orgs_id eq '${userCredentials.orgId}'`;
                        }
                        else {
                            this.apiInput.fields['listTable']['query'] =
                                `orgs_id eq '${userCredentials.orgId}'`;
                        }
                    }
                }
                else {
                    if (element.relation?.source == 'users') {
                        this.apiInput.fields['listTable']['query'] =
                            `orgs.orgs_id eq '${userCredentials.orgId}'`;
                    }
                    else {
                        this.apiInput.fields['listTable']['query'] =
                            `orgs_id eq '${userCredentials.orgId}'`;
                    }
                }
                //setting limit
                if (this.dropDownApiLimit > 0)
                    this.apiInput.fields['listTable']['limit'] =
                        `listTable limit ${this.dropDownApiLimit}`;
                // apiInput.fields['listTable']['limit'] = `listTable limit 6`;
                //asking for paginator data
                this.apiInput.fields['paginator'] = {
                    _id: 1,
                };
                //setting query to not include already chosen data present in fvalue
                if (element.fValue) {
                    if (typeof this.element.fValue == 'object' &&
                        (this.element.fType == 6 || this.element.fType == 7)) {
                        // this.apiInput.fields['listTable']['query'] +=
                        //   `and _id ne '${this.element.fValue['key']}'`;
                        if (this.keyToMap == '_id')
                            this.apiInput.fields.listTable.query += ` and _id nin ['${this.element.fValue['_id']
                                ? this.element.fValue['_id']
                                : this.element.fValue['key']}'] `;
                        else if (this.keyToMap == 'key')
                            this.apiInput.fields.listTable.query += ` and key nin ['${this.element.fValue['_id']
                                ? this.element.fValue['_id']
                                : this.element.fValue['key']}'] `;
                        // this.apiInput.fields.listTable.query += ` and _id nin ['${this.element.fValue['key']}'] `;
                    }
                    else if (typeof this.element.fValue == 'string' &&
                        this.element.fType == 7) {
                        // this.apiInput.fields['listTable']['query'] +=
                        //   `and _id ne '${this.element.fValue['key']}'`;
                        if (this.keyToMap == '_id')
                            this.apiInput.fields.listTable.query += ` and _id nin ['${this.element.fValue}'] `;
                        else if (this.keyToMap == 'key')
                            this.apiInput.fields.listTable.query += ` and key nin ['${this.element.fValue}'] `;
                        // this.apiInput.fields.listTable.query += ` and _id nin ['${this.element.fValue['key']}'] `;
                    }
                    else if (Array.isArray(this.element.fValue) &&
                        (this.element.fType == 8 ||
                            this.element.fType == 9 ||
                            this.element.fType == 16)) {
                        // this.element.fValue.forEach((item) => {
                        //   this.apiInput.fields['listTable']['query'] +=
                        //     ` and _id ne '${item._id}'`;
                        // });
                        if (this.keyToMap == '_id') {
                            this.apiInput.fields.listTable.query += ` and _id nin [${this.element.fValue.map((item) => {
                                return `'${item?._id || item?.key || item}'`;
                            })}] `;
                        }
                        else if (this.keyToMap == 'key') {
                            this.apiInput.fields.listTable.query += ` and key nin [${this.element.fValue.map((item) => {
                                return `'${item._id}'`;
                            })}] `;
                        }
                    }
                }
                // else if(typeof this.element.fValue == 'string' && (this.element.fType == 4)){
                //   apiInput.fields['listTable']['query'] += `and  `
                // }
                if (element.relation?.queryKey) {
                    this.apiInput.fields['listTable'][element.relation.queryKey] = 1;
                    this.apiInput.fields['listTable']['key'] = 1;
                }
                this.apiInput.fields['listTable']['_id'] = 1;
                // this.isError = false;
                this.isLoading = true;
                this.backendService.readv4(this.apiInput).subscribe((result) => {
                    //storing total count of items from read result
                    this.totalCount = result?.result?.data?.paginator;
                    if (this.totalCount)
                        this.showSeeMore = this.totalCount > 6;
                    //check if we got the list data
                    //Here listTable has the data that is shown inside valueOptions
                    if (result.result.data && result?.result?.data?.listTable != null) {
                        //map valueOptions from the response
                        result.result.data.listTable =
                            result?.result?.data?.listTable.map((item) => {
                                if (item._id) {
                                    // Find the key that is not `_id`
                                    const otherKey = Object.keys(item).find((key) => key !== '_id');
                                    const labelValue = otherKey ? item[otherKey] : 'name';
                                    return {
                                        key: item[this.keyToMap],
                                        // key:item['key'],
                                        oldKey: item['key'],
                                        _id: item[this.keyToMap],
                                        label: labelValue, // Use the dynamically found key's value as `label`
                                    };
                                }
                                else {
                                    // If `_id` is missing, return item as-is or handle it differently
                                    return item;
                                }
                            });
                        //assign valueOptions
                        let results = result.result.data.listTable;
                        console.log('finalresultsbefore', element.valueOptions, result.result.data.listTable);
                        //concat existing and result
                        let valueOptionKeys = [];
                        let existingValOptions = structuredClone(element.valueOptions);
                        if (existingValOptions && existingValOptions.length > 0) {
                            valueOptionKeys = results?.map((item) => item?.key);
                        }
                        if (existingValOptions && existingValOptions.length > 0) {
                            for (let option of existingValOptions) {
                                if (option.key != undefined &&
                                    !valueOptionKeys.includes(option.key)) {
                                    // option = { ...option, oldKey: option.key}
                                    results.push(option);
                                }
                            }
                        }
                        console.log('finalresults', results);
                        // element.valueOptions = result.result.data.listTable; concatinating below instead of just assigning
                        element.valueOptions = results;
                        //stores the _id or key, the ids that are stored in db
                        this.ids = result.result.data.listTable.map((item) => {
                            return item[this.keyToMap];
                        });
                    }
                    else {
                        // element.valueOptions = []; //not empyting valueoptions here because selected data might be already present
                        this.isLoading = false;
                        this.isDropdownLoaded = true;
                        this.isError = true;
                    }
                    //filtering unselected options
                    this.unselectedOptions = this.getUnselectedOptions();
                    this.isLoading = false;
                    this.isDropdownLoaded = true;
                }, (err) => {
                    this.isLoading = false;
                    this.isDropdownLoaded = true;
                    this.isError = true;
                    this.element.valueOptions = [];
                });
            }
        }
    }
    //sorts the valueOptions array of object
    // sortValueOptions(valueOptions: any, fValue: string[]): any {
    //   valueOptions = structuredClone(valueOptions);
    //   return valueOptions.slice().sort((a: any, b: any) => {
    //     const indexA = fValue.indexOf(a.key);
    //     const indexB = fValue.indexOf(b.key);
    //     // If both are in fvalue, maintain their relative order in fvalue
    //     if (indexA !== -1 && indexB !== -1) {
    //       return indexA - indexB;
    //     }
    //     // If only a is in fvalue, it comes first
    //     if (indexA !== -1) {
    //       return -1;
    //     }
    //     // If only b is in fvalue, it comes first
    //     if (indexB !== -1) {
    //       return 1;
    //     }
    //     // Otherwise, maintain original order
    //     return 0;
    //   });
    // }
    //this is called on selection change event in mat-select
    selectionChange(event, dropdown) {
        //if the dropdown is of multiple select and idFvalue is null , then set to blank array
        if ((this.element.fType == 16 ||
            this.element.fType == 6 ||
            this.element.fType == 8 ||
            this.element.valueType == REV_VALUETYPE_ENUM['ARRAY_OF_STRING'] ||
            this.element.valueType == REV_VALUETYPE_ENUM['ARRAY_OF_INTEGER'] ||
            this.element.valueType == REV_VALUETYPE_ENUM['ARRAY_OF_FLOAT']) &&
            this.idFvalue == undefined) {
            this.idFvalue = [];
        }
        //change the value type
        if (this.element.valueType == REV_VALUETYPE_ENUM['ARRAY_OF_INTEGER']) {
            if (Array.isArray(event.value)) {
                event.value = event.value.map((str) => parseInt(str, 10));
            }
        }
        else if (this.element.valueType == REV_VALUETYPE_ENUM['ARRAY_OF_FLOAT']) {
            if (Array.isArray(event.value)) {
                event.value = event.value.map((str) => parseFloat(str));
            }
        }
        //set the idFvalue to the select dropdown state
        this.idFvalue = event.value;
        console.log('recalc', this.idFvalue);
        //handles condition and inserts correct value in idFvalue array
        if (Array.isArray(this.idFvalue)) {
            this.idFvalue = this.idFvalue.map((key) => {
                const value = this.getObjectById(key);
                console.log('recalc value', value, key);
                return value[this.keyToMap];
            });
        }
        if (this.element.valueType == REV_VALUETYPE_ENUM['BOOLEAN']) {
            this.idFvalue = JSON.parse(this.idFvalue);
        }
        this.element.fValue = event.value;
        this.valueChange.emit({ value: event.value, key: this.element.key });
        //ngModel is binded on this
        this.dropdownValue = this.element.fValue;
        //recalculating the id label map
        if ((this.element.fType != 4 &&
            this.element.fType != 16 &&
            (Array.isArray(this.element.fValue) || this.element.fValue == null)) ||
            this.element.fType == 9 ||
            this.element.fType == 7) {
            this.idNameMap = {};
            this.element.valueOptions?.forEach((item) => {
                this.idNameMap[item[this.keyToMap]] = item.label || item.name;
            });
        }
        else if (this.element.fType == 4 || this.element.fType == 16) {
            this.idNameMap = {};
            this.element.valueOptions?.forEach((item) => {
                this.idNameMap[item.key] = item.label;
            });
        }
        //recalculating the fvaluecount
        if (this.element.fValue)
            this.fValueCount = this.element.fValue.length;
        if ((typeof this.element.fValue == 'string' ||
            typeof this.element.fValue == 'object') &&
            this.element.fValue != null) {
            this.fValueCount = 1;
        }
        //recalculating the unselected options
        this.unselectedOptions = this.getUnselectedOptions();
        this.isDropdownValueArray = this.checkDropdownValueisArray();
        if (this.element.key) {
            if (HARDCODE_AFFECTED.hasOwnProperty(this.element.key)) {
                this.commonService.setHardCodeAffected({
                    changed: this.element.key,
                    type: this.element.type,
                    value: this.element.fValue,
                    action: 'change',
                });
            }
        }
        this.onChange(this.idFvalue);
    }
    getObjectById(id) {
        console.log('recalcobj', id, this.element.valueOptions);
        let value = this.element.valueOptions?.find((option) => option['key'] == id);
        if (value == undefined) {
            value = this.element.valueOptions?.find((option) => option['_id'] == id);
        }
        return value;
    }
    //The writeValue() method updates the value of the custom form control and calls the onChange() callback function.
    writeValue(input) {
        this.element.fValue = input;
        this.fvalueCopy = structuredClone(input);
        //mapping id with name
        if (input &&
            Array.isArray(input) &&
            (this.element.fType == 8 || this.element.fType == 9)) {
            this.idNameMap = {};
            if (input.length > 0 && typeof input[0] == 'object') {
                input.forEach((item) => {
                    this.idNameMap[item[this.keyToMap]] = item.name || item.label;
                });
            }
            else {
                if (this.element.valueOptions) {
                    this.element.valueOptions.forEach((item) => {
                        this.idNameMap[item[this.keyToMap]] = item.name || item.label;
                    });
                }
            }
        }
        else if ((input && Array.isArray(input) && this.element.fType == 16) ||
            this.element.fType == 4) {
            this.idNameMap = {};
            if (this.element.valueOptions &&
                Array.isArray(this.element.valueOptions)) {
                this.element.valueOptions?.forEach((item) => {
                    this.idNameMap[item.key] = item.label || item.name;
                });
            }
        }
        else if (input && typeof input == 'object' && this.element.fType == 7) {
            let tempKeytomap = structuredClone(this.keyToMap);
            if (isNotPresent(input[this.keyToMap])) {
                tempKeytomap = 'key';
            }
            this.idNameMap = {};
            // this.idNameMap[input[this.keyToMap]] = input.name;
            this.idNameMap[input[tempKeytomap]] = input.name
                ? input['name']
                : input['label'];
        }
        // else if(input && this.element.fType == 4){
        //   this.idNameMap = {}
        //   this.element.valueOptions?.forEach((item:any) => {
        //     this.idNameMap[item.key] = item.label
        //   });
        // }
        //if dropdown in multi-select
        if (input != null && typeof input === 'object') {
            if (!this.isDropdownLoaded) {
                if (this.element.fType != 8 && this.element.fType == 7) {
                    // this.element.valueOptions = [{ ...input, _id: input.key }];
                    this.element.valueOptions = [
                        {
                            ...input,
                            _id: input._id,
                            oldKey: input.key,
                            key: input._id,
                            label: input.name || input.label,
                        },
                    ];
                }
                else {
                    //fill valueOptions for type 8
                    if (input.length > 0 && typeof input[0] == 'object') {
                        this.element.valueOptions = input?.map((valueOption) => {
                            return {
                                _id: valueOption['_id'],
                                oldKey: valueOption['key'],
                                key: valueOption[this.keyToMap],
                                label: valueOption['name'] || valueOption['label'],
                            };
                        });
                    }
                }
            }
            if (this.element.fType != 8 && this.element.fType != 16) {
                // this.dropdownValue = input[this.keyToMap];
                let tempKeytomap = structuredClone(this.keyToMap);
                if (isNotPresent(input[this.keyToMap])) {
                    tempKeytomap = 'key';
                }
                this.dropdownValue = input[tempKeytomap];
                // this.dropdownValue = input['key'] ? input['key'] : input['_id'];
            }
            else if (this.element.fType != 8 &&
                this.element.fType != 16 &&
                this.element.fType == 7) {
                console.log('writevaluessssin dropdo');
                let tempKeytomap = structuredClone(this.keyToMap);
                if (isNotPresent(input[this.keyToMap])) {
                    tempKeytomap = 'key';
                }
                // this.dropdownValue = input['key'] ? input['key'] : input['_id'];
                this.dropdownValue = input[tempKeytomap];
                // console.log('calculatedVlueaa',structuredClone(this.dropdownValue),structuredClone(input))
            }
            else if (this.element.fType == 16) {
                this.dropdownValue = input;
            }
            else {
                if (Array.isArray(input) &&
                    input.length > 0 &&
                    typeof input[0] == 'object')
                    this.dropdownValue = input.map((i) => i[this.keyToMap]);
                else {
                    this.dropdownValue = structuredClone(this.element.fValue);
                }
            }
            this.unselectedOptions = this.getUnselectedOptions();
        }
        else {
            if (typeof input == 'number' && this.element.valueType != 2) {
                this.dropdownValue = input + '';
            }
            else {
                this.dropdownValue = input;
            }
            this.unselectedOptions = this.getUnselectedOptions();
        }
        if (this.element.valueType == 2) {
            this.element.fValue = parseFloat(this.element.value);
            input = parseFloat(input);
        }
    }
    openSeeMoreModal(select) {
        select.close();
        //recalculating idnameMap
        if (((Array.isArray(this.element.fValue) || this.element.fValue == null) &&
            this.element.fType == 8) ||
            this.element.fType == 9 ||
            this.element.fType == 7) {
            this.idNameMap = {};
            this.element.valueOptions?.forEach((item) => {
                this.idNameMap[item[this.keyToMap]] = item.name || item.label;
            });
        }
        else if (this.element.fType == 4 || this.element.fType == 16) {
            this.idNameMap = {};
            this.element.valueOptions?.forEach((item) => {
                this.idNameMap[item.key] = item.label;
            });
        }
        const valueMap = new Map();
        // this.fvalueCopy.forEach((item:any) => valueMap.set(item.key?item.key:item._id, item.label?item.label:item.name));
        // this.element.fValue.forEach((item:any) => valueMap.set(item.key?item.key:item._id, item.label?item.label:item.name));
        // console.log('mappppp',valueMap,valueMap.values(),this.fvalueCopy,this.element.fValue)
        //commenting for now
        // if (
        //   this.fvalueCopy?.length > 0 &&
        //   this.element?.fValue?.length > 0 &&
        //   arraysAreDifferent(this.fvalueCopy, this.element.fValue)
        // ) {
        //   if (this.fvalueCopy.length > 0 && typeof this.fvalueCopy[0] == 'object') {
        //     this.element.fValue = [
        //       ...this.fvalueCopy
        //         .slice(0, 6)
        //         .filter((item: any) => this.element.fValue.includes(item._id)),
        //       ...this.fvalueCopy.slice(6),
        //     ];
        //   }
        //   if (this.fvalueCopy.length > 0 && typeof this.fvalueCopy[0] == 'string') {
        //     this.element.fValue = [
        //       ...this.fvalueCopy
        //         .slice(0, 6)
        //         .filter((item: any) => this.element.fValue.includes(item)),
        //       ...this.fvalueCopy.slice(6),
        //     ];
        //   }
        // }
        //recalculating fvalueCount
        if (this.element.fValue)
            this.fValueCount = this.element.fValue.length;
        if ((typeof this.element.fValue == 'string' ||
            typeof this.element.fValue == 'number' ||
            typeof this.element.fValue == 'object') &&
            (this.element.fType == 7 || this.element.fType == 4) &&
            this.element.fValue != null)
            this.fValueCount = 1;
        let data = {
            fValueCopy: this.fvalueCopy,
            fValueMap: this.idNameMap,
            fValue: this.element.fValue,
            fType: this.element.fType,
            fValueCount: this.fValueCount,
            valueOptions: this.element.valueOptions,
            apiInput: this.apiInput,
            isMultiple: this.isMultiple,
            totalCount: this.totalCount,
            key: this.element.key,
            queryKey: this.element.relation?.queryKey || 'key',
        };
        if (!this.magicModeEnabled || this.inMagicModal) {
            // element['collection'] = this.collection;
            const openDialog = this.dialog.open(SeeMoreModalComponent, {
                // height: '75vh',
                // width: '60vw',
                height: '75vh',
                width: '75vw',
                data: data,
            });
            openDialog.afterClosed().subscribe((result) => {
                if (result != null) {
                    console.log('final data in dropdown', result);
                    //change the value type
                    if (this.element.valueType == REV_VALUETYPE_ENUM['ARRAY_OF_INTEGER']) {
                        if (Array.isArray(result.returnData)) {
                            result.returnData = result.returnData.map((str) => parseInt(str, 10));
                        }
                    }
                    else if (this.element.valueType == REV_VALUETYPE_ENUM['ARRAY_OF_FLOAT']) {
                        if (Array.isArray(result.returnData)) {
                            result.returnData = result.returnData.map((str) => parseFloat(str));
                        }
                    }
                    console.log('final data in dropdown after', result);
                    this.element.fValue = result.returnData;
                    this.fvalueCopy = result.returnData;
                    //adding new valueoptions without duplication
                    if (this.element.valueOptions)
                        this.element.valueOptions = this.mergeArraysWithoutDuplicates(this.element?.valueOptions, result.valueOptions);
                    this.dropdownValue = result.returnData;
                    this.isDropdownValueArray = this.checkDropdownValueisArray();
                    this.unselectedOptions = this.getUnselectedOptions();
                    //recalculating idNameMap
                    if ((this.element.fType != 4 &&
                        this.element.fType != 16 &&
                        (Array.isArray(this.element.fValue) ||
                            this.element.fValue == null)) ||
                        this.element.fType == 9 ||
                        this.element.fType == 7) {
                        this.idNameMap = {};
                        this.element.valueOptions?.forEach((item) => {
                            this.idNameMap[item[this.keyToMap]] = item.name || item.label;
                        });
                    }
                    else if (this.element.fType == 4 || this.element.fType == 16) {
                        this.idNameMap = {};
                        this.element.valueOptions?.forEach((item) => {
                            this.idNameMap[item.key] = item.label;
                        });
                    }
                    // this.idFvalue={key:result,label:"STS Slave 1"}
                    // this.element.valueOptions?.push({key:result,name:"STS Slave 1",_id:result})
                    this.element = structuredClone(this.element);
                    this.element = { ...this.element };
                    if (this.element.key) {
                        if (HARDCODE_AFFECTED.hasOwnProperty(this.element.key)) {
                            this.commonService.setHardCodeAffected({
                                changed: this.element.key,
                                type: this.element.type,
                                value: result.returnData,
                                action: 'change',
                            });
                        }
                    }
                    this.onChange(result.returnData);
                    this.valueChange.emit({
                        value: result.returnData,
                        key: this.element.key,
                    });
                }
                if (result == null || result == undefined) {
                }
            });
        }
    }
    registerOnChange(onChange) {
        this.onChange = onChange;
    }
    registerOnTouched(onTouched) { }
    //used for some mat-icon??
    setValue(value) {
        this.element.fValue = value;
        if (this.element.cta) {
            this.element['resourceId'] = this.resourceId;
            this.commonService.callCta(this.element);
        }
    }
    //used for icon dropdown
    giveValueOptionsLabel(value) {
        let label = '';
        if (this.element.valueOptions) {
            this.element.valueOptions?.forEach((option) => {
                if (option.key == value) {
                    label = option.label;
                }
            });
            return label;
        }
    }
    //for search filtering
    filterOptions(event) {
        const query = this.searchQuery.toLowerCase();
        // Ensure that valueOptions exists before trying to filter
        if (this.element.valueOptions && this.searchQuery != '') {
            // Filter options based on the search query
            this.filteredOptions = this.element.valueOptions.map((option) => {
                const matches = option.label.toLowerCase().includes(query);
                // Set the 'hidden' property to true for non-matching options
                return {
                    ...option,
                    hidden: !matches,
                };
            });
        }
        else if (this.searchQuery == '') {
            this.filteredOptions = this.filteredOptions.map((option) => {
                return {
                    ...option,
                    hidden: false,
                };
            });
        }
    }
    inputClicked(event) {
        event.preventDefault();
        event.stopPropagation();
    }
    //for search in dropdown
    onClose() {
        this.searchQuery = '';
        //clearing filters on options
        if (this.filteredOptions && Array.isArray(this.filteredOptions))
            this.filteredOptions = this.filteredOptions?.map((option) => {
                return {
                    ...option,
                    hidden: false,
                };
            });
        if (this.tableInput !== undefined) {
            for (let aff of this.element?.affectee || []) {
                if (!!aff &&
                    !!aff.action &&
                    aff.action.includes(AFFECTED_ACTION['onChange'])) {
                    console.log('$affectee in dropdown ', this.element, aff);
                    this.commonService.setTableCardValueChanges({
                        id: this.rowId,
                        aff: aff,
                    });
                    // this.commonService.setApplyAffectee(aff);
                }
            }
        }
    }
    getUnselectedOptions() {
        if (!this.dropdownValue)
            return this.element.valueOptions || [];
        const selectedKeys = Array.isArray(this.dropdownValue)
            ? this.dropdownValue
            : [this.dropdownValue];
        if ((this.element.fType == 4 &&
            this.element.valueType != REV_VALUETYPE_ENUM['BOOLEAN']) ||
            this.element.fType == 16) {
            let options = [];
            if (this.element.valueOptions &&
                Array.isArray(this.element.valueOptions)) {
                options = this.element.valueOptions;
            }
            if (typeof selectedKeys[0] == 'string') {
                return options.filter((opt) => !selectedKeys.includes(String(opt[this.keyToMap])));
            }
            else {
                return options.filter((opt) => !selectedKeys.includes(opt[this.keyToMap]));
            }
        } //for boolean
        else if (this.element.fType == 0 ||
            this.element.valueType == REV_VALUETYPE_ENUM['BOOLEAN']) {
            if (typeof selectedKeys[0] == 'boolean') {
                let options = [];
                if (this.element.valueOptions &&
                    Array.isArray(this.element.valueOptions)) {
                    options = this.element.valueOptions;
                }
                return options.filter((opt) => !selectedKeys.includes(Boolean(opt[this.keyToMap])));
            }
            else if (typeof selectedKeys[0] == 'string') {
                let options = [];
                if (this.element.valueOptions &&
                    Array.isArray(this.element.valueOptions)) {
                    options = this.element.valueOptions;
                }
                return options.filter((opt) => !selectedKeys.includes(String(opt[this.keyToMap])));
            }
            else {
                return [];
            }
        }
        else {
            // console.log("At this point in dropdown")
            let options = [];
            if (this.element.valueOptions &&
                Array.isArray(this.element.valueOptions)) {
                options = this.element.valueOptions;
            }
            return options.filter((opt) => !selectedKeys.includes(opt['_id'] || opt['key']));
        }
    }
    getOptionLabel(optionKey) {
        if (!optionKey)
            return '';
        const option = this.element.valueOptions?.find((opt) => opt[this.keyToMap] === optionKey);
        return option?.label || option?.name || '';
    }
    checkDropdownValueisArray() {
        return Array.isArray(this.dropdownValue);
    }
    isEditable() {
        return (this.element.edit && !this.element.edit.isEditable);
    }
    hasAccess() {
        const navbarFieldsData = this.commonService?.getNavbarFieldsData();
        // 🔄 Find related modals for each source
        const roleId = this.commonService?.getUserCredentials().roleId;
        const relatedModal = navbarFieldsData?.find((field) => field.key === this.element.relation?.source);
        if (relatedModal &&
            relatedModal.accessControl &&
            !relatedModal?.access['updt']?.includes(roleId)) {
            return false;
        }
        return true;
    }
    mergeArraysWithoutDuplicates(arr1, arr2) {
        const map = new Map();
        for (const item of arr1) {
            map.set(item.key, item);
        }
        for (const item of arr2) {
            map.set(item.key, item);
        }
        return Array.from(map.values());
    }
    startLoader() {
        if (this.element.fType == 6 ||
            this.element.fType == 7 ||
            this.element.fType == 8 ||
            this.element.fType == 9) {
            this.isLoading = true;
            this.isDropdownLoaded = false;
            this.showSeeMore = false;
            console.log('loader true');
        }
    }
    clearSelection(event) {
        event.stopPropagation();
        this.dropdownValue = null;
        this.element.fValue = null;
        this.idFvalue = null;
        this.onChange(null);
    }
};
__decorate([
    Input()
], DropdownComponent.prototype, "element", void 0);
__decorate([
    Input()
], DropdownComponent.prototype, "insideTableCard", void 0);
__decorate([
    Input()
], DropdownComponent.prototype, "rowId", void 0);
__decorate([
    Input()
], DropdownComponent.prototype, "tableId", void 0);
__decorate([
    Input()
], DropdownComponent.prototype, "affectedValue", void 0);
__decorate([
    Input()
], DropdownComponent.prototype, "magicModeEnabled", void 0);
__decorate([
    Input()
], DropdownComponent.prototype, "inMagicModal", void 0);
__decorate([
    Input()
], DropdownComponent.prototype, "isLoading", void 0);
__decorate([
    Input()
], DropdownComponent.prototype, "isTimeDropDown", void 0);
__decorate([
    Input()
], DropdownComponent.prototype, "isIcon", void 0);
__decorate([
    Input()
], DropdownComponent.prototype, "resourceId", void 0);
__decorate([
    Output()
], DropdownComponent.prototype, "selectEmitter", void 0);
__decorate([
    Input()
], DropdownComponent.prototype, "tableInput", void 0);
__decorate([
    Input()
], DropdownComponent.prototype, "valueOptions", void 0);
__decorate([
    Output()
], DropdownComponent.prototype, "valueChange", void 0);
__decorate([
    ViewChild('labelContent')
], DropdownComponent.prototype, "labelContent", void 0);
__decorate([
    ViewChild('dropdown')
], DropdownComponent.prototype, "dropdown", void 0);
DropdownComponent = __decorate([
    Component({
        selector: 'app-dropdown',
        templateUrl: './dropdown.component.html',
        styleUrls: ['./dropdown.component.scss'],
        providers: [
            {
                provide: NG_VALUE_ACCESSOR,
                multi: true,
                useExisting: DropdownComponent,
            },
        ],
    })
], DropdownComponent);
export { DropdownComponent };
//# sourceMappingURL=dropdown.component.js.map