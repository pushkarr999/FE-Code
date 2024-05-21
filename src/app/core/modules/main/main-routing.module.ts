import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { MainComponent } from './main/main.component';

const routes: Routes = [
  {
    path: '',
    component: MainComponent,
    children: [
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
    ],
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class MainRoutingModule {}
