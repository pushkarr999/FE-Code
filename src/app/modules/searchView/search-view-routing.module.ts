import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { SearchViewComponent } from './searchViewComponent/search-view-component.component';

const routes: Routes = [
  {
    path: '',
    component: SearchViewComponent,
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class SearchViewRoutingModule {}
