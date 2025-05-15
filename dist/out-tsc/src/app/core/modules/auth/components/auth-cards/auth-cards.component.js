import { __decorate } from "tslib";
import { Component, EventEmitter, Input, Output } from '@angular/core';
let AuthCardsComponent = class AuthCardsComponent {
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
], AuthCardsComponent.prototype, "elementList", void 0);
__decorate([
    Output()
], AuthCardsComponent.prototype, "emitClick", void 0);
AuthCardsComponent = __decorate([
    Component({
        selector: 'app-auth-cards',
        templateUrl: './auth-cards.component.html',
        styleUrls: ['./auth-cards.component.scss'],
    })
], AuthCardsComponent);
export { AuthCardsComponent };
//# sourceMappingURL=auth-cards.component.js.map