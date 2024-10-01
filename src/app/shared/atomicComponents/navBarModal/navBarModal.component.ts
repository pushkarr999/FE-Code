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
import { ToasterComponent } from '../toaster/toaster.component';
import { MatSnackBar } from '@angular/material/snack-bar';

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
  constructor(
    // @Inject(MAT_DIALOG_DATA) public elementData: any,wwe
    public dialogRef: MatDialogRef<NavBarModalComponent>,
    private commonService: CommonService,
    private snackBar: MatSnackBar,
    private backendService: BackendService,
    @Inject(MAT_DIALOG_DATA) public data: any,
  ) {}
  labelField: FieldInterface = {
    label: 'Name',
    canEdit: true,
    placeholder: 'Enter Label',
  };
  keyField: FieldInterface = {
    label: 'Key',
    canEdit: true,
    placeholder: 'Enter key',
  };
  dataBaseField: FieldInterface = {
    label: 'Database Type',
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
    label: 'Type',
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
    label: 'Foreign Key',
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
  inputLabel: string = '';
  currentMode: Mode = 1;
  currentSelected: number = 0;
  selectCount: number = 0;
  selectedType: string = 'no';
  selectedForeignKey: string = '_id';
  selectedDatabase: string = 'application';

  labels: { id: number; label: string; key: string; selected: boolean }[] = [
    { id: 1, label: 'Option 1', key: 'hi', selected: false },
    { id: 2, label: 'Option 2', key: 'hi', selected: false },
    { id: 3, label: 'Option 3', key: 'hi', selected: false },
    { id: 4, label: 'Option 4', key: 'key4', selected: false },
    { id: 5, label: 'Option 5', key: 'key5', selected: false },
    { id: 6, label: 'Option 6', key: 'key6', selected: false },
    { id: 7, label: 'Option 7', key: 'key7', selected: false },
    { id: 8, label: 'Option 8', key: 'key8', selected: false },
    { id: 9, label: 'Option 9', key: 'key9', selected: false },
    { id: 10, label: 'Option 10', key: 'key10', selected: false },
    { id: 11, label: 'Option 11', key: 'key11', selected: false },
    { id: 12, label: 'Option 12', key: 'key12', selected: false },
  ];
  filteredLabels = this.labels;

  ngOnInit(): void {
    // console.log("DATAAAAA",this.data);
    // if(this.data.dropId=='newFields'){
    //   this.currentMode=2;
    //   console.log("KUCH TOH AAYA",this.data.dropId,this.currentMode)
    // }
  }
  ngAfterViewInit(): void {}

  applyFilter(filterValue: string) {
    filterValue = filterValue.trim(); // Remove whitespace
    filterValue = filterValue.toLowerCase(); // Convert to lowercase
    this.filteredLabels = this.labels.filter((item) =>
      item.label.toLowerCase().includes(filterValue),
    );
  }
  valueChanged(event: any, key: string) {
    console.log('valueChanged', event, key);
    if (key == 'key') {
      this.transformedKey = event.target.value;
    } else if (key == 'label') {
      this.inputLabel = event.target.value;
    }
  }

  newModel() {
    this.currentMode = 2;
  }

  displayModel() {
    //! now it is disabled so commented.
    // this.currentMode = 3;
  }

  selectModel(id: number) {
    this.selectCount++;
    if (this.selectCount > 1) {
      this.labels[this.currentSelected - 1].selected = false;
      this.selectCount--;
    }
    this.labels[id - 1].selected = true;
    this.currentSelected = id;
    console.log('selected: ', this.labels[id - 1]);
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
        label: this.inputLabel,
        key: this.transformedKey,
        type: this.selectedType,
        databaseType: this.selectedDatabase,
        foreignKey: this.selectedForeignKey,
      };
      console.log('newModelData.label ', newModelData.label);
      if (isNotPresent(newModelData) && newModelData.label.length < 2) {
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
        label: this.inputLabel,
        key: this.transformedKey,
        type: this.selectedType,
        databaseType: this.selectedDatabase,
      };
      if (isNotPresent(newModelData) && newModelData.label.length < 2) {
        isError = true;
        this.throwError('Invalid Name Format');
      } else if (
        !/^[a-zA-Z]+$/.test(newModelData.key) ||
        newModelData.key.length < 2
      ) {
        this.throwError('Invalid Key Format');
        isError = true;
      } else {
        this.dialogRef.close(newModelData);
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
      this.dialogRef.close(this.labels[this.currentSelected - 1]); //pass data here
    }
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

  throwError(message: string) {
    this.snackBar.openFromComponent(ToasterComponent, {
      duration: 5000,
      horizontalPosition: 'start',
      verticalPosition: 'bottom',
      data: {
        isError: true,
        title: message,
      },
    });
  }

  trackById(index: number, item: any): any {
    // Assuming each item has a unique fieldviews_id or key
    return item.id;
  }
}
