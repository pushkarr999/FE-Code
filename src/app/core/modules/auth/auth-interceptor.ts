import { Injectable } from '@angular/core';
import {
  HttpEvent,
  HttpInterceptor,
  HttpHandler,
  HttpRequest,
  HttpErrorResponse,
  HttpHeaders,
} from '@angular/common/http';
import { Observable, throwError, of } from 'rxjs';
import { catchError, switchMap } from 'rxjs/operators';
import { BackendService } from '../../commonServices/backend.service';
import { CommonService } from '../../commonServices/common.service';
import { Router } from '@angular/router';
import { UNAUTHORIZED } from 'src/app/utilities/constants/statusCode';
import { OverlayContainer } from '@angular/cdk/overlay';
import { MatDialog } from '@angular/material/dialog';
import { GenericDialogModalComponent } from 'src/app/shared/atomicComponents/generic-dialog-modal/generic-dialog-modal.component';
// import { AuthService } from './auth.service'; // Make sure you have a service to handle authentication logic

@Injectable()
export class AuthInterceptorService implements HttpInterceptor {
  constructor(
    private authService: BackendService,
    private overlayContainer: OverlayContainer,
    private commonService: CommonService,
    private router: Router,
    private dialog: MatDialog
  ) {}

  intercept(
    req: HttpRequest<any>,
    next: HttpHandler
  ): Observable<HttpEvent<any>> {
    let shouldProceed: boolean = this.commonService.checkUserSession();
    if (!shouldProceed && req.url.includes('/api/')) {
      console.log('$api failed ', req);
      this.commonService.setInvalidSessionSubscription(false);
      return of();
    }
    return next.handle(req).pipe(
      catchError((error: HttpErrorResponse) => {
        if (error.status === UNAUTHORIZED) {
          // Call the refresh token API
          // const refreshToken = localStorage.getItem('refreshToken') as string;
          const tokens = this.commonService.getToken();
          const refreshToken = tokens.refreshToken;
          const orgId = this.commonService.getUserCredentials().orgId;
          const tokenData = {
            token: refreshToken,//CHECK
            type: 'refreshToken',
            orgs_id: orgId,
          };
          if (refreshToken != undefined) {
            return this.authService.getAccessTokenFromRefresh(tokenData).pipe(
              switchMap((newToken) => {
                // Clone the original request and add the new token
                const accessToken = newToken.headers.get(
                  'access-token'
                ) as string;
                let headers: HttpHeaders = new HttpHeaders();
                headers = headers.append('Content-Type', 'application/json');
                headers = headers.append('token', accessToken);
                const clonedReq = req.clone({ headers });
                // const refreshToken = newToken.headers.get(
                //   'refresh-token'
                // ) as string;
                // let rememberMe=this.commonService.getRememberMe()

                this.commonService.setToken(accessToken, null);
                // Retry the original request with the new token
                return next.handle(clonedReq);
              }),
              catchError((err) => {
                // If refreshing the token fails, handle the error (e.g., redirect to login)
                // this.authService.logout();
                // if (err.status === UNAUTHORIZED) {
                //! Double COMMENTS WERE ORIGNAL CODE
                this.dialog.open(GenericDialogModalComponent, {
                  data: {
                    title: 'Forbidden',
                    description: `Sorry you dont't have access to this resource`,
                    buttonLabel: 'I understand',
                  },
                });

                // this.snackbar.openFromComponent(ToasterComponent,showAPIStatus([],'Access Revoked'))
                // //    localStorage.clear();
                // //    sessionStorage.clear();
                // //    this.router.navigate(['/login']);
                // //    const overlayElement =
                // //      this.overlayContainer.getContainerElement();

                // Close and remove all overlay elements
                // //   overlayElement
                // //     .querySelectorAll('.cdk-overlay-pane')
                // //     .forEach((overlay) => {
                // //       (overlay as HTMLElement).remove();
                // //     });

                // Remove the backdrop manually (if any)
                // // overlayElement
                // //   .querySelectorAll('.cdk-overlay-backdrop')
                // //   .forEach((backdrop) => {
                // //     (backdrop as HTMLElement).remove();
                // //   });

                // }
                return throwError(err);
              })
            );
          } else {
            // If the error is not a 401, just pass it along
            return throwError(error);
          }
        } else {
          // If the error is not a 401, just pass it along
          return throwError(error);
        }
      })
    );
  }
}
