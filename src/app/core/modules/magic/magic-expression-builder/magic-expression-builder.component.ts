import { Component, Inject, OnInit } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { ActivatedRoute } from '@angular/router';
import { Subscription } from 'rxjs';
import { BackendService } from 'src/app/core/commonServices/backend.service';
import { CommonService } from 'src/app/core/commonServices/common.service';
import { SocketService } from 'src/app/core/realTimeService/socketService';
import { ToasterComponent } from 'src/app/shared/atomicComponents/toaster/toaster.component';
import {
  REV_TYPE_ENUM,
  TYPE_ENUM_ICON,
} from 'src/app/utilities/constants/constants';
import {
  parseInfixToJSON,
  jsonToInfix,
  flattenExpression,
  showAPIStatus,
  returnAPIStatus,
} from 'src/app/utilities/helpers';
import FieldInterface from 'src/app/utilities/interfaces/field.interface';

@Component({
  selector: 'app-magic-expression-builder',
  templateUrl: './magic-expression-builder.component.html',
  styleUrls: ['./magic-expression-builder.component.scss'],
})
export class MagicExpressionBuilderComponent implements OnInit {
  isLoading: boolean = false;
  existingFieldList: any[] = [];
  collection!: string;
  toggledExpressionBuilderOperatorSubscription!: Subscription;
  extractedFields: Array<string> = [];
  relationalFields: Array<any> = [];
  fieldAndValue: Array<any> = [];
  expressionRelationalValue: Array<any> = [];
  // expression: any = ['deviceListTable', 'limit', 1];
  // expression: any = [
  //   'and',
  //   ['activity', 'eq', 1],
  //   ['location', 'gte', 'mumbai'],
  // ];
  // expression: any = [
  //   'and',
  //   ['state', 'eq', 1],
  //   ['or', ['activity', 'eq', 1], ['location', 'gte', 'mumbai']],
  // ];

  // [
  //   [
  //     'and',
  //     ['state', 'eq', 1],
  //     [
  //       'or',
  //       ['activity', 'eq', 1],
  //       ['and', ['location', 'gte', 'mumbai'], ['location', 'gte', 'mumbai2']],
  //     ],
  //   ]
  // ]

  // expression: any = [
  //   'and',
  //   ['state', 'eq', 1],
  //   [
  //     'or',
  //     ['activity', 'eq', 1],
  //     ['and', ['location', 'gte', 'mumbai'], ['location', 'gte', 'mumbai2']],
  //   ],
  // ];
  // expression: any =
  //   '_id == 1 and fields.desc == True and ( country_id == 001 or phone_sanitized == "" or ( email == "" and lang == "en_IN" ) or type == "contact" )';
  // expression: any = '_id eq 1 ';
  expression: any =
    "deviceCount eq '11' and deviceCount eq 1 and (devicetypes_id eq 1 or (devicetypes_id gte '12' and key eq 'ee') )";
  expressionBuilderArray: any = {
    // operator: 'and',
    // expression: [
    //   { field: '_id', operator: 'eq', value: 1 },
    //   { field: 'is_blacklisted', operator: 'eq', value: true },
    //   {
    //     operator: 'or',
    //     expression: [
    //       { field: 'country_id', operator: 'eq', value: '001' },
    //       { field: 'phone_sanitized', operator: 'eq', value: '' },
    //       {
    //         operator: 'or',
    //         expression: [
    //           { field: 'email', operator: 'eq', value: '' },
    //           { field: 'lang', operator: 'eq', value: 'en_IN' },
    //         ],
    //       },
    //       { field: 'type', operator: 'eq', value: 'contact' },
    //     ],
    //   },
    // ],
  };

