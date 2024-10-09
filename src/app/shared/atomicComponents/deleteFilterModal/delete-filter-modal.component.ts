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
    @Inject(MAT_DIALOG_DATA) public data: any
  ) {}
  // @Input() element!:any;
  modalType!: string;

  btnElement = {
    label: 'Delete',
    key: 'deleteCurrentFilter',
    theme: {
      stroke: 'transparent !important',
      color: '#F36565',
      '--button-hover-color': '#F8F9FA',
      '--button-click-color': '#E9ECEF',
      '--button-disabled-color': '#000000',
      'font-family': 'poppins',
      'font-weight': '400',
    },
    fIcon: 'magicDelete',
    valRepresentation: 2,
  };

  ngOnInit() {
    console.log(
      'this.data',
      structuredClone(this.data),
      structuredClone(this.modalType)
    );
    this.modalType = this.data.data.modalType;
    console.log(
      'this.datapart2',
      structuredClone(this.data),
      structuredClone(this.data.data.modalType),
      structuredClone(this.modalType)
    );
  }

  modalClose() {
    this.dialogRef.close();
  }
  deleteClicked() {
    console.log('Delete clicked...');

    let obj = {
      action: 'delete',
      element: this.data,
    };

    this.dialogRef.close(obj);
  }
}
