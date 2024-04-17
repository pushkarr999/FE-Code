import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ColorPickerComponent } from './colorPicker/color-picker.component';
import { MaterialModule } from 'src/app/core/modules/material/material.module';
import { FormsModule } from '@angular/forms';
import { ColorPickerModule } from 'ngx-color-picker';
import { CheckboxComponent } from './checkbox/checkbox.component';
import { ToggleComponent } from './toggle/toggle.component';

@NgModule({
  declarations: [ColorPickerComponent, CheckboxComponent, ToggleComponent],
  imports: [CommonModule, MaterialModule, FormsModule, ColorPickerModule],
  exports: [ColorPickerComponent, CheckboxComponent, ToggleComponent],
})
export class AtomicComponentsModule {}
