import { Component, OnInit } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Router } from '@angular/router';
import { Subject } from 'rxjs';
import { BackendService } from 'src/app/core/commonServices/backend.service';
import { CommonService } from 'src/app/core/commonServices/common.service';
import { ToasterComponent } from 'src/app/shared/atomicComponents/toaster/toaster.component';
import { EMAIL_PATTERN } from 'src/app/utilities/constants/constants';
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
    private router: Router
  ) {}

  // setError = new Subject<any>();

  newPassword: any = {
    label: 'Enter new password',
    fValue: '123456789',
    canEdit: true,
    type: 'password',
  };

  confirmPassword: any = {
    label: 'Confirm new password',
    fValue: '123456789',
    canEdit: true,
    type: 'password',
  };

  isPasswordValid: boolean = true;
  arePasswordsDifferent: boolean = false;

  ngOnInit(): void {
    // this.callLoginApi();
  }
  onValueChanged(
    event: any,
    newPassword: FieldInterface,
    confirmPassword: FieldInterface
  ) {
    console.log('Email changed ', event.target.value);
    if (newPassword.fValue !== confirmPassword.fValue) {
      this.arePasswordsDifferent = true;
    } else if (newPassword.fValue === confirmPassword.fValue) {
      this.arePasswordsDifferent = false;
    }
  }

  resetPassword(newPassword: FieldInterface, confirmPassword: FieldInterface) {
    if (this.arePasswordsDifferent !== true) {
      const data = {
        password: newPassword.fValue,
        confirmPassword: confirmPassword.fValue,
        token:
          'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJlbWFpbCI6Imtlbm55QHlvcG1haWwuY29tIiwidHlwZSI6ImZvcmdvdCIsImlhdCI6MTcxODg4MTc1MiwiZXhwIjoxNzE4OTY4MTUyLCJhdWQiOiJ3d3cuZWF6eWlvdC5pbiIsImlzcyI6InV0b3BpYVRlY2giLCJzdWIiOiJrZW5ueUB5b3BtYWlsLmNvbSJ9.TqaeMAS4fyhuS__S8dp2uEOlMV82oRvRuHoDie4tC7E',
        email: 'kenny@yopmail.com',
        type: 'forgot',
      };
      this.backendService.changePassword(data).subscribe(
        (result) => {
          console.log('change password result', result);

          this.snackBar.openFromComponent(ToasterComponent, {
            duration: 5000,
            horizontalPosition: 'start',
            verticalPosition: 'bottom',
            data: {
              isSuccess: true,
              title: result.body.message,
            },
          });
          this.router.navigateByUrl('/login');
        },
        (error) => {
          if (error.status == 400 && error.statusText == 'Bad Request') {
            // this.setError.next(error);
            this.commonService.setPassError(error);
          }

          console.log('!! error from change password', error);
          this.snackBar.openFromComponent(ToasterComponent, {
            duration: 5000,
            horizontalPosition: 'start',
            verticalPosition: 'bottom',
            data: {
              isError: true,
              title: error.error.message,
            },
          });
        }
      );
    }
  }
}
