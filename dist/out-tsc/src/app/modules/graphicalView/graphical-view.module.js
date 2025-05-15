import { __decorate } from "tslib";
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { GraphicalViewRoutingModule } from './graphical-view-routing.module';
import { GraphicalViewComponent } from './graphical-view-component/graphical-view.component';
import { AtomicComponentsModule } from 'src/app/shared/atomicComponents/atomic-components.module';
import { MaterialModule } from 'src/app/core/modules/material/material.module';
let GraphicalViewModule = class GraphicalViewModule {
};
GraphicalViewModule = __decorate([
    NgModule({
        declarations: [GraphicalViewComponent],
        imports: [
            CommonModule,
            AtomicComponentsModule,
            MaterialModule,
            GraphicalViewRoutingModule,
        ],
    })
], GraphicalViewModule);
export { GraphicalViewModule };
//# sourceMappingURL=graphical-view.module.js.map