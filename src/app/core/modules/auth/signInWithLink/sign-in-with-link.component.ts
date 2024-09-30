import { Component, OnInit } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Router } from '@angular/router';
import { BackendService } from 'src/app/core/commonServices/backend.service';
import { CommonService } from 'src/app/core/commonServices/common.service';
import { ToasterComponent } from 'src/app/shared/atomicComponents/toaster/toaster.component';
import { EMAIL_PATTERN } from 'src/app/utilities/constants/constants';
import FieldInterface from 'src/app/utilities/interfaces/field.interface';

@Component({
  selector: 'app-sign-in-with-link',
  templateUrl: './sign-in-with-link.component.html',
  styleUrls: ['./sign-in-with-link.component.scss'],
})
export class SignInWithLinkComponent {
  constructor(
    private backendService: BackendService,
    private snackBar: MatSnackBar,
    private router: Router,
    private commonService: CommonService,
  ) {}

  emailElement: FieldInterface = {
    label: 'E-mail',
    placeholder: 'user@domain.com',
    fValue: '',
    canEdit: true,
    pattern: EMAIL_PATTERN,
    error: 'Invalid Email Format',
    status: '',
  };

  isEmailInvalid: boolean = false;
  isLoading: boolean = false;

  ngOnInit(): void {
    // this.callLoginApi();
  }
  goBack() {
    this.router.navigate(['/login']);
  }

  gotStatus(status: any) {
    status === 'INVALID'
      ? (this.isEmailInvalid = true)
      : (this.isEmailInvalid = false);
  }

  signInWithLink(emailElement: FieldInterface, isEmailInvalid: boolean) {
    if (this.emailElement.status == 'VALID' && !this.isLoading) {
      this.isLoading = true;

      // call send link api

      const data = {
        email: emailElement.fValue,
        type: 'linkLogin',
      };
      console.log(
        'inside sign in with link',
        emailElement,
        isEmailInvalid,
        data,
      );
      this.backendService.sendLink(data).subscribe(
        (result: any) => {
          this.isLoading = false;
          console.log('!! response from sendLink', result);
          this.commonService.setAuthDetail(data);
          this.snackBar.openFromComponent(ToasterComponent, {
            duration: 5000,
            horizontalPosition: 'start',
            verticalPosition: 'bottom',
            data: {
              isSuccess: true,
              title: result.body.message,
            },
          });
          this.router.navigateByUrl('verifyMail');
        },
        (error: any) => {
          this.isLoading = false;
          console.log('!! error from sendLink', error);
          this.snackBar.openFromComponent(ToasterComponent, {
            duration: 5000,
            horizontalPosition: 'start',
            verticalPosition: 'bottom',
            data: {
              isError: true,
              title: error.error.message,
            },
          });
        },
      );
    }
  }
  onValueChanged(event: any, element: FieldInterface) {
    console.log('Email changed ', event.target.value);
  }
}
