import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { MainComponent } from './main/main.component';

const routes: Routes = [
  {
    path: '',
    component: MainComponent,
    data: {
      breadcrumb: 'home'
    }
  },
  {
    path: 'dash',
    component: MainComponent,
    data: {
      breadcrumb: 'dash'
    }
  },
  {
    path: 'repo',
    component: MainComponent,
    data: {
      breadcrumb: 'home'
    }
  },
  {
    path: 'dev',
    component: MainComponent,
    data: {
      breadcrumb: 'dash'
    }
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class MainRoutingModule { }
