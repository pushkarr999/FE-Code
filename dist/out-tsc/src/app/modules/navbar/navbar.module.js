import { __decorate } from "tslib";
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NavbarRoutingModule } from './navbar-routing.module';
import { NavbarViewComponent } from './navbar-view/navbar-view.component';
import { NavbarComponent } from 'src/app/core/modules/main/navbar/navbar.component';
import { AtomicComponentsModule } from 'src/app/shared/atomicComponents/atomic-components.module';
let NavbarModule = class NavbarModule {
};
NavbarModule = __decorate([
    NgModule({
        declarations: [NavbarViewComponent, NavbarComponent],
        imports: [CommonModule, AtomicComponentsModule, NavbarRoutingModule],
        exports: [NavbarComponent],
    })
], NavbarModule);
export { NavbarModule };
//# sourceMappingURL=navbar.module.js.map