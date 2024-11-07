import { NgModule } from '@angular/core';
import { RouterModule, Routes, RouteReuseStrategy } from '@angular/router';
import { MainComponent } from './main/main.component';
import { LoaderComponent } from 'src/app/shared/atomicComponents/loader/loader.component';
import { AuthGuard } from '../auth/auth-guard';
import { NoPageFoundComponent } from 'src/app/shared/atomicComponents/no-page-found/no-page-found.component';

const routes: Routes = [
  {
    path: '',
    // redirectTo:''
    component: MainComponent,
    children: [
      {
        canActivate: [AuthGuard],
        path: 'list',
        loadChildren: () =>
          import('../../../modules/listView/list-view.module').then(
            (m) => m.ListViewModule,
          ),
      },
      {
        canActivate: [AuthGuard],
        path: 'detail',
        loadChildren: () =>
          import('../../../modules/detailView/detail-view.module').then(
            (m) => m.DetailViewModule,
          ),
      },
      {
        canActivate: [AuthGuard],
        path: 'graphical',
        loadChildren: () =>
          import('../../../modules/graphicalView/graphical-view.module').then(
            (m) => m.GraphicalViewModule,
          ),
      },
      {
        canActivate: [AuthGuard],
        path: 'flow',
        loadChildren: () =>
          import('../../../modules/flowView/flow-view.module').then(
            (m) => m.FlowViewModule,
          ),
      },
      {
        canActivate: [AuthGuard],
        path: 'search',
        loadChildren: () =>
          import('../../../modules/searchView/search-view.module').then(
            (m) => m.SearchViewModule,
          ),
      },
      {
        canActivate: [AuthGuard],
        path: 'navbar',
        loadChildren: () =>
          import('../../../modules/navbar/navbar.module').then(
            (m) => m.NavbarModule,
          ),
        // component:NavbarComponent
      },

      {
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

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class MainRoutingModule {}
