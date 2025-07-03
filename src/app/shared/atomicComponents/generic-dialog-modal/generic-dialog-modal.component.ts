import { Component, Inject, Input } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { ActivatedRoute, Router } from '@angular/router';
import { Subscription } from 'rxjs';
import { CommonService } from 'src/app/core/commonServices/common.service';
import { isNotPresent, isPresent } from 'src/app/utilities/helpers';

@Component({
  selector: 'app-generic-dialog-modal',
  templateUrl: './generic-dialog-modal.component.html',
  styleUrls: ['./generic-dialog-modal.component.scss'],
})
export class GenericDialogModalComponent {
  constructor(
    public dialogRef: MatDialogRef<GenericDialogModalComponent>,
    private router: Router,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private activatedRoute: ActivatedRoute,
    private commonService: CommonService,
  ) {}
  // @Input() element!:any;
  // modalType!: string;
  // removeRelation: boolean = false;
  activatedRouteSubscription!: Subscription;
  collection!: any;
  btnElement = {
    // name:  this.data.key == 'widgetRemove' ? "Remove" : 'Delete',
    name: 'Save',
    // key: 'deleteCurrentFilter',
    edit: { isEditable: true },
    '1240': {
      isVisible: true,
      name: 'Save',
      // key: 'deleteCurrentFilter',
      theme: {
        stroke: 'transparent !important',
        color: '#326EE9',
        '--button-hover-color': '#F8F9FA',
        '--button-click-color': '#E9ECEF',
        '--button-disabled-color': '#000000',
        'font-family': 'poppins',
        'font-weight': '400',
      },
      fIcon: 'saveBlue',
      valRepresentation: 69,
      cta: {
        click: {
          //softcode cta later
          type: 0,
          detail: {
            url: 'saveDashboard',
          },
        },
      },
    },
  };

  ngOnInit() {
    // if (this.data.field && this.data.field == 'removeRelation') {
    //   // this.removeRelation = true;
    // }
    console.log('This is the data in delete filter modal', this.data);
    if (isPresent(this.data)) {
      this.btnElement.name = this.data.buttonLabel ?? 'Save';
      this.btnElement['1240'].fIcon = this.data.buttonIcon ?? 'Save';
    }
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
    this.commonService.setDashboardChanged(false);
  }
  ngOnDestroy() {
    this.activatedRouteSubscription.unsubscribe();
  }
  buttonClicked() {
    console.log('button clicked...');

    let obj = {
      action: 'delete',
      element: this.data,
    };

    this.commonService.setDashboardChanged(false);

    this.commonService.callCta(this.btnElement[1240]);

    this.dialogRef.close(obj);
  }
}
