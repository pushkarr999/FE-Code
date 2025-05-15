import { __decorate } from "tslib";
import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { MainComponent } from './main/main.component';
import { LoaderComponent } from 'src/app/shared/atomicComponents/loader/loader.component';
import { AuthGuard } from '../auth/auth-guard';
import { NoPageFoundComponent } from 'src/app/shared/atomicComponents/no-page-found/no-page-found.component';
const routes = [
    {
        path: '',
        // redirectTo:''
        component: MainComponent,
        children: [
            {
                canActivate: [AuthGuard],
                canDeactivate: [AuthGuard],
                path: 'list',
                loadChildren: () => import('../../../modules/listView/list-view.module').then((m) => m.ListViewModule),
            },
            {
                canActivate: [AuthGuard],
                canDeactivate: [AuthGuard],
                path: 'detail',
                loadChildren: () => import('../../../modules/detailView/detail-view.module').then((m) => m.DetailViewModule),
            },
            {
                canActivate: [AuthGuard],
                canDeactivate: [AuthGuard],
                path: 'graphical',
                loadChildren: () => import('../../../modules/graphicalView/graphical-view.module').then((m) => m.GraphicalViewModule),
            },
            {
                canActivate: [AuthGuard],
                canDeactivate: [AuthGuard],
                path: 'flow',
                loadChildren: () => import('../../../modules/flowView/flow-view.module').then((m) => m.FlowViewModule),
            },
            {
                canDeactivate: [AuthGuard],
                canActivate: [AuthGuard],
                path: 'search',
                loadChildren: () => import('../../../modules/searchView/search-view.module').then((m) => m.SearchViewModule),
            },
            {
                canActivate: [AuthGuard],
                canDeactivate: [AuthGuard],
                path: 'navbar',
                loadChildren: () => import('../../../modules/navbar/navbar.module').then((m) => m.NavbarModule),
                // component:NavbarComponent
            },
            {
                canDeactivate: [AuthGuard],
                path: 'loader',
                component: LoaderComponent,
            },
        ],
    },
    {
        path: 'main',
        component: MainComponent,
    },
    {
        path: 'noPageFound',
        component: NoPageFoundComponent,
        // component
    },
];
let MainRoutingModule = class MainRoutingModule {
};
MainRoutingModule = __decorate([
    NgModule({
        imports: [RouterModule.forChild(routes)],
        exports: [RouterModule],
    })
], MainRoutingModule);
export { MainRoutingModule };
//# sourceMappingURL=main-routing.module.js.map