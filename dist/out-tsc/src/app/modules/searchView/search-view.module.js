import { __decorate } from "tslib";
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SearchViewComponent } from './searchViewComponent/search-view-component.component';
import { SearchViewRoutingModule } from './search-view-routing.module';
import { MainModule } from 'src/app/core/modules/main/main.module';
import { AtomicComponentsModule } from '../../shared/atomicComponents/atomic-components.module';
let SearchViewModule = class SearchViewModule {
};
SearchViewModule = __decorate([
    NgModule({
        declarations: [SearchViewComponent],
        imports: [
            CommonModule,
            AtomicComponentsModule,
            SearchViewRoutingModule,
            MainModule,
        ],
    })
], SearchViewModule);
export { SearchViewModule };
//# sourceMappingURL=search-view.module.js.map