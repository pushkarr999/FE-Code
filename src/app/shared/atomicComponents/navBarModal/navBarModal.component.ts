import {
  Component,
  Inject,
  OnInit,
  AfterViewInit,
  ViewChild,
  ElementRef,
  inject,
} from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import {
  DisplayGrid,
  GridType,
  CompactType,
  GridsterConfig,
} from 'angular-gridster2';
import { BackendService } from 'src/app/core/commonServices/backend.service';
import { CommonService } from 'src/app/core/commonServices/common.service';
import { VAL_REPRESENTATION } from 'src/app/utilities/constants/constants';
import { isNotPresent, showAPIStatus } from 'src/app/utilities/helpers';
import FieldInterface from 'src/app/utilities/interfaces/field.interface';

import {
  CdkDragDrop,
  CdkDropList,
  CdkDragPreview,
  CdkDrag,
  CdkDragHandle,
  moveItemInArray,
} from '@angular/cdk/drag-drop';
import { ToasterComponent } from '../toaster/toaster.component';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Subscription } from 'rxjs';
import { ActivatedRoute } from '@angular/router';

enum Mode {
  select = 1,
  add = 2,
  display = 3,
}
@Component({
  selector: 'app-nav-bar-modal',
  templateUrl: './navBarModal.component.html',
  styleUrls: ['./navBarModal.component.scss'],
})
export class NavBarModalComponent implements OnInit, AfterViewInit {
  elementData: any = {};
  isLoading: boolean = false;
  keyFieldChanged: boolean = false;
  constructor(
    // @Inject(MAT_DIALOG_DATA) public elementData: any,wwe
    public dialogRef: MatDialogRef<NavBarModalComponent>,
    private commonService: CommonService,
    private snackBar: MatSnackBar,
    private backendService: BackendService,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private activatedRoute: ActivatedRoute,
  ) {}
  labelField: FieldInterface = {
    name: 'Name',
    canEdit: true,
    fValue: '',
    placeholder: 'Enter Label',
  };
  keyField: FieldInterface = {
    name: 'Key',
    canEdit: true,
    fValue: '',
    placeholder: 'Enter key',
  };
  dataBaseField: FieldInterface = {
    name: 'Database Type',
    canEdit: true,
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
  collectionTypeField: FieldInterface = {
    name: 'Type',
    canEdit: true,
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
  foreignKeyField: FieldInterface = {
    name: 'Foreign Key',
    canEdit: true,
    fValue: '_id',
    valueOptions: [
      {
        key: '_id',
        label: '_id',
      },
    ],
  };
  // editMode: boolean = false;
  transformedKey: string = '';
  activatedRouteSubscription!: Subscription;

  query: any = [];
  collection!: string;
  inputLabel: string = '';
  existingFieldClicked: boolean = false;
  currentMode: Mode = 1;
  currentSelected: number = 0;
  selectCount: number = 0;
  selectedType: string = 'no';
  selectedForeignKey: string = '_id';
  selectedDatabase: string = 'application';

  labels: {
    id: number;
    name: string;
    key: string;
    selected: boolean;
    'dbConfig.dbType': any;
    'dbConfig.primaryKey': string;
    'dbConfig.collectionType': any;
  }[] = [
    {
      id: 1,
      name: 'Option 1',
      key: 'hi',
      selected: false,
      'dbConfig.dbType': 0,
      'dbConfig.primaryKey': '_id',
      'dbConfig.collectionType': false,
    },
    {
      id: 2,
      name: 'Option 2',
      key: 'hi',
      selected: false,
      'dbConfig.dbType': 0,
      'dbConfig.primaryKey': '_id',
      'dbConfig.collectionType': false,
    },
    {
      id: 3,
      name: 'Option 3',
      key: 'hi',
      selected: false,
      'dbConfig.dbType': 0,
      'dbConfig.primaryKey': '_id',
      'dbConfig.collectionType': false,
    },
    {
      id: 4,
      name: 'Option 4',
      key: 'key4',
      selected: false,
      'dbConfig.dbType': 0,
      'dbConfig.primaryKey': '_id',
      'dbConfig.collectionType': false,
    },
    {
      id: 5,
      name: 'Option 5',
      key: 'key5',
      selected: false,
      'dbConfig.dbType': 0,
      'dbConfig.primaryKey': '_id',
      'dbConfig.collectionType': false,
    },
    {
      id: 6,
      name: 'Option 6',
      key: 'key6',
      selected: false,
      'dbConfig.dbType': 0,
      'dbConfig.primaryKey': '_id',
      'dbConfig.collectionType': false,
    },
    {
      id: 7,
      name: 'Option 7',
      key: 'key7',
      selected: false,
      'dbConfig.dbType': 0,
      'dbConfig.primaryKey': '_id',
      'dbConfig.collectionType': false,
    },
    {
      id: 8,
      name: 'Option 8',
      key: 'key8',
      selected: false,
      'dbConfig.dbType': 0,
      'dbConfig.primaryKey': '_id',
      'dbConfig.collectionType': false,
    },
    {
      id: 9,
      name: 'Option 9',
      key: 'key9',
      selected: false,
      'dbConfig.dbType': 0,
      'dbConfig.primaryKey': '_id',
      'dbConfig.collectionType': false,
    },
    {
      id: 10,
      name: 'Option 10',
      key: 'key10',
      selected: false,
      'dbConfig.dbType': 0,
      'dbConfig.primaryKey': '_id',
      'dbConfig.collectionType': false,
    },
    {
      id: 11,
      name: 'Option 11',
      key: 'key11',
      selected: false,
      'dbConfig.dbType': 0,
      'dbConfig.primaryKey': '_id',
      'dbConfig.collectionType': false,
    },
    {
      id: 12,
      name: 'Option 12',
      key: 'key12',
      selected: false,
      'dbConfig.dbType': 0,
      'dbConfig.primaryKey': '_id',
      'dbConfig.collectionType': false,
    },
  ];
  filteredLabels = this.labels;

  ngOnInit(): void {
    // console.log("DATAAAAA",this.data);
    // if(this.data.dropId=='newFields'){
    //   this.currentMode=2;
    //   console.log("KUCH TOH AAYA",this.data.dropId,this.currentMode)
    // }
    this.activatedRouteSubscription = this.activatedRoute.queryParams.subscribe(
      (params) => {
        if (params['collection'] != undefined) {
          this.collection = params['collection'];
        }
      },
    );
    let id = this.elementData.buttonId;
    let idsForQuery: any[] = [];
    let existingIds = this.commonService.getNavbarFields();
    let existingNavbarFields = this.commonService.getNavbarPolicy();
    for (let id in existingNavbarFields['body']) {
      idsForQuery.push(existingNavbarFields['body'][id]['_id']);
    }
    console.log('elementData.buttonId', this.elementData.buttonId, existingIds);
    // for (let ids in existingIds) {
    //   idsForQuery.push(existingIds[ids]);
    // }
    this.query = `dbConfig.source eq 'navbars' and fType in [12] and state eq 0 `;
    // if (idsForQuery.length > 0) {
    //   this.query += `and _id nin [${idsForQuery
    //     .map((id) => `'${id}'`)
    //     .join(', ')}] `;
    // }
    console.log('related modal opened, button id:', id, 'qurey', this.query);
    this.getExistingFields();
  }
  next() {
    this.currentMode = 2;
  }
  ngAfterViewInit(): void {}
  getExistingFields(source: string = 'devices') {
    //! OLD INPUT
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
    this.backendService.readv4(data).subscribe(
      (result: any) => {
        console.log('this is new result', result);
        if (
          result.result.data.listTable &&
          result.result.data.listTable.length > 0
        )
          this.labels = [];
        result.result.data.listTable.forEach((field: FieldInterface) => {
          let existingField: any = {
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
        console.log(this.filteredLabels, this.labels, ' after map');
        this.isLoading = false;
      },
      (err) => {
        this.isLoading = false;

        console.log('getExistingFields error: ', err);
      },
    );
  }
  applyFilter(filterValue: string) {
    filterValue = filterValue.trim(); // Remove whitespace
    filterValue = filterValue.toLowerCase(); // Convert to lowercase
    this.filteredLabels = this.labels.filter((item) =>
      item.name.toLowerCase().includes(filterValue),
    );
  }
  valueChanged(event: any, key: string) {
    console.log('valueChanged', event, key);
    if (key == 'key') {
      this.keyFieldChanged = true;
      this.transformedKey = event.target.value;
    } else if (key == 'label') {
      if (this.keyFieldChanged == false) {
        this.keyField.fValue = this.labelField.fValue
          .toLowerCase()
          .replace(/[^a-z]/g, '');
        this.transformedKey = this.keyField.fValue;
      }
      this.inputLabel = event.target.value;
      console.log(
        'Fvalue of label field',
        this.labelField.fValue,
        this.keyField.fValue,
      );
    }
  }

  newModel() {
    this.currentMode = 2;
  }

  displayModel() {
    //! now it is disabled so commented.
    this.currentMode = 3;
    this.existingFieldClicked = true;
    // this.currentMode = 2;
  }

  selectModel(id: number) {
    console.log(
      'selected: ',
      this.filteredLabels[id],
      this.labels[id],
      id,
      this.labels[id],
    );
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
      this.filteredLabels[id]['dbConfig.dbType'] == 0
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
      this.dataBaseField.canEdit = false;
      this.collectionTypeField.canEdit = false;
      this.foreignKeyField.canEdit = false;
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

  onOptionSelected(event: any, dropdown: string) {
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

  onNoClick(): void {
    this.dialogRef.close();
  }
  action() {
    let isError = false;
    console.log(
      'click action ',
      this.currentMode,
      'a',
      this.transformedKey,
      'a',
      this.selectedDatabase,
    );
    if (
      this.currentMode == 2 &&
      this.inputLabel != '' &&
      this.transformedKey != '' &&
      this.selectedDatabase == 'timeSeries'
    ) {
      let newModelData: any = {
        name: this.inputLabel,
        key: this.transformedKey,
        type: this.selectedType,
        databaseType: this.selectedDatabase,
        foreignKey: this.selectedForeignKey,
      };
      console.log('newModelData.label ', newModelData.name);
      if (isNotPresent(newModelData) && newModelData.name.length < 2) {
        this.throwError('Invalid Name Format');
        isError = true;

        return;
      } else if (
        !/^[a-zA-Z]+$/.test(newModelData.key) ||
        newModelData.key.length < 2
      ) {
        this.throwError('Invalid key Format');
        isError = true;
        return;
      } else {
        this.dialogRef.close(newModelData);
      }
    } else if (
      this.currentMode == 2 &&
      this.inputLabel != '' &&
      this.transformedKey != '' &&
      this.selectedDatabase == 'application'
    ) {
      console.log('invalid name');
      let newModelData: any = {
        name: this.inputLabel,
        key: this.transformedKey,
        type: this.selectedType,
        databaseType: this.selectedDatabase,
        foreignKey: this.selectedForeignKey,
      };
      if (isNotPresent(newModelData) && newModelData.name.length < 2) {
        isError = true;
        this.throwError('Invalid Name Format');
      } else if (
        !/^[a-zA-Z]+$/.test(newModelData.key) ||
        newModelData.key.length < 2
      ) {
        this.throwError('Invalid Key Format');
        isError = true;
      } else {
        console.log(
          'new model data',
          newModelData,
          this.existingFieldClicked,
          this.labels[this.currentSelected],
        );
        if (this.existingFieldClicked) {
          let newerData = {
            name: this.inputLabel,
            key: this.transformedKey,
            isExisting: true,
            // source: this.labels[this.currentSelected].key,
            source: this.filteredLabels[this.currentSelected].key,
          };
          this.dialogRef.close(newerData);
        } else if (!this.existingFieldClicked) {
          this.dialogRef.close(newModelData);
        }
      }
    } else if (this.transformedKey == '' || this.inputLabel == '') {
      console.log('IF NO LABEL ', this.transformedKey, this.inputLabel);
      if (this.transformedKey == '' && this.inputLabel == '') {
        isError = true;
        this.throwError('Name and Key is required');
      } else if (this.transformedKey == '') {
        isError = true;
        this.throwError('Key is required');
      } else {
        this.throwError('Name is required');
        isError = true;
      }
    }
    if (this.currentMode == 3 && !isError) {
      console.log('Current selected', this.labels[this.currentSelected]);
      let newData = {
        // databaseType: this.labels[this.currentSelected]['dbConfig.dbType'],
        // foreignKey: this.labels[this.currentSelected]['dbConfig.primaryKey'],
        // key: this.labels[this.currentSelected]['key'],
        // name: this.labels[this.currentSelected]['name'],
        // type: this.labels[this.currentSelected]['dbConfig.collectionType'],
        databaseType:
          this.filteredLabels[this.currentSelected]['dbConfig.dbType'],
        foreignKey:
          this.filteredLabels[this.currentSelected]['dbConfig.primaryKey'],
        key: this.filteredLabels[this.currentSelected]['key'],
        name: this.filteredLabels[this.currentSelected]['name'],
        type: this.filteredLabels[this.currentSelected][
          'dbConfig.collectionType'
        ],
      };
      this.currentMode = 2;
      this.transformedKey = '';
      this.inputLabel = '';
      // this.dialogRef.close(newData); //pass data here
    }
  }

  close() {
    console.log('close called..');
    this.dialogRef.close();
  }

  callCta(item: FieldInterface) {
    if (item['cta'] && item?.cta['click']) {
      this.commonService.callCta(item);
    }

    if (!isNotPresent(item.cta)) {
      this.commonService.callCta(item);
    }
  }

  throwError(message: string) {
    this.snackBar.openFromComponent(
      ToasterComponent,
      showAPIStatus([], message),
    );
  }

  trackById(index: number, item: any): any {
    // Assuming each item has a unique fieldviews_id or key
    return item.id;
  }
}
