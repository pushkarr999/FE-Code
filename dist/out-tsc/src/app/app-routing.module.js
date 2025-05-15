import { __decorate } from "tslib";
import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { AuthGuard } from './core/modules/auth/auth-guard';
const routes = [
    {
        path: '',
        canActivate: [AuthGuard],
        loadChildren: () => import('./core/modules/main/main.module').then((m) => m.MainModule),
    },
    {
        path: '',
        canActivate: [AuthGuard],
        loadChildren: () => import('./core/modules/auth/auth.module').then((m) => m.AuthModule),
    },
];
let AppRoutingModule = class AppRoutingModule {
};
AppRoutingModule = __decorate([
    NgModule({
        imports: [RouterModule.forRoot(routes), RouterModule],
        exports: [RouterModule],
    })
], AppRoutingModule);
export { AppRoutingModule };
//# sourceMappingURL=app-routing.module.js.map