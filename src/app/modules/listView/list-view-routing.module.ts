import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ListViewComponent } from './listViewComponent/list-view-component.component';

const routes: Routes = [
    {
        path: '',
        component: ListViewComponent
    },
];

@NgModule({
    imports: [RouterModule.forChild(routes)],
    exports: [RouterModule]
})
export class ListViewRoutingModule { }
