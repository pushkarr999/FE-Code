import { Component, HostListener, OnInit } from '@angular/core';
import { Validators } from '@angular/forms';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Router } from '@angular/router';
import { BackendService } from 'src/app/core/commonServices/backend.service';
import { CommonService } from 'src/app/core/commonServices/common.service';
import { ToasterComponent } from 'src/app/shared/atomicComponents/toaster/toaster.component';
import { EMAIL_PATTERN } from 'src/app/utilities/constants/constants';
import { showAPIStatus } from 'src/app/utilities/helpers';
import FieldInterface from 'src/app/utilities/interfaces/field.interface';
import { LocalNotifications } from '@capacitor/local-notifications';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent implements OnInit {
  formSubmitted = false;
  emailElement: FieldInterface = {
    name: 'E-mail',
    placeholder: 'user@domain.com',
    fValue: '',
    edit: {
      isEditable: true
    },
    pattern: EMAIL_PATTERN,
    error: 'Invalid Email Format',
    status: ''
  };
  passwordElement: any = {
    name: 'Password',
    placeholder: '*****',
    fValue: '',
    edit: {
      isEditable: true
    },
    type: 'password',
    // pattern: '^$',
    error: 'Password can’t be empty',
    status: ''
  };
  rememberMeElement: any = {
    name: 'Remember me',
    edit: {
      isEditable: true
    },
    fValue: false
  };
  isEmailInvalid: boolean = false;
  isLoading: boolean = false;
  constructor(
    private backendService: BackendService,
    private snackbar: MatSnackBar,
    private router: Router,
    private commonService: CommonService,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit(): void {
    // this.callLoginApi();
    localStorage.clear();
    sessionStorage.clear();

    // this.sendNotif();
  }
  async sendNotif() {
    const permission = await LocalNotifications.requestPermissions();
    if (permission.display === 'granted') {
      await LocalNotifications.schedule({
        notifications: [
          {
            title: 'Reminder',
            body: 'Check your task list!',
            id: 1,
            schedule: { at: new Date(Date.now() + 1000 * 5) }
          }
        ]
      });
    } else {
      console.log('Notification permission not granted');
    }
  }
  onValueChanged(event: any, element: FieldInterface) {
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

  @HostListener('window:keydown.enter', ['$event'])
  onEnter() {
    this.callLoginApi();
  }

  callLoginApi() {
    const loginApiInput = {
      email: this.emailElement.fValue,
      password: this.passwordElement.fValue
    };
    this.formSubmitted = true;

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

          if (uniqueOrgList.length == 1) {
            this.getToken(
              response.headers.get('emailLogin'),
              'emailLogin',
              uniqueOrgList[0].orgs_id,
              uniqueOrgList[0].departments_id
            );
          } else {
            this.commonService.setLoginToken(
              response.headers.get('emailLogin')
            );
            this.commonService.setRememberMe(this.rememberMeElement.fValue);
            this.commonService.setOrgList(uniqueOrgList);
            this.router.navigateByUrl('chooseOrg');
          }
          // this.snackbar.openFromComponent(
          //   ToasterComponent,
          //   showAPIStatus(
          //     response.data || [{ isSuccess: true }],
          //     response.body.message,
          //     'login',
          //   ),
          // );
        },
        (error) => {
          this.isLoading = false;
          this.snackbar.openFromComponent(
            ToasterComponent,
            showAPIStatus([], error.error.message, 'login')
          );
        }
      );
    }
  }

  getToken(
    token: string,
    type: string,
    orgs_id: string,
    departments_id: string
  ) {
    const tokenData = {
      token: token,
      type: type,
      orgs_id: orgs_id
      // departments_id: departments_id,
    };
    this.backendService.getToken(tokenData).subscribe(
      (getTokenResult: any) => {
        this.commonService.setLoginGetTokenCalled(true);
        this.commonService.setOrgList([]);

        // console.log('!! rememberMe', this.rememberMeElement.fValue);
        const accessToken = getTokenResult.headers.get('access-token');
        const refreshToken = getTokenResult.headers.get('refresh-token');
        const workflowToken = getTokenResult.headers.get('workflow-token');

        let rememberMe = this.rememberMeElement.fValue;
        if (rememberMe == undefined) {
          rememberMe = true;
        }
        this.commonService.setRememberMe(this.rememberMeElement.fValue);
        this.commonService.setToken(accessToken, refreshToken);
        this.commonService.setWorkflowToken(workflowToken);
        if (
          getTokenResult.body.result &&
          getTokenResult.body.result.orgs?.length > 0
        ) {
          const orgId = getTokenResult.body.result.orgs[0].orgs_id;
          const userId = getTokenResult.body.result._id;
          const roleId = getTokenResult.body.result.orgs[0].roles_id;
          const emailId = getTokenResult.body.result.email;
          const userName = getTokenResult.body.result.name;
          const orgName = getTokenResult.body.result.orgs[0].orgs_name;
          const hasDeveloperModeAccess =
            getTokenResult.body.result.developermode;
          const hasWorkflowAccess =
            getTokenResult.body.result.hasWorkflowAccess;
          const hasMagicModeAccess = getTokenResult.body.result.magicmode;
          const rolelevel =
            getTokenResult.body.result.roleDoc.rolelevel !== undefined
              ? getTokenResult.body.result.roleDoc.rolelevel
              : 10;

          this.commonService.setDeveloperAccess(hasDeveloperModeAccess);
          this.commonService.setWorkflowAccess(hasWorkflowAccess);
          this.commonService.setMagicModeAccess(hasMagicModeAccess);
          this.commonService.setRoleLevel(rolelevel);

          const data = {
            orgId: orgId,
            userId: userId,
            roleId: roleId,
            emailId: emailId,
            userName: userName,
            orgName: orgName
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
        this.snackBar.openFromComponent(
          ToasterComponent,
          showAPIStatus([], error.error.message, 'login')
        );
      }
    );
  }
}
