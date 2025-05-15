import { __decorate } from "tslib";
import { Component, Input, ViewChild } from '@angular/core';
let MagicCardsComponent = class MagicCardsComponent {
    onDragStart(event, item) {
        // console.log('cardContainer ', this.cardContainer);
        this.cardContainer.nativeElement.classList.add('dragging');
        if (item['action'] == undefined)
            item['action'] = 'create';
        // item['gridKey'] = this.gridKey;
        event?.dataTransfer.setData('application/json', JSON.stringify(item));
        event.dataTransfer.dropEffect = 'move';
        // console.log('drag started', item, event);
    }
    onDragEnd() {
        this.cardContainer.nativeElement.classList.remove('dragging');
    }
};
__decorate([
    Input()
], MagicCardsComponent.prototype, "element", void 0);
__decorate([
    ViewChild('cardContainer')
], MagicCardsComponent.prototype, "cardContainer", void 0);
MagicCardsComponent = __decorate([
    Component({
        selector: 'app-magic-cards',
        templateUrl: './magic-cards.component.html',
        styleUrls: ['./magic-cards.component.scss'],
    })
], MagicCardsComponent);
export { MagicCardsComponent };
//# sourceMappingURL=magic-cards.component.js.map