  footerPolicy: { [key: string]: any } = {
    layout: {
      x: 0,
      y: 0,
      rows: 1,
      cols: 1,
    },
    theme: {
      '--button-background-color': '#282B2E',
      '--button-hover-color': '#3D3D3D',
      '--button-click-color': '#181A1C',
      '--button-disabled-color': '#636363',
      color: '#30D5C8',
      'border-radius': '4px !important',
      'padding-inline': '8px',
    },
    // theme: {
    //   'background-color': '#282B2E',
    //   color: 'red',
    //   'margin-right': '1rem',
    // },
    valRepresentation: 2,
    fIcon: 'primarySave',
    name: 'Save',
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
    stroke: false,
    isVisible: true,
  };
  footerPolicyUC: { [key: string]: any } = {
    edit: { isEditable: true },
    name: 'Save',
    '1240': {
      layout: {
        x: 0,
        y: 0,
        rows: 1,
        cols: 1,
      },
      theme: {
        // '--button-click-color': '#CED4DA',
        // '--button-disabled-color': '#636363',
        // '--button-background-color': '#FFFFFF ',
        // '--button-hover-color': '#F8F9FA',
        // '--button-active-color': '#E9ECEF',
        // color: '#326EE9',
        // 'border-radius': '4px !important',
        // 'padding-inline': '8px',
        // border: '1px solid #326ee9 !important',
        // border: '#326EE9 1px solid !important',
        'margin-left': '24px',
        width: '72px !important',
        height: '32px !important',
        'border-radius': '4px !important',
        // color: '#326EE9',
        'font-family': 'Poppins',
        stroke: '#fff !important',
        color: '#fff !important',
        background: 'var(--primary-color) !important',
        '--button-hover-color': '#DEE2E6 !important',
        '--button-click-color': '#CED4DA !important',
      },
      // theme: {
      //   'background-color': '#282B2E',
      //   color: 'red',
      //   'margin-right': '1rem',
      // },
      isVisible: true,
      valRepresentation: 2,
      fIcon: 'saveBlue',
      name: 'Save',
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

      stroke: false,
    },
  };
  isMagicMode = false;
  activatedRouteSubscription!: Subscription;
  // expression: any = ['or', ['activity', 'eq', 1], ['location', 'eq', 'mumbai']];

  constructor(
    private commonService: CommonService,
    private backendService: BackendService,
    private snackBar: MatSnackBar,
    private socketService: SocketService,
    public dialogRef: MatDialogRef<MagicExpressionBuilderComponent>,
    @Inject(MAT_DIALOG_DATA) public elementData: any,
    private activatedRoute: ActivatedRoute,
  ) {}

  ngOnDestroy() {
    if (this.toggledExpressionBuilderOperatorSubscription)
      this.toggledExpressionBuilderOperatorSubscription.unsubscribe();
    this.activatedRouteSubscription?.unsubscribe();
  }
  ngOnInit(): void {
    // this.expressionBuilderArray = transformExpression(this.expression);;

    this.activatedRouteSubscription = this.activatedRoute.queryParams.subscribe(
      (params) => {
        if (params['collection'] != undefined) {
          this.collection = params['collection'];
          // this.viewMapKey =
          this.commonService.setNavigationKey(params['key']);
        }

        if (
          params['magic'] != undefined &&
          params['magic'] == 'true' &&
          this.commonService.getMagicModeAccess() == true
        ) {
          this.isMagicMode = true;
        } else {
          this.isMagicMode = false;
        }
      },
    );
    this.extractFieldsFromExpression();
    this.getExistingFields();
    this.commonService
      .getToggledExpressionBuilderOperatorSubscription()
      .subscribe((data: boolean) => {
        if (data) {
          this.isLoading = true;
          setTimeout(() => {
            this.isLoading = false;
          }, 500);
          const tempExpression = jsonToInfix(this.expressionBuilderArray);

          this.expressionBuilderArray = parseInfixToJSON(tempExpression);

          this.expressionBuilderArray = flattenExpression(
            this.expressionBuilderArray,
          );
          const tempExpressionBuilder = structuredClone(
            this.expressionBuilderArray,
          );
          this.expressionBuilderArray = [];

          this.expressionBuilderArray = structuredClone(tempExpressionBuilder);
        }
      });
  }

  closeModal() {
    this.dialogRef.close();
  }

  checkValidExpression(expressionObj: any) {
    // Base case: if this node has a field, check if it's not empty
    if ('field' in expressionObj) {
      if (
        !expressionObj.field ||
        expressionObj.field.trim() === '' ||
        expressionObj.value === undefined ||
        expressionObj.value === null ||
        (typeof expressionObj.value === 'number' &&
          isNaN(expressionObj.value)) ||
        expressionObj.operator === undefined
      ) {
        return false;
      }
    }

    // (Array.isArray(expressionObj.value) &&
    //   expressionObj.value.length === 0) ||
    // (typeof expressionObj.value === 'object' &&
    //   !Array.isArray(expressionObj.value) &&
    //   Object.keys(expressionObj.value).length === 0)
    // expressionObj.value === '' ||
    //     (typeof expressionObj.value === 'string' &&
    //       expressionObj.value.trim() === '') ||

    // If it's a nested expression group
    if (expressionObj.expression && Array.isArray(expressionObj.expression)) {
      for (const subExpr of expressionObj.expression) {
        if (!this.checkValidExpression(subExpr)) {
          return false;
        }
      }
    }

    // If all checks passed
    return true;
  }

