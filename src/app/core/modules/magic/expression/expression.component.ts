import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { CommonService } from 'src/app/core/commonServices/common.service';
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
      },
      {
        key: 'gte',
        label: 'Greater than',
      },
      {
        key: 'limit',
        label: 'limit',
      },
      {
        key: 'lte',
        label: 'Lower than',
      },
    ],
  };
  valueElement: any = {
    label: 'Value',
    canEdit: true,
  };

  constructor(private commonService: CommonService) {}

  ngOnInit(): void {
    this.fieldELement.valueOptions = this.existingFields;
    console.log('EXPRESSIONCOMPON ', this.expression);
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
  }
  toggleChip(element: FieldInterface) {
    // element.fValue = structuredClone(element.data.pop());

    // element.label = element.fValue;
    // element.data.unshift(structuredClone(element.fValue));
    console.log('expression ', this.expression);
    if (this.expression.expression != undefined) {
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
  returnField(field: FieldInterface, fValue: string) {
    return { ...field, fValue: fValue };
  }
  changeValue(event: any, item: any, key: string) {
    console.log('CHANGE item', event, item, key);
    if (event.target) {
      item[key] = event.target.value;
    } else {
      item[key] = event.value;
    }
    console.log('CHANGE item', item);
  }

  addExpression(index: number) {
    if (index == -1) {
      const expression = {
        operator: 'and',
        expression: [
          this.expression,
          {
            field: '_id',
            operator: 'gte',
            value: '0000001',
          },
        ],
      };
      this.expression = expression;
      this.expressionChanged.emit(this.expression);
      console.log('expression', this.expression);
    } else {
      console.log('adding expression', this.expression);

      const childExpression = structuredClone(this.expression.expression[1]);
      const newExpression = {
        field: '',
        operator: '',
        value: '',
      };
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
    console.log('expressionChanged', this.expression);
    if (Object.keys(expression).length == 0) {
      if (this.isParent && this.expression.expression.length == 2) {
        this.expression = this.expression.expression[0];
      } else {
        this.expression.expression.splice(index, 1);
      }
      // this.expression.expression.forEach((childExpression: any) => {
      //   console.log('expressionChanged', this.expression, childExpression);
      //   if (
      //     childExpression.expression != undefined &&
      //     childExpression.expression.length < 1
      //   ) {
      //     this.expression = this.expression.expression[0];
      //   }
      // });
    } else {
      // this.expression.expression.forEach((childExpression: any) => {
      //   if (childExpression.expression != undefined) {
      //     childExpression = expression;
      //     console.log(
      //       'childExpressionChanged',
      //       childExpression,
      //       this.expression
      //     );
      //   }
      // });
      this.expression.expression[index] = expression;

      console.log('childExpressionChanged', this.expression);
    }
    this.expressionChanged.emit(this.expression);
  }
  addChildExpression(index: number) {
    let operator = 'or';
    console.log('opea ', this.operator.fValue);
    if (this.operator.value == 'or') {
      operator = 'and';
    }
    const childExpression = {
      operator: operator,
      expression: [
        {
          field: '_id',
          operator: 'gte',
          value: '0000001',
        },
        {
          field: 'name',
          operator: 'gte',
          value: '0000001',
        },
      ],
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
}

const abc = [
  'and',
  ['', '', ''],
  ['', '', ''],
  ['or', 'b', 'c', ['and', 'x', 'y', 'z']],
  ['', '', ''],
  ['', '', ''],
];
