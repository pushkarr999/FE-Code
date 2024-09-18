import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ListViewComponent } from './listViewComponent/list-view-component.component';
import { ListViewRoutingModule } from './list-view-routing.module';
import { BreadcrumbComponent } from 'src/app/shared/atomicComponents/breadcrumb/breadcrumb.component';
import { AtomicComponentsModule } from 'src/app/shared/atomicComponents/atomic-components.module';
import { MainModule } from 'src/app/core/modules/main/main.module';
import { MatIconModule } from '@angular/material/icon';

@NgModule({
  declarations: [ListViewComponent],
  imports: [
    CommonModule,
    ListViewRoutingModule,
    AtomicComponentsModule,
    MainModule,
    MatIconModule,
  ],
})
export class ListViewModule {}
