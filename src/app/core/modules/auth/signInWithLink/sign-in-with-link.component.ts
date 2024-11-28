import { Component, HostListener, OnInit } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Router } from '@angular/router';
import { BackendService } from 'src/app/core/commonServices/backend.service';
import { CommonService } from 'src/app/core/commonServices/common.service';
import { ToasterComponent } from 'src/app/shared/atomicComponents/toaster/toaster.component';
import { EMAIL_PATTERN } from 'src/app/utilities/constants/constants';
import { showAPIStatus } from 'src/app/utilities/helpers';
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
    name: 'E-mail',
    placeholder: 'user@domain.com',
    fValue: '',
    canEdit: true,
    pattern: EMAIL_PATTERN,
    error: 'Invalid Email Format',
    status: '',
  };

  isEmailInvalid: boolean = false;
  isLoading: boolean = false;

  @HostListener('window:keydown.enter', ['$event'])
  onEnter() {
    this.signInWithLink(this.emailElement, this.isEmailInvalid);
  }

  ngOnInit(): void {
    this.commonService.resetAuthDetail();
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
          this.snackBar.openFromComponent(
            ToasterComponent,
            showAPIStatus(
              result.data || [{ isSuccess: true }],
              result.body.message,
              'sendMail',
            ),
          );
          this.router.navigateByUrl('verifyMail');
        },
        (error: any) => {
          this.isLoading = false;
          console.log('!! error from sendLink', error);
          this.snackBar.openFromComponent(
            ToasterComponent,
            showAPIStatus([], error.error.message, 'sendMail'),
          );
        },
      );
    }
  }
  onValueChanged(event: any, element: FieldInterface) {
    console.log('Email changed ', event.target.value);
  }
}
