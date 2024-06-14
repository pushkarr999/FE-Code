import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CustomStyleDirectives } from './custom-style.directive';
import { MainModule } from 'src/app/core/modules/main/main.module';
import { ToolTipRendererDirective } from './tooltip-renderer.directive';

@NgModule({
  declarations: [CustomStyleDirectives, ToolTipRendererDirective],
  imports: [CommonModule],
  exports: [CustomStyleDirectives, ToolTipRendererDirective],
})
export class DirectivesModule {}
