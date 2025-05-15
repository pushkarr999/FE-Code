import { __decorate } from "tslib";
import { Component, EventEmitter, Input, Output, } from '@angular/core';
import { MagicSeeMoreComponent } from 'src/app/core/modules/magic/magic-see-more/magic-see-more.component';
import { REV_TYPE_ENUM, } from 'src/app/utilities/constants/constants';
import { formatUnixTimestamp } from 'src/app/utilities/helpers';
import { ToasterComponent } from 'src/app/shared/atomicComponents/toaster/toaster.component';
let MagicDropdownComponent = class MagicDropdownComponent {
    constructor(cdr, commonService, activatedRoute, backendService, router, dialog, snackBar) {
        this.cdr = cdr;
        this.commonService = commonService;
        this.activatedRoute = activatedRoute;
        this.backendService = backendService;
        this.router = router;
        this.dialog = dialog;
        this.snackBar = snackBar;
        this.selectEmitter = new EventEmitter();
        this.changeValueOptions = new EventEmitter();
        this.isInsideModal = false;
        this.isTimeDropdown = false;
        this.showClearSelection = false;
        this.isLoading = false;
        this.isEmpty = false;
        this.idOrKey = '_id';
        this.updatedValueOptions = [];
        this.currentCount = 0;
        this.isExpr = false;
    }
    ngOnInit() {
        if (this.element?.showClearSelection) {
            this.showClearSelection = this.element?.showClearSelection;
        }
        if (this.isTimeDropdown) {
            const date = Date.now();
            this.element.valueOptions?.forEach((value) => {
                value.label = formatUnixTimestamp(date, value.key);
            });
        }
        if (this.element &&
            this.element.key &&
            ['exprvalue', 'exprfields', 'exproperator'].includes(this.element.key)) {
            this.isExpr = true;
        }
        else {
            this.isExpr = false;
        }
        if (this.element.key == 'saveSearch' &&
            this.element.valueOptions?.length == 0) {
            this.isLoading = true;
        }
        this.queryParamsSubscription = this.activatedRoute.queryParams.subscribe((params) => {
            if (params['collection'] != undefined) {
                this.collection = params['collection'];
            }
        });
        if (this.element.key === 'viewMaps' &&
            typeof this.element.fValue === 'object') {
            this.element.fValue = this.element.fValue._id;
            this.elementFValue = this.element.fValue._id;
        }
        else {
            this.elementFValue = this.element.fValue;
        }
        if (this.element.valueOptions) {
            this.currentCount = this.element.valueOptions.length;
        }
        this.isDropdownMultiSelect();
        console.log('Value options in dropdown magic ', structuredClone(this.element.valueOptions));
        this.element.valueOptions = this.element.valueOptions?.filter((valOp) => valOp.key != undefined);
        this.updatedValueOption();
        let timer;
        let count = 0;
        const updateValOptions = () => {
            let empty = false;
            if (this.element && this.element.valueOptions) {
                for (let valOp = 0; valOp < this.element.valueOptions.length; valOp++) {
                    if ((valOp < 1 &&
                        Object.keys(this.element.valueOptions[valOp]).length === 0) ||
                        this.element.valueOptions.length === 0) {
                        empty = true;
                    }
                }
                if (empty && count < 5) {
                    timer = setTimeout(updateValOptions, 500);
                    count++;
                }
                else {
                    // this.updatedValueOptions = this.element.valueOptions
                    this.updatedValueOption();
                    if (timer)
                        clearTimeout(timer);
                }
            }
        };
        timer = setTimeout(updateValOptions, 500);
        // !TEMPORARILY DISABLING DEFAULTVIEW DROPDOWN
        if (this.element.key?.includes('defaultView')) {
            this.element.edit.isEditable = false;
        }
        this.idOrKey = 'key';
        // }
        // else{
        //   this.idOrKey = '_id'
        // }
        console.log('Element in magic dropdown is here idOrKey ', this.idOrKey);
        if (this.element.fValue) {
            // ! need for this is in expression builder
            // this.selectEmitter.emit({
            //   value: this.element.fValue,
            // });
            // this.element.fValue='1'
        }
        //condition for empty valueOptions
        if (this.element.valueOptions &&
            (this.element.valueOptions.length == 0 ||
                (this.element.valueOptions.length == 1 &&
                    Object.keys(this.element.valueOptions).length === 0))) {
            this.isEmpty = true;
        }
        // ----why is this needed on ngOnInit
        if (this.element.key === 'exprvalue' &&
            [
                REV_TYPE_ENUM['MANY2MANY'],
                REV_TYPE_ENUM['MANY2ONE'],
                REV_TYPE_ENUM['ONE2MANY'],
            ].includes(this.element.fType)) {
            // this.getExpressionValue();
            // this.element = structuredClone(this.element)
        }
    }
    ngOnDestroy() {
        this.queryParamsSubscription?.unsubscribe();
    }
    isDropdownMultiSelect() {
        if (this.element.elementType == 8 ||
            (this.element.key !== 'exprvalue' &&
                this.element.key !== 'exproperator' &&
                (this.element.fType == REV_TYPE_ENUM['MANY2MANY'] ||
                    this.element.fType == REV_TYPE_ENUM['MULTI_SELECTION'])) ||
            (this.element.key === 'exprvalue' &&
                this.element.expr_operator != undefined &&
                ['in', 'nin'].includes(this.element.expr_operator))) {
            this.element['isMultiSelect'] = true;
            if (!Array.isArray(this.elementFValue) &&
                typeof this.elementFValue !== 'object') {
                this.elementFValue = [this.elementFValue];
            }
        }
        else {
            // console.log('elementFValue', this.element);
            if (this.element['isMultiSelect'] == undefined)
                this.element['isMultiSelect'] = false;
            if (Array.isArray(this.elementFValue)) {
                this.elementFValue = this.elementFValue[0];
            }
        }
    }
    ngOnChanges(changes) {
        if (changes['element']) {
            // this.updatedValueOption()
            this.isDropdownMultiSelect();
            this.cdr.detectChanges(); // Ensure changes are reflected
        }
    }
    changeViewType() {
        console.log('viewType changed..');
    }
    selectionChange(event) {
        if (event.value != undefined) {
            console.log('Selected option in magic dropdown ', event);
            this.element.fValue = event.value;
            this.elementFValue = event.value;
            const valueChangeOption = this.updatedValueOptions.find((uValOp) => uValOp.key === event.value);
            console.log('Selected option in magic dropdown valueChangeOption ', valueChangeOption);
            if (valueChangeOption != undefined) {
                //! Commenting it for now can't recollect why we are pushing
                // this.element.valueOptions?.push(valueChangeOption);
            }
            this.updatedValueOption();
            this.selectEmitter.emit(event);
            this.changeValueOptions.emit(this.updatedValueOptions);
        }
    }
    callApi() {
        console.log('saveSearchout', this.element);
        // this.element.valueOptions?.length == 0 &&
        if (this.element.key == 'saveSearch' &&
            this.element.fType == REV_TYPE_ENUM['MANY2ONE']) {
            this.getDefaultSearch();
        }
        else if (this.element.fType === REV_TYPE_ENUM['MANY2MANY'] &&
            ['access.view', 'access.control'].includes(this.element.key)) {
            this.getRoles();
        }
        else if (this.element.key === 'viewMaps' &&
            this.element.fType === REV_TYPE_ENUM['MANY2ONE']) {
            this.getViewMapList();
        }
        else if (this.element.key === 'exprfields') {
            // this.getFields();
        }
        else if (this.element.key === 'exprvalue' &&
            [
                REV_TYPE_ENUM['MANY2MANY'],
                REV_TYPE_ENUM['MANY2ONE'],
                REV_TYPE_ENUM['ONE2MANY'],
            ].includes(this.element.fType)) {
            this.getExpressionValue();
        }
        else {
        }
    }
    getDefaultSearch() {
        this.currentCount = 0;
        if (this.currentCount == 0) {
            const userCredentials = this.commonService.getUserCredentials();
            const apitInput = {
                orgs_id: userCredentials.orgId,
                users_id: userCredentials.userId,
                roles_id: userCredentials.roleId,
                fields: {
                    listTable: {
                        _id: 1,
                        name: 1,
                        sort: '_id sort 1',
                        limit: 'listTable limit 6',
                        skip: 'listTable skip 0',
                        // query: "state eq 0 and _id ne '00000000'",
                        query: `dbConfig.source eq '${this.collection}' and state eq 0 and fType eq 13`,
                        // query: ``,
                    },
                    paginator: {
                        _id: 1,
                        query: `dbConfig.source eq '${this.collection}' and state eq 0 and fType eq 13`,
                    },
                    query: '',
                },
                collection: 'fields',
            };
            this.isLoading = true;
            this.backendService.readv4(apitInput).subscribe((result) => {
                console.log('result of GetSavedSearch ');
                const options = [
                //   { key: '00000000', label: 'Generic View Map' },
                ];
                if (result?.result?.data?.listTable) {
                    result.result.data.listTable.forEach((value) => {
                        options.push({
                            key: value._id,
                            label: value.name,
                        });
                    });
                }
                if (result?.result?.data?.listTable == null || options.length == 0) {
                    this.isEmpty = true;
                }
                else {
                    this.isEmpty = false;
                }
                console.log('property property ', options);
                this.element.valueOptions = options;
                this.currentCount = result.result.data.paginator;
                this.updatedValueOption();
                this.isLoading = false;
            }, (err) => {
                this.isLoading = false;
                this.isEmpty = true;
                console.error('Error in GetSavedSearch ', err);
            });
        }
    }
    getRoles() {
        // if(this.currentCount == 0 || (this.element.valueOptions && this.element.valueOptions.length < 6 && this.currentCount != 0)){
        this.currentCount = 0;
        this.isLoading = true;
        const userCredentials = this.commonService.getUserCredentials();
        let limit = 6;
        let query = 'state eq 0';
        // if(this.element.fValue && Array.isArray(this.element.fValue)){
        //   query += ` and _id nin [${this.element.fValue.map(fv => `'${fv}'`).join(", ")}]`
        // }
        const data = {
            orgs_id: userCredentials.orgId,
            // departments_id: '00000001',
            users_id: userCredentials.userId,
            roles_id: userCredentials.roleId,
            fields: {
                // projection: {
                listTable: {
                    // label: 1,
                    _id: 1,
                    name: 1,
                    query: query,
                    limit: `listTable limit ${limit}`,
                    skip: 'listTable skip 0',
                    // type: 1,
                    // valueOptions: 1,
                    // 'dbConfig.source': 1,
                },
                paginator: { _id: 1, query: 'state eq 0' },
                // },
            },
            // query: '',
            // [
            //   ['roleListTable', 'skip', 0], // 338 for valOption Field
            //   // ['fieldListTable', 'limit', 5], // 5 for valOption Field
            //   // ["name","groupList",""]
            //   // ['dbConfig.source', 'eq', 'roles'], //!CHECK
            // ],
            fieldViews: [
            // '00002105',
            // '00002106',
            // '00002107',
            // '00000125',
            // '00000124',
            // '00000123',
            // '00000130',
            // '00000211',
            // '00001726',
            // '00001730',
            ],
            // },
            collection: 'roles',
        };
        // this.existingFieldList = [];
        this.backendService.readv4(data).subscribe((result) => {
            // this.roleList = result.result.data.listTable;
            console.log('Element in getRoles api ', this.element);
            // if(this.element.valueOptions && this.element.valueOptions.length > 0){
            //   this.element.valueOptions = [...this.element.valueOptions, ...result.result.data.listTable.map((lT: any) => ({...lT, key: lT._id, label: lT.name}))]
            // }else{
            //   this.element.valueOptions = result.result.data.listTable.map((lT: any) => ({...lT, key: lT._id, label: lT.name}))
            // }
            if (result.result.data.listTable) {
                if (this.element.valueOptions &&
                    this.element.valueOptions?.length > 0) {
                    result.result.data.listTable.forEach((lT) => {
                        const getIndex = this.element.valueOptions?.findIndex((valOp) => valOp.key === lT.key);
                        if (getIndex == -1) {
                            this.element.valueOptions?.push({ ...lT, label: lT.name });
                        }
                    });
                    if (this.element.valueOptions.length > 6) {
                        this.element.valueOptions.splice(this.element.valueOptions.length, 1);
                    }
                }
                else {
                    this.element.valueOptions = result.result.data.listTable.map((data) => {
                        return {
                            key: data._id,
                            label: data.name,
                            ...data,
                        };
                    });
                }
                this.currentCount =
                    result.result.data.paginator + this.element.valueOptions?.length;
                this.isEmpty = false;
            }
            else {
                this.isEmpty = true;
            }
            // for(let i = 0; i < 30; i++){
            //   if(i % 2 == 0){
            //     this.element.valueOptions?.push({...this.element.valueOptions[0], key: i, label: `${this.element.valueOptions[0].label}${i}`})
            //   }else{
            //     this.element.valueOptions?.push({...this.element.valueOptions[1], key: i, label: `${this.element.valueOptions[1].label}${i}`})
            //   }
            // }
            this.updatedValueOption();
            this.isLoading = false;
        }, (err) => {
            this.isEmpty = true;
            this.isLoading = false;
        });
        // }else{
        //   this.updatedValueOption()
        // }
    }
    getViewMapList() {
        this.currentCount = 0;
        this.isLoading = true;
        const userCredentials = this.commonService.getUserCredentials();
        let query = 'viewType ne 4';
        if (!Array.isArray(this.element.fValue) &&
            typeof this.element.fValue !== 'object') {
            query += ` and _id nin ['${this.element.fValue}']`;
        }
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
                    query: query, // and _id eq '00000058'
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
        this.backendService.readv4(data).subscribe((result) => {
            console.log('!! response from read', result);
            if (result.result.data.listTable) {
                if (this.element.valueOptions &&
                    this.element.valueOptions?.length > 0) {
                    result.result.data.listTable.forEach((lT) => {
                        this.element.valueOptions?.push({
                            ...lT,
                            key: lT._id,
                            label: lT.name,
                        });
                    });
                    if (this.element.valueOptions.length > 6) {
                        this.element.valueOptions.splice(this.element.valueOptions.length, 1);
                    }
                }
                else {
                    this.element.valueOptions = result.result.data.listTable.map((data) => {
                        return {
                            key: data._id,
                            label: data.name,
                            ...data,
                        };
                    });
                }
                this.currentCount =
                    result.result.data.paginator + this.element.valueOptions?.length;
                this.isEmpty = false;
            }
            else {
                this.isEmpty = true;
            }
            this.updatedValueOption();
            this.isLoading = false;
            // this.isEmpty = false;
            // const viewMapId=this.commonService.getViewDetails().viewMapId
            // this.viewMapList.fValue=structuredClone(viewMapId)
        }, (error) => {
            this.isLoading = false;
            this.isEmpty = true;
            console.log('!! error from read', error);
        });
    }
    openSeeMore(event, select) {
        select.close();
        event.stopPropagation();
        let selectedElement;
        if (typeof this.element.fValue == 'string') {
            selectedElement = this.element.valueOptions?.filter((valOp) => valOp[this.idOrKey] == this.element.fValue);
            console.log('Selected element see more magic dropdown ', selectedElement);
        }
        else if (Array.isArray(this.element.fValue) &&
            typeof this.element.fType === 'object') {
        }
        const data = {
            name: this.element.name,
            valueOptions: this.element.valueOptions?.filter((valOp) => valOp.key != 'see_more'),
            fValue: this.element.fValue,
            element: this.element,
        };
        const seeMore = this.dialog.open(MagicSeeMoreComponent, {
            // height: '75vh',
            // width: '60vw',
            height: '80%', // 55rem
            width: '79%', // 35rem
            panelClass: 'custom-panel-class',
            data: data,
        });
        seeMore.afterClosed().subscribe((result) => {
            if (result) {
                console.log('Magic dropdown see more close event ', result);
                this.element.fValue = result.returnData;
                this.elementFValue = result.returnData;
                if ((this.element.key === 'viewMaps' ||
                    this.element.key === 'exprfields' ||
                    this.element.key === 'exprvalue' ||
                    this.element.key === 'saveSearch') &&
                    result.valueoptions.length != 0) {
                    this.element.valueOptions?.unshift(result.valueoptions[0]);
                }
                else if (this.element.isMultiSelect &&
                    this.element.valueOptions &&
                    result.valueoptions.length != 0) {
                    this.element.valueOptions = [
                        ...result.valueoptions,
                        ...this.element.valueOptions,
                    ];
                }
                // else if(this.element.key === 'exprfields' && result.valueoptions.length != 0){
                //   this.element.fValue = { ...result.valueoptions[0], field: result.returnData }
                // }
                this.updatedValueOption();
                this.selectEmitter.emit({ value: this.element.fValue });
                this.changeValueOptions.emit(this.updatedValueOptions);
                if (this.element.key === 'viewMaps' &&
                    typeof this.element.fValue === 'object') {
                    this.element.fValue = this.element.fValue._id;
                    this.elementFValue = this.element.fValue._id;
                }
            }
        });
    }
    dataMapping(data) {
        return data[this.idOrKey];
    }
    updatedValueOption() {
        // if(templateIP == null){
        if (this.element && this.element.valueOptions) {
            console.log('Value options in dropdown magic updatedValueOptions ', this.element.valueOptions);
            if (this.element.valueOptions.length > this.currentCount) {
                this.currentCount = this.element.valueOptions.length;
            }
            let empty = false;
            for (let valOp = 0; valOp < this.element.valueOptions.length; valOp++) {
                if (valOp < 1 &&
                    Object.keys(this.element.valueOptions[valOp]).length === 0) {
                    empty = true;
                }
            }
            const fValue = this.element.fValue;
            let maxItem = 6;
            if (this.element.valueOptions?.length > maxItem ||
                this.currentCount > maxItem) {
                let newValOptions = [];
                let tempValueOptions = this.element.valueOptions;
                this.updatedValueOptions.forEach((uValOp) => {
                    const dupIndex = this.element.valueOptions?.findIndex((valOp) => valOp.key === uValOp.key);
                    if (dupIndex === -1)
                        tempValueOptions.push(uValOp);
                });
                if (fValue != undefined &&
                    !Array.isArray(fValue) &&
                    typeof fValue !== 'object') {
                    const fValueIndex = this.element.valueOptions.findIndex((valOp) => valOp.key === fValue);
                    if (fValueIndex != -1) {
                        const fValueItem = this.element.valueOptions[fValueIndex];
                        // tempValueOptions = [...this.element.valueOptions.slice(0, fValueIndex), ...this.element.valueOptions.slice(fValueIndex+1)]
                        newValOptions.push(fValueItem);
                    }
                }
                else if (Array.isArray(fValue)) {
                    for (let fV of fValue) {
                        const fValueIndex = this.element.valueOptions.findIndex((valOp) => valOp.key === fV);
                        if (fValueIndex != -1) {
                            const fValueItem = this.element.valueOptions[fValueIndex];
                            // console.log("Element valueOptions before updating slice element start ", this.element.valueOptions.slice(0, fValueIndex), " slice element end ", this.element.valueOptions.slice(fValueIndex + 1), " fValueIndex ", fValueIndex)
                            // tempValueOptions = [...this.element.valueOptions.slice(0, fValueIndex), ...this.element.valueOptions.slice(fValueIndex+1)]
                            newValOptions.push(fValueItem);
                        }
                    }
                }
                // if(newValOptions.length != 0) maxItem = maxItem - newValOptions.length < 0 ? 0 : maxItem - newValOptions.length
                tempValueOptions.forEach((valOp, index) => {
                    if (newValOptions.length < maxItem) {
                        const dupIndex = newValOptions.findIndex((newValOp) => newValOp.key === valOp.key);
                        if (dupIndex === -1) {
                            newValOptions.push(valOp);
                        }
                    }
                });
                if (this.currentCount >= maxItem &&
                    !newValOptions.find((valOp) => valOp.key === 'see_more')) {
                    console.log('Magic dropdown updatedValueOptions currentcount add see more');
                    newValOptions.push({
                        label: 'See More',
                        key: 'see_more',
                        field_id: 'see_more',
                    });
                }
                console.log('Magic dropdown updatedValueOptions currentcount newValOptions ', newValOptions);
                this.updatedValueOptions = newValOptions.filter((newValOp) => newValOp.key != undefined);
            }
            else if (!empty) {
                let newValOptions = [];
                let tempValueOptions = this.element.valueOptions;
                // if(fValue != undefined && !Array.isArray(fValue) && typeof fValue !== 'object'){
                //   const spliceIndex = this.element.valueOptions.findIndex(valOp => valOp.key === fValue)
                //   if(spliceIndex != -1){
                //     const fVlaueItem = this.element.valueOptions[spliceIndex]
                //     tempValOptions = [...this.element.valueOptions.slice(0, spliceIndex), ...this.element.valueOptions.slice(spliceIndex + 1)]
                //     newValOptions.unshift(fVlaueItem)
                //   }
                // }else if(Array.isArray(fValue)){
                //   for(let fV of fValue){
                //     const spliceIndex = this.element.valueOptions.findIndex(valOp => valOp.key === fV)
                //     if(spliceIndex != -1){
                //       const fVlaueItem = this.element.valueOptions[spliceIndex]
                //       // tempValOptions.splice(spliceIndex, 1)
                //       tempValOptions = [...this.element.valueOptions.slice(0, spliceIndex), ...this.element.valueOptions.slice(spliceIndex + 1)]
                //       newValOptions.unshift(fVlaueItem)
                //     }
                //   }
                // }
                // newValOptions = [...newValOptions, ...tempValOptions]
                this.updatedValueOptions.forEach((uValOp) => {
                    const dupIndex = this.element.valueOptions?.findIndex((valOp) => valOp.key === uValOp.key);
                    if (dupIndex === -1)
                        tempValueOptions.push(uValOp);
                });
                if (fValue != undefined &&
                    !Array.isArray(fValue) &&
                    typeof fValue !== 'object') {
                    const fValueIndex = this.element.valueOptions.findIndex((valOp) => valOp.key === fValue);
                    if (fValueIndex != -1) {
                        const fValueItem = this.element.valueOptions[fValueIndex];
                        // tempValueOptions = [...this.element.valueOptions.slice(0, fValueIndex), ...this.element.valueOptions.slice(fValueIndex+1)]
                        newValOptions.push(fValueItem);
                    }
                }
                else if (Array.isArray(fValue)) {
                    for (let fV of fValue) {
                        const fValueIndex = this.element.valueOptions.findIndex((valOp) => valOp.key === fV);
                        if (fValueIndex != -1) {
                            const fValueItem = this.element.valueOptions[fValueIndex];
                            // console.log("Element valueOptions before updating slice element start ", this.element.valueOptions.slice(0, fValueIndex), " slice element end ", this.element.valueOptions.slice(fValueIndex + 1), " fValueIndex ", fValueIndex)
                            // tempValueOptions = [...this.element.valueOptions.slice(0, fValueIndex), ...this.element.valueOptions.slice(fValueIndex+1)]
                            newValOptions.push(fValueItem);
                        }
                    }
                }
                // if(newValOptions.length != 0) maxItem = maxItem - newValOptions.length < 0 ? 0 : maxItem - newValOptions.length
                tempValueOptions.forEach((valOp, index) => {
                    // if (newValOptions.length < maxItem) {
                    const dupIndex = newValOptions.findIndex((newValOp) => newValOp.key === valOp.key);
                    if (dupIndex === -1) {
                        newValOptions.push(valOp);
                    }
                    // }
                });
                // if(newValOptions.length === 1 && Object.keys(newValOptions[0]).length === 0){
                //   newValOptions = []
                // }
                this.updatedValueOptions = newValOptions.filter((newValOp) => newValOp.key != undefined);
            }
            this.isLoading = false;
        }
    }
    onOpenChange(dropdown) {
        console.log('Elemen in magic dropdown onOpenChange ', structuredClone(this.element), ' element ', this.element);
        dropdown.toggle;
        if (this.element.key === 'sortBy') {
            this.currentCount = this.element.valueOptions?.length;
        }
        this.updatedValueOption();
    }
    onSelectClick(isOpen, event) {
        if (!isOpen)
            this.isLoading = true;
    }
    getFields() {
        this.currentCount = 0;
        this.isLoading = true;
        const dbConfigExpr = this.element && this.element['relation.expr']
            ? this.element['relation.expr']
            : `dbConfig.source eq '${this.collection}'`;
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
                    valueType: 1,
                    valueOptions: 1,
                    'dbConfig.dbType': 1,
                    'dbConfig.source': 1,
                    'relation.source': 1,
                    'relation.queryKey': 1,
                    query: `${dbConfigExpr} and state eq 0 and fType in [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 17, 18]`,
                    limit: `listTable limit 6`,
                    skip: 'listTable skip 0',
                    // query: `dbConfig.source eq ${this.collection}`,
                },
                paginator: { _id: 1 },
            },
            fieldViews: [
            // '00000125',
            // '00000124',
            // '00000123',
            // '00000130',
            // '00000211',
            // '00000212',
            ],
            // },
            collection: 'fields',
        };
        this.isLoading = true;
        this.backendService.readv4(data).subscribe((result) => {
            if (result.result.data.listTable) {
                if (this.element.valueOptions &&
                    this.element.valueOptions?.length > 0) {
                    result.result.data.listTable.forEach((lT) => {
                        const getIndex = this.element.valueOptions?.findIndex((valOp) => valOp.key === lT.key);
                        if (getIndex == -1) {
                            this.element.valueOptions?.push({ ...lT, label: lT.name });
                        }
                    });
                    if (this.element.valueOptions.length > 6) {
                        this.element.valueOptions.splice(this.element.valueOptions.length, 1);
                    }
                }
                else {
                    this.element.valueOptions = result.result.data.listTable.map((data) => {
                        return {
                            key: data._id,
                            label: data.name,
                            ...data,
                        };
                    });
                }
                this.isEmpty = false;
            }
            else {
                this.isEmpty = true;
            }
            this.currentCount =
                result.result.data.paginator + this.element.valueOptions?.length;
            this.updatedValueOption();
            this.isLoading = false;
            // this.isEmpty = false;
            // this.expression = this.expression.replaceAll(/\s/g, '');
            // this.expression = this.isMagicMode
            //   ? this.elementData.element['expr.user']
            //   : this.elementData.element.fValue;
            // if (this.expression != null) {
            //   this.expressionBuilderArray = parseInfixToJSON(this.expression);
            // } else {
            //   this.addNewRule();
            // }
            // console.log("Expression magic expression expressionBuilderArray ", this.expressionBuilderArray)
        }, (err) => {
            this.isLoading = false;
            this.isEmpty = true;
            console.log('getExistingFields error: ', err);
        });
    }
    getExpressionValue() {
        this.currentCount = 0;
        this.isLoading = true;
        const userInfo = this.commonService.userCredentials;
        const apiInput = {
            orgs_id: userInfo.orgId,
            users_id: userInfo.userId,
            roles_id: userInfo.roleId,
            fields: {
                listTable: {
                    name: 1,
                    limit: 'listTable limit 6',
                    skip: 'listTable skip 0',
                    [this.element['relation.queryKey'].key]: 1,
                },
                paginator: { _id: 1 },
            },
            collection: this.element['relation.source'].key,
        };
        let query = `state eq 0`;
        if (this.element.key == 'exprvalue' &&
            this.element['relation.source'].key == 'devices' &&
            this.element['relation.queryKey'].key == '_id' &&
            this.collection == 'reports') {
            console.log('MATCHING FIELD FOUND');
            //---------------get dtType
            let dtTypeValue = ['00000000'];
            let formValue = this.commonService.getGlobalFormValue();
            let newFormValue = [];
            let oldFormValue = [];
            if (formValue['newValue'].reportfilters23) {
                newFormValue = formValue['newValue'].reportfilters23.dtType;
                oldFormValue = formValue['oldValue'].reportfilters23.dtType;
            }
            else if (formValue['newValue'].reportfilters123) {
                newFormValue = formValue['newValue'].reportfilters123.dtType;
                oldFormValue = formValue['oldValue'].reportfilters123.dtType;
            }
            if (newFormValue) {
                dtTypeValue = newFormValue;
                dtTypeValue.push('00000000');
            }
            else if (oldFormValue) {
                dtTypeValue = ['00000000'];
                for (let val of oldFormValue) {
                    if (val['_id']) {
                        dtTypeValue.push(val['_id']);
                    }
                }
            }
            //------------------------------------------------
            query = `devicetypes_id in [${dtTypeValue.map((item) => {
                return `'${item?._id || item?.key || item}'`;
            })}] and state eq 0`;
        }
        apiInput.fields.listTable['query'] = query;
        const navbarFieldsData = this.commonService?.getNavbarFieldsData();
        // 🔄 Find related modals for each source
        const roleId = this.commonService?.getUserCredentials().roleId;
        const relatedModal = navbarFieldsData?.find((field) => field.key === apiInput.collection);
        console.log('$noACCESS ', roleId, relatedModal?.access);
        if (relatedModal &&
            relatedModal.accessControl &&
            !relatedModal?.access['updt']?.includes(roleId)) {
            this.isLoading = false;
            this.isEmpty = true;
            this.snackBar.openFromComponent(ToasterComponent, {
                duration: 5000,
                horizontalPosition: 'start',
                verticalPosition: 'bottom',
                data: {
                    isError: true,
                    title: 'An error has occurred',
                    message: `You do not  have access to ${relatedModal.name} collection`,
                },
            });
            return;
        }
        this.backendService.readv4(apiInput).subscribe((result) => {
            if (result.result.data.listTable) {
                if (this.element.valueOptions &&
                    this.element.valueOptions?.length > 0) {
                    if (Object.keys(this.element.valueOptions[0]).length == 0) {
                        this.element.valueOptions.shift();
                    }
                    result.result.data.listTable.forEach((lT) => {
                        let valOps = { ...lT, label: lT.name };
                        if (this.element['relation.queryKey'].key == '_id') {
                            valOps = { ...valOps, key: lT._id };
                        }
                        const getIndex = this.element.valueOptions?.findIndex((valOp) => valOp.key === valOps.key);
                        console.log('Element valueOptions before updating getIndex ', getIndex, ' ListTable ', lT);
                        if (getIndex == -1) {
                            this.element.valueOptions?.push(valOps);
                        }
                    });
                    if (this.element.valueOptions.length > 6) {
                        this.element.valueOptions.splice(this.element.valueOptions.length, 1);
                    }
                }
                else {
                    this.element.valueOptions = result.result.data.listTable.map((data) => {
                        let valOps = { ...data, label: data.name };
                        if (this.element['relation.queryKey'].key === '_id') {
                            valOps = { ...valOps, key: data._id };
                        }
                        return valOps;
                    });
                }
                console.log('Element valueOptions before updating ', structuredClone(this.element.valueOptions));
                this.isEmpty = false;
            }
            else {
                this.isEmpty = true;
            }
            this.currentCount =
                result.result.data.paginator + this.element.valueOptions?.length;
            this.updatedValueOption();
            this.isLoading = false;
            // this.isEmpty = false;
        }, (error) => {
            this.isEmpty = true;
            this.isLoading = false;
            console.log('Get expression value failed ', error);
        });
    }
    clearSelection(event) {
        event.stopPropagation();
        this.elementFValue = null;
        this.element.fValue = null;
        // this.dropdownValue = null;
        // this.element.fValue = null;
        // this.idFvalue = null;
        // this.onChange(null);
    }
};
__decorate([
    Input()
], MagicDropdownComponent.prototype, "element", void 0);
__decorate([
    Output()
], MagicDropdownComponent.prototype, "selectEmitter", void 0);
__decorate([
    Output()
], MagicDropdownComponent.prototype, "changeValueOptions", void 0);
__decorate([
    Input()
], MagicDropdownComponent.prototype, "isInsideModal", void 0);
__decorate([
    Input()
], MagicDropdownComponent.prototype, "isTimeDropdown", void 0);
MagicDropdownComponent = __decorate([
    Component({
        selector: 'app-magic-dropdown',
        templateUrl: './magic-dropdown.component.html',
        styleUrls: ['./magic-dropdown.component.scss'],
    })
], MagicDropdownComponent);
export { MagicDropdownComponent };
//# sourceMappingURL=magic-dropdown.component.js.map