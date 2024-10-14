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
import { EXPRESSION_VALUE_TYPE_VAL_REPRESENTATION } from 'src/app/utilities/constants/constants';
import FieldInterface from 'src/app/utilities/interfaces/field.interface';

@Component({
  selector: 'app-expression',
  templateUrl: './expression.component.html',
  styleUrls: ['./expression.component.scss'],
})
export class ExpressionComponent implements OnInit {
  // @Input() fieldELement!: FieldInterface;

  // @Input() operatorElement!: FieldInterface;
  // @Input() valueElement!: FieldInterface;
  @Input() existingFields!: any[];
  @Input() expression!: any;
  @Output() expressionChanged: EventEmitter<any> = new EventEmitter<any>();
  @Input() isParent: boolean = true;
  collection!: string;
  activatedRouteSubscription!: Subscription;
  isMagicMode:boolean=false;
  operator: FieldInterface = {
    label: 'And / &',
    data: [
      { label: 'And / &', value: 'and' },
      { label: 'Or / ||', value: 'or' },
    ],
    value: 'and',
  };

  fieldELement: any = {
    label: 'Field',
    canEdit: true,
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
  };
  operatorElement: any = {
    label: 'Operator',
    canEdit: true,
    valueOptions: [
      {
        key: 'eq',
        label: 'Equal',
        types: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 11],
      },
      {
        key: 'ne',
        label: 'Not Equal to',
        types: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 11],
      },
      {
        key: 'gt',
        label: 'Greater than',
        types: [1, 2],
      },
      {
        key: 'lt',
        label: 'Lower than',
        types: [1, 2],
      },
      {
        key: 'gte',
        label: 'Greater than Equal to',
        types: [1, 2],
      },
      {
        key: 'lte',
        label: 'Lower than Equal to',
        types: [1, 2],
      },
    ],
  };
  valueElement: any = {
    label: 'Value',
    canEdit: true,
  };
  booleanElement: any = {
    label: 'Value',
    canEdit: true,
    valueOptions: [
      {
        key: true,
        label: 'True',
      },
      {
        key: false,
        label: 'False',
      },
    ],
  };
  constructor(
    private commonService: CommonService,
    private backendService: BackendService,
    private activatedRoute: ActivatedRoute
  ) {}

  ngOnDestroy() {
    if (this.activatedRouteSubscription)
      this.activatedRouteSubscription.unsubscribe();
  }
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
            true
          );
      });
    } else {
      this.changeValue(
        {
          value: this.expression.field,
        },
        this.expression,
        'field',
        true
      );
    }
  }
  ngOnInit(): void {
    this.isMagicMode=this.commonService.getMagicMode()
    this.fieldELement.valueOptions = this.existingFields;
    console.log('EXPRESSIONCOMPON ', this.expression);
    this.activatedRouteSubscription = this.activatedRoute.queryParams.subscribe(
      (params) => {
        if (params['collection'] != undefined) {
          this.collection = params['collection'];
        }
      }
    );
    // if (!Array.isArray(this.expression[1])) {
    //   // this.showParentOperator = false;
    // } else
    this.operator.value = this.expression.operator;
    if (this.expression.operator == 'and') {
      this.operator.label = 'And / &';
      console.log('EXPRESSIONCOMPON and ', this.expression);
    } else if (this.expression.operator == 'or') {
      console.log('EXPRESSIONCOMPON or ', this.expression);

      this.operator.label = 'Or / ||';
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
            true
          );
      });
    } else {
      this.changeValue(
        {
          value: this.expression.field,
        },
        this.expression,
        'field',
        true
      );
    }
  }
  toggleChip(element: FieldInterface) {
    // element.fValue = structuredClone(element.data.pop());

    // element.label = element.fValue;
    // element.data.unshift(structuredClone(element.fValue));
    console.log('expression ', this.expression);
    if (
      this.expression.expression != undefined &&
      this.expression.expression.length > 0
    ) {
      const currentIndex = element.data.findIndex(
        (option: any) => option.value === element.value
      );
      const nextIndex = (currentIndex + 1) % element.data.length; // Calculate the next index in a circular manner

      element.value = element.data[nextIndex].value;
      element.label = element.data[nextIndex].label;

      this.expression.operator = element.value;
      console.log('TOGGLE: ', element, currentIndex, nextIndex);
      this.commonService.setToggleinExpressionBuilder();
    }
  }
  returnField(
    field: FieldInterface,
    fValue: string,
    valueOptions?: any[],
    type?: string,
    item?: any
  ): any {
    console.log('return field fiedl ', field, fValue, valueOptions, type);
    // const newField = structuredClone(field);
    if (valueOptions && valueOptions?.length > 0) {
      field['valueOptions'] = valueOptions;
    }
    let valueOption: any = field?.valueOptions;
    if (valueOptions) {
      valueOption = valueOption;
    }
    if((field.label=='Field'||field.label=='Operator')&&field.type==undefined){
      console.log("inside this if in expression comp",field.type);
      field.type=4
      
    }
    if (type !== undefined && field.valueOptions && field.label == 'Operator') {
      valueOption = field.valueOptions?.filter((value: any, index: number) => {
        if (value.types && value.types.length > 0) {
          if (value.types.includes(type)) {
            return true;
          } else {
            return false;
          }
          
          // const typeIndex = value.types.findIndex((valueType: any) => {
            //   // [0,1,2,3]
            //   return valueType == type;
            // });
            // if (typeIndex == -1) {
              //   valueOption?.splice(index, 1);
              // }
            } else {
          return true;
        }
      });

      fValue = this.findMatchingKey(valueOption, fValue);
      // console.log("New fvalue",fValue);
      item.operator = fValue;
    }

    return { ...field, valueOptions: valueOption, fValue: fValue, type: type , visibility: 2, theme:this.dropdownStyle};
  }
  dropdownStyle: any = {
    'flex-direction': 'column',
    'gap': '0.5rem'
  };

  findMatchingKey(array: any, fvalue: string): string {
    // for (let obj of structuredClone(array)) {
    //   if (obj.key === fvalue) {
    //     return fvalue;
    //   }
    // }
    const index = array.findIndex((obj: { key: string }) => obj.key === fvalue);
    if (index == -1) {
      fvalue = array[0].key;
    }
    // console.log('val opt ',fvalue,index);

    return fvalue;
  }
  changeValue(event: any, item: any, key: string, init?: boolean) {
    console.log('CHANGE item', event, item, key);
    if (event.target) {
      item[key] = event.target.value;
    } else {
      item[key] = event.value;
    }
    console.log('CHANGE item', item);
    if (!init && key != 'value') {
      item.value = '';
    }
    if (key == 'value' && (item.type == 1 || item.type == 2)) {
      item.value = parseFloat(item.value);
      console.log('VALUECHNGE ', item);
    }
    if (key == 'field') {
      this.fieldChanged(item);
    }
  }
  fieldChanged(item: any) {
    const field = this.existingFields.find((field) => field.key == item.field);

    item.valRepresentation =
      EXPRESSION_VALUE_TYPE_VAL_REPRESENTATION[field?.type] || '11';
    item.type = field?.type;
    if (field?.valueOptions) {
      item.valueOptions = field.valueOptions;
      console.log('CHANGE ITEM field ', field, item);
    }
    // item.value = '';
    console.log('CHANGE ITEM field', field, item);
  }
  getValueOptionsFromApi(value: any) {
    console.log('value', value);
    if (!value.apiCalled) {
      const userCredentials = this.commonService.getUserCredentials();
      const apitInput = {
        orgs_id: userCredentials.orgId,
        departments_id: '00000001',
        users_id: userCredentials.userId,
        roles_id: userCredentials.roleId,
        fields: {
          // projection: {
          [value.field]: {
            _id: 1,
            [value.field]: 1,
            query: '',
            groupList: `${value.field} groupList ''`,
            //  [[value.field, 'groupList', '']],
          },
          query: '',
          // },
        },
        fieldViews: ['00002103'],
        // conditionSource: ['getSource', 'eq', 0],
        collection: this.collection,
      };
      value.isLoading = true;
      this.backendService.readv4(apitInput).subscribe((result: any) => {
        console.log('result', result);
        const valueOptions: { key: any; label: string }[] = [];
        result.result.data[value.field].forEach((option: any) => {
          const data = {
            key: option._id,
            label: option[value.field],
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
    if (index == -1) {
      const expression = {
        operator: 'and',
        expression: [this.expression, item],
      };
      this.expression = expression;
      this.expressionChanged.emit(this.expression);
      console.log('expression', this.expression);
    } else {
      console.log('adding expression', this.expression);

      const childExpression = structuredClone(this.expression.expression[1]);
      const newExpression = item;
      this.expression.expression = [
        ...this.expression.expression.slice(0, index + 1),
        newExpression,
        ...this.expression.expression.slice(index + 1),
      ];
    }
  }
  deleteExpression(index: number) {
    console.log(
      'isParent ',
      this.isParent,
      index,
      structuredClone(this.expression)
    );

    if (this.isParent) {
      if (index == -1) {
        this.expression = {};
        this.expressionChanged.emit(this.expression);
      } else {
        this.expression.expression.splice(index, 1);
        if (this.expression.expression.length == 1) {
          console.log('expression ', this.expression);
          this.expression = this.expression.expression[0];
          this.expressionChanged.emit(this.expression);
        }
      }
    } else {
      console.log('is CHild ', structuredClone(this.expression), index);
      this.expression.expression.splice(index, 1);
      if (this.expression.expression.length <= 1) {
        console.log('if has only one sibling ', this.expression, index);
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
    console.log('expressionChanged', expression);
    console.log('expressionChanged', structuredClone(this.expression), index);
    if (Object.keys(expression).length == 0) {
      if (this.isParent && this.expression.expression.length == 2) {
        this.expression = this.expression.expression[0];
      } else {
        this.expression.expression.splice(index, 1);
      }

      if (this.expression.expression.length == 1) {
        console.log('single expression');
        // this.expression.operator = 'and';
        this.toggleChip(this.operator);
        // this.commonService.setToggleinExpressionBuilder();
      } else {
        this.expressionChanged.emit(this.expression);
      }
    } else {
      console.log('double expression');

      this.expression.expression[index] = expression;

      console.log('childExpressionChanged', this.expression);
      this.expressionChanged.emit(this.expression);
    }
  }
  addChildExpression(index: number, item: any) {
    let operator = 'or';
    console.log('opea ', this.operator.fValue);
    if (this.operator.value == 'or') {
      operator = 'and';
    }
    const childExpression = {
      operator: operator,
      expression: [structuredClone(item), structuredClone(item)],
    };
    if (this.expression.expression == undefined) {
      const tempExpression = { operator: 'and', expression: [this.expression] };
      this.expression = tempExpression;
      console.log('new new parent ', this.expression, index);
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

  print() {
    console.log('this expression ', this.expression);
  }
  printItem(item: any) {
    console.log('item ', item);
  }
  trackByIndex(index: number, item: any): any {
    // Assuming each item has a unique fieldviews_id or key
    return index;
  }
}
