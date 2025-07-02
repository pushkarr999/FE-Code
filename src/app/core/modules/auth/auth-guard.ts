import { Injectable } from '@angular/core';
import {
  ActivatedRoute,
  ActivatedRouteSnapshot,
  CanActivate,
  CanDeactivate,
  Router,
  RouterStateSnapshot,
  UrlTree,
} from '@angular/router';
import { Observable } from 'rxjs';
import { CommonService } from '../../commonServices/common.service';
import { ToasterComponent } from 'src/app/shared/atomicComponents/toaster/toaster.component';
import { MatSnackBar } from '@angular/material/snack-bar';
import { GenericDialogModalComponent } from 'src/app/shared/atomicComponents/generic-dialog-modal/generic-dialog-modal.component';
import { MatDialog } from '@angular/material/dialog';

@Injectable()
export class AuthGuard implements CanActivate, CanDeactivate<any> {
  constructor(
    private router: Router,
    private commonService: CommonService,
    private snackBar: MatSnackBar,
    private dialog: MatDialog,
  ) {}
  canActivate(
    route: ActivatedRouteSnapshot,
    state: RouterStateSnapshot,
  ):
    | boolean
    | UrlTree
    | Observable<boolean | UrlTree>
    | Promise<boolean | UrlTree> {
    const rememberMe = localStorage.getItem('rememberMe');
    let token = this.commonService.getAccessToken();
    const url = state.url;

    if (rememberMe == 'true') {
      token = localStorage.getItem('accessToken') as string;
    } else {
      token = sessionStorage.getItem('accessToken') as string;
    }
    // console.log('TOKEN IN auth guard: ', token, rememberMe, url);

    const authUrls = [
      '/login',
      '/signInWithLink',
      '/forgotPassword',
      '/signUp',
    ];

    if (url == '/') {
      if (token == undefined) {
        this.router.navigate(['/login']);
      } else {
        this.router.navigate(['/main']);
      }
    }
    //if logged in in another tab and refreshed in another tab which was not logged in, navigate to main if token is present
    else if (url == '/login' && token != undefined) {
      this.router.navigate(['/main']);
    }

    if (authUrls.includes(url)) {
      if (token != undefined) {
        return false;
      } else {
        return true;
      }
    }

    // New condition: Allow access to 'verify?' URL without token
    // if (url.includes('verify?')) {
    //   console.log('Allowing access to verify page without token. in first if');
    //   return true;
    // } else
    // || url.includes('changePassword')
    if (
      /^\/verify\?token=[\w-.]+&type=[\w-.]+$/.test(url) &&
      !this.commonService.getUserVerified()
    ) {
      // (authData != undefined &&
      //   authData.email != undefined &&
      //   authData.type != undefined) ||
      if (url.includes('token') && url.includes('type')) {
        return true;
      } else {
        this.router.navigate(['/login']);
      }
    } else if (url.includes('/verifyMail')) {
      const authData = this.commonService.getAuthDetail();
      if (
        authData != undefined &&
        authData.email != undefined &&
        authData.type != undefined
      ) {
        return true;
      } else if (token != undefined) {
        return false;
      } else {
        this.router.navigate(['login']);
      }
    } else if (url.includes('/changePassword')) {
      if (this.commonService.getUserVerified()) {
        return true;
      } else {
        if (token == undefined) {
          this.commonService.resetAuthDetail();
          this.router.navigate(['/login']);
        } else {
          return false;
        }
      }
    } else if (url.includes('/register')) {
      if (this.commonService.getAuthDetail()) {
        return true;
      } else {
        if (token == undefined) {
          this.commonService.resetAuthDetail();
          this.router.navigate(['/login']);
        } else {
          return false;
        }
      }
    } else if (url.includes('/chooseOrg')) {
      const orgs = this.commonService.getOrgList();
      if (orgs != undefined && orgs.length > 0) {
        return true;
      } else {
        this.router.navigate(['/login']);
      }
    } else if (
      url.includes('/onboarding') &&
      this.commonService.getUserVerified()
    ) {
      const verifyData = this.commonService.getVerifyData();
      if (verifyData != undefined) {
        return true;
      } else {
        this.router.navigate(['/login']);
      }
    } else {
      const urlSplit = url.split('?')[0];
      if (
        urlSplit.indexOf('verify') === -1 &&
        urlSplit.indexOf('onboarding') === -1 &&
        token
      ) {
        return true;
      } else {
        this.router.navigate(['/login']);
      }
    }
    return false;
  }
  canDeactivate(component: any) {
    // will prevent user from going back
    const dashboardChanged = this.commonService.getDashboardChanged();
    if (dashboardChanged) {
      // this.commonService.setDashboardChanged(false);
      // event?.preventDefault();
      // this.snackBar.openFromComponent(ToasterComponent, {
      //   duration: 2000,
      //   horizontalPosition: 'start',
      //   verticalPosition: 'bottom',
      //   data: {
      //     isInfo: true,
      //     title: 'Unsaved Changes on Page',
      //     message:
      //       'There are few unsaved changes on the page. The changes will be lost if you proceed without saving',
      //   },
      // });
      console.log('Calling the generic view dropdown');
      const unsavedDialog = this.dialog.open(GenericDialogModalComponent, {
        height: '10rem',
        width: '25rem',
        // data: element,
      });
      unsavedDialog.afterClosed().subscribe((result: any) => {
        this.commonService.setDashboardChanged(false);
      });
      // push current state again to prevent further attempts.
      history.pushState(null, ' ', location.href);
      return false;
    }
    return true;
  }
}