  saveExpression(): void {
    //> this.expression=this.elementData['query.userQuery']
    let checkIfValidExpression = this.checkValidExpression(
      this.expressionBuilderArray,
    );

    if (checkIfValidExpression) {
      this.expression = jsonToInfix(this.expressionBuilderArray);
      // console.log("Setting Expression using saveExpression",structuredClone(this.elementData.element.fValue)==this.expression)
      let initialValue;
      if (this.isMagicMode) {
        initialValue = structuredClone(this.elementData.element['expr.user']);
      } else {
        initialValue = structuredClone(this.elementData.element.fValue);
      }
      const userCredentials = this.commonService.getUserCredentials();
      let id = this.commonService.getResourceID();
      if (this.elementData.element.key.includes('magicModal')) {
        id = this.commonService.getMagicModalData().resourceId;
      }
      let newData: any = [];
      if (this.isMagicMode) {
        let newKey = this.elementData.element.key.replace('magicModal', '');
        this.elementData.element[newKey] = this.expression;
        newData = [
          {
            [newKey]: this.expression,
            _id: id && id != undefined ? id : this.elementData.element._id,
          },
        ];
      } else {
        this.elementData.element.fValue = this.expression;
        newData = [
          {
            [this.elementData.element.key]: this.expression,
            _id: id && id != undefined ? id : this.elementData.element._id,
          },
        ];
      }
      console.log('SAVING EXPR ', structuredClone(this.elementData.element));
      let data: any = {
        orgs_id: userCredentials.orgId,
        // departments_id: '00000001',
        users_id: userCredentials.userId,
        roles_id: userCredentials.roleId,
        data: newData,
        collection: this.elementData.element.dbConfig?.source
          ? this.elementData.element.dbConfig?.source
          : this.elementData.element['dbConfig.source'],
        action: 1,
        // viewMapId: (parseInt(this.elementData?.viewmapId?this.elementData?.viewmapId:'')).toString().padStart(8, '0')
      };

      //this is in case of filters
      if (this.elementData.element.fType == 14) {
        data['collection'] = 'fields';
      }

      let navbarFieldsData = this.commonService.getNavbarFieldsData();
      const collectionField = navbarFieldsData.find((field) => {
        return field.key == this.elementData.apiData.collection;
      });

      if (
        this.elementData?.apiData?.typeId != null &&
        collectionField &&
        collectionField.dbConfig?.collectionType == true
      ) {
        data = {
          ...data,
          typeId: this.elementData?.apiData?.typeId + '',
        };
      }

      if (this.elementData.viewmapId != null) {
        data = {
          ...data,
          viewMapId: parseInt(
            this.elementData?.viewmapId ? this.elementData?.viewmapId : '',
          )
            .toString()
            .padStart(8, '0'),
        };
      }
      console.log('EXPRESSION COMPARISON', initialValue, this.expression);
      let isInsideTable = false;
      let isReportsExpression = false;
      if (this.elementData['isInsideTable'] != undefined) {
        isInsideTable = this.elementData['isInsideTable'];
      }
      if (
        ((this.elementData['apiData'].key == 'filters' ||
          this.elementData['apiData'].key == 'resExpr1') &&
          (this.elementData['apiData'].collection == 'reports' ||
            this.elementData['apiData'].collection == 'widgets')) ||
        (this.elementData['apiData'].collection == 'rules' &&
          (this.elementData['apiData'].key.includes('condExpr') ||
            this.elementData['apiData'].key.includes('resExpr')))
      ) {
        isReportsExpression = true;
      }
      let resourceId = this.commonService.getResourceID();
      if (resourceId == 'addRecord' || resourceId == 'addResource') {
        isReportsExpression = true;
      }

      console.log(
        'EXPRESSION COMPARISON',
        initialValue,
        this.expression,
        isReportsExpression,
      );
      if (
        initialValue != this.expression &&
        !isInsideTable &&
        !isReportsExpression
      ) {
        this.backendService.updateAPI(data).subscribe(
          (data: any) => {
            let apiResponse = returnAPIStatus(data.data);
            if (apiResponse.success) {
              this.commonService.setCodeUpdate(this.expression);
              this.socketService.emitData({
                [this.elementData.element.key]: this.expression,
                _id: id && id !== undefined ? id : this.elementData.element._id,
              });
              this.dialogRef.close();

              if (!this.isMagicMode) {
                let key = this.elementData.element.key;
                this.commonService.mergeNewValueIntoGlobalForm(
                  key,
                  this.expression,
                );
              }

              this.snackBar.openFromComponent(
                ToasterComponent,
                showAPIStatus(
                  data.data || [{ isSuccess: true }],
                  data.message,
                  'Update',
                ),
              );
            } else {
              this.snackBar.openFromComponent(
                ToasterComponent,
                showAPIStatus(
                  [],
                  data.data?.[apiResponse.failedIndex || 0]?.message ||
                    'An error occurred',
                ),
              );
            }
          },
          (error: any) => {
            this.snackBar.openFromComponent(
              ToasterComponent,
              showAPIStatus(
                [],
                error?.error?.message || 'An unexpected error occurred',
                'Update',
              ),
            );
            console.error('Error while saving expression:', error);
          },
        );
      } else if (
        initialValue != this.expression &&
        (isInsideTable || isReportsExpression)
      ) {
        this.commonService.setCodeUpdate(this.expression);
        this.socketService.emitData({
          [this.elementData.element.key]: this.expression,
          _id: id && id !== undefined ? id : this.elementData.element._id,
        });
        this.dialogRef.close();
      } else {
        this.dialogRef.close();
      }
    } else {
      this.snackBar.openFromComponent(ToasterComponent, {
        duration: 2000,
        horizontalPosition: 'start',
        verticalPosition: 'bottom',
        data: {
          isError: true,
          title: 'Few expressions are empty',
        },
      });
    }
  }
  expressionChange(expression: any) {
    this.expressionBuilderArray = expression;
  }
  checkIfExpressionPresent() {
    return Object.keys(this.expressionBuilderArray).length > 0;
  }
  addNewRule() {
    const expressionBuilderKeys = Object.keys(this.expressionBuilderArray);
    if (
      this.expressionBuilderArray.expression != undefined &&
      this.expressionBuilderArray.expression.length > 0
    ) {
      this.expressionBuilderArray.expression.push({
        field: '',
        operator: 'gte',
        value: '',
        valRepresentation: 11,
      });
    } else if (
      this.expressionBuilderArray != undefined &&
      this.expressionBuilderArray.hasOwnProperty('field')
    ) {
      const expression = {
        operator: 'and',
        expression: [
          this.expressionBuilderArray,
          {
            field: '',
            operator: '',
            value: '',
            valRepresentation: 11,
          },
        ],
      };
      this.expressionBuilderArray = expression;
    } else {
      this.expressionBuilderArray = {
        field: '',
        operator: '',
        value: '',
        valRepresentation: 11,
      };
    }
    this.expressionBuilderArray = structuredClone(this.expressionBuilderArray); //this is to trigger ngOnCHanges in expression component
    // this.expressionBuilderArray
  }

