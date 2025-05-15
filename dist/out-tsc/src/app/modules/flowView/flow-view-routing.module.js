import { __decorate } from "tslib";
import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { FlowViewComponent } from './flowView/flow-view.component';
const routes = [
    {
        path: '',
        component: FlowViewComponent,
    },
];
let FlowViewRoutingModule = class FlowViewRoutingModule {
};
FlowViewRoutingModule = __decorate([
    NgModule({
        imports: [RouterModule.forChild(routes)],
        exports: [RouterModule],
    })
], FlowViewRoutingModule);
export { FlowViewRoutingModule };
//# sourceMappingURL=flow-view-routing.module.js.map