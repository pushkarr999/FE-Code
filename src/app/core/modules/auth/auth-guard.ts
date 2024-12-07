import { Injectable } from '@angular/core';
import {
  ActivatedRoute,
  ActivatedRouteSnapshot,
  CanActivate,
  Router,
  RouterStateSnapshot,
  UrlTree,
} from '@angular/router';
import { Observable } from 'rxjs';
import { CommonService } from '../../commonServices/common.service';

@Injectable()
export class AuthGuard implements CanActivate {
  constructor(
    private router: Router,
    private commonService: CommonService,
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
    console.log('urll ', url, rememberMe, typeof rememberMe, state, route);

    if (rememberMe == 'true') {
      console.log('localStorage ', rememberMe);
      token = localStorage.getItem('accessToken') as string;
    } else {
      console.log('sessionStorage');

      token = sessionStorage.getItem('accessToken') as string;
    }
    console.log('TOKEN IN auth guard: ', token, rememberMe, url);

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
      console.log('AUTH URL');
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
      console.log('$registration ', this.commonService.getAuthDetail());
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
      console.log(
        'Allowing access to verify page without token. in second else if',
      );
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
      console.log(
        'Allowing access to verify page without token. in second else if',
      );
      if (verifyData != undefined) {
        return true;
      } else {
        this.router.navigate(['/login']);
      }
    } else {
      console.log('ACCESS_TOKEN', token, ' url ', url);
      console.log(
        'Allowing access to verify page without token. in else ...',
        url.indexOf('verify') === -1,
        url.indexOf('onboarding') === -1,
        token,
      );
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
}
