import { __decorate } from "tslib";
import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { GraphicalViewComponent } from './graphical-view-component/graphical-view.component';
const routes = [
    {
        path: '',
        component: GraphicalViewComponent,
    },
];
let GraphicalViewRoutingModule = class GraphicalViewRoutingModule {
};
GraphicalViewRoutingModule = __decorate([
    NgModule({
        imports: [RouterModule.forChild(routes)],
        exports: [RouterModule],
    })
], GraphicalViewRoutingModule);
export { GraphicalViewRoutingModule };
//# sourceMappingURL=graphical-view-routing.module.js.map