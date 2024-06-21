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
  constructor(private router: Router, private commonService: CommonService) {}
  canActivate(
    route: ActivatedRouteSnapshot,
    state: RouterStateSnapshot
  ):
    | boolean
    | UrlTree
    | Observable<boolean | UrlTree>
    | Promise<boolean | UrlTree> {
    const url = state.url;
    console.log('url ', url);
    // if (url.includes('verify')) {
    //   const authData = this.commonService.getAuthDetail();
    //   if (
    //     authData != undefined &&
    //     authData.email != undefined &&
    //     authData.type != undefined
    //   ) {
    //     return true;
    //   } else {
    //     this.router.navigate(['/login']);
    //   }
    // } else
    if (url.includes('chooseOrg')) {
      const orgs = this.commonService.getOrgList();
      if (orgs != undefined && orgs.length > 0) {
        return true;
      } else {
        this.router.navigate(['/login']);
      }
    } else {
      const token = this.commonService.getAccessToken();
      if (token) {
        return true;
      } else {
        this.router.navigate(['/login']);
      }
    }
    return false;
  }
}
