import { __decorate } from "tslib";
import { NavigationEnd } from '@angular/router';
import { Component } from '@angular/core';
import { CONFIG } from './utilities/constants/constants';
let AppComponent = class AppComponent {
    // subscription: Subscription;
    constructor(iconRegistryService, commonService, router, titleService) {
        this.iconRegistryService = iconRegistryService;
        this.commonService = commonService;
        this.router = router;
        this.titleService = titleService;
        this.title = 'EazyIoT';
        this.magicModeEnabled = false;
        this.uatworkflowClarity = `(function(c,l,a,r,i,t,y){
        c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
        t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
        y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
    })(window, document, "clarity", "script", "pjx22yeuhy");`;
        this.uatRunwalClarity = `(function(c,l,a,r,i,t,y){
        c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
        t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
        y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
    })(window, document, "clarity", "script", "pjy3ty95cr");`;
        if (window.origin.includes('admin.eazyiot.in'))
            this.titleService.setTitle('Admin - EazyIoT (Beta)');
        // localStorage.setItem('breadcrumb', '');
        // this.subscription =router.events.subscribe((event)=>{
        //   if(event instanceof NavigationStart){
        //     const str = localStorage.getItem('lastElement');
        //     if(str != null){
        //     }
        //   }
        // })
        const getHeadElement = document.getElementsByTagName('head');
        if (getHeadElement && getHeadElement.length === 1) {
            const headElement = getHeadElement[0];
            const scriptTag = document.createElement('script');
            scriptTag.setAttribute('type', 'text/javascript');
            if (window.origin.includes('uatrunwal')) {
                scriptTag.textContent = this.uatRunwalClarity;
            }
            else if (window.origin.includes('uatworkflow')) {
                scriptTag.textContent = this.uatworkflowClarity;
            }
            headElement.appendChild(scriptTag);
        }
        if (window.origin.includes('uatrunwal')) {
            CONFIG.SOCKET_URL = 'https://uatrunwal.eazyiot.in/';
        }
    }
    ngOnDestroy() {
        if (this.magicToggleSubscription)
            this.magicToggleSubscription.unsubscribe();
    }
    ngOnInit() {
        this.iconRegistryService.registerIconsFromSVG();
        if (this.router.url.includes('magic=true') &&
            this.commonService.getMagicModeAccess() == true) {
            this.magicModeEnabled = true;
        }
        this.magicToggleSubscription = this.commonService
            .getMagicModeToggle()
            .subscribe((element) => {
            if (typeof element['isMagicEnabled'] == 'boolean')
                this.magicModeEnabled = element['isMagicEnabled'];
        });
        this.router.events.subscribe((event) => {
            if (event instanceof NavigationEnd) {
                const currentUrl = event.urlAfterRedirects;
                this.commonService.currentUrl = currentUrl;
            }
        });
    }
};
AppComponent = __decorate([
    Component({
        selector: 'app-root',
        templateUrl: './app.component.html',
        styleUrls: ['./app.component.scss'],
    })
], AppComponent);
export { AppComponent };
//# sourceMappingURL=app.component.js.map