import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { GraphicalViewRoutingModule } from './graphical-view-routing.module';
import { GraphicalViewComponent } from './graphical-view-component/graphical-view.component';

import { AtomicComponentsModule } from 'src/app/shared/atomicComponents/atomic-components.module';
import { MaterialModule } from 'src/app/core/modules/material/material.module';
@NgModule({
  declarations: [GraphicalViewComponent],
  imports: [
    CommonModule,
    AtomicComponentsModule,
    MaterialModule,
    GraphicalViewRoutingModule,
  ],
})
export class GraphicalViewModule {}
