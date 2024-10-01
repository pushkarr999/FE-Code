import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { FlowViewComponent } from './flowView/flow-view.component';

const routes: Routes = [
  {
    path: '',
    component: FlowViewComponent,
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class FlowViewRoutingModule {}
