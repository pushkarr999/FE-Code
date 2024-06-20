import { Component, HostListener, OnInit } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';
import { ActivatedRoute, Router } from '@angular/router';
import { BackendService } from 'src/app/core/commonServices/backend.service';
import { CommonService } from 'src/app/core/commonServices/common.service';
import { ToasterComponent } from 'src/app/shared/atomicComponents/toaster/toaster.component';
import { ONE_SECS_IN_MS } from 'src/app/utilities/constants/constants';
import FieldInterface from 'src/app/utilities/interfaces/field.interface';

@Component({
  selector: 'app-verify',
  templateUrl: './verify.component.html',
  styleUrls: ['./verify.component.scss'],
})
export class VerifyComponent implements OnInit {
  verifyType!: string;
  verifyToken!: string;

  title = 'Verifying email';
  resendTimeInString: string = '15';
  resendTime: number = 15;
  resendInterval!: ReturnType<typeof setInterval>;
  resendButton: FieldInterface = {
    label: 'Resend mail',
    canEdit: false,
  };

  constructor(
    private activatedRoute: ActivatedRoute,
    private commonService: CommonService,
    private backendService: BackendService,
    private snackBar: MatSnackBar,
    private router: Router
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

  callVerifyToken(token: string, type: string) {}
  resendMail() {
    const data = this.commonService.getAuthDetail();

    this.backendService.sendLink(data).subscribe(
      (result: any) => {
        console.log('!! response from sendLink', result);
        this.resendButton.canEdit = false;
        this.startResendTimer();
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
      }
    );
  }
}
