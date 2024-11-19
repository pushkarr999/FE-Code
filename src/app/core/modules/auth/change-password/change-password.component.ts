import { Component, HostListener, OnInit } from '@angular/core';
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

  
  @HostListener('window:keydown.enter', ['$event'])
  onEnter() {
    this.resetPassword(this.newPassword, this.confirmPassword);
  }

  resetPassword(newPassword: FieldInterface, confirmPassword: FieldInterface) {
    if (
      this.arePasswordsDifferent !== true &&
      newPassword.fValue != '' &&
      !this.isLoading
    ) {
      // console.log('password...', newPassword, confirmPassword, typeof newPassword.fValue);

      const authData = this.commonService.getAuthDetail();
      const data = {
        password: newPassword.fValue,
        confirmPassword: confirmPassword.fValue,
        token: this.commonService.getLoginToken(),
        email: authData.email,
        type: authData.type,
      };


      if(!this.validatePassword(confirmPassword.fValue)) {
        console.log('invalid password');
        this.snackBar.openFromComponent(ToasterComponent, {
          duration: 5000,
          horizontalPosition: 'start',
          verticalPosition: 'bottom',
          data: {
            isError: true,
            title: `Password doesn't satisfy these conditions`,
            message:
              `• Minimum 6 and Maximum 12 Characters \n
               • Contains 1 uppercase and 1 lowercase letter\n
               • Contains 1 number \n
               • Contains 1 special character`,
            textElipsis:false,
            element: {
              theme: {
                'white-space': 'pre-line',
                'width': '20rem !important',
                'line-height': '8px',
                'padding-top': '0.5rem'
  
              }
            }
          },
        });
        return
      }

      this.isLoading = true;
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
  // callLoginApi() {
  validatePassword(inputStr: string): boolean {
    return (
        inputStr.length >= 6 && inputStr.length <= 12 &&
        /[A-Z]/.test(inputStr) &&
        /[a-z]/.test(inputStr) &&
        /[0-9]/.test(inputStr) &&
        /[!@#$%^&*(),.?":{}|<>]/.test(inputStr)
    );
}
}
