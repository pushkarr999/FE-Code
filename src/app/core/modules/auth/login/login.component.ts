import { Component, OnInit } from '@angular/core';
import { Validators } from '@angular/forms';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Router } from '@angular/router';
import { BackendService } from 'src/app/core/commonServices/backend.service';
import { CommonService } from 'src/app/core/commonServices/common.service';
import { ToasterComponent } from 'src/app/shared/atomicComponents/toaster/toaster.component';
import { EMAIL_PATTERN } from 'src/app/utilities/constants/constants';
import FieldInterface from 'src/app/utilities/interfaces/field.interface';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss'],
})
export class LoginComponent implements OnInit {
  formSubmitted = false;
  emailElement: FieldInterface = {
    label: 'E-mail',
    placeholder: 'user@domain.com',
    fValue: '',
    canEdit: true,
    pattern: EMAIL_PATTERN,
    error: 'Invalid Email Format',
    status: '',
  };
  passwordElement: any = {
    label: 'Password',
    placeholder: '*****',
    fValue: '',
    canEdit: true,
    type: 'password',
    // pattern: '^$',
    error: 'Password can’t be empty',
    status: '',
  };
  rememberMeElement: any = {
    label: 'Remember me',
    canEdit: true,
    fValue: false,
  };
  isEmailInvalid: boolean = false;
  isLoading: boolean = false;
  constructor(
    private backendService: BackendService,
    private snackbar: MatSnackBar,
    private router: Router,
    private commonService: CommonService,
    private snackBar: MatSnackBar,
  ) {}
  ngOnInit(): void {
    // this.callLoginApi();
  }
  onValueChanged(event: any, element: FieldInterface) {
    console.log('check error..', event);
    // const regex = (event.target.value as string).match(EMAIL_PATTERN);
    // console.log('Email changed ', Validators.pattern());
  }
  gotStatus(status: any) {
    status === 'INVALID'
      ? (this.isEmailInvalid = true)
      : (this.isEmailInvalid = false);
  }

  navigate(link: string) {
    this.router.navigateByUrl(link);
  }

  callLoginApi() {
    const loginApiInput = {
      email: this.emailElement.fValue,
      password: this.passwordElement.fValue,
    };
    this.formSubmitted = true;
    console.log('loginApi', loginApiInput, this.isEmailInvalid);
    if (
      loginApiInput.email != undefined &&
      loginApiInput.password != undefined &&
      loginApiInput.email.length > 0 &&
      loginApiInput.password.length > 0 &&
      !this.isLoading &&
      this.emailElement.status == 'VALID' &&
      this.passwordElement.status == 'VALID'
    ) {
      this.isLoading = true;
      this.backendService.login(loginApiInput).subscribe(
        (response: any) => {
          this.isLoading = false;
          console.log('response ', response);
          // this.router
          //   .navigateByUrl('/loader', { skipLocationChange: true })
          //   .then(() => {
          //     this.router.navigateByUrl('list?collection=devices&key=devices');
          //   });
          // const uniqueOrgList: any[] = [];
          const uniqueOrgList: any = response.body.result.orgs;
          // orgs.forEach((org: any) => {
          //   const indexOf = uniqueOrgList.findIndex(
          //     (savedOrg) => savedOrg.orgs_id == org.orgs_id
          //   );
          //   if (indexOf == -1) {
          //     uniqueOrgList.push(org);
          //   }
          // });
          // console.log('org ', structuredClone(orgs));
          console.log('uniqueOrgList: ', uniqueOrgList);
          if (uniqueOrgList.length == 1) {
            this.getToken(
              response.headers.get('emailLogin'),
              'emailLogin',
              uniqueOrgList[0].orgs_id,
              uniqueOrgList[0].departments_id,
            );
          } else {
            this.commonService.setLoginToken(
              response.headers.get('emailLogin'),
            );
            this.commonService.setRememberMe(this.rememberMeElement.fValue);
            this.commonService.setOrgList(uniqueOrgList);
            this.router.navigateByUrl('chooseOrg');
          }
          this.snackbar.openFromComponent(ToasterComponent, {
            duration: 5000,
            horizontalPosition: 'start',
            verticalPosition: 'bottom',
            data: {
              isSuccess: true,
              title: response.body.message,
            },
          });
        },
        (error) => {
          this.isLoading = false;
          this.snackbar.openFromComponent(ToasterComponent, {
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

  getToken(
    token: string,
    type: string,
    orgs_id: string,
    departments_id: string,
  ) {
    const tokenData = {
      token: token,
      type: type,
      orgs_id: orgs_id,
      // departments_id: departments_id,
    };
    this.backendService.getToken(tokenData).subscribe(
      (getTokenResult: any) => {
        this.commonService.setOrgList([]);

        console.log('!! getTokenResult', getTokenResult);
        // console.log('!! rememberMe', this.rememberMeElement.fValue);
        const accessToken = getTokenResult.headers.get('access-token');
        const refreshToken = getTokenResult.headers.get('refresh-token');
        let rememberMe = this.commonService.getRememberMe();
        if (rememberMe == undefined) {
          rememberMe = true;
        }
        this.commonService.setToken(accessToken, refreshToken, rememberMe);
        if (
          getTokenResult.body.result &&
          getTokenResult.body.result.orgs?.length > 0
        ) {
          const orgId = getTokenResult.body.result.orgs[0].orgs_id;
          const userId = getTokenResult.body.result._id;
          const roleId = getTokenResult.body.result.orgs[0].roles_id;
          const emailId = getTokenResult.body.result.email;
          const data = {
            orgId: orgId,
            userId: userId,
            roleId: roleId,
            emailId: emailId,
          };
          this.commonService.setUserCredentials(data);
        }

        this.router
          .navigateByUrl('/loader', { skipLocationChange: true })
          .then(() => {
            this.router.navigateByUrl('/main');
          });
      },
      (error: any) => {
        this.snackBar.openFromComponent(ToasterComponent, {
          duration: 5000,
          horizontalPosition: 'start',
          verticalPosition: 'bottom',
          data: {
            isError: true,
            title: 'Error while generating token',
          },
        });
      },
    );
  }
}
