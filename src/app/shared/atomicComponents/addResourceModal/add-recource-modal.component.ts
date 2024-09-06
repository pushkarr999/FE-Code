import { Component, Inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { BackendService } from 'src/app/core/commonServices/backend.service';
import { CommonService } from 'src/app/core/commonServices/common.service';
import FieldInterface from 'src/app/utilities/interfaces/field.interface';

@Component({
  selector: 'app-add-recource-modal',
  templateUrl: './add-recource-modal.component.html',
  styleUrls: ['./add-recource-modal.component.scss'],
})
export class AddRecourceModalComponent {
  constructor(
    private backendService: BackendService,
    private commonService: CommonService,
    public dialogRef: MatDialogRef<AddRecourceModalComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
  ) {}

  displayedColumns: string[] = ['check', 'name'];
  addBtn = {
    valRepresentation: 2,
    fIcon: 'addIcon',
    theme: {
      border: '#326EE9 1px solid !important',
      'margin-left': '24px',
      width: '61px !important',
      height: '32px !important',
      'border-radius': '4px !important',
      color: '#326EE9',
      'font-family': 'Poppins',
      stroke: '#326EE9 !important',
    },
    label: 'Add',
    cta: {
      click: {
        type: 1,
        detail: {
          url: 'addResource',
          view: 'detail',
          data: {
            params: {
              resourceId: 'addResource',
              collection: 'devices',
            },
          },
        },
      },
    },
    canEdit: true,
    key: 'fields.addResource',
    _id: '00000000',
    fieldviews_id: '00000000',
  };
  isLoading: boolean = true;
  singleSelected: boolean = false;
  singleSelectedID: string = '';
  typeCollection = '';
  dataSource = [
    {
      name: 'ILM 2',
      check: false,
    },
    {
      name: 'ILM 3',
      check: false,
    },
  ];

  ngOnInit() {
    console.log('This is the data', this.data);
    let collection = this.data['collection'];
    this.typeCollection =
      collection.substring(0, collection.length - 1) + 'types';
    const userCredentials = this.commonService.getUserCredentials();
    let listPayload = {
      orgs_id: userCredentials.orgId,
      users_id: userCredentials.userId,
      roles_id: userCredentials.roleId,
      fields: {
        listTable: {
          _id: 1,
          name: 1,
          check: 1,
          query: `orgs_id in ['${userCredentials.orgId}']`,
          sort: '',
          limit: 'listTable limit 10',
          skip: 'listTable skip 0',
        },
        query: '',
      },
      fieldViews: [],
      collection: this.typeCollection,
      showHidden: false,
    };
    this.isLoading = true;
    this.backendService.readv4(listPayload).subscribe(
      (result: any) => {
        console.log('!! response from read', result);
        let tableData = result.result.data.listTable;
        tableData.forEach((element: any) => {
          element['check'] = false;
        });
        this.dataSource = tableData;

        this.isLoading = false;
      },
      (error: any) => {
        console.log('!! error from read', error);
      },
    );
  }

  onChecked(element: any) {
    if (element['check']) {
      this.singleSelected = false;
      this.singleSelectedID = '';
      element['check'] = false;
    } else {
      this.singleSelected = true;
      this.singleSelectedID = element._id;
      element['check'] = true;
    }

    console.log('This is clicked', element);
  }

  addBtnClicked(addBtn: any) {
    console.log('This is the button', addBtn);

    if (this.singleSelectedID.length > 0) {
      addBtn['cta'] = {
        click: {
          type: 1,
          detail: {
            url: 'addResource',
            view: 'detail',
            data: {
              params: {
                resourceType: this.singleSelectedID,
                resourceId: 'addResource',
                collection: this.data['collection'],
              },
            },
          },
        },
      };
      this.commonService.callCta(addBtn);
      this.dialogRef.close();
    }
  }
}
