import { Component } from '@angular/core';
import { BackendService } from 'src/app/core/commonServices/backend.service';
import { CommonService } from 'src/app/core/commonServices/common.service';

@Component({
  selector: 'app-invite-modal',
  templateUrl: './invite-modal.component.html',
  styleUrls: ['./invite-modal.component.scss'],
})
export class InviteModalComponent {
  chips: string[] = [];
  inputValue: string = '';
  emailValid: boolean = true;
  selectedRole: string = '';
  constructor(
    private commonService: CommonService,
    private backendService: BackendService,
  ) {}
  callAPI() {
    console.log('called callAPI in inviteModal');
    if (
      this.element.type == 6 ||
      this.element.type == 3 ||
      this.element.type == 8 ||
      this.element.type == 7
    ) {
      console.log(
        'element in dropdown callAPI',
        this.element,
        // this.element.relation?.projectionKey,
      );

      const userCredentials = this.commonService.getUserCredentials();

      const apiInput: any = {
        orgs_id: userCredentials.orgId,
        users_id: userCredentials.userId,
        roles_id: userCredentials.roleId,
        fields: {},
        // collection: this.element.relation?.source,
        collection: 'roles',
        showHidden: false,
      };

      apiInput.fields['listTable'] = {};

      apiInput.fields['listTable']['_id'] = 1;

      // apiInput.fields['listTable']['query'] = element.relation.expr.replace(
      //   '${dbConfig.source}',
      //   `'${element.dbConfig.source}'`,
      // );

      apiInput.fields['listTable']['name'] = 1;

      this.backendService.readv4(apiInput).subscribe((result: any) => {
        console.log('result from dropdown API', result.result.data.listTable);
        result.result.data.listTable = result.result.data.listTable.map(
          (item: { _id: any; name: any; key: any; label: any }) => {
            if (item._id && item.name) {
              return { key: item._id, label: item.name };
            } else if (item.key && item.label) {
              return item;
            } else {
              return item;
            }
          },
        );
        this.element.valueOptions = result.result.data.listTable;
        // this.ids = result.result.data.listTable.map((item: { key: any }) => {
        //   return item.key;
        // });
        console.log(
          'valueOptions from dropdown API',
          result.result.data.listTable,
          // this.ids,
        );
      });
    }
  }
  callDropDownCta(element: any) {
    console.log('call dropdown cta called', element);
    this.selectedRole = element.fValue;
  }
  convertToChip(event: Event) {
    const keyboardEvent = event as KeyboardEvent;
    if (keyboardEvent.key === 'Enter') {
      keyboardEvent.preventDefault();

      const emailPattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
      const inputElement = keyboardEvent.target as HTMLInputElement;
      const textValue = inputElement.value.trim();

      // Check if input matches email format
      if (emailPattern.test(textValue)) {
        this.chips.push(textValue);
        this.inputValue = ''; // Clear input after adding valid email
        this.emailValid = true; // Email is valid
      } else {
        // Handle invalid email
        this.emailValid = false; // Flag for error style in template
        console.log('Invalid email address');
      }
    }
  }

  removeChip(chip: string) {
    this.chips = this.chips.filter((c) => c !== chip); // Remove chip
    console.log('Chipsss', this.chips);
  }
  handleChipAdded(newChip: string) {
    this.chips.push(newChip);
    console.log('chipssss', this.chips);
  }
  element = {
    '1240': {
      valRepresentation: 33,
    },
    visibility: 3,
    canEdit: true,
    fValue: 'abc',
    type: 7,
    valueOptions: [
      {
        key: '0',
        label: 'boolean',
      },
      {
        key: '1',
        label: 'integer',
      },
      {
        key: '2',
        label: 'float',
      },
      {
        key: '3',
        label: 'string',
      },
    ],
  };
  inviteBtn = {
    label: 'Invite',
    key: 'invite',
    theme: {
      stroke: 'transparent !important',
      color: '#326EE9',
      '--button-hover-color': '#F8F9FA',
      '--button-click-color': '#E9ECEF',
      '--button-disabled-color': '#000000',
      'font-family': 'poppins',
      'font-weight': '400',
    },
    canEdit: true,
    valRepresentation: 2,
  };
  inviteClicked() {
    console.log('Invite clicked');
    //   {
    //     "orgs_id": "00000001",
    //     "users_id": "00000001",
    //     "roles_id": "00000001",
    //     "email": "inviter@yopmail.com",
    //     "type": "invitation",
    //     "invites": [
    //         {
    //             "email": "invitee1@yopmail.com",
    //             "orgs_id": "00000002",
    //             "roles_id": "00000003"
    //         },
    //         {
    //             "email": "invitee2@yopmail.com",
    //             "orgs_id": "00000002",
    //             "roles_id": "00000003"
    //         }
    //     ]
    // }
    const userCredentials = this.commonService.getUserCredentials();
    console.log('userCredentials', userCredentials, this.chips);

    const apiInput: any = {
      orgs_id: userCredentials.orgId,
      users_id: userCredentials.userId,
      roles_id: userCredentials.roleId,
      email: userCredentials.emailId,
      type: 'invitation',
      invites: this.chips.map((email) => ({
        email: email,
        orgs_id: userCredentials.orgId,
        roles_id: this.selectedRole,
      })),
    };
    console.log('Api input for sendlink', apiInput);
    this.backendService.sendLink(apiInput).subscribe((data: any) => {
      console.log('Send link called', data);
    });
  }
  close() {}
}
