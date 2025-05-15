import { __decorate } from "tslib";
import { Component, EventEmitter, Input, Output } from '@angular/core';
let OrgCardsComponent = class OrgCardsComponent {
    constructor() {
        this.elementList = [];
        this.emitClick = new EventEmitter();
        this.iconBackgroundColorList = [
            '#FDE5E5',
            '#EAE5FD',
            '#E5FCFD',
            '#F3FDE5',
        ];
    }
    ngOnInit() {
        this.elementList.forEach((item) => {
            const index = Math.floor(Math.random() * 4);
            item.bgColor = this.iconBackgroundColorList[index] || 'red';
        });
    }
    clickCard(org) {
        this.emitClick.emit(org);
    }
};
__decorate([
    Input()
], OrgCardsComponent.prototype, "elementList", void 0);
__decorate([
    Output()
], OrgCardsComponent.prototype, "emitClick", void 0);
OrgCardsComponent = __decorate([
    Component({
        selector: 'app-org-cards',
        templateUrl: './org-cards.component.html',
        styleUrls: ['./org-cards.component.scss'],
    })
], OrgCardsComponent);
export { OrgCardsComponent };
//# sourceMappingURL=org-cards.component.js.map