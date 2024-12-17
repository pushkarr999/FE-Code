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
import { ActivatedRoute } from '@angular/router';
import { Subscription } from 'rxjs';

interface Model {
  id: number;
  name: string;
  key: string;
  fType: number;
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
    private backendService: BackendService,
    private activatedRoute: ActivatedRoute,
  ) {}

  // isBodyLoading: boolean = false
  collection!: string;
  pageNumber: number = 0;
  entityArrays: ModelsArray[] = [];
  showDropdown = false;
  currentTitle: string = 'Related Field';
  currentSelectedId: number = 0;
  currentSelectedElement: any;
  selectCount: number = 0;
  isLoading: boolean = false;
  showSubModal: boolean = false;
  query: any = [];
  activatedRouteSubscription!: Subscription;
  breadcrumb: { name: string; key: string }[] = [
    { name: 'Related Field', key: 'Related Field' },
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
    name: string;
    key: string;
    fType: number;
    selected: boolean;
  }[] = [
    { id: 1, name: 'Option 3.1', key: 'Option3.1', fType: 10, selected: false },
    { id: 2, name: 'Option 3.2', key: 'Option3.2', fType: 3, selected: false },
    { id: 3, name: 'Option 3.3', key: 'Option3.3', fType: 7, selected: false },
    { id: 4, name: 'Option 3.4', key: 'Option3.4', fType: 4, selected: false },
    { id: 5, name: 'Option 3.5', key: 'Option3.5', fType: 2, selected: false },
    { id: 6, name: 'Option 3.6', key: 'Option3.6', fType: 8, selected: false },
  ];

  filteredLabels!: any[];
  butId!: string;

  ngOnInit(): void {
    this.activatedRouteSubscription = this.activatedRoute.queryParams.subscribe(
      (params) => {
        if (params['collection'] != undefined) {
          this.collection = params['collection'];
        }
      },
    );
    console.log(this.elementData, 'aaaaaaaaaa');
    let id = this.elementData.buttonId;
    this.butId = id;

    //setting modal title
    this.currentTitle =
      this.butId == '6'
        ? 'One to Many'
        : this.butId == '7'
          ? 'Many to one'
          : this.butId == '8'
            ? 'Many to Many'
            : this.butId == '9'
              ? 'Related Field'
              : 'Related Field';

    if (id == '6') {
      this.query = `relation.source eq '${this.collection}' and fType eq 7`;
    }
    if (id == '7') {
      this.query =
        "dbConfig.source eq 'navbars' and fType eq 12 and state eq 0";
    }
    if (id == '8') {
      this.query =
        "dbConfig.source eq 'navbars' and fType eq 12 and state eq 0";
    }
    if (id == '9') {
      this.query = `dbConfig.source eq '${this.collection}' and fType in [7]`;
    }
    console.log('related modal opened, button id:', id, 'qurey', this.query);
    this.getExistingFields();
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
          _id: 1,
          name: 1,
          key: 1,
          fType: 1,
          'relation.source': 1,
          'dbConfig.source': 1,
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
          result.result.data.listTable.forEach((field: any) => {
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
            existingField['dbConfig.source'] = {
              key: field['dbConfig.source']._id,
              label: field['dbConfig.source'].name,
            };
            let updatedExistingField = { ...existingField, selected: false };

            // this.existingFieldList.push(existingField);
            this.labels.push(updatedExistingField);
          });
        this.filteredLabels = this.labels;
        console.log(this.filteredLabels, ' after map');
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
  selectModel(id: number) {
    console.log('Clicked selectModel', id);

    if (this.currentSelectedElement == id) {
      this.currentSelectedElement = null;
    } else {
      this.currentSelectedElement = id;
    }
    this.selectCount++;
    let index = this.filteredLabels.findIndex((label) => label._id == id);
    // console.log(this.filteredLabels[index],"selectModel");
    if (this.selectCount > 1) {
      this.filteredLabels[this.currentSelectedId].selected = false;
      this.selectCount--;
    }
    this.filteredLabels[index].selected = true;
    this.currentSelectedId = index;
  }

  dropDown() {
    this.showDropdown = !this.showDropdown;
    console.log('yeyeye');
  }

  showSubModel(
    label: string,
    key: string,
    relation: { key: string; name: string },
    dbConfig: { key: string; name: string },
    oneLabel: any,
  ) {
    console.log('showSubModal Called', oneLabel);
    this.currentTitle = label;
    this.showSubModal = true;
    this.breadcrumb.push({ name: label, key: key });
    this.entityArrays.push({ model: this.filteredLabels, key: key });
    // this.filteredLabels = [...this.subLabels]; // update data here
    this.labels = [];
    this.filteredLabels = [];
    // console.log('Display array before:', this.filteredLabels);
    if (this.butId == '9') {
      this.query = [];
      // this.query.push(['fieldListTable', 'skip', 0]);
      console.log('relate', relation);
      this.query = `dbConfig.source eq '${relation.key}'`;
    }
    this.getExistingFields(relation.key);

    console.log(
      'flitered array after:',
      this.filteredLabels,
      'labels',
      this.labels,
    );
    console.log(this.entityArrays, ' array pages');
    console.log(this.breadcrumb, ' breadcrumb');
  }

  goBack() {
    this.showSubModal = false;
    this.showDropdown = false;
    // console.log(this.entityArrays.find(model =>model.key == this.breadcrumb[this.breadcrumb.length-1].key),'milaaaaaaaa',)
    if (this.breadcrumb.length >= 2) {
      let updatedArray = this.entityArrays.find(
        (models) =>
          models.key == this.breadcrumb[this.breadcrumb.length - 1].key,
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
      this.currentTitle = this.breadcrumb[this.breadcrumb.length - 1].name;
      console.log(this.entityArrays);
      console.log(this.breadcrumb);
    } else {
      this.close();
    }
  }

  breadcrumbNavigation(breadcrumbKey: string) {
    console.log('breadcrumbNavigation', breadcrumbKey);

    let updatedArray = this.entityArrays.find(
      (models) => models.key == breadcrumbKey,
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

    //find index of matching key in breadcrumb
    const index = this.breadcrumb.findIndex((obj) => obj.key === breadcrumbKey);

    if (index != 0) {
      this.showSubModal = false;
      this.showDropdown = false;
    }
    this.breadcrumb = this.breadcrumb.slice(0, index);
    this.entityArrays = this.entityArrays.slice(0, index - 1);
    // this.breadcrumb.pop();
    // this.entityArrays.pop();
    this.currentTitle = this.breadcrumb[index - 1].name;

    console.log('finalbread', index, this.breadcrumb, this.entityArrays);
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
    if (item['cta'] && item?.cta['click']) {
      this.commonService.callCta(item);
    }

    if (!isNotPresent(item.cta)) {
      this.commonService.callCta(item);
    }
  }

  trackById(index: number, item: any): any {
    // Assuming each item has a unique fieldviews_id or key
    return item._id;
  }
}
