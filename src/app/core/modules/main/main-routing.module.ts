import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { MainComponent } from './main/main.component';
import { LoaderComponent } from 'src/app/shared/atomicComponents/loader/loader.component';
import { AuthGuard } from '../auth/auth-guard';
import { NavbarComponent } from './navbar/navbar.component';

const routes: Routes = [
  {
    path: '',
    component: MainComponent,
    children: [
      {
        canActivate: [AuthGuard],
        path: 'list',
        loadChildren: () =>
          import('../../../modules/listView/list-view.module').then(
            (m) => m.ListViewModule
          ),
      },
      {
        canActivate: [AuthGuard],
        path: 'detail',
        loadChildren: () =>
          import('../../../modules/detailView/detail-view.module').then(
            (m) => m.DetailViewModule
          ),
      },
      {
        canActivate: [AuthGuard],
        path: 'navbar',
        loadChildren: () =>
          import('../../../modules/navbar/navbar.module').then(
            (m) => m.NavbarModule
          ),
        // component:NavbarComponent
      },
      {
        path: 'loader',
        component: LoaderComponent,
      },
    ],
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class MainRoutingModule {}
