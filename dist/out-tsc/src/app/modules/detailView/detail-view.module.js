import { __decorate } from "tslib";
import { DetailViewRoutingModule } from './detail-view-routing.module';
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DetailViewComponent } from './detailViewComponent/detail-view.component';
import { MainModule } from 'src/app/core/modules/main/main.module';
import { AtomicComponentsModule } from 'src/app/shared/atomicComponents/atomic-components.module';
let DetailViewModule = class DetailViewModule {
};
DetailViewModule = __decorate([
    NgModule({
        declarations: [DetailViewComponent],
        imports: [
            CommonModule,
            DetailViewRoutingModule,
            AtomicComponentsModule,
            MainModule,
        ],
    })
], DetailViewModule);
export { DetailViewModule };
//# sourceMappingURL=detail-view.module.js.map