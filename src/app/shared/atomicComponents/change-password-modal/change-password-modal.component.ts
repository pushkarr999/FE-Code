import { Component } from '@angular/core';
import { MatDialogRef } from '@angular/material/dialog';
import { BackendService } from 'src/app/core/commonServices/backend.service';
import { CommonService } from 'src/app/core/commonServices/common.service';
import { ToasterComponent } from '../toaster/toaster.component';
import { showAPIStatus } from 'src/app/utilities/helpers';
import { Router } from '@angular/router';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-change-password-modal',
  templateUrl: './change-password-modal.component.html',
  styleUrls: ['./change-password-modal.component.scss'],
})
export class ChangePasswordModalComponent {
  constructor(
    public dialogRef: MatDialogRef<ChangePasswordModalComponent>,
    private commonService: CommonService,
    private backendService: BackendService,
    private router: Router,
    private snackBar: MatSnackBar,
  ) {}
  updateClicked($event: Event) {
    let isNewPassProper = this.checkPasswordRegex();
    console.log(
      'Update clicked',
      this.newPasswordElement.fValue,
      isNewPassProper,
    );
    if (!isNewPassProper) {
      this.snackBar.openFromComponent(
        ToasterComponent,
        showAPIStatus(
          [],
          `Password should be at least 8 characters long \nContain at least one uppercase letter \nOne lowercase letter \nOne number \nOne special character.`,
          'error',
        ),
      );
      return;
    } else if (isNewPassProper && this.currentPasswordElement.fValue != '') {
      const data = {
        email: this.commonService.getUserCredentials().emailId,
        currentPassword: this.currentPasswordElement.fValue,
        newPassword: this.newPasswordElement.fValue,
      };
      //Waiting for API payload and endpoint
      this.snackBar.openFromComponent(
        ToasterComponent,
        showAPIStatus(
          [
            {
              isSuccess: true,
            },
          ],
          'Waiting for API payload and endpoint',
        ),
      );
      this.dialogRef.close();
      localStorage.clear();
      sessionStorage.clear();
      this.router.navigate(['/login']);
    } else if (this.currentPasswordElement.fValue == '') {
      this.snackBar.openFromComponent(
        ToasterComponent,
        showAPIStatus([], 'Current Password field is mandatory.'),
      );
      return;
    }
  }
  checkPasswordRegex() {
    const passwordPattern =
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*(),.?":{}|<>])[A-Za-z\d!@#$%^&*(),.?":{}|<>]{8,20}$/;
    return passwordPattern.test(this.newPasswordElement.fValue);
  }
  forgotClicked() {
    const userCredentials = this.commonService.getUserCredentials();
    console.log('forgot Clicked', userCredentials.emailId);
    const data = {
      email: userCredentials.emailId,
      type: 'forgot',
    };
    this.backendService.sendLink(data).subscribe(
      (result: any) => {
        this.commonService.setAuthDetail(data);
        this.snackBar.openFromComponent(
          ToasterComponent,
          showAPIStatus(
            result.data || [{ isSuccess: true }],
            result.body.message,
            'mail',
          ),
        );
        this.dialogRef.close();
        this.router.navigateByUrl('/verifyMail');
      },
      (error: any) => {
        this.snackBar.openFromComponent(
          ToasterComponent,
          showAPIStatus([], error.error.message, 'mail'),
        );
      },
    );
  }
  forgotPassBtn = {
    name: 'Forgot Password',
    key: 'forgotPassword',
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
  currentPasswordElement = {
    '1240': {
      valRepresentation: 29,
      layout: {
        rows: 1,
        cols: 1,
        x: 0,
        y: 10,
      },
      theme: {
        'min-width': '92% !important',
        // "max-width": '50% !important'
        'justify-content': 'start !important',
        color: '#212529 !important',
      },
      canEdit: true,
      visibility: 2,
      name: 'Current Password',
    },
    key: 'trpkqhocfr',
    name: 'Current Password',
    help: '',
    canEdit: true,
    isVisible: true,
    tempfValue: '',
    fValue: '',
  };
  newPasswordElement = {
    '1240': {
      valRepresentation: 29,
      layout: {
        rows: 1,
        cols: 1,
        x: 0,
        y: 10,
      },
      theme: {
        'min-width': '92% !important',
        // "max-width": '50% !important'
        'justify-content': 'start !important',
        color: '#212529 !important',
      },
      canEdit: true,
      visibility: 2,
      name: 'New Password',
    },
    key: 'trpkqhocfr',
    name: 'New Password',
    help: '',
    canEdit: true,
    isVisible: true,
    tempfValue: '',
    fValue: '',
  };
  updateBtn = {
    name: 'Update',
    key: 'Update',
    fIcon: 'saveBlue',
    theme: {
      stroke: '#326EE9',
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
  close() {
    this.dialogRef.close();
  }
}
