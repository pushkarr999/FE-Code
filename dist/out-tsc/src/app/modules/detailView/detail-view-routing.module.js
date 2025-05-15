import { __decorate } from "tslib";
import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { DetailViewComponent } from './detailViewComponent/detail-view.component';
const routes = [
    {
        path: '',
        component: DetailViewComponent,
    },
];
let DetailViewRoutingModule = class DetailViewRoutingModule {
};
DetailViewRoutingModule = __decorate([
    NgModule({
        imports: [RouterModule.forChild(routes)],
        exports: [RouterModule],
    })
], DetailViewRoutingModule);
export { DetailViewRoutingModule };
//# sourceMappingURL=detail-view-routing.module.js.map