import { Component, Inject, Input } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';

@Component({
  selector: 'app-delete-filter-modal',
  templateUrl: './delete-filter-modal.component.html',
  styleUrls: ['./delete-filter-modal.component.scss'],
})
export class DeleteFilterModalComponent {
  constructor(
    public dialogRef: MatDialogRef<DeleteFilterModalComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
  ) {}
  // @Input() element!:any;

  btnElement = {
    label: 'Delete',
    // key: 'saveCurrentFilter',
    fIcon: 'delete',
  };

  modalClose() {
    this.dialogRef.close();
  }
  deleteClicked() {
    console.log('Cancel clicked...');

    let obj = {
      action: 'delete',
      element: this.data,
    };

    this.dialogRef.close(obj);
  }
}
