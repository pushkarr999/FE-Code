import { __decorate } from "tslib";
import { Component, HostListener, Input, ViewChild, } from '@angular/core';
import { HOVER_DEBOUNCE_TIME_IN_MS } from 'src/app/utilities/constants/constants';
import { debounceTime } from 'rxjs';
import { applyAffectedv2, isNotPresent } from 'src/app/utilities/helpers';
let NavbarComponent = class NavbarComponent {
    constructor(commonService, router, activatedRoute) {
        this.commonService = commonService;
        this.router = router;
        this.activatedRoute = activatedRoute;
        this.isMagicModeEnabled = false;
        this.hideSideNav = false;
        this.sideNavHover = false;
        this.openTab = '';
        this.gridstackOptions = {
            staticGrid: false,
            animate: false,
            handle: '.drag',
            disableDrag: false,
            disableResize: true,
            cellHeight: 44,
            margin: 0,
            float: false,
            minRow: 10,
            acceptWidgets: true,
            draggable: {
                handle: '.drag',
                scroll: true,
            },
        };
        this.gridstackHeaderOptions = {
            staticGrid: true,
            animate: false,
            handle: '.drag',
            disableDrag: false,
            disableResize: true,
            cellHeight: 16,
            margin: 0,
            float: false,
            minRow: 10,
            acceptWidgets: true,
            draggable: {
                handle: '.drag',
                scroll: true,
            },
        };
        this.gridstackFooterOptions = {
            staticGrid: true,
            animate: false,
            handle: '.drag',
            disableDrag: false,
            disableResize: true,
            cellHeight: 16,
            margin: 0,
            float: false,
            minRow: 10,
            acceptWidgets: true,
            draggable: {
                handle: '.drag',
                scroll: true,
            },
        };
        this.policy = {};
        this.magicMode = false;
        this.applyAffecteeSubscription = this.commonService
            .getApplyAffectee()
            .subscribe((data) => {
            if (data && data.field && !this.isMagicModeEnabled) {
                console.log('THIS IS THE DATA', data, this.navBarPolicy, this.policy);
                applyAffectedv2(data, this.policy, this.commonService, true, true);
            }
        });
    }
    ngOnInit() {
        console.log('RESIZE NAVBARinit', this.navBarPolicy, this.policy);
        if (this.router.url.includes('magic=true') &&
            this.commonService.getMagicModeAccess() == true) {
            this.isMagicModeEnabled = true;
        }
        //set the current dbConfig on init
        const currentKey = this.activatedRoute.snapshot.paramMap.get('key');
        let policyBody = this.policy['body'];
        let objectKeys = Object.keys(policyBody);
        objectKeys.forEach((key) => {
            if (policyBody[key].key == currentKey) {
                this.commonService.setDbConfig(policyBody[key].dbConfig);
                this.commonService.setNavigationKey(currentKey);
            }
        });
        this.activatedRouteSubscription = this.activatedRoute.queryParams.subscribe((params) => {
            let magicModeAccess = this.commonService.getMagicModeAccess();
            console.log('$magicModeacces ', params, magicModeAccess);
            if (params['magic'] != undefined &&
                params['magic'] == 'true' &&
                magicModeAccess == false) {
                this.magicMode = false;
            }
            if (params['magic'] == undefined) {
                this.magicMode = false;
                console.log('RESIZE NAVBAR', this.navBarPolicy, this.policy);
                let navPolicyBody = this.policy['body'];
                this.fixNavbarLayout(navPolicyBody);
            }
        });
        if (this.router.url.includes('magic=true') &&
            this.commonService.getMagicModeAccess() != false) {
            this.magicMode = true;
        }
        else {
            this.magicMode = false;
        }
        //this is to make link in nav active on load
        for (let link in this.policy['body']) {
            let element = this.policy['body'][link][1240];
            if (element != undefined) {
                element['stroke'] = false;
                if (element.cta !== undefined) {
                    const url = '/' +
                        element?.cta['click']?.detail?.view +
                        '/' +
                        element?.cta['click']?.detail?.url;
                    if (url == this.router.url) {
                        element['stroke'] = true;
                    }
                    if (element.hasOwnProperty('childs')) {
                        for (let child in element['childs']) {
                            if (element['childs'][child][1240]?.cta !== undefined) {
                                let cta = element['childs'][child]?.cta;
                                if (cta !== undefined) {
                                    const childUrl = '/' +
                                        cta['click']?.detail?.view +
                                        '/' +
                                        cta['click']?.detail?.url;
                                    if (childUrl == this.router.url) {
                                        element['childs'][child][1240]['stroke'] = true;
                                        element['stroke'] = true;
                                    }
                                }
                            }
                        }
                    }
                }
            }
        }
        //this handles navigation link strokes
        this.ctaSubscription = this.commonService
            .getCtaListener()
            .subscribe((element) => {
            if (element.cta && element?.cta['click']?.type === 1) {
                let currentNavKey = this.commonService.getNavigationKey();
                let newCollection = element.cta['click'].detail?.data?.params?.collection['_id'];
                //this is to set the active collection to widget if we switch from graphical view to detail view from widget kebab
                if (currentNavKey != newCollection) {
                    let policyBody = this.policy['body'];
                    let objectKeys = Object.keys(policyBody);
                    objectKeys.forEach((key) => {
                        if (policyBody[key]._id == newCollection) {
                            this.commonService.setDbConfig(policyBody[key].dbConfig);
                            this.commonService.setNavigationKey(newCollection);
                            policyBody[key]['1240'].stroke = true;
                        }
                    });
                }
                // if(element.key == 'widgetDetail'){
                //   let policyBody = this.policy['body'];
                //   let objectKeys = Object.keys(policyBody);
                //   objectKeys.forEach((key:string) => {
                //     if(policyBody[key].key == 'widgets'){
                //       this.commonService.setDbConfig(policyBody[key].dbConfig)
                //       this.commonService.setNavigationKey('widgets')
                //       policyBody[key]['1240'].stroke = true;
                //     }
                //   });
                // }
                const url = element?.cta['click']?.detail?.view;
                //  +
                // '/' +
                // element?.cta['click']?.detail?.url;
                const queryParams = element?.cta['click']?.detail?.data.params;
                // this.router
                //   .navigateByUrl('/loader', { skipLocationChange: true })
                //   .then(() => {
                //     this.router.navigate([url], { queryParams });
                //   });
                for (let link in this.policy['body']) {
                    let elementLink = this.policy['body'][link][1240];
                    if (elementLink) {
                        if (elementLink.key !== element.key) {
                            elementLink['stroke'] = false;
                        }
                        //if any of the accordion childs is selected
                        if (elementLink.hasOwnProperty('childs')) {
                            for (let child in elementLink['childs']) {
                                if (elementLink['childs'][child][1240].key === element.key) {
                                    elementLink['stroke'] = true;
                                }
                                else {
                                    elementLink['childs'][child]['stroke'] = false;
                                }
                            }
                        }
                    }
                }
            }
        });
        this.getMagicToggleSubscription = this.commonService
            .getMagicModeToggle()
            .subscribe((element) => {
            console.log('THESE ARE THE PARAMS', element);
            this.magicMode = element['magicMode'];
            setTimeout(() => {
                // this.setHeaderOptions();
                // this.setFooterOptions();
            }, 500);
        });
        this.getReCalculateNavbarSubscription = this.commonService
            .getReCalculateNavbar()
            .pipe(debounceTime(300))
            .subscribe((data) => {
            console.log('RESIZE NAVBAR', this.navBarPolicy, this.policy);
            let navPolicyBody = this.policy['body'];
            this.fixNavbarLayout(navPolicyBody);
        });
    }
    serialize(obj) {
        return Object.keys(obj)
            .map((key) => `${encodeURIComponent(key)}=${encodeURIComponent(obj[key])}`)
            .join('&');
    }
    ngOnDestroy() {
        if (this.activatedRouteSubscription)
            this.activatedRouteSubscription.unsubscribe();
        if (this.ctaSubscription)
            this.ctaSubscription.unsubscribe();
        if (this.getMagicToggleSubscription)
            this.getMagicToggleSubscription.unsubscribe();
        if (this.getReCalculateNavbarSubscription)
            this.getReCalculateNavbarSubscription.unsubscribe();
    }
    onResize(event) {
        clearTimeout(this.resizeTimeout);
        this.resizeTimeout = setTimeout(() => {
            // this.setHeaderOptions();
            // this.setFooterOptions();
        }, 500);
    }
    toggleHoverState(value) {
        /**
         * This function is used to track the hover state of any link
         */
        clearTimeout(this.hoverTimeout);
        this.hoverTimeout = setTimeout(() => {
            this.sideNavHover = value;
        }, HOVER_DEBOUNCE_TIME_IN_MS);
    }
    fixNavbarLayout(policy) {
        let keys = Object.keys(policy);
        // console.log('sorr', policy, keys.length);
        // for (const key of keys) {
        //   if (
        //     policy[key]['1240']?.layout &&
        //     policy[key]['1240'].layout.y !== undefined
        //   ) {
        //     console.log('sorr', policy[key]['1240'].layout.y, policy[key].name);
        //   }
        // }
        let sortedKeys = Object.keys(policy).sort((a, b) => {
            const valueA = (policy[a]['1240']?.oldLayout?.y || policy[a]['1240']?.layout?.y) ??
                Infinity; // Use Infinity if undefined
            const valueB = (policy[b]['1240']?.oldLayout?.y || policy[b]['1240']?.layout?.y) ??
                Infinity; // Use Infinity if undefined
            return valueA - valueB;
        });
        // for (const elementKey of sortedKeys)
        //   console.log('finalsorted Policy before', policy[elementKey]['1240']?.layout?.y, policy[elementKey]?.name);
        let totalY = 0;
        for (const elementKey of sortedKeys) {
            const element = policy[elementKey]['1240']; // Access the layout for the specific screen size
            if (element && isNotPresent(element?.oldLayout)) {
                element.oldLayout = structuredClone(element?.layout);
            }
            // console.log('finalsorted', element.layout.y, element.name);
            if (element?.layout &&
                element.layout?.y !== undefined &&
                element.layout?.rows !== undefined &&
                (element?.visible?.isVisible !== false ||
                    element['1240']?.isVisible !== false)) {
                element.layout.y = totalY;
                totalY += element?.layout.rows;
            }
        }
        // for (const elementKey of sortedKeys)
        //   if(policy[elementKey]['1240']?.layout?.visible?.isVisible == true)
        // console.log('finalsorted Policy after', policy[elementKey]['1240']?.layout?.y, policy[elementKey]?.name);
    }
};
__decorate([
    ViewChild('header')
], NavbarComponent.prototype, "header", void 0);
__decorate([
    ViewChild('footer')
], NavbarComponent.prototype, "footer", void 0);
__decorate([
    Input()
], NavbarComponent.prototype, "navBarPolicy", void 0);
__decorate([
    Input()
], NavbarComponent.prototype, "viewMap", void 0);
__decorate([
    Input()
], NavbarComponent.prototype, "viewMapId", void 0);
__decorate([
    Input()
], NavbarComponent.prototype, "policy", void 0);
__decorate([
    Input()
], NavbarComponent.prototype, "magicMode", void 0);
__decorate([
    HostListener('window:resize', ['$event'])
], NavbarComponent.prototype, "onResize", null);
NavbarComponent = __decorate([
    Component({
        selector: 'app-navbar',
        templateUrl: './navbar.component.html',
        styleUrls: ['./navbar.component.scss'],
    })
], NavbarComponent);
export { NavbarComponent };
//# sourceMappingURL=navbar.component.js.map