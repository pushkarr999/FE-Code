import { Component, HostListener, OnInit } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';
import { ActivatedRoute, Router } from '@angular/router';
import { BackendService } from 'src/app/core/commonServices/backend.service';
import { CommonService } from 'src/app/core/commonServices/common.service';
import { ToasterComponent } from 'src/app/shared/atomicComponents/toaster/toaster.component';
import {
  LINK_EXPIRY_TIME,
  ONE_SECS_IN_MS,
} from 'src/app/utilities/constants/constants';
import FieldInterface from 'src/app/utilities/interfaces/field.interface';

@Component({
  selector: 'app-verify',
  templateUrl: './verify.component.html',
  styleUrls: ['./verify.component.scss'],
})
export class VerifyComponent implements OnInit {
  verifyType!: string;
  verifyToken!: string;
  linkExpired: boolean = false;
  hasVerificationFailed: boolean = false;
  title = 'Verifying email';
  resendTimeInString: string = '15';
  resendTime: number = 15;
  isLoading: boolean = false;
  resendInterval!: ReturnType<typeof setInterval>;
  LinkExpiryTimeout!: ReturnType<typeof setTimeout>;
  resendButton: FieldInterface = {
    label: 'Resend mail',
    canEdit: false,
  };

  constructor(
    private activatedRoute: ActivatedRoute,
    private commonService: CommonService,
    private backendService: BackendService,
    private snackBar: MatSnackBar,
    private router: Router,
  ) {}

  @HostListener('window:beforeunload', ['$event'])
  beforeUnloadHander(event: any) {
    event.preventDefault();
    console.log('reload');

    return (event.returnValue = 'Are you sure you want to exit?');
  }

  ngOnInit(): void {
    history.pushState(null, '');
    this.activatedRoute.queryParams.subscribe((params: any) => {
      console.log('params: ', params);
      this.verifyType = params.type;
      this.verifyToken = params.token;
      console.log('params: ', this.verifyType, this.verifyToken);
      if (this.verifyToken != undefined && this.verifyType != undefined) {
        this.callVerifyToken(this.verifyToken, this.verifyType);
      }
    });
    this.startResendTimer();
    this.startExpiryTimer();
    document.addEventListener('beforeunload', (event) => {
      event.preventDefault();
      console.log('reload');

      return (event.returnValue = false);
    });
  }
  startResendTimer() {
    this.resendTime = 15;
    this.resendInterval = setInterval(() => {
      this.decreaseResendTime();
    }, ONE_SECS_IN_MS);
  }
  startExpiryTimer() {
    // this.linkExpired = false;
    clearTimeout(this.LinkExpiryTimeout);
    this.LinkExpiryTimeout = setTimeout(() => {
      this.linkExpired = true;
      this.resendButton.canEdit = false;
    }, LINK_EXPIRY_TIME);
  }

  decreaseResendTime() {
    this.resendTime--;
    this.resendTimeInString =
      this.resendTime > 9 ? '' + this.resendTime : '0' + this.resendTime;
    if (this.resendTime === 0) {
      console.log('CLEAR INTERVAL ', this.resendTime);
      this.resendTime = 0;
      this.resendButton.canEdit = true;
      if (this.resendInterval != undefined) clearInterval(this.resendInterval);
    }
    // this.resendTime = this.resendTime > 0 ? this.resendTime : 0;
  }

  callVerifyToken(token: string, type: string) {
    const data = {
      token: token,
      type: type,
    };
    this.backendService.verifyLink(data).subscribe(
      (result: any) => {
        console.log('RESULT', result);
        this.commonService.setLoginToken(result.headers.get('Linklogin'));
        this.commonService.setAuthDetail({
          email: result.body.result.email,
          type: 'forgot',
        });
        let link = 'list?collection=devices&key=devices';
        if (type == 'forgot') {
          link = 'changePassword';
          this.router
            .navigateByUrl('/loader', { skipLocationChange: true })
            .then(() => {
              this.router.navigateByUrl(link);
            });
        } else {
          const orgs = result.body.result.orgs;

          if (orgs.length == 1) {
            this.getToken(
              result.headers.get('linkLogin'),
              'linkLogin',
              orgs[0].orgs_id,
              orgs[0].departments_id,
            );
          } else {
            this.commonService.setLoginToken(
              result.headers.get('linkLogin'),
              'linkLogin',
            );
            this.commonService.setOrgList(orgs);
            this.router.navigateByUrl('chooseOrg');
          }
        }
        this.router
          .navigateByUrl('/loader', { skipLocationChange: true })
          .then(() => {
            this.router.navigateByUrl(link);
          });
      },
      (error: any) => {
        this.hasVerificationFailed = true;
      },
    );
  }
  resendMail() {
    const data = this.commonService.getAuthDetail();

    if (
      data.email &&
      data.email != '' &&
      data.type &&
      data.type != '' &&
      !this.isLoading
    ) {
      this.backendService.sendLink(data).subscribe(
        (result: any) => {
          this.isLoading = false;
          console.log('!! response from sendLink', result);
          this.resendButton.canEdit = false;
          this.startResendTimer();
          this.startExpiryTimer();
          this.snackBar.openFromComponent(ToasterComponent, {
            duration: 5000,
            horizontalPosition: 'start',
            verticalPosition: 'bottom',
            data: {
              isSuccess: true,
              title: result.body.message,
            },
          });
          this.router.navigateByUrl('/verify');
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
  // navigate(url: string) {
  //   this.router.navigate([url]);
  // }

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
          const data = {
            orgId: orgId,
            userId: userId,
            roleId: roleId,
          };
          this.commonService.setUserCredentials(data);
        }

        this.router
          .navigateByUrl('/loader', { skipLocationChange: true })
          .then(() => {
            this.router.navigateByUrl('list?collection=devices&key=devices');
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
  navigate(url: string) {
    this.router.navigate([url]);
  }
}
