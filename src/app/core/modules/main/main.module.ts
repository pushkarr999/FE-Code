import { MaterialModule } from './../material/material.module';
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { MainRoutingModule } from './main-routing.module';
import { NavbarComponent } from './navbar/navbar.component';
import { UiBuilderComponent } from './uiBuilder/ui-builder.component';
import { GridsterModule } from 'angular-gridster2';
import { MainComponent } from './main/main.component';
import { AtomicComponentsModule } from 'src/app/shared/atomicComponents/atomic-components.module';
import { ToolTipRendererDirective } from 'src/app/shared/directives/tooltip-renderer.directive';
import { DirectivesModule } from 'src/app/shared/directives/directives.module';

@NgModule({
  declarations: [
    NavbarComponent,
    UiBuilderComponent,
   
    ToolTipRendererDirective,
    MainComponent,
  ],
  imports: [
    CommonModule,
    MainRoutingModule,
    GridsterModule,
    MaterialModule,
    DirectivesModule,
    AtomicComponentsModule,
  ],
  exports: [
    UiBuilderComponent
  ]
})

export class MainModule {}