  extractFieldsFromExpression(
    field?: FieldInterface,
    valueOptions?: Array<any>,
  ) {
    this.expression =
      this.isMagicMode && !this.elementData.inMagicModal
        ? this.elementData.element['expr.user']
        : this.elementData.element.fValue;
    console.log(
      'Magic expression component.ts expression ',
      this.expression,
      this.elementData,
    );
    if (this.expression) {
      console.log(
        ' expressionBuilderArray ',
        structuredClone(this.expressionBuilderArray),
      );
      this.expressionBuilderArray = parseInfixToJSON(this.expression);
    } else {
      this.addNewRule();
    }
    let fields: Array<string> = [];
    let fieldsAndValue: Array<string> = [];

    const getFieldsFromExpression = (expression: any) => {
      if (
        expression.expression != undefined &&
        Array.isArray(expression.expression)
      ) {
        for (let expr of expression.expression) {
          if (valueOptions != undefined && field && expr.field === field.key) {
            if (
              Array.isArray(expr.value) &&
              valueOptions
                .map((v: any) => v.key)
                .every((v: any) => expr.value.find((ep: any) => ep === v))
            ) {
              expr.valueOptions = valueOptions;
              this.expressionRelationalValue.push({
                ...field,
                apiValue: valueOptions,
              });
            } else if (expr.value === valueOptions[0].key) {
              expr.valueOptions = valueOptions;
              this.expressionRelationalValue.push({
                ...field,
                apiValue: valueOptions,
              });
            }
          }
          if (!!expr.expression) {
            getFieldsFromExpression(expr);
          } else {
            if (expr.field) {
              fields.push(expr.field);
            }
            fieldsAndValue.push(expr);
          }
        }
      } else {
        if (
          valueOptions != undefined &&
          field &&
          expression.field === field.key
        ) {
          if (
            Array.isArray(expression.value) &&
            valueOptions
              .map((v: any) => v.key)
              .every((v: any) => expression.value.find((ep: any) => ep === v))
          ) {
            expression.valueOptions = valueOptions;
            this.expressionRelationalValue.push({
              ...field,
              apiValue: valueOptions,
            });
          } else if (expression.value === valueOptions[0].key) {
            expression.valueOptions = valueOptions;
            this.expressionRelationalValue.push({
              ...field,
              apiValue: valueOptions,
            });
          }
        }
        if (expression.field) {
          fields.push(expression.field);
        }
        fieldsAndValue.push(expression);
      }
    };

    getFieldsFromExpression(this.expressionBuilderArray);
    this.extractedFields = fields;
    this.fieldAndValue = fieldsAndValue;
    console.log(
      'Extracted fields in array magic-expression ',
      fields,
      ' fieldsAndValue ',
      fieldsAndValue,
    );
  }

