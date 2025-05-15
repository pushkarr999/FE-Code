import { __decorate } from "tslib";
import { Component } from '@angular/core';
let SearchViewComponent = class SearchViewComponent {
    constructor(commonService, backendService, snackBar, activatedRoute, route) {
        this.commonService = commonService;
        this.backendService = backendService;
        this.snackBar = snackBar;
        this.activatedRoute = activatedRoute;
        this.route = route;
        this.isMagicModeEnabled = false;
        this.viewMapId = '';
    }
    ngOnInit() {
        // this.collection = this.route;
        if (this.route.url.includes('magic=true') &&
            this.commonService.getMagicModeAccess() == true) {
            this.isMagicModeEnabled = true;
        }
        else {
            this.isMagicModeEnabled = false;
        }
        this.magicModeToggleSubscription = this.commonService
            .getMagicModeToggle()
            .subscribe((element) => {
            if (typeof element['isMagicEnabled'] == 'boolean')
                this.isMagicModeEnabled = element['isMagicEnabled'];
        });
    }
    ngOnDestroy() {
        this.commonService.setSelectedElementKey({
            key: '',
            grid: '',
            gridKey: '',
        });
        if (this.magicModeToggleSubscription)
            this.magicModeToggleSubscription.unsubscribe();
    }
};
SearchViewComponent = __decorate([
    Component({
        selector: 'app-search-view-component',
        templateUrl: './search-view-component.component.html',
        styleUrls: ['./search-view-component.component.scss'],
    })
], SearchViewComponent);
export { SearchViewComponent };
//# sourceMappingURL=search-view-component.component.js.map