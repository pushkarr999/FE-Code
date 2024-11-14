import { Component, OnInit } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Router } from '@angular/router';
import { BackendService } from 'src/app/core/commonServices/backend.service';
import { CommonService } from 'src/app/core/commonServices/common.service';
import { ToasterComponent } from 'src/app/shared/atomicComponents/toaster/toaster.component';
import { EMAIL_PATTERN } from 'src/app/utilities/constants/constants';
import { BAD_REQUEST } from 'src/app/utilities/constants/statusCode';
import { showAPIStatus } from 'src/app/utilities/helpers';
import FieldInterface from 'src/app/utilities/interfaces/field.interface';

@Component({
  selector: 'app-change-password',
  templateUrl: './change-password.component.html',
  styleUrls: ['./change-password.component.scss'],
})
export class ChangePasswordComponent implements OnInit {
  constructor(
    private backendService: BackendService,
    private commonService: CommonService,
    private snackBar: MatSnackBar,
    private router: Router,
  ) {}

  newPassword: any = {
    name: 'New password',
    placeholder: '*****',
    fValue: '',
    canEdit: true,
    type: 'password',
    error: 'Password can’t be empty',
  };

  confirmPassword: any = {
    name: 'Confirm new password',
    placeholder: '*****',
    fValue: '',
    canEdit: true,
    type: 'password',
    error: 'Password can’t be empty',
    passType: 'change',
  };

  isPasswordValid: boolean = true;
  arePasswordsDifferent: boolean = false;
  isLoading: boolean = false;

  ngOnInit(): void {
    // this.callLoginApi();
    this.commonService.setUserVerified(false);
  }
  onValueChanged(
    event: any,
    newPassword: FieldInterface,
    confirmPassword: FieldInterface,
  ) {
    console.log('Email changed ', event.target.value);
    if (newPassword.fValue !== confirmPassword.fValue) {
      this.arePasswordsDifferent = true;
    } else if (newPassword.fValue === confirmPassword.fValue) {
      this.arePasswordsDifferent = false;
    }
  }

  resetPassword(newPassword: FieldInterface, confirmPassword: FieldInterface) {
    if (
      this.arePasswordsDifferent !== true &&
      newPassword.fValue != '' &&
      !this.isLoading
    ) {
      // console.log('password...', newPassword, confirmPassword, typeof newPassword.fValue);

      this.isLoading = true;
      const authData = this.commonService.getAuthDetail();
      const data = {
        password: newPassword.fValue,
        confirmPassword: confirmPassword.fValue,
        token: this.commonService.getLoginToken(),
        email: authData.email,
        type: authData.type,
      };
      this.backendService.changePassword(data).subscribe(
        (result) => {
          this.isLoading = false;
          console.log('change password result', result);
          this.commonService.resetAuthDetail();
          this.snackBar.openFromComponent(
            ToasterComponent,
            showAPIStatus(
              result.data || [{ isSuccess: true }],
              result.body.message,
              'changePassword',
            ),
          );
          this.router.navigateByUrl('/login');
        },
        (error) => {
          this.isLoading = false;
          if (
            error.status == BAD_REQUEST &&
            error.statusText == 'Bad Request'
          ) {
            // this.setError.next(error);
            this.commonService.setPassError(error);
          }

          console.log('!! error from change password', error);
          this.snackBar.openFromComponent(
            ToasterComponent,
            showAPIStatus([], error.error.message, 'changePassword'),
          );
        },
      );
    }
  }
}
