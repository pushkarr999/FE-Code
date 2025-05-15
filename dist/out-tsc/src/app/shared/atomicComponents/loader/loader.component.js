import { __decorate } from "tslib";
import { Component, Input } from '@angular/core';
let LoaderComponent = class LoaderComponent {
    constructor() {
        this.type = 'user';
        this.navbarBodyLoader = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11];
        this.navbarBodyColumns = [0, 1, 2];
        this.searchViewBody = [0, 1, 2, 3, 4, 5, 6];
    }
};
__decorate([
    Input()
], LoaderComponent.prototype, "type", void 0);
LoaderComponent = __decorate([
    Component({
        selector: 'app-loader',
        templateUrl: './loader.component.html',
        styleUrls: ['./loader.component.scss'],
    })
], LoaderComponent);
export { LoaderComponent };
//# sourceMappingURL=loader.component.js.map