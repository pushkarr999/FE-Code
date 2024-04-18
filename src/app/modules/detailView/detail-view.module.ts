import { DetailViewRoutingModule } from './detail-view-routing.module';
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DetailViewComponent } from './detailViewComponent/detail-view.component';
import { MainModule } from 'src/app/core/modules/main/main.module';



@NgModule({
  declarations: [
    DetailViewComponent,
  ],
  imports: [
    CommonModule,
    DetailViewRoutingModule,
    MainModule
  ]
})
export class DetailViewModule { }
