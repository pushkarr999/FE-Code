import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { MainRoutingModule } from './main-routing.module';
import { NavbarComponent } from './navbar/navbar.component';
import { UiBuilderComponent } from './uiBuilder/ui-builder.component';


@NgModule({
  declarations: [
    NavbarComponent,
    UiBuilderComponent,
  ],
  imports: [
    CommonModule,
    MainRoutingModule
  ]
})
export class MainModule { }
