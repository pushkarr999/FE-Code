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
import { ToolTipRendererDirective } from 'src/app/shared/directives/tooltip-renderer.directive';
import { DirectivesModule } from 'src/app/shared/directives/directives.module';
import { BrowserModule } from '@angular/platform-browser';
import { RouterModule } from '@angular/router';
import { MagicModule } from '../magic/magic.module';
// import { AuthModule } from '../auth/auth.module';
import { NavbarModule } from 'src/app/modules/navbar/navbar.module';
import { UiViewComponent } from './ui-view/ui-view.component';

@NgModule({
  declarations: [MainComponent],
  imports: [
    CommonModule,
    MainRoutingModule,
    GridsterModule,
    MaterialModule,
    DirectivesModule,
    AtomicComponentsModule,
    MagicModule,
    RouterModule,
    NavbarModule,
    // AuthModule,
  ],

  exports: [AtomicComponentsModule],
})
export class MainModule {}
