import {
  Component,
  EventEmitter,
  Input,
  OnInit,
  Output,
  SimpleChange,
  SimpleChanges,
} from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Subscription, groupBy } from 'rxjs';
import { BackendService } from 'src/app/core/commonServices/backend.service';
import { CommonService } from 'src/app/core/commonServices/common.service';
import {
  EXPRESSION_VALUE_TYPE_VAL_REPRESENTATION,
  REV_TYPE_ENUM,
  REV_VAL_REPRESENTATION,
} from 'src/app/utilities/constants/constants';
import FieldInterface from 'src/app/utilities/interfaces/field.interface';
import { formatStrDateandTime, isPresent } from 'src/app/utilities/helpers';

@Component({
  selector: 'app-expression',
  templateUrl: './expression.component.html',
  styleUrls: ['./expression.component.scss'],
})
export class ExpressionComponent implements OnInit {
  // @Input() fieldELement!: FieldInterface;
  @Input() fieldKey!: string;

  // @Input() operatorElement!: FieldInterface;
  // @Input() valueElement!: FieldInterface;
  @Input() existingFields!: any[];
  @Input() expression!: any;
  @Output() expressionChanged: EventEmitter<any> = new EventEmitter<any>();
  @Input() isParent: boolean = true;
  @Input() expressionRelationValue: Array<any> = [];
  @Input() fieldSource!: string;
  @Input() fieldRelationSource!: string;
  collection!: string;
  activatedRouteSubscription!: Subscription;
  isMagicMode: boolean = false;
  operator: FieldInterface = {
    name: 'And / &',
    data: [
      { label: 'And / &', value: 'and' },
      { label: 'Or / ||', value: 'or' },
    ],
    value: 'and',
  };

