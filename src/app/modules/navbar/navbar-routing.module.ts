import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { NavbarComponent } from 'src/app/core/modules/main/navbar/navbar.component';
import { NavbarViewComponent } from './navbar-view/navbar-view.component';

const routes: Routes = [
    {
        path: '',
        component: NavbarViewComponent
    },
];

@NgModule({
    imports: [RouterModule.forChild(routes)],
    exports: [RouterModule]
})
export class NavbarRoutingModule{}
