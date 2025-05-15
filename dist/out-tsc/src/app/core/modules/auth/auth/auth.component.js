import { __decorate } from "tslib";
import { Component } from '@angular/core';
import { NavigationEnd, } from '@angular/router';
let AuthComponent = class AuthComponent {
    constructor(commonService, router) {
        this.commonService = commonService;
        this.router = router;
        this.enableBack = false;
        this.currentUrl = this.router.url;
        router.events.subscribe((event) => {
            if (event instanceof NavigationEnd) {
                this.previousUrl = this.currentUrl;
                this.currentUrl = event.url;
            }
        });
    }
    ngOnInit() {
        this.commonService.setDbConfigDetails({
            btnColor: 'red',
        });
        // used to handle reload
        this.enableBack =
            this.router.url.includes('forgotPassword') ||
                this.router.url.includes('signInWithLink') ||
                this.router.url.includes('verify');
        // used to handle navigation
        this.router.events.subscribe((value) => {
            if (value instanceof NavigationEnd) {
                this.enableBack =
                    this.router.url.includes('forgotPassword') ||
                        this.router.url.includes('signInWithLink') ||
                        this.router.url.includes('verify');
            }
        });
    }
    goBack() {
        if (this.router.url.includes('forgotPassword') == true ||
            this.router.url.includes('signInWithLink') == true) {
            this.router.navigate(['/login']);
        }
        else if (this.router.url.includes('verify') == true) {
            this.router.navigate([this.previousUrl]);
        }
    }
};
AuthComponent = __decorate([
    Component({
        selector: 'app-auth',
        templateUrl: './auth.component.html',
        styleUrls: ['./auth.component.scss'],
    })
], AuthComponent);
export { AuthComponent };
//# sourceMappingURL=auth.component.js.map