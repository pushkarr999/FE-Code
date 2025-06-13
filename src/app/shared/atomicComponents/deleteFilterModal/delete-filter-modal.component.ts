import { Component, Inject, Input } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { ActivatedRoute, Router } from '@angular/router';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-delete-filter-modal',
  templateUrl: './delete-filter-modal.component.html',
  styleUrls: ['./delete-filter-modal.component.scss'],
})
export class DeleteFilterModalComponent {
  constructor(
    public dialogRef: MatDialogRef<DeleteFilterModalComponent>,
    private router: Router,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private activatedRoute: ActivatedRoute,
  ) {}
  // @Input() element!:any;
  modalType!: string;
  removeRelation: boolean = false;
  activatedRouteSubscription!: Subscription;
  collection!: any;
  btnElement = {
    name: this.data.key == 'widgetRemove' ? 'Remove' : 'Delete',
    key: 'deleteCurrentFilter',
    edit: { isEditable: true },
    '1240': {
      isVisible: true,
      name: 'Delete',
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
    },
  };

  ngOnInit() {
    if (this.data.field && this.data.field == 'removeRelation') {
      this.removeRelation = true;
    }
    console.log('This is the data in delete filter modal', this.data);
    this.activatedRouteSubscription = this.activatedRoute.queryParams.subscribe(
      (params) => {
        if (params['collection'] != undefined) {
          this.collection = params['collection'];
          // this.viewMapKey =
        }
      },
    );
  }

  modalClose() {
    this.dialogRef.close();
  }
  ngOnDestroy() {
    this.activatedRouteSubscription.unsubscribe();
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
