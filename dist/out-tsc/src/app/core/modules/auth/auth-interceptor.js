import { __decorate } from "tslib";
import { Injectable } from '@angular/core';
import { HttpHeaders, } from '@angular/common/http';
import { throwError, of } from 'rxjs';
import { catchError, switchMap } from 'rxjs/operators';
import { UNAUTHORIZED } from 'src/app/utilities/constants/statusCode';
// import { AuthService } from './auth.service'; // Make sure you have a service to handle authentication logic
let AuthInterceptorService = class AuthInterceptorService {
    constructor(authService, overlayContainer, commonService, router) {
        this.authService = authService;
        this.overlayContainer = overlayContainer;
        this.commonService = commonService;
        this.router = router;
    }
    intercept(req, next) {
        let shouldProceed = this.commonService.checkUserSession();
        if (!shouldProceed && req.url.includes('/api/')) {
            console.log('$api failed ', req);
            this.commonService.setInvalidSessionSubscription(false);
            return of();
        }
        return next.handle(req).pipe(catchError((error) => {
            if (error.status === UNAUTHORIZED) {
                // Call the refresh token API
                // const refreshToken = localStorage.getItem('refreshToken') as string;
                const tokens = this.commonService.getToken();
                const refreshToken = tokens.refreshToken;
                const orgId = this.commonService.getUserCredentials().orgId;
                const tokenData = {
                    token: refreshToken,
                    type: 'refreshToken',
                    orgs_id: orgId,
                };
                if (refreshToken != undefined) {
                    return this.authService.getAccessTokenFromRefresh(tokenData).pipe(switchMap((newToken) => {
                        // Clone the original request and add the new token
                        const accessToken = newToken.headers.get('access-token');
                        let headers = new HttpHeaders();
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
                    }), catchError((err) => {
                        // If refreshing the token fails, handle the error (e.g., redirect to login)
                        // this.authService.logout();
                        // if (err.status === UNAUTHORIZED) {
                        // this.snackbar.openFromComponent(ToasterComponent,showAPIStatus([],'Access Revoked'))
                        localStorage.clear();
                        sessionStorage.clear();
                        this.router.navigate(['/login']);
                        const overlayElement = this.overlayContainer.getContainerElement();
                        // Close and remove all overlay elements
                        overlayElement
                            .querySelectorAll('.cdk-overlay-pane')
                            .forEach((overlay) => {
                            overlay.remove();
                        });
                        // Remove the backdrop manually (if any)
                        overlayElement
                            .querySelectorAll('.cdk-overlay-backdrop')
                            .forEach((backdrop) => {
                            backdrop.remove();
                        });
                        // }
                        return throwError(err);
                    }));
                }
                else {
                    // If the error is not a 401, just pass it along
                    return throwError(error);
                }
            }
            else {
                // If the error is not a 401, just pass it along
                return throwError(error);
            }
        }));
    }
};
AuthInterceptorService = __decorate([
    Injectable()
], AuthInterceptorService);
export { AuthInterceptorService };
//# sourceMappingURL=auth-interceptor.js.map