import { __decorate } from "tslib";
import { MaterialModule } from './../material/material.module';
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MainRoutingModule } from './main-routing.module';
import { GridsterModule } from 'angular-gridster2';
import { MainComponent } from './main/main.component';
import { AtomicComponentsModule } from 'src/app/shared/atomicComponents/atomic-components.module';
import { DirectivesModule } from 'src/app/shared/directives/directives.module';
import { RouterModule } from '@angular/router';
import { MagicModule } from '../magic/magic.module';
import { NavbarModule } from 'src/app/modules/navbar/navbar.module';
let MainModule = class MainModule {
};
MainModule = __decorate([
    NgModule({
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
], MainModule);
export { MainModule };
//# sourceMappingURL=main.module.js.map