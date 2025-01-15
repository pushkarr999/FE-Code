import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FlowViewComponent } from './flowView/flow-view.component';
import { FlowViewRoutingModule } from './flow-view-routing.module';

@NgModule({
  declarations: [FlowViewComponent],
  imports: [CommonModule, FlowViewRoutingModule],
})
export class FlowViewModule {}
