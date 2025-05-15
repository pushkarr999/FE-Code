import { __decorate } from "tslib";
import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { SearchViewComponent } from './searchViewComponent/search-view-component.component';
const routes = [
    {
        path: '',
        component: SearchViewComponent,
    },
];
let SearchViewRoutingModule = class SearchViewRoutingModule {
};
SearchViewRoutingModule = __decorate([
    NgModule({
        imports: [RouterModule.forChild(routes)],
        exports: [RouterModule],
    })
], SearchViewRoutingModule);
export { SearchViewRoutingModule };
//# sourceMappingURL=search-view-routing.module.js.map