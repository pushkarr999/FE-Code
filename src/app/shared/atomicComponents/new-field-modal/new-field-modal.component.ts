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
  selector: 'app-new-field-modal',
  templateUrl: './new-field-modal.component.html',
  styleUrls: ['./new-field-modal.component.scss'],
})
export class NewFieldModalComponent implements OnInit, AfterViewInit {
  elementData: any = {};
  isLoading: boolean = false;
  constructor(
    // @Inject(MAT_DIALOG_DATA) public elementData: any,wwe
    public dialogRef: MatDialogRef<NewFieldModalComponent>,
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
  dataTypeField: FieldInterface = {
    name: 'Data Type',
    canEdit: true,
    fValue: '',
    placeHolder: 'Choose a Data Type',
    valueOptions: [
      {
        key: '0',
        label: 'Boolean',
      },
      {
        key: '1',
        label: 'Integer',
      },
      {
        key: '2',
        label: 'Float',
      },
      {
        key: '3',
        label: 'String',
      },
      {
        key: '4',
        label: 'Array of String',
      },
      {
        key: '5',
        label: 'Object',
      },
      // {
      //   key: '6',
      //   label: 'String',
      // },
      {
        key: '7',
        label: 'Array of Integer',
      },
      {
        key: '8',
        label: 'Array of Float',
      },
      {
        key: '9',
        label: 'Array of Object',
      },
    ],
  };
  headerContentField: FieldInterface = {
    name: 'Data Type',
    canEdit: true,
    fValue: '',
    placeholder: 'Choose a Data Type',
    valueOptions: [
      {
        key: '0',
        label: 'Boolean',
      },
      {
        key: '1',
        label: 'Integer',
      },
    ],
  };
  // editMode: boolean = false;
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

  ngOnInit(): void {
    this.activatedRouteSubscription = this.activatedRoute.queryParams.subscribe(
      (params) => {
        if (params['collection'] != undefined) {
          this.collection = params['collection'];
        }
      },
    );
    let id = this.elementData.buttonId;

    console.log('elementData.buttonId', this.elementData.buttonId);
    console.log('related modal opened, button id:', id, 'qurey', this.query);
  }
  ngAfterViewInit(): void {}

  valueChanged(event: any, key: string) {
    console.log('valueChanged', event, key);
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
  action() {}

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
