import { __decorate } from "tslib";
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ListViewComponent } from './listViewComponent/list-view-component.component';
import { ListViewRoutingModule } from './list-view-routing.module';
import { AtomicComponentsModule } from 'src/app/shared/atomicComponents/atomic-components.module';
import { MainModule } from 'src/app/core/modules/main/main.module';
import { MatIconModule } from '@angular/material/icon';
let ListViewModule = class ListViewModule {
};
ListViewModule = __decorate([
    NgModule({
        declarations: [ListViewComponent],
        imports: [
            CommonModule,
            ListViewRoutingModule,
            AtomicComponentsModule,
            MainModule,
            MatIconModule,
        ],
    })
], ListViewModule);
export { ListViewModule };
//# sourceMappingURL=list-view.module.js.map