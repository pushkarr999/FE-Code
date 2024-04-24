import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ListViewComponent } from './listViewComponent/list-view-component.component';
import { ListViewRoutingModule } from './list-view-routing.module';
import { MainModule } from 'src/app/core/modules/main/main.module';



@NgModule({
  declarations: [
    ListViewComponent
  ],
  imports: [
    CommonModule,
    ListViewRoutingModule,
    MainModule
  ]
})
export class ListViewModule { }
