import { MaterialModule } from './../material/material.module';
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { MainRoutingModule } from './main-routing.module';
import { NavbarComponent } from './navbar/navbar.component';
import { UiBuilderComponent } from './uiBuilder/ui-builder.component';
import { GridsterModule } from 'angular-gridster2';
import { CustomStyleDirectives } from 'src/app/shared/directives/custom-style.directive';
import { MainComponent } from './main/main.component';
import { AtomicComponentsModule } from 'src/app/shared/atomicComponents/atomic-components.module';

@NgModule({
  declarations: [
    NavbarComponent,
    UiBuilderComponent,
    CustomStyleDirectives,
    MainComponent,
  ],
  imports: [
    CommonModule,
    MainRoutingModule,
    GridsterModule,
    MaterialModule,
    AtomicComponentsModule,
  ],
})
export class MainModule {}
