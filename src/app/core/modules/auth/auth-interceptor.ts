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
import {
  JWT_EXPIRED,
  UNAUTHORIZED,
} from 'src/app/utilities/constants/statusCode';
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
    return next.handle(req).pipe(
      catchError((error: HttpErrorResponse) => {
        if (req.url.includes('api/auth/')) {
          return throwError(error);
        }
        const rememberMe = this.commonService.getRememberMe();
        const tokens = this.commonService.getToken();
        const refreshToken = tokens?.refreshToken;
        const orgId = this.commonService.getUserCredentials()?.orgId;

        if (error.status === JWT_EXPIRED) {
          if (rememberMe && refreshToken) {
            const tokenData = {
              token: refreshToken,
              type: 'refreshToken',
              orgs_id: orgId,
            };

            return this.authService.getAccessTokenFromRefresh(tokenData).pipe(
              switchMap((newToken) => {
                const accessToken = newToken.headers.get(
                  'access-token'
                ) as string;
                let headers = new HttpHeaders()
                  .set('Content-Type', 'application/json')
                  .set('token', accessToken);

                const clonedReq = req.clone({ headers });
                this.commonService.setToken(accessToken, null);

                return next.handle(clonedReq);
              }),
              catchError((err) => {
                this.commonService.setMagicModeLoaderListener(false);
                const dialogRef = this.dialog.open(
                  GenericDialogModalComponent,
                  {
                    data: {
                      title: 'Session Expired',
                      description:
                        'It looks like your session expired. Please log out.',
                      buttonLabel: 'Sign in Again',
                      buttonIcon: '',
                    },
                  }
                );

                dialogRef.afterClosed().subscribe(() => {
                  localStorage.clear();
                  sessionStorage.clear();
                  this.router.navigate(['/login']);

                  const overlayElement =
                    this.overlayContainer.getContainerElement();
                  overlayElement
                    .querySelectorAll('.cdk-overlay-pane')
                    .forEach((el) => (el as HTMLElement).remove());
                  overlayElement
                    .querySelectorAll('.cdk-overlay-backdrop')
                    .forEach((el) => (el as HTMLElement).remove());
                });
                return throwError(err);
              })
            );
          } else {
            this.commonService.setMagicModeLoaderListener(false);

            const dialogRef = this.dialog.open(GenericDialogModalComponent, {
              data: {
                title: 'Session Expired',
                description:
                  'It looks like your session expired. Please log out.',
                buttonLabel: 'Sign in Again',
                buttonIcon: '',
              },
            });

            dialogRef.afterClosed().subscribe(() => {
              localStorage.clear();
              sessionStorage.clear();
              this.router.navigate(['/login']);

              const overlayElement =
                this.overlayContainer.getContainerElement();
              overlayElement
                .querySelectorAll('.cdk-overlay-pane')
                .forEach((el) => (el as HTMLElement).remove());
              overlayElement
                .querySelectorAll('.cdk-overlay-backdrop')
                .forEach((el) => (el as HTMLElement).remove());
            });

            return throwError(error);
          }
        } else if (error.status === UNAUTHORIZED) {
          console.log('Unauthorized error occurred:', error, req, next);
          this.commonService.setMagicModeLoaderListener(false);

          if(req?.body?.viewType == 0){
            const dialogRef = this.dialog.open(GenericDialogModalComponent, {
            data: {
              title: 'Forbidden',
              description: `Sorry you don't have access to this resource.`,
              buttonLabel: 'Sign in Again',
              buttonIcon: '',
            },
          });

          dialogRef.afterClosed().subscribe(() => {
            localStorage.clear();
            sessionStorage.clear();
            this.router.navigate(['/login']);

            const overlayElement =
              this.overlayContainer.getContainerElement();
            overlayElement
              .querySelectorAll('.cdk-overlay-pane')
              .forEach((el) => (el as HTMLElement).remove());
            overlayElement
              .querySelectorAll('.cdk-overlay-backdrop')
              .forEach((el) => (el as HTMLElement).remove());
          });
          }
          else{
            this.dialog.open(GenericDialogModalComponent, {
              data: {
                title: 'Forbidden',
                description: `Sorry you don't have access to this resource.`,
                buttonLabel: 'I understand',
                buttonIcon: '',
              },
            });
          }

          return throwError(error);
        } else if (error.status === 404 && req?.body?.viewType == 0) {
          console.log('404 error occurred:', error, req, next);

          this.commonService.setMagicModeLoaderListener(false);

          const dialogRef = this.dialog.open(GenericDialogModalComponent, {
            data: {
              title: 'Forbidden',
              description: `Sorry you don't have access to this resource.`,
              buttonLabel: 'Sign in Again',
              buttonIcon: '',
            },
          });

          dialogRef.afterClosed().subscribe(() => {
            localStorage.clear();
            sessionStorage.clear();
            this.router.navigate(['/login']);

            const overlayElement =
              this.overlayContainer.getContainerElement();
            overlayElement
              .querySelectorAll('.cdk-overlay-pane')
              .forEach((el) => (el as HTMLElement).remove());
            overlayElement
              .querySelectorAll('.cdk-overlay-backdrop')
              .forEach((el) => (el as HTMLElement).remove());
          });

          return throwError(error);
        }
        else {
          console.log('Error occurred:', error,req,next);
          // If the error is not a 401, just pass it along
          return throwError(error);
        }
      })
    );
  }
}
