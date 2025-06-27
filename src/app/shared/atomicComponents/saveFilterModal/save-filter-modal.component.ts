import { Component, Inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';

@Component({
  selector: 'app-save-filter-modal',
  templateUrl: './save-filter-modal.component.html',
  styleUrls: ['./save-filter-modal.component.scss'],
})
export class SaveFilterModalComponent {
  constructor(
    public dialogRef: MatDialogRef<SaveFilterModalComponent>,
    @Inject(MAT_DIALOG_DATA) public elementData: any,
  ) {}

  // clickCount:number = 0;

  element = {
    name: 'Save as',
    visibility: 2,
    valRepresentation: 11,
    edit: { isEditable: true },
    placeholder: 'Enter name',
    fValue: '',
    1240: {
      isVisible: true,
      edit: { isEditable: true },
      visibility: 2,
    },
  };

  btnElement = {
    edit: { isEditable: true },
    name: 'Save',
    '1240': {
      isVisible: true,
      name: 'Save',
      key: 'saveCurrentFilter',
      disabled: false,
      theme: {
        'font-family': 'poppins',
        '--btn-hover-color': '#F8F9FA',
        '--btn-click-color': '#E9ECEF',
        '--button-disabled-color': 'yellow  ',
      },
      fIcon: 'save',
      valRepresentation: 68,
    },
    // name: 'Save',
    key: 'saveCurrentFilter',
  };
  modalClose() {
    this.dialogRef.close();
  }
  SaveClicked() {
    // if(this.clickCount==0){
    //   this.clickCount++
      console.log('Save clicked...', structuredClone(this.element));
      let obj = {
        action: 'save',
        name: this.element.fValue,
      };
      this.dialogRef.close(obj);
    // }
  }
}
