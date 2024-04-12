import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ColorPickerComponent } from './colorPicker/color-picker.component';
import { LabelTextComponent } from './labelText/label-text.component';
import { CustomStyleDirectives } from '../directives/custom-style.directive';
import { MainModule } from 'src/app/core/modules/main/main.module';

@NgModule({
  declarations: [ColorPickerComponent, LabelTextComponent],
  imports: [CommonModule],
  exports: [ColorPickerComponent, LabelTextComponent],
})
export class AtomicComponentsModule {}
