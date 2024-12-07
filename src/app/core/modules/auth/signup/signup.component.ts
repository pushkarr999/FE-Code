import { Component, HostListener } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Router } from '@angular/router';
import { BackendService } from 'src/app/core/commonServices/backend.service';
import { CommonService } from 'src/app/core/commonServices/common.service';
import { ToasterComponent } from 'src/app/shared/atomicComponents/toaster/toaster.component';
import {
  EMAIL_PATTERN,
  MOBILE_NUM_PATTERN,
  PASSWORD_PATTERN,
} from 'src/app/utilities/constants/constants';
import { showAPIStatus } from 'src/app/utilities/helpers';
import FieldInterface from 'src/app/utilities/interfaces/field.interface';

@Component({
  selector: 'app-signup',
  templateUrl: './signup.component.html',
  styleUrls: ['./signup.component.scss'],
})
export class SignupComponent {
  // signUpElements: FieldInterface[] | any[] =
  // [
  emailElement: FieldInterface = {
    name: 'E-mail',
    key: 'email',
    placeholder: 'Enter Email-ID',
    fValue: '',
    canEdit: true,
    pattern: EMAIL_PATTERN,
    error: 'Invalid Email Format',
    status: '',
  };
  // ,
  //   {
  //     name: 'User Name',
  //     placeholder: 'Enter User Name',
  //     fValue: '',
  //     key: 'name',

  //     canEdit: true,
  //     // pattern: EMAIL_PATTERN,
  //     error: 'Invalid User Name',
  //     status: '',
  //   },
  //   {
  //     name: 'Company Name',
  //     placeholder: 'Enter Company Name',
  //     fValue: '',
  //     key: 'orgName',

  //     canEdit: true,
  //     // pattern: EMAIL_PATTERN,
  //     error: 'Invalid Company Name',
  //     status: '',
  //   },
  //   {
  //     name: 'Phone Number:',
  //     placeholder: 'Enter Phone number',
  //     fValue: '',
  //     key: 'mobNum',

  //     canEdit: true,
  //     pattern: MOBILE_NUM_PATTERN,
  //     error: 'Invalid Phone Number',
  //     status: '',
  //   },
  //   {
  //     name: 'Password:',
  //     placeholder: 'Enter Password',
  //     fValue: '',
  //     key: 'password',

  //     canEdit: true,
  //     pattern: PASSWORD_PATTERN,
  //     type: 'password',
  //     error: 'Invalid Password',
  //     status: '',
  //   },
  // ];

  @HostListener('window:keydown.enter', ['$event'])
  onEnter() {
    this.sendSignupLink();
  }

  constructor(
    private router: Router,
    private _backendService: BackendService,
    private _snackbar: MatSnackBar,
    private commonService: CommonService,
  ) {}
  navigate(link: string) {
    this.router.navigateByUrl(link);
  }
  setInvalid(value: string, field: any) {
    console.log('$invalid', value);
    if (value == 'INVALID') {
      field.invalid = true;
    } else {
      field.invalid = false;
    }
  }
  sendSignupLink() {
    if (this.emailElement.invalid) {
      return;
    }
    const sendLinkData = { email: this.emailElement.fValue, type: 'register' };
    this._backendService.sendLink(sendLinkData).subscribe(
      (sendLinkResult) => {
        console.log('$sendLinkResult', sendLinkResult);
        this._snackbar.openFromComponent(
          ToasterComponent,
          showAPIStatus(
            sendLinkResult.data || [{ isSuccess: true }],
            sendLinkResult.body.message,
            'sendMail',
          ),
        );

        this.commonService.setAuthDetail(sendLinkData);

        this.router.navigateByUrl('verifyMail');
      },
      (error) => {
        this._snackbar.openFromComponent(
          ToasterComponent,
          showAPIStatus([], error.error.message, 'sendMail'),
        );
      },
    );
  }
}
