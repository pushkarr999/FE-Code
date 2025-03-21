import { Component, HostListener, OnInit } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';
import { ActivatedRoute, Router } from '@angular/router';
import { Subscription } from 'rxjs';
import { BackendService } from 'src/app/core/commonServices/backend.service';
import { CommonService } from 'src/app/core/commonServices/common.service';
import { ToasterComponent } from 'src/app/shared/atomicComponents/toaster/toaster.component';
import {
  LINK_EXPIRY_TIME,
  ONE_SECS_IN_MS,
} from 'src/app/utilities/constants/constants';
import { showAPIStatus } from 'src/app/utilities/helpers';
import FieldInterface from 'src/app/utilities/interfaces/field.interface';

@Component({
  selector: 'app-verify',
  templateUrl: './verify.component.html',
  styleUrls: ['./verify.component.scss'],
})
export class VerifyComponent implements OnInit {
  verifyType!: string;
  isVerifyMail: boolean = false;
  verifyToken!: string;
  paramsForOnboarding!: string;
  linkExpired: boolean = false;
  hasVerificationFailed: boolean = false;
  title = 'Verifying email';
  invitationTitle = 'Email was verified';
  activatedRouteSubscription!: Subscription;
  resendTimeInString: string = '15';
  resendTime: number = 15;
  isLoading: boolean = false;
  resendInterval!: ReturnType<typeof setInterval>;
  LinkExpiryTimeout!: ReturnType<typeof setTimeout>;
  resendButton: FieldInterface = {
    name: 'Resend mail',
    edit: {
      isEditable: false,
    },
  };
  navigationTimeLeft: number = 5;
  navigationTimeout!: ReturnType<typeof setTimeout>;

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
    return (event.returnValue = 'Are you sure you want to exit?');
  }

  ngOnInit(): void {
    history.pushState(null, '');
    if (this.router.url.includes('/verifyMail')) {
      this.isVerifyMail = true;
    } else {
      this.isVerifyMail = false;
    }

    this.activatedRouteSubscription = this.activatedRoute.queryParams.subscribe(
      (params: any) => {
        this.paramsForOnboarding = params;
        this.verifyType = params.type;
        this.verifyToken = params.token;
        if (!this.isVerifyMail) {
          this.isLoading = true;
        } else if (this.isVerifyMail) {
          this.isLoading = false;
        }
        if (this.verifyToken != undefined && this.verifyType != undefined) {
          this.callVerifyToken(this.verifyToken, this.verifyType);
        }
      },
    );
    this.startResendTimer();
    this.startExpiryTimer();
    document.addEventListener('beforeunload', (event) => {
      event.preventDefault();
      return (event.returnValue = false);
    });
  }

  ngOnDestroy() {
    this.activatedRouteSubscription?.unsubscribe();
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
      this.router.navigateByUrl('login');
    }, LINK_EXPIRY_TIME);
  }
  startNavigationTimer() {
    // this.linkExpired = false;
    clearInterval(this.navigationTimeout);
    this.navigationTimeout = setInterval(() => {
      this.navigationTimeLeft--;
      if (this.navigationTimeLeft <= 0) {
        clearInterval(this.navigationTimeout);
      }
    }, 1000);
  }

  decreaseResendTime() {
    this.resendTime--;
    this.resendTimeInString =
      this.resendTime > 9 ? '' + this.resendTime : '0' + this.resendTime;
    if (this.resendTime === 0) {
      this.resendTime = 0;
      this.resendButton.edit!.isEditable = true;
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
        // this.isLoading = false;
        this.commonService.setUserVerified(true);
        this.commonService.setLoginToken(result.headers.get('Linklogin'), type);
        let link = '/main';
        if (type == 'forgot') {
          this.commonService.setAuthDetail({
            email: result.body.result.email,
            type: 'forgot',
          });
          link = 'changePassword';
          this.router
            .navigateByUrl('/loader', { skipLocationChange: true })
            .then(() => {
              this.router.navigateByUrl(link);
            });
        } else if (type == 'register') {
          this.commonService.setAuthDetail({
            // email: result.body.result.email,
            type: 'register',
            ...result.body.result,
          });
          link = 'register';
          this.router
            .navigateByUrl('/loader', { skipLocationChange: true })
            .then(() => {
              this.router.navigateByUrl(link);
            });
        } else {
          const orgs = result.body.result.orgs;
          //type invitation
          if (type == 'invitation') {
            if (result.body.result.state == 0) {
              const rememberMe = localStorage.getItem('rememberMe');
              const accessToken =
                localStorage.getItem('accessToken') ||
                sessionStorage.getItem('accessToken');

              if (rememberMe) {
                if (rememberMe === 'true' && accessToken) {
                  this.commonService.setOrgList(orgs);

                  // Navigate based on orgs length
                  const targetRoute = orgs.length === 1 ? 'main' : 'chooseOrg';
                  this.router.navigateByUrl(targetRoute);
                } else if (rememberMe === 'false') {
                  this.isLoading = false;
                  if (accessToken) {
                    this.commonService.setOrgList(orgs);

                    // Navigate based on orgs length
                    const targetRoute =
                      orgs.length === 1 ? 'main' : 'chooseOrg';
                    this.router.navigateByUrl(targetRoute);
                  } else if (!this.router.url.includes('verify?')) {
                    console.log('Access token is not available');
                    this.router.navigateByUrl('login');
                  } else {
                    setTimeout(() => {
                      this.router.navigateByUrl('login');
                    }, 2000);
                  }
                } else {
                  console.log('Access token is not available');
                  this.router.navigateByUrl('login');
                }
              } else {
                console.log('RememberMe not found, redirecting to login page');
                this.isLoading = false;
                this.startNavigationTimer();
                setTimeout(() => {
                  this.router.navigateByUrl('login');
                }, 5000);
              }
            } else if (result.body.result.state == 1) {
              this.commonService.setVerifyData(
                result,
                this.paramsForOnboarding,
              );
              this.router.navigateByUrl('onboarding'); //!UNCOMMENT ONCE VERIFYPAGE IS DONE
            }
          } else {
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
        }
        // this.router
        //   .navigateByUrl('/loader', { skipLocationChange: true })
        //   .then(() => {
        //     this.router.navigateByUrl(link);
        //   });
      },
      (error: any) => {
        console.log('Call Verify token error ', error);
        this.isLoading = false;
        this.commonService.setUserVerified(false);

        localStorage.clear();
        this.hasVerificationFailed = true;
        if (error.error.message.message == 'jwt expired') {
          // this.hasVerificationFailed=true
        } else {
          this.router.navigate(['login']);
        }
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
          this.isLoading = false;
          console.log('!! response from sendLink', result);
          this.resendButton.edit!.isEditable = false;
          this.startResendTimer();
          this.startExpiryTimer();
          this.snackBar.openFromComponent(
            ToasterComponent,
            showAPIStatus(
              result.data || [{ isSuccess: true }],
              result.body.message,
              'sendMail',
            ),
          );
          this.router.navigateByUrl('/verifyMail');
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
        const workflowToken = getTokenResult.headers.get('workflow-token');

        let rememberMe = localStorage.getItem('rememberMe') as any;
        if (rememberMe == undefined) {
          rememberMe = true;
        }
        this.commonService.setRememberMe(false);
        this.commonService.setToken(accessToken, refreshToken);
        this.commonService.setWorkflowToken(workflowToken);

        if (
          getTokenResult.body.result &&
          getTokenResult.body.result.orgs?.length > 0
        ) {
          const orgId = getTokenResult.body.result.orgs[0].orgs_id;
          const userId = getTokenResult.body.result._id;
          const roleId = getTokenResult.body.result.orgs[0].roles_id;
          const email = getTokenResult.body.result.email;
          const userName = getTokenResult.body.result.name;
          const orgName = getTokenResult.body.result.orgs[0].orgs_name;

          // const hasDeveloperModeAccess =
          // getTokenResult.body.result.developermode;
          // const hasWorkflowAccess =
          // getTokenResult.body.result.hasWorkflowAccess;
          // const hasMagicModeAccess = getTokenResult.body.result.magicmode;

          // this.commonService.setDeveloperAccess(hasDeveloperModeAccess);
          // this.commonService.setWorkflowAccess(hasWorkflowAccess);
          // this.commonService.setMagicModeAccess(hasMagicModeAccess);

          const data = {
            orgId: orgId,
            userId: userId,
            roleId: roleId,
            emailId: email,
            userName: userName,
            orgName: orgName,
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
          showAPIStatus([], error.error.message, 'chooseOrg'),
        );
      },
    );
  }
  navigate(url: string) {
    this.router.navigate([url]);
  }
}
