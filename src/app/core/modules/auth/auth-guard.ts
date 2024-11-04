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
    console.log('url ', url, rememberMe, typeof rememberMe);

    if (rememberMe == 'true') {
      console.log('localStorage ', rememberMe);
      token = localStorage.getItem('accessToken') as string;
    } else {
      console.log('sessionStorage');

      token = sessionStorage.getItem('accessToken') as string;
    }
    console.log('TOKEN IN auth guard: ', token, rememberMe, url);

    const authUrls = ['/login', '/signInWithLink', '/forgotPassword'];

    if (url == '/') {
      if (token == undefined) {
        this.router.navigate(['/login']);
      } else {
        this.router.navigate(['/main']);
      }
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
    if (url.includes('verify?')) {
      console.log('Allowing access to verify page without token. in first if');
      return true;
    } else if (url.includes('verify') || url.includes('changePassword')) {
      const authData = this.commonService.getAuthDetail();
      console.log(
        'Allowing access to verify page without token. in first else if',
      );
      if (
        (authData != undefined &&
          authData.email != undefined &&
          authData.type != undefined) ||
        (url.includes('token') && url.includes('type'))
      ) {
        return true;
      } else {
        this.router.navigate(['/login']);
      }
    } else if (url.includes('chooseOrg')) {
      const orgs = this.commonService.getOrgList();
      console.log(
        'Allowing access to verify page without token. in second else if',
      );
      if (orgs != undefined && orgs.length > 0) {
        return true;
      } else {
        this.router.navigate(['/login']);
      }
    } else if (url.includes('onboarding')) {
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
      console.log('ACCESS_TOKEN', token);
      console.log('Allowing access to verify page without token. in else');
      if (token) {
        return true;
      } else {
        this.router.navigate(['/login']);
      }
    }
    return false;
  }
}
