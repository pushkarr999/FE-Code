import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CustomStyleDirectives } from './custom-style.directive';
import { MainModule } from 'src/app/core/modules/main/main.module';
import { ToolTipRendererDirective } from './tooltip-renderer.directive';
import { DebounceClickDirective } from './debounceClick.directive';

@NgModule({
  declarations: [
    CustomStyleDirectives,
    ToolTipRendererDirective,
    DebounceClickDirective,
  ],
  imports: [CommonModule],
  exports: [
    CustomStyleDirectives,
    ToolTipRendererDirective,
    DebounceClickDirective,
  ],
})
export class DirectivesModule {}
