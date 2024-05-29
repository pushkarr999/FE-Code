import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { MainComponent } from './main/main.component';
import { LoaderComponent } from 'src/app/shared/atomicComponents/loader/loader.component';

const routes: Routes = [
  {
    path: '',
    component: MainComponent,
    children: [
      {
        path: "",
        redirectTo: "list/devices",
        pathMatch: "full"
      },
      {
        path: 'list/:moduleName',
        loadChildren: () =>
          import('../../../modules/listView/list-view.module').then(
            (m) => m.ListViewModule
          ),
      },
      {
        path: 'detail/:moduleName',
        loadChildren: () =>
          import('../../../modules/detailView/detail-view.module').then(
            (m) => m.DetailViewModule
          ),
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
