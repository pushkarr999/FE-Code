import { __decorate } from "tslib";
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FlowViewComponent } from './flowView/flow-view.component';
import { FlowViewRoutingModule } from './flow-view-routing.module';
let FlowViewModule = class FlowViewModule {
};
FlowViewModule = __decorate([
    NgModule({
        declarations: [FlowViewComponent],
        imports: [CommonModule, FlowViewRoutingModule],
    })
], FlowViewModule);
export { FlowViewModule };
//# sourceMappingURL=flow-view.module.js.map