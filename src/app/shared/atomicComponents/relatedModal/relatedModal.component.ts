import {
  Component,
  Inject,
  OnInit,
  AfterViewInit,
  ViewChild,
  ElementRef,
  inject,
  ChangeDetectorRef,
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
import { isNotPresent } from 'src/app/utilities/helpers';
import FieldInterface from 'src/app/utilities/interfaces/field.interface';

import {
  CdkDragDrop,
  CdkDropList,
  CdkDragPreview,
  CdkDrag,
  CdkDragHandle,
  moveItemInArray,
} from '@angular/cdk/drag-drop';

interface Model {
  id: number;
  label: string;
  key: string;
  type: number;
  selected: boolean;
}

interface ModelsArray {
  key: string;
  model: Model[];
}

@Component({
  selector: 'app-related-modal',
  templateUrl: './relatedModal.component.html',
  styleUrls: ['./relatedModal.component.scss'],
})
export class RelatedModalComponent implements OnInit, AfterViewInit {
  // elementData: any = {};
  constructor(
    private cdr: ChangeDetectorRef,
    @Inject(MAT_DIALOG_DATA) public elementData: any,
    public dialogRef: MatDialogRef<RelatedModalComponent>,
    private commonService: CommonService,
    private backendService: BackendService
  ) {}
  pageNumber: number = 0;
  entityArrays: ModelsArray[] = [];
  showDropdown = false;
  currentTitle: string = 'Related Field';
  currentSelectedId: number = 0;
  selectCount: number = 0;
  isLoading: boolean = false;
  query: any = [];

  breadcrumb: { label: string; key: string }[] = [
    { label: 'Related Field', key: 'Related Field' },
  ];

  labels: any[] = [
    // { id: 1, label: 'Option 1', key: 'Option1', type: 10, selected: false },
    // { id: 2, label: 'Option 2', key: 'Option2', type: 3, selected: false },
    // { id: 3, label: 'Option 3', key: 'Option3', type: 7, selected: false },
    // { id: 4, label: 'Option 4', key: 'Option4', type: 4, selected: false },
    // { id: 5, label: 'Option 5', key: 'Option5', type: 2, selected: false },
    // { id: 6, label: 'Option 6', key: 'Option6', type: 8, selected: false },
    // { id: 7, label: 'Option 7', key: 'Option7', type: 5, selected: false },
    // { id: 8, label: 'Option 8', key: 'Option8', type: 7, selected: false },
    // { id: 9, label: 'Option 9', key: 'Option9', type: 1, selected: false },
    // { id: 10,label: 'Device Type Name',key: 'Option10',type: 1,selected: false},
  ];

  subLabels: {
    id: number;
    label: string;
    key: string;
    type: number;
    selected: boolean;
  }[] = [
    { id: 1, label: 'Option 3.1', key: 'Option3.1', type: 10, selected: false },
    { id: 2, label: 'Option 3.2', key: 'Option3.2', type: 3, selected: false },
    { id: 3, label: 'Option 3.3', key: 'Option3.3', type: 7, selected: false },
    { id: 4, label: 'Option 3.4', key: 'Option3.4', type: 4, selected: false },
    { id: 5, label: 'Option 3.5', key: 'Option3.5', type: 2, selected: false },
    { id: 6, label: 'Option 3.6', key: 'Option3.6', type: 8, selected: false },
  ];

  filteredLabels!: any[];
  butId!: string;

  ngOnInit(): void {
    console.log(this.elementData, 'aaaaaaaaaa');
    let id = this.elementData.buttonId;
    this.butId = id;
    let subquery: Array<string | number> = [];
    if (id == '6') {
      subquery = ['fieldListTable', 'skip', 0];
      this.query.push(subquery);
      subquery = ['relation.source', 'eq', 'devicetypes'];
      this.query.push(subquery);
      subquery = ['type', 'eq', 7];
      this.query.push(subquery);
    }
    if (id == '7') {
      subquery = ['fieldListTable', 'skip', 0];
      this.query.push(subquery);
      subquery = ['type', 'eq', 12];
      this.query.push(subquery);
    }
    if (id == '8') {
      subquery = ['fieldListTable', 'skip', 0];
      this.query.push(subquery);
      subquery = ['type', 'eq', 12];
      this.query.push(subquery);
    }
    if (id == '9') {
      subquery = ['fieldListTable', 'skip', 0];
      this.query.push(subquery);
      subquery = ['dbConfig.source', 'eq', 'devices'];
      this.query.push(subquery);
      subquery = ['type', 'eq', 7];
      this.query.push(subquery);
    }
    console.log('related modal opened, button id:', id, 'qurey', this.query);
    this.getExistingFields();
  }
  ngAfterViewInit(): void {}

  getExistingFields(source: string = 'devices') {
    //! OLD INPUT
    const data = {
      orgs_id: '00000002',
      departments_id: '00000001',
      users_id: '00000001',
      roles_id: '00000001',
      fields: {
        projection: {
          fieldListTable: {
            label: 1,
            key: 1,
            type: 1,
            'dbConfig.source': 1,
            'relation.source': 1,
          },
        },
        query: this.query,

        fieldViews: [
          '00000125',
          '00000124',
          '00000123',
          '00000130',
          '00000211',
          '00000212',
          '00000213',
        ],
      },
      collection: 'fields',
    };

    //! NEW INPUT
    // const data = {
    //   orgs_id: '00000002',
    //   departments_id: '00000001',
    //   users_id: '00000001',
    //   roles_id: '00000001',
    //   fields: {
    //     fieldListTable: {
    //       label: 1,
    //       key: 1,
    //       type: 1,
    //       query: '',
    //       // [['fieldListTable', 'skip', 0]],
    //     },
    //     query: '',
    //   },
    //   fieldViews: ['00000125', '00000124', '00000123', '00000211'],
    //   collection: 'fields',
    // };
    this.isLoading = true;
    // this.existingFieldList = [];
    this.backendService.readv4(data).subscribe(
      (result: any) => {
        console.log('this is new result', result);
        result.result.data.fieldListTable.forEach((field: FieldInterface) => {
          const existingField: any = {
            // ...field,
            // icon: TYPE_ENUM[field.type as number] || 'string',
            // action: 'existingField',
            // field_id: field['_id'],
            // selected: false
            // key: field['_id'],
            // help: VALUE_TYPE_ENUM[field.valueType as number],
          };
          existingField['_id'] = field['_id'];
          existingField['label'] = field.label;
          existingField['key'] = field.key;
          existingField['type'] = field.type;
          existingField['dbConfig.source'] = field.dbConfig?.source;
          existingField['relation.source'] = field.relation?.source;

          let updatedExistingField = { ...existingField, selected: false };

          // this.existingFieldList.push(existingField);
          this.labels.push(updatedExistingField);
        });
        this.filteredLabels = this.labels;
        console.log(this.filteredLabels, ' after map');
        this.isLoading = false;
      },
      (err) => {
        console.log('getExistingFields error: ', err);
      }
    );
  }

  applyFilter(filterValue: string) {
    filterValue = filterValue.trim(); // Remove whitespace
    filterValue = filterValue.toLowerCase(); // Convert to lowercase
    this.filteredLabels = this.labels.filter((item) =>
      item.label.toLowerCase().includes(filterValue)
    );
  }
  selectModel(id: number) {
    this.selectCount++;
    let index = this.filteredLabels.findIndex((label) => label._id == id);
    // console.log(this.filteredLabels[index],"selectModel");
    if (this.selectCount > 1) {
      this.filteredLabels[this.currentSelectedId].selected = false;
      this.selectCount--;
    }
    this.filteredLabels[index].selected = true;
    this.currentSelectedId = index;
    console.log('currentSelected: ', this.filteredLabels[index]);
  }

  dropDown() {
    this.showDropdown = !this.showDropdown;
    console.log('yeyeye');
  }

  showSubModel(
    label: string,
    key: string,
    relation: string,
    dbConfig: string,
    oneLabel: any
  ) {
    console.log(oneLabel);
    this.currentTitle = label;
    this.breadcrumb.push({ label: label, key: key });
    this.entityArrays.push({ model: this.filteredLabels, key: key });
    // this.filteredLabels = [...this.subLabels]; // update data here
    this.labels = [];
    this.filteredLabels = [];
    // console.log('Display array before:', this.filteredLabels);
    if (this.butId == '9') {
      this.query = [];
      this.query.push(['fieldListTable', 'skip', 0]);
      this.query.push(['dbConfig.source', 'eq', `${relation}`]);
    }
    this.getExistingFields(relation);

    console.log(
      'flitered array after:',
      this.filteredLabels,
      'labels',
      this.labels
    );
    console.log(this.entityArrays, ' array pages');
    console.log(this.breadcrumb, ' breadcrumb');
  }

  goBack() {
    // console.log(this.entityArrays.find(model =>model.key == this.breadcrumb[this.breadcrumb.length-1].key),'milaaaaaaaa',)
    if (this.breadcrumb.length >= 2) {
      let updatedArray = this.entityArrays.find(
        (model) => model.key == this.breadcrumb[this.breadcrumb.length - 1].key
      );
      if (updatedArray) {
        this.filteredLabels = [...updatedArray.model];
        this.labels = [...updatedArray.model];
        console.log('found');
      } else {
        this.filteredLabels = []; // or any default value
        // console.log(this.breadcrumb[this.breadcrumb.length - 1].key,'asdwadd');
        console.log('not found');
      }
      this.breadcrumb.pop();
      this.entityArrays.pop();
      this.currentTitle = this.breadcrumb[this.breadcrumb.length - 1].label;
      console.log(this.entityArrays);
      console.log(this.breadcrumb);
    } else {
      this.close();
    }
  }

  onNoClick(): void {
    this.dialogRef.close();
  }

  action() {
    // console.log('breadcrumbkey',this.breadcrumb[this.breadcrumb.length -1].key)
    this.dialogRef.close({
      object: this.filteredLabels[this.currentSelectedId],
      breadcrumb: this.breadcrumb,
      buttonId: this.butId,
    }); //pass data here
  }

  close() {
    console.log('close called..');
    this.dialogRef.close();
  }

  callCta(item: FieldInterface) {
    const editMode = this.commonService.getEditMode();
    if (item['cta'] && item?.cta['click']) {
      this.commonService.callCta(item);
    }

    if (!isNotPresent(item.cta) && !editMode) {
      this.commonService.callCta(item);
    }
  }
}
