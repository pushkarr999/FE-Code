import { __decorate } from "tslib";
import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { ListViewComponent } from './listViewComponent/list-view-component.component';
const routes = [
    {
        path: '',
        component: ListViewComponent,
    },
];
let ListViewRoutingModule = class ListViewRoutingModule {
};
ListViewRoutingModule = __decorate([
    NgModule({
        imports: [RouterModule.forChild(routes)],
        exports: [RouterModule],
    })
], ListViewRoutingModule);
export { ListViewRoutingModule };
//# sourceMappingURL=list-view-routing.module.js.map