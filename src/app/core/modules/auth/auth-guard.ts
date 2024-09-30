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
    return true;

    const rememberMe = localStorage.getItem('rememberMe');
    let token = this.commonService.getAccessToken();
    const url = state.url;
    console.log('url ', url, route, rememberMe, typeof rememberMe);
    if (rememberMe == 'true') {
      console.log('localStorage ', rememberMe);
      token = localStorage.getItem('accessToken') as string;
    } else {
      console.log('sessionStorage');

      token = sessionStorage.getItem('accessToken') as string;
    }
    console.log('TOKEN IN auth guard: ', token, rememberMe);

    const authUrls = [
      '/login',
      '/signInWithLink',
      // '/changePassword',
      '/forgotPassword',
      // '/verify',
      // '/chooseOrg',
    ];

    if (url == '/') {
      if (token == undefined) {
        this.router.navigate(['/login']);
      } else {
        // this.router.navigateByUrl('list?collection=devices&key=devices');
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

    if (url.includes('verify') || url.includes('changePassword')) {
      console.log('Inside verify');

      const authData = this.commonService.getAuthDetail();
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
      if (orgs != undefined && orgs.length > 0) {
        return true;
      } else {
        this.router.navigate(['/login']);
      }
    } else {
      console.log('ACCESS_TOKEN', token);
      if (token) {
        return true;
      } else {
        this.router.navigate(['/login']);
      }
    }
    return false;
  }
}