  fieldELement: any = {
    name: 'Field',
    edit: {
      isEditable: true,
    },
    key: 'exprfields',
    fType: 7,
    '1240': {
      visibility: 1,
    },
    relation: {
      source: null,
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
  operatorElement: any = {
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
        valueTypes: [0, 1, 2, 3],
      },
      {
        key: 'ne',
        label: 'Not Equal to',
        types: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 11, 17, 18],
        valueTypes: [0, 1, 2, 3],
      },
      {
        key: 'gt',
        label: 'Greater than',
        types: [1, 2, 3, 4, 5, 6, 7, 8, 17, 18],
        valueTypes: [1, 2],
      },
      {
        key: 'lt',
        label: 'Lower than',
        types: [1, 2, 3, 4, 5, 6, 7, 8, 17, 18],
        valueTypes: [1, 2],
      },
      {
        key: 'gte',
        label: 'Greater than Equal to',
        types: [1, 2, 3, 4, 5, 6, 7, 8, 17, 18],
        valueTypes: [1, 2],
      },
      {
        key: 'lte',
        label: 'Lower than Equal to',
        types: [1, 2, 3, 4, 5, 6, 7, 8, 17, 18],
        valueTypes: [1, 2],
      },
      {
        key: 'in',
        label: 'Contain',
        types: [6, 7, 8],
        valueTypes: [0, 1, 2, 3, 4],
      },
      {
        key: 'nin',
        label: 'Not Contain',
        types: [6, 7, 8],
        valueTypes: [0, 1, 2, 3, 4],
      },
    ],
    placeHolder: 'Select Operator',
  };
  valueElement: any = {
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
  relationalValueElement = {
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
  booleanElement: any = {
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
  selectionElement: any = {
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
  REV_TYPE_ENUM = REV_TYPE_ENUM;
  REV_VAL_REPRESENTATION = REV_VAL_REPRESENTATION;
  constructor(
    private commonService: CommonService,
    private backendService: BackendService,
    private activatedRoute: ActivatedRoute,
  ) {}

  ngOnDestroy() {
    if (this.activatedRouteSubscription)
      this.activatedRouteSubscription.unsubscribe();
  }
  changed = 0;
  ngOnChanges(changes: SimpleChanges): void {
    if (this.expression.expression) {
      this.expression.expression.forEach((exp: any) => {
        if (exp.expression == undefined)
          this.changeValue(
            {
              value: exp.field,
            },
            exp,
            'field',
            true,
          );
      });
    } else {
      this.changeValue(
        {
          value: this.expression.field,
        },
        this.expression,
        'field',
        true,
      );
    }

    this.changed += 1;
  }
  ngOnInit(): void {
    console.log(
      'THIS IS ON INITOFAPPAEXPRESSION',
      structuredClone(this.expression),
      this.fieldELement,
      this.fieldRelationSource,
    );
    if (isPresent(this.fieldRelationSource)) {
      this.fieldELement.relation.source = this.fieldRelationSource;
    }

    this.isMagicMode = this.commonService.getMagicMode();
    this.fieldELement.valueOptions = this.existingFields;

    this.activatedRouteSubscription = this.activatedRoute.queryParams.subscribe(
      (params) => {
        if (params['collection'] != undefined) {
          this.collection = params['collection'];
        }
      },
    );
    // if (!Array.isArray(this.expression[1])) {
    //   // this.showParentOperator = false;
    // } else
    this.operator.value = this.expression.operator;
    if (this.expression.operator == 'and') {
      this.operator.name = 'And / &';
    } else if (this.expression.operator == 'or') {
      this.operator.name = 'Or / ||';
    }
    if (this.expression.expression) {
      this.expression.expression.forEach((exp: any) => {
        if (exp.expression == undefined)
          this.changeValue(
            {
              value: exp.field,
            },
            exp,
            'field',
            true,
          );
      });
    } else {
      this.changeValue(
        {
          value: this.expression.field,
        },
        this.expression,
        'field',
        true,
      );
    }
  }
  toggleChip(element: FieldInterface) {
    if (
      this.expression.expression != undefined &&
      this.expression.expression.length > 0
    ) {
      const currentIndex = element.data.findIndex(
        (option: any) => option.value === element.value,
      );
      const nextIndex = (currentIndex + 1) % element.data.length; // Calculate the next index in a circular manner

      element.value = element.data[nextIndex].value;
      element.name = element.data[nextIndex].label;

      this.expression.operator = element.value;
      this.commonService.setToggleinExpressionBuilder();
    }
  }

  returnField(
    field: FieldInterface,
    fValue: string | Array<any>,
    valueOptions?: any[],
    fType?: number,
    item?: any,
    fieldDef?: FieldInterface,
    operator?: string,
    valueType?: number,
  ): any {
    const prevItem = structuredClone(item);

    let fValueObj: { key: string; label: string } | undefined = undefined;
    field = structuredClone(field);
    // && ![6,7,8,9].includes(item.fType)
    if (valueOptions && valueOptions?.length > 0) {
      field['valueOptions'] = valueOptions;
    }
    let valueOption: any = field?.valueOptions;
    if (valueOptions) {
      valueOption = valueOption;
    }
    if (!fType && field.fType) {
      fType = field.fType;
    }

    if ((field as any).expr_operator) delete (field as any).expr_operator;
    if (item && item.valRepresentation != undefined) {
      field.valRepresentation = item.valRepresentation;
      field['1240'] = {};
      field['1240'].valRepresentation = item.valRepresentation;
    }
    if (field.key === 'exprfields' && this.fieldSource)
      (field as any)['relation.expr'] = this.fieldSource;
    if (fType !== undefined && field.valueOptions) {
      if (field.name == 'Operator') {
        valueOption = field.valueOptions?.filter(
          (value: any, index: number) => {
            if (
              value.types &&
              value.types.length > 0 &&
              value.valueTypes &&
              value.valueTypes.length > 0
            ) {
              if (
                value.types.includes(fType) &&
                value.valueTypes.includes(valueType)
              ) {
                return true;
              } else {
                return false;
              }
            } else {
              return true;
            }
          },
        );
        // console.log("Change data in magic dropdown is here previous fValue ", fValue, " item is here ", structuredClone(item), " valueOptions is here ", valueOption, " valueType ", valueType)
        fValue = this.findMatchingKey(valueOption, fValue as string) as string;
        // console.log("Change data in magic dropdown is here New fvalue of operator ",fValue);
        item.operator = fValue;
        if (
          (item.operator == 'in' || item.operator == 'nin') &&
          !Array.isArray(item.value)
        ) {
          item.value = [item.value];
        }
      } else if (
        !!item &&
        (field.name == 'Value' || field.key === 'exprvalue')
      ) {
        if (fType == REV_TYPE_ENUM['BOOLEAN']) {
          fValue = this.findMatchingKey(
            valueOption || [],
            fValue as string,
          ) as string;
          item.value = fValue;
        } else if (
          fType == REV_TYPE_ENUM['SELECTION'] &&
          item.valueType == REV_TYPE_ENUM['INTEGER']
        ) {
          item.value = parseInt(fValue as string);
        } else if (
          fType == REV_TYPE_ENUM['ONE2MANY'] ||
          fType == REV_TYPE_ENUM['MANY2ONE'] ||
          fType == REV_TYPE_ENUM['MANY2MANY']
        ) {
          const getFieldDef = this.existingFields.find(
            (extF) => extF.key === fieldDef,
          );
          if (getFieldDef) {
            if (getFieldDef['relation.source']) {
              (field as any)['relation.source'] =
                getFieldDef['relation.source'];
            }
            if (getFieldDef['relation.queryKey']) {
              (field as any)['relation.queryKey'] =
                getFieldDef['relation.queryKey'];
            }
            if (getFieldDef['dbConfig.source']) {
              (field as any)['dbConfig.source'] =
                getFieldDef['dbConfig.source'];
            }
          }

          if (operator != undefined) {
            (field as any)['expr_operator'] = operator;
          }

          fValueObj = this.findMatchingKey(
            valueOption,
            fValue as string,
            true,
          ) as {
            key: string;
            label: string;
          };
          fValue = fValueObj.key ? fValueObj.key : item.value;
          // console.log('Find matching key for relational field', fType, " fieldDef ", fieldDef, " existingFields ", this.existingFields, " getFieldDef ", getFieldDef, " fieldsss ", field, " fvalue ", fValue, " item ", item, " valueOptions ", valueOptions);
          if (
            this.expressionRelationValue.length != 0 &&
            (valueOptions == undefined ||
              (valueOptions &&
                valueOptions.length === 1 &&
                Object.keys(valueOptions[0]).length === 0))
          ) {
            for (let exprRV of this.expressionRelationValue) {
              if (exprRV.key === fieldDef) {
                const getValueOptions = exprRV;
                if (getValueOptions && getValueOptions.apiValue) {
                  if (
                    Array.isArray(item.value) &&
                    getValueOptions.apiValue
                      .map((v: any) => v.key)
                      .every((v: any) => item.value.find((ep: any) => ep === v))
                  ) {
                    if ((field as any)['relation.queryKey'].key === '_id') {
                      valueOption = getValueOptions.apiValue.map((aV: any) => ({
                        ...aV,
                        key: aV.key,
                        label: aV.name,
                      }));
                    } else {
                      valueOption = getValueOptions.apiValue.map((aV: any) => ({
                        ...aV,
                        label: aV.name,
                      }));
                    }
                  } else if (item.value === getValueOptions.apiValue[0].key) {
                    if ((field as any)['relation.queryKey'].key === '_id') {
                      valueOption = getValueOptions.apiValue.map((aV: any) => ({
                        ...aV,
                        key: aV.key,
                        label: aV.name,
                      }));
                    } else {
                      valueOption = getValueOptions.apiValue.map((aV: any) => ({
                        ...aV,
                        label: aV.name,
                      }));
                    }
                  }
                }
              }
            }
          }
        } else if (item.value == undefined) {
          item.value = undefined;
        }
        item.apiCalled = false;
      }
    }

    let returnField: any = {
      ...field,
      valueOptions: valueOption,
      fValue: fValue,
      fType: fType,
      visibility: 2,
      theme: this.dropdownStyle,
      key: field.key,
      item: item,
    };
    if (fValueObj != undefined) {
      returnField = { ...returnField, fValueObj: fValueObj };
    }
    // console.log("Change value in expression returnField is here ", item, " prevItem ", prevItem, " returnField ", returnField)
    return returnField;
  }
  dropdownStyle: any = {
    'flex-direction': 'column',
    // gap: '0.5rem',
  };

  findMatchingKey(
    array: any,
    fvalue: string | any,
    isRelation: boolean = false,
  ): string | { key: string; label: string } {
    // for (let obj of structuredClone(array)) {
    //   if (obj.key === fvalue) {
    //     return fvalue;
    //   }
    // }
    // console.log("find matching key in expression.ts ", array, " fValue ", fvalue, " isRelation ", isRelation)
    if (!isRelation) {
      const index = array.findIndex(
        (obj: { key: string }) => obj.key === fvalue,
      );
      if (index != -1) {
        fvalue = array[index].key;
      } else {
        fvalue = array[0]?.key;
      }
    } else {
      if (Array.isArray(array)) {
        fvalue = array;
      } else {
        const index = array.findIndex(
          (obj: { key: string; label: string }) => obj.key === fvalue,
        );
        if (index != -1) {
          fvalue = array[index];
        } else {
          fvalue = array[0];
        }
      }
    }

    return fvalue;
  }
  changeValue(event: any, item: any, key: string, init?: boolean) {
    const prevItem = structuredClone(item);
    // console.log("Change value in expression ", item, " key ", key, " event ", event, " prevItem ", prevItem)
    if (event.target) {
      item[key] = event.target.value;
    } else {
      item[key] = event.value;
    }
    if (!init && key != 'value') {
      // item.value = '';
    }
    if (key == 'value') {
      if (item.fType == 1 || item.fType == 2) {
        item.value = parseFloat(item.value);
      } else if (
        item.fType == REV_TYPE_ENUM['SELECTION'] &&
        (item.valueType == REV_TYPE_ENUM['INTEGER'] ||
          item.valueType == REV_TYPE_ENUM['FLOAT'] ||
          item.valueType == REV_TYPE_ENUM['BOOLEAN'])
      ) {
        item.value = parseInt(item.value);
      } else if (
        item.fType == REV_TYPE_ENUM['BOOLEAN'] &&
        (item.valueType == REV_TYPE_ENUM['INTEGER'] ||
          item.valueType == REV_TYPE_ENUM['BOOLEAN'])
      ) {
        item.value = parseInt(item.value);
      }
      // else if([REV_TYPE_ENUM["DATETIME"], REV_TYPE_ENUM["DATE"], REV_TYPE_ENUM["TIME"]].includes(item.fType)){

      // }
    }
    if (key == 'field' || key == 'operator') {
      this.fieldChanged(item, prevItem, key);
    }
  }

  fieldChanged(item: any, prevItem: any, key: string) {
    let field = this.existingFields.find((field) => field.key == item.field);
    console.log('Item in expression fieldChanged after find ', field);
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
      if (
        (item.field !== prevItem.field ||
          item.operator !== prevItem.operator) &&
        [
          REV_TYPE_ENUM['SELECTION'],
          REV_TYPE_ENUM['ONE2MANY'],
          REV_TYPE_ENUM['MANY2ONE'],
          REV_TYPE_ENUM['MANY2MANY'],
          REV_TYPE_ENUM['LINK'],
        ].includes(field.fType)
      ) {
        // console.log("Field value has been changed!!!!!")
        item.value = [];
        item.valueOptions =
          field.valueOptions && field.valueOptions.length != 0
            ? field.valueOptions
            : [{}];
        if (key !== 'operator')
          item.operator = field.valueType === 4 ? 'in' : 'eq';
        this.commonService.setupdateMagicDropdownValueOptions({
          item: { ...item },
        });
      }
      if (
        item.fType == REV_TYPE_ENUM['SELECTION'] &&
        (item.valueType == REV_TYPE_ENUM['INTEGER'] ||
          item.valueType == REV_TYPE_ENUM['FLOAT'])
      ) {
        item.value = parseInt(item.value);
      }
    }
    // item.value = '';
  }
  getValueOptionsFromApi(value: any) {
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
      this.backendService.readv4(apitInput).subscribe((result: any) => {
        const valueOptions: { key: any; label: string }[] = [];
        result.result.data.listTable.forEach((option: any) => {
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

  addExpression(index: number, item: any) {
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
    } else {
      const childExpression = structuredClone(this.expression.expression[1]);
      const newExpression = init_item;
      this.expression.expression = [
        ...this.expression.expression.slice(0, index + 1),
        newExpression,
        ...this.expression.expression.slice(index + 1),
      ];
    }
  }
  deleteExpression(index: number) {
    if (this.isParent) {
      if (index == -1) {
        this.expression = {};
        this.expressionChanged.emit(this.expression);
      } else {
        this.expression.expression.splice(index, 1);
        if (this.expression.expression.length == 1) {
          this.expression = this.expression.expression[0];
          this.expressionChanged.emit(this.expression);
        }
      }
    } else {
      this.expression.expression.splice(index, 1);
      if (this.expression.expression.length <= 1) {
        if (this.expression.expression[0].hasOwnProperty('expression')) {
          this.expression = this.expression.expression[0];
        } else {
          this.expression = structuredClone({});
        }
      }
      this.expressionChanged.emit(this.expression);
    }
  }
  childExpressionChanged(expression: any, index: number) {
    if (Object.keys(expression).length == 0) {
      if (this.isParent && this.expression.expression.length == 2) {
        this.expression = this.expression.expression[0];
      } else {
        this.expression.expression.splice(index, 1);
      }

      if (this.expression.expression.length == 1) {
        // this.expression.operator = 'and';
        this.toggleChip(this.operator);
        // this.commonService.setToggleinExpressionBuilder();
      } else {
        this.expressionChanged.emit(this.expression);
      }
    } else {
      this.expression.expression[index] = expression;

      this.expressionChanged.emit(this.expression);
    }
  }
  addChildExpression(index: number, item: any) {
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

  print() {}
  printItem(item: any) {}
  trackByIndex(index: number, item: any): any {
    // Assuming each item has a unique fieldviews_id or key
    return index;
  }

  updateValueOptions(event: any, item: any) {
    console.log(
      'Event in updateValueOption in expression component.ts ',
      event,
      ' item ',
      item,
    );
    item.valueOptions = event.filter((ev: any) => ev.key !== 'see_more');
  }
}
