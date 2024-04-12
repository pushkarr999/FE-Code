import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ColorPickerComponent } from './colorPicker/color-picker.component';
import { MaterialModule } from 'src/app/core/modules/material/material.module';
import { FormsModule } from '@angular/forms';
@NgModule({
  declarations: [ColorPickerComponent],
  imports: [CommonModule, MaterialModule, FormsModule],
  exports: [ColorPickerComponent],
})
export class AtomicComponentsModule {}