  getExistingFields() {
    const dbConfigExpr =
      (this.elementData.element.relation &&
        this.elementData.element.relation.expr) ||
      this.elementData.element['relation.expr']
        ? (this.elementData.element?.relation?.expr ??
          this.elementData.element['relation.expr'])
        : `dbConfig.source eq '${
            this.elementData.element['relation.source'] ||
            this.elementData.element?.relation?.source ||
            this.collection
          }'`;
    console.log('dbConfigExpr ', dbConfigExpr, this.elementData.element);
    const userCredentials = this.commonService.getUserCredentials();
    let fTypeQuery = 'fType in [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 17, 18,24]';
    if (this.collection == 'rules') {
      if (this.elementData.element.key.includes('resExpr'))
        fTypeQuery = 'fType in [0, 1, 2, 3, 4, 5, 17, 18,]';
      if (this.elementData.element.key.includes('condExpr'))
        fTypeQuery = 'fType in [0, 1, 2, 3, 4, 5, 17, 18,24]';
    }
    const data = {
      orgs_id: userCredentials.orgId,
      // departments_id: '00000001',
      users_id: userCredentials.userId,
      roles_id: userCredentials.roleId,
      fields: {
        listTable: {
          name: 1,
          key: 1,
          _id: 1,
          fType: 1,
          valueType: 1,
          valueOptions: 1,
          'dbConfig.dbType': 1,
          'dbConfig.source': 1,
          'relation.source': 1,
          'relation.queryKey': 1,
          query: `${dbConfigExpr} and create.canStore eq true and state eq 0 and ${fTypeQuery}`,

          // query: `dbConfig.source eq ${this.collection}`,
        },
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
    console.log('Extracted fields ', this.extractedFields, dbConfigExpr);
    if (this.extractedFields.length !== 0) {
      const filteredFields = this.extractedFields.filter(
        (ef) => ef.trim() !== '',
      );

      if (filteredFields.length > 0) {
        console.log('$filteredFields ', filteredFields);
        // data['fields']['listTable']['query'] += ` or key in [${filteredFields
        //   .map((ef) => `'${ef}'`)
        //   .join(', ')}]`;

        let fTypeQuery = 'fType in [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 17, 18,24]';
        if (this.collection == 'rules') {
          if (this.elementData.element.key.includes('resExpr'))
            fTypeQuery = 'fType in [0, 1, 2, 3, 4, 5, 17, 18,]';
          if (this.elementData.element.key.includes('condExpr'))
            fTypeQuery = 'fType in [0, 1, 2, 3, 4, 5, 17, 18,24]';
        }
        data['fields']['listTable']['query'] =
          `(${dbConfigExpr} and create.canStore eq true and state eq 0 and ${fTypeQuery}) or (${dbConfigExpr} and create.canStore eq true and state eq 0 and key in [${filteredFields
            .map((ef) => `'${ef}'`)
            .join(', ')}])`;
      }
    }
    this.isLoading = true;
    this.existingFieldList = [];
    this.backendService.readv4(data).subscribe(
      (result: any) => {
        if (result.result.data.listTable) {
          result.result.data.listTable.forEach((field: any) => {
            const existingField = {
              ...field,
              icon: TYPE_ENUM_ICON[field.fType as number] || 'string',
              action: 'existingField',
              field_id: field['_id'],
              label: field['name'],
              // key: field['_id'],
              // help: VALUE_TYPE_ENUM[field.valueType as number],
            };
            // if(existingField.valueOptions && Array.isArray(existingField.valueOptions)){
            //   if(existingField.valueOptions.length === 1 && Object.keys(existingField.valueOptions[0]).length === 0) delete existingField.valueOptions
            // }

            if (
              [
                REV_TYPE_ENUM['MANY2MANY'],
                REV_TYPE_ENUM['ONE2MANY'],
                REV_TYPE_ENUM['MANY2ONE'],
              ].includes(field.fType as number)
            ) {
              if (this.extractedFields.includes(field.key))
                this.relationalFields.push(existingField);
            }
            this.existingFieldList.push(existingField);
          });

          //remove duplicates
          const deduped = new Map();
          for (const item of this.relationalFields) {
            deduped.set(item.key, item); // keeps latest by key, overwrites silently
          }

          this.relationalFields = Array.from(deduped.values());
          console.log(
            'Relational Field in getExistingFields ',
            this.relationalFields,
          );
          if (this.relationalFields.length != 0) {
            //Get Relational Fields data
            for (let i = 0; i < this.relationalFields.length; i++) {
              const field = this.relationalFields[i];
              this.getRelationalFieldData(field, i);
            }
          } else {
            this.isLoading = false;
          }
        } else {
          this.isLoading = false;
        }
      },
      (err: any) => {
        this.isLoading = false;
        console.log('getExistingFields error: ', err);
      },
    );
  }

  getRelationalFieldData(fields: FieldInterface, index: number) {
    const userInfo = this.commonService.userCredentials;
    console.log('THIS IS THE SOURCE', fields);

    const apiInput: any = {
      orgs_id: userInfo.orgId,
      users_id: userInfo.userId,
      roles_id: userInfo.roleId,
      fields: {
        listTable: {
          _id: 1,
          key: 1,
          name: 1,
        },
      },
      collection: (fields as any)['relation.source']?.key,
    };
    // let similarFields = []
    for (let fieldVal of this.fieldAndValue) {
      if (fieldVal.field === fields.key) {
        let query = `state eq 0`;
        const getFieldValue = fieldVal;
        if (getFieldValue && getFieldValue.value != undefined) {
          if ((fields as any)['relation.queryKey'] != null) {
            if (Array.isArray(getFieldValue.value)) {
              query += ` and ${
                (fields as any)['relation.queryKey'].key
              } in [${getFieldValue.value
                .map((v: any) => `'${v}'`)
                .join(', ')}]`;
            } else if (typeof getFieldValue.value !== 'object') {
              query += ` and ${(fields as any)['relation.queryKey'].key} eq '${
                getFieldValue.value
              }'`;
            }
          }
        }
        apiInput.fields.listTable.query = query;
        this.backendService.readv4(apiInput).subscribe(
          (result) => {
            console.log('Get relational field result ', result);
            if (result.result.data.listTable) {
              const apiValueOptions = result.result.data.listTable.map(
                (lT: any) => {
                  if ((fields as any)['relation.queryKey'].key === '_id') {
                    lT = { ...lT, label: lT.name, key: lT._id };
                  }
                  return lT;
                },
              );
              this.extractFieldsFromExpression(fields, apiValueOptions);
            }
            if (index == this.relationalFields.length - 1) {
              setTimeout(() => {
                this.isLoading = false;
              }, 100);
            }
          },
          (error) => {
            this.isLoading = false;
            console.log('Get relation field error ', error);
          },
        );
      }
    }
  }
}
