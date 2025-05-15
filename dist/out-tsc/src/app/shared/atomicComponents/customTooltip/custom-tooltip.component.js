import { __decorate } from "tslib";
import { Component, Input } from '@angular/core';
let CustomTooltipComponent = class CustomTooltipComponent {
    constructor() { }
    ngOnInit() {
        if (this.text?.length > 60) {
            // this.text = this.text.slice(0, 60) + '...';
        }
        if (this.title?.length > 60) {
            this.title = this.title.slice(0, 60) + '...';
        }
        if (this.description?.length > 160) {
            this.description = this.description.slice(0, 160) + '...';
        }
        // setTimeout(() => {
        // }, 2000);
    }
    closeTooltip() {
        if (this.overLayRef) {
            this.overLayRef.detach();
        }
    }
};
__decorate([
    Input()
], CustomTooltipComponent.prototype, "text", void 0);
__decorate([
    Input()
], CustomTooltipComponent.prototype, "title", void 0);
__decorate([
    Input()
], CustomTooltipComponent.prototype, "isLeft", void 0);
__decorate([
    Input()
], CustomTooltipComponent.prototype, "description", void 0);
__decorate([
    Input()
], CustomTooltipComponent.prototype, "overLayRef", void 0);
CustomTooltipComponent = __decorate([
    Component({
        selector: 'app-custom-tooltip',
        templateUrl: './custom-tooltip.component.html',
        styleUrls: ['./custom-tooltip.component.scss'],
    })
], CustomTooltipComponent);
export { CustomTooltipComponent };
//# sourceMappingURL=custom-tooltip.component.js.map