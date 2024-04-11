import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ColorPickerComponent } from './colorPicker/color-picker.component';

@NgModule({
  declarations: [ColorPickerComponent],
  imports: [CommonModule],
  exports: [ColorPickerComponent],
})
export class AtomicComponentsModule {}
