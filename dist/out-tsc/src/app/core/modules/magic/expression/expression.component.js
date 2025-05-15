import { __decorate } from "tslib";
import { Component, EventEmitter, Input, Output, } from '@angular/core';
import { EXPRESSION_VALUE_TYPE_VAL_REPRESENTATION, REV_TYPE_ENUM, REV_VAL_REPRESENTATION, } from 'src/app/utilities/constants/constants';
let ExpressionComponent = class ExpressionComponent {
    constructor(commonService, backendService, activatedRoute) {
        this.commonService = commonService;
        this.backendService = backendService;
        this.activatedRoute = activatedRoute;
        this.expressionChanged = new EventEmitter();
        this.isParent = true;
        this.expressionRelationValue = [];
        this.isMagicMode = false;
        this.operator = {
            name: 'And / &',
            data: [
                { label: 'And / &', value: 'and' },
                { label: 'Or / ||', value: 'or' },
            ],
            value: 'and',
        };
        this.fieldELement = {
            name: 'Field',
            edit: {
                isEditable: true,
            },
            key: 'exprfields',
            fType: 7,
            '1240': {
                visibility: 1,
            },
            valueOptions: [
                {
                    key: 'activity',
                    label: 'Activity',
                },
                {
                    key: 'location',
                    label: 'Location',
                },
                {
                    key: 'state',
                    label: 'State',
                },
            ],
            placeHolder: 'Select Field',
        };
        this.operatorElement = {
            name: 'Operator',
            key: 'exproperator',
            edit: {
                isEditable: true,
            },
            fType: 4,
            '1240': {
                visibility: 1,
            },
            valueOptions: [
                {
                    key: 'eq',
                    label: 'Equal',
                    types: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 11, 17, 18],
                },
                {
                    key: 'ne',
                    label: 'Not Equal to',
                    types: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 11, 17, 18],
                },
                {
                    key: 'gt',
                    label: 'Greater than',
                    types: [1, 2, 3, 4, 5, 6, 7, 8, 17, 18],
                },
                {
                    key: 'lt',
                    label: 'Lower than',
                    types: [1, 2, 3, 4, 5, 6, 7, 8, 17, 18],
                },
                {
                    key: 'gte',
                    label: 'Greater than Equal to',
                    types: [1, 2, 3, 4, 5, 6, 7, 8, 17, 18],
                },
                {
                    key: 'lte',
                    label: 'Lower than Equal to',
                    types: [1, 2, 3, 4, 5, 6, 7, 8, 17, 18],
                },
                {
                    key: 'in',
                    label: 'Contain',
                    types: [6, 7, 8],
                },
                {
                    key: 'nin',
                    label: 'Not Contain',
                    types: [6, 7, 8],
                },
            ],
            placeHolder: 'Select Operator',
        };
        this.valueElement = {
            name: 'Value',
            edit: {
                isEditable: true,
            },
            key: 'exprvalue',
            '1240': {
                visibility: 1,
            },
            placeholder: 'Enter Value',
        };
        this.relationalValueElement = {
            name: 'Value',
            edit: {
                isEditable: true,
            },
            key: 'exprvalue',
            valueOptions: [],
            '1240': {
                visibility: 1,
            },
            placeHolder: 'Select Value',
        };
        this.booleanElement = {
            name: 'Value',
            edit: {
                isEditable: true,
            },
            key: 'exprvalue',
            '1240': {
                visibility: 1,
            },
            valueOptions: [],
            placeHolder: 'Select Value',
        };
        this.selectionElement = {
            name: 'Value',
            edit: {
                isEditable: true,
            },
            key: 'exprvalue',
            '1240': {
                visibility: 1,
            },
            valueOptions: [],
            placeHolder: 'Select Value',
        };
        this.REV_TYPE_ENUM = REV_TYPE_ENUM;
        this.REV_VAL_REPRESENTATION = REV_VAL_REPRESENTATION;
        this.changed = 0;
        this.dropdownStyle = {
            'flex-direction': 'column',
            // gap: '0.5rem',
        };
    }
    ngOnDestroy() {
        if (this.activatedRouteSubscription)
            this.activatedRouteSubscription.unsubscribe();
    }
    ngOnChanges(changes) {
        if (this.expression.expression) {
            this.expression.expression.forEach((exp) => {
                if (exp.expression == undefined)
                    this.changeValue({
                        value: exp.field,
                    }, exp, 'field', true);
            });
        }
        else {
            this.changeValue({
                value: this.expression.field,
            }, this.expression, 'field', true);
        }
        this.changed += 1;
    }
    ngOnInit() {
        // console.log("THIS IS ON INIT",structuredClone(this.expression));
        this.isMagicMode = this.commonService.getMagicMode();
        this.fieldELement.valueOptions = this.existingFields;
        this.activatedRouteSubscription = this.activatedRoute.queryParams.subscribe((params) => {
            if (params['collection'] != undefined) {
                this.collection = params['collection'];
            }
        });
        // if (!Array.isArray(this.expression[1])) {
        //   // this.showParentOperator = false;
        // } else
        this.operator.value = this.expression.operator;
        if (this.expression.operator == 'and') {
            this.operator.name = 'And / &';
        }
        else if (this.expression.operator == 'or') {
            this.operator.name = 'Or / ||';
        }
        if (this.expression.expression) {
            this.expression.expression.forEach((exp) => {
                if (exp.expression == undefined)
                    this.changeValue({
                        value: exp.field,
                    }, exp, 'field', true);
            });
        }
        else {
            this.changeValue({
                value: this.expression.field,
            }, this.expression, 'field', true);
        }
    }
    toggleChip(element) {
        if (this.expression.expression != undefined &&
            this.expression.expression.length > 0) {
            const currentIndex = element.data.findIndex((option) => option.value === element.value);
            const nextIndex = (currentIndex + 1) % element.data.length; // Calculate the next index in a circular manner
            element.value = element.data[nextIndex].value;
            element.name = element.data[nextIndex].label;
            this.expression.operator = element.value;
            this.commonService.setToggleinExpressionBuilder();
        }
    }
    returnField(field, fValue, valueOptions, fType, item, fieldDef, operator) {
        // console.log("THESE ARE THE VALUEOPTIONS NOW",valueOptions);
        let fValueObj = undefined;
        field = structuredClone(field);
        if (valueOptions && valueOptions?.length > 0) {
            field['valueOptions'] = valueOptions;
        }
        let valueOption = field?.valueOptions;
        if (valueOptions) {
            valueOption = valueOption;
        }
        if (!fType && field.fType) {
            fType = field.fType;
        }
        if (field.expr_operator)
            delete field.expr_operator;
        if (item && item.valRepresentation != undefined) {
            field.valRepresentation = item.valRepresentation;
            field['1240'] = {};
            field['1240'].valRepresentation = item.valRepresentation;
        }
        if (field.key === 'exprfields' && this.fieldSource)
            field['relation.expr'] = this.fieldSource;
        if (fType !== undefined && field.valueOptions) {
            if (field.name == 'Operator') {
                valueOption = field.valueOptions?.filter((value, index) => {
                    if (value.types && value.types.length > 0) {
                        if (value.types.includes(fType)) {
                            return true;
                        }
                        else {
                            return false;
                        }
                        // const typeIndex = value.types.findIndex((valueType: any) => {
                        //   // [0,1,2,3]
                        //   return valueType == type;
                        // });
                        // if (typeIndex == -1) {
                        //   valueOption?.splice(index, 1);
                        // }
                    }
                    else {
                        return true;
                    }
                });
                fValue = this.findMatchingKey(valueOption, fValue);
                // console.log("New fvalue",fValue);
                item.operator = fValue;
                if ((item.operator == 'in' || item.operator == 'nin') &&
                    !Array.isArray(item.value)) {
                    item.value = [item.value];
                }
            }
            else if (!!item &&
                (field.name == 'Value' || field.key === 'exprvalue')) {
                if (fType == REV_TYPE_ENUM['BOOLEAN']) {
                    fValue = this.findMatchingKey(valueOption || [], fValue);
                    item.value = fValue;
                }
                else if (fType == REV_TYPE_ENUM['SELECTION'] &&
                    item.valueType == REV_TYPE_ENUM['INTEGER']) {
                    item.value = parseInt(fValue);
                }
                else if (fType == REV_TYPE_ENUM['ONE2MANY'] ||
                    fType == REV_TYPE_ENUM['MANY2ONE'] ||
                    fType == REV_TYPE_ENUM['MANY2MANY']) {
                    const getFieldDef = this.existingFields.find((extF) => extF.key === fieldDef);
                    if (getFieldDef) {
                        if (getFieldDef['relation.source']) {
                            field['relation.source'] =
                                getFieldDef['relation.source'];
                        }
                        if (getFieldDef['relation.queryKey']) {
                            field['relation.queryKey'] =
                                getFieldDef['relation.queryKey'];
                        }
                        if (getFieldDef['dbConfig.source']) {
                            field['dbConfig.source'] =
                                getFieldDef['dbConfig.source'];
                        }
                    }
                    if (operator != undefined) {
                        field['expr_operator'] = operator;
                    }
                    fValueObj = this.findMatchingKey(valueOption, fValue, true);
                    fValue = fValueObj.key ? fValueObj.key : item.value;
                    // console.log('Find matching key for relational field', fType, " fieldDef ", fieldDef, " existingFields ", this.existingFields, " getFieldDef ", getFieldDef, " fieldsss ", field, " fvalue ", fValue, " item ", item, " valueOptions ", valueOptions);
                    if (this.expressionRelationValue.length != 0 &&
                        (valueOptions == undefined ||
                            (valueOptions &&
                                valueOptions.length === 1 &&
                                Object.keys(valueOptions[0]).length === 0))) {
                        for (let exprRV of this.expressionRelationValue) {
                            if (exprRV.key === fieldDef) {
                                const getValueOptions = exprRV;
                                if (getValueOptions && getValueOptions.apiValue) {
                                    if (Array.isArray(item.value) &&
                                        getValueOptions.apiValue
                                            .map((v) => v.key)
                                            .every((v) => item.value.find((ep) => ep === v))) {
                                        if (field['relation.queryKey'].key === '_id') {
                                            valueOption = getValueOptions.apiValue.map((aV) => ({
                                                ...aV,
                                                key: aV.key,
                                                label: aV.name,
                                            }));
                                        }
                                        else {
                                            valueOption = getValueOptions.apiValue.map((aV) => ({
                                                ...aV,
                                                label: aV.name,
                                            }));
                                        }
                                    }
                                    else if (item.value === getValueOptions.apiValue[0].key) {
                                        if (field['relation.queryKey'].key === '_id') {
                                            valueOption = getValueOptions.apiValue.map((aV) => ({
                                                ...aV,
                                                key: aV.key,
                                                label: aV.name,
                                            }));
                                        }
                                        else {
                                            valueOption = getValueOptions.apiValue.map((aV) => ({
                                                ...aV,
                                                label: aV.name,
                                            }));
                                        }
                                    }
                                }
                            }
                        }
                    }
                }
                else if (item.value == undefined) {
                    item.value = undefined;
                }
                item.apiCalled = false;
            }
        }
        let returnField = {
            ...field,
            valueOptions: valueOption,
            fValue: fValue,
            fType: fType,
            visibility: 2,
            theme: this.dropdownStyle,
            key: field.key,
        };
        if (fValueObj != undefined) {
            returnField = { ...returnField, fValueObj: fValueObj };
        }
        return returnField;
    }
    findMatchingKey(array, fvalue, isRelation = false) {
        // for (let obj of structuredClone(array)) {
        //   if (obj.key === fvalue) {
        //     return fvalue;
        //   }
        // }
        // console.log("find matching key in expression.ts ", array, " fValue ", fvalue, " isRelation ", isRelation)
        if (!isRelation) {
            const index = array.findIndex((obj) => obj.key === fvalue);
            if (index != -1) {
                fvalue = array[index].key;
            }
            else {
                fvalue = array[0]?.key;
            }
        }
        else {
            if (Array.isArray(array)) {
                fvalue = array;
            }
            else {
                const index = array.findIndex((obj) => obj.key === fvalue);
                if (index != -1) {
                    fvalue = array[index];
                }
                else {
                    fvalue = array[0];
                }
            }
        }
        return fvalue;
    }
    changeValue(event, item, key, init) {
        if (event.target) {
            item[key] = event.target.value;
        }
        else {
            item[key] = event.value;
        }
        if (!init && key != 'value') {
            // item.value = '';
        }
        if (key == 'value') {
            if (item.fType == 1 || item.fType == 2) {
                item.value = parseFloat(item.value);
            }
            else if (item.fType == REV_TYPE_ENUM['SELECTION'] &&
                (item.valueType == REV_TYPE_ENUM['INTEGER'] ||
                    item.valueType == REV_TYPE_ENUM['FLOAT'] ||
                    item.valueType == REV_TYPE_ENUM['BOOLEAN'])) {
                item.value = parseInt(item.value);
            }
            else if (item.fType == REV_TYPE_ENUM['BOOLEAN'] &&
                (item.valueType == REV_TYPE_ENUM['INTEGER'] ||
                    item.valueType == REV_TYPE_ENUM['BOOLEAN'])) {
                item.value = parseInt(item.value);
            }
            // else if([REV_TYPE_ENUM["DATETIME"], REV_TYPE_ENUM["DATE"], REV_TYPE_ENUM["TIME"]].includes(item.fType)){
            // }
        }
        if (key == 'field') {
            this.fieldChanged(item);
        }
    }
    fieldChanged(item) {
        let field = this.existingFields.find((field) => field.key == item.field);
        // console.log('Item in expression fieldChanged after find ', field);
        // if(field == undefined) field = item
        if (field) {
            item.valRepresentation =
                EXPRESSION_VALUE_TYPE_VAL_REPRESENTATION[field?.fType] || '11';
            // if (field['dbConfig.dbType'] == 1 && field['valueOptions'] == null) {
            //   // console.log("Item in expression fieldChanged after find");
            //   // item.valRepresentation = '11';
            // }
            item.fType = field?.fType;
            item.valueType = field.valueType;
            // item.valueOptions = []
            //-----WHY ARE WE CLEARING VALOPTIONS??
            // this.booleanElement['valueOptions'] = [];
            // this.expression['valueOptions'] = [];
            if (field?.valueOptions) {
                item.valueOptions = field.valueOptions;
            }
            if (item.fType == REV_TYPE_ENUM['SELECTION'] &&
                (item.valueType == REV_TYPE_ENUM['INTEGER'] ||
                    item.valueType == REV_TYPE_ENUM['FLOAT'])) {
                item.value = parseInt(item.value);
            }
        }
        // item.value = '';
    }
    getValueOptionsFromApi(value) {
        if (!value.apiCalled) {
            const userCredentials = this.commonService.getUserCredentials();
            const apitInput = {
                orgs_id: userCredentials.orgId,
                // departments_id: '00000001',
                users_id: userCredentials.userId,
                roles_id: userCredentials.roleId,
                fields: {
                    // projection: {
                    listTable: {
                        _id: 1,
                        name: 1,
                        query: 'state eq 0 and fType in [0,1,2,3,4,5,6,7,8]',
                        // groupList: `${value.field} groupList ''`,
                        //  [[value.field, 'groupList', '']],
                    },
                    query: '',
                    // },
                },
                // fieldViews: ['00002103'],
                // conditionSource: ['getSource', 'eq', 0],
                collection: this.collection,
            };
            value.isLoading = true;
            this.backendService.readv4(apitInput).subscribe((result) => {
                const valueOptions = [];
                result.result.data.listTable.forEach((option) => {
                    const data = {
                        key: option._id,
                        label: option.name,
                    };
                    valueOptions.push(data);
                });
                value.valueOptions = valueOptions;
                value.apiCalled = true;
                // value.isLoading = false;
            });
        }
    }
    addExpression(index, item) {
        item = structuredClone(item);
        // if(item.expr_operator != undefined) delete item.expr_operator
        let init_item = {
            field: '',
            operator: '',
            value: '',
            valRepresentation: 11,
        };
        if (index == -1) {
            const expression = {
                operator: 'and',
                expression: [this.expression, init_item],
            };
            this.expression = structuredClone(expression);
            this.expressionChanged.emit(this.expression);
        }
        else {
            const childExpression = structuredClone(this.expression.expression[1]);
            const newExpression = init_item;
            this.expression.expression = [
                ...this.expression.expression.slice(0, index + 1),
                newExpression,
                ...this.expression.expression.slice(index + 1),
            ];
        }
    }
    deleteExpression(index) {
        if (this.isParent) {
            if (index == -1) {
                this.expression = {};
                this.expressionChanged.emit(this.expression);
            }
            else {
                this.expression.expression.splice(index, 1);
                if (this.expression.expression.length == 1) {
                    this.expression = this.expression.expression[0];
                    this.expressionChanged.emit(this.expression);
                }
            }
        }
        else {
            this.expression.expression.splice(index, 1);
            if (this.expression.expression.length <= 1) {
                if (this.expression.expression[0].hasOwnProperty('expression')) {
                    this.expression = this.expression.expression[0];
                }
                else {
                    this.expression = structuredClone({});
                }
            }
            this.expressionChanged.emit(this.expression);
        }
    }
    childExpressionChanged(expression, index) {
        if (Object.keys(expression).length == 0) {
            if (this.isParent && this.expression.expression.length == 2) {
                this.expression = this.expression.expression[0];
            }
            else {
                this.expression.expression.splice(index, 1);
            }
            if (this.expression.expression.length == 1) {
                // this.expression.operator = 'and';
                this.toggleChip(this.operator);
                // this.commonService.setToggleinExpressionBuilder();
            }
            else {
                this.expressionChanged.emit(this.expression);
            }
        }
        else {
            this.expression.expression[index] = expression;
            this.expressionChanged.emit(this.expression);
        }
    }
    addChildExpression(index, item) {
        let operator = 'or';
        let init_item = {
            field: '',
            operator: '',
            value: '',
            valRepresentation: 11,
        };
        if (this.operator.value == 'or') {
            operator = 'and';
        }
        const childExpression = {
            operator: operator,
            expression: [structuredClone(init_item), structuredClone(init_item)],
        };
        if (this.expression.expression == undefined) {
            const tempExpression = { operator: 'and', expression: [this.expression] };
            this.expression = tempExpression;
            index = 0;
        }
        this.expression.expression = [
            ...this.expression.expression.slice(0, index + 1),
            childExpression,
            ...this.expression.expression.slice(index + 1),
        ];
        this.expressionChanged.emit(this.expression);
    }
    checkIfExpressionPresent() {
        return Object.keys(this.expression || {}).length > 0;
    }
    checkIfChildExpressionPresent() {
        return Object.keys(this.expression.expression || {}).length > 0;
    }
    print() { }
    printItem(item) { }
    trackByIndex(index, item) {
        // Assuming each item has a unique fieldviews_id or key
        return index;
    }
    updateValueOptions(event, item) {
        console.log('Event in updateValueOption in expression component.ts ', event, ' item ', item);
        item.valueOptions = event.filter((ev) => ev.key !== 'see_more');
    }
};
__decorate([
    Input()
], ExpressionComponent.prototype, "existingFields", void 0);
__decorate([
    Input()
], ExpressionComponent.prototype, "expression", void 0);
__decorate([
    Output()
], ExpressionComponent.prototype, "expressionChanged", void 0);
__decorate([
    Input()
], ExpressionComponent.prototype, "isParent", void 0);
__decorate([
    Input()
], ExpressionComponent.prototype, "expressionRelationValue", void 0);
__decorate([
    Input()
], ExpressionComponent.prototype, "fieldSource", void 0);
ExpressionComponent = __decorate([
    Component({
        selector: 'app-expression',
        templateUrl: './expression.component.html',
        styleUrls: ['./expression.component.scss'],
    })
], ExpressionComponent);
export { ExpressionComponent };
//# sourceMappingURL=expression.component.js.map