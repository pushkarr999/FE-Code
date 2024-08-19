import { Component } from '@angular/core';
import { MatDialogRef } from '@angular/material/dialog';

@Component({
  selector: 'app-save-filter-modal',
  templateUrl: './save-filter-modal.component.html',
  styleUrls: ['./save-filter-modal.component.scss'],
})
export class SaveFilterModalComponent {
  constructor(public dialogRef: MatDialogRef<SaveFilterModalComponent>) {}

  element = {
    label: 'Save as',
    visibility: 0,
    valRepresentation: 11,
    canEdit: true,
    placeholder: 'Enter name',
    fValue: '',
  };

  btnElement = {
    label: 'Save',
    key: 'saveCurrentFilter',
    fIcon: 'save',
    valRepresentation: 2,
  };
  modalClose() {
    this.dialogRef.close();
  }
  SaveClicked() {
    console.log('Save clicked...', structuredClone(this.element));
    let obj = {
      action: 'save',
      name: this.element.fValue,
    };
    this.dialogRef.close(obj);
  }
}
