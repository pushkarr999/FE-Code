import { Injectable } from '@angular/core';
import {
  HttpEvent,
  HttpInterceptor,
  HttpHandler,
  HttpRequest,
  HttpErrorResponse,
  HttpHeaders,
} from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError, switchMap } from 'rxjs/operators';
import { BackendService } from '../../commonServices/backend.service';
import { CommonService } from '../../commonServices/common.service';
import { Router } from '@angular/router';
import { UNAUTHORIZED } from 'src/app/utilities/constants/statusCode';
// import { AuthService } from './auth.service'; // Make sure you have a service to handle authentication logic

@Injectable()
export class AuthInterceptorService implements HttpInterceptor {
  constructor(
    private authService: BackendService,
    private commonService: CommonService,
    private router: Router,
  ) {}

  intercept(
    req: HttpRequest<any>,
    next: HttpHandler,
  ): Observable<HttpEvent<any>> {
    return next.handle(req).pipe(
      catchError((error: HttpErrorResponse) => {
        if (error.status === UNAUTHORIZED) {
          // Call the refresh token API
          // const refreshToken = localStorage.getItem('refreshToken') as string;
          const tokens = this.commonService.getToken();
          const refreshToken = tokens.refreshToken;
          const orgId = localStorage.getItem('orgId') as string;
          const tokenData = {
            token: refreshToken,
            type: 'refreshToken',
            orgs_id: orgId,
          };
          if (refreshToken != undefined) {
            return this.authService.getAccessTokenFromRefresh(tokenData).pipe(
              switchMap((newToken) => {
                // Clone the original request and add the new token
                const accessToken = newToken.headers.get(
                  'access-token',
                ) as string;
                let headers: HttpHeaders = new HttpHeaders();
                headers = headers.append('Content-Type', 'application/json');
                headers = headers.append('token', accessToken);
                const clonedReq = req.clone({ headers });
                // const refreshToken = newToken.headers.get(
                //   'refresh-token'
                // ) as string;
                // let rememberMe=this.commonService.getRememberMe()
                let rememberMe = localStorage.getItem('rememberMe') as any;
                console.log('$rememberMe', rememberMe);
                if (rememberMe === undefined) {
                  rememberMe = true;
                }
                this.commonService.setToken(accessToken, null, rememberMe);
                // Retry the original request with the new token
                return next.handle(clonedReq);
              }),
              catchError((err) => {
                // If refreshing the token fails, handle the error (e.g., redirect to login)
                // this.authService.logout();
                localStorage.clear();
                sessionStorage.clear();
                this.router.navigate(['/login']);
                return throwError(err);
              }),
            );
          } else {
            // If the error is not a 401, just pass it along
            return throwError(error);
          }
        } else {
          // If the error is not a 401, just pass it along
          return throwError(error);
        }
      }),
    );
  }
}
