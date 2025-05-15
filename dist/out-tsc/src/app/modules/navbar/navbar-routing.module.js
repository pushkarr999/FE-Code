import { __decorate } from "tslib";
import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { NavbarViewComponent } from './navbar-view/navbar-view.component';
const routes = [
    {
        path: '',
        component: NavbarViewComponent,
    },
];
let NavbarRoutingModule = class NavbarRoutingModule {
};
NavbarRoutingModule = __decorate([
    NgModule({
        imports: [RouterModule.forChild(routes)],
        exports: [RouterModule],
    })
], NavbarRoutingModule);
export { NavbarRoutingModule };
//# sourceMappingURL=navbar-routing.module.js.map