import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SearchViewComponent } from './searchViewComponent/search-view-component.component';
import { SearchViewRoutingModule } from './search-view-routing.module';
import { MainModule } from 'src/app/core/modules/main/main.module';
import { AtomicComponentsModule } from '../../shared/atomicComponents/atomic-components.module';

@NgModule({
  declarations: [SearchViewComponent],
  imports: [
    CommonModule,
    AtomicComponentsModule,
    SearchViewRoutingModule,
    MainModule,
  ],
})
export class SearchViewModule {}
