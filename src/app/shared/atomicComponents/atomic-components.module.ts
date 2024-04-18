import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ColorPickerComponent } from './colorPicker/color-picker.component';
import { LabelTextComponent } from './labelText/label-text.component';
import { MainModule } from 'src/app/core/modules/main/main.module';
import { CustomStyleDirectives } from '../directives/custom-style.directive';
import { TextBoxComponent } from './textBox/text-box.component';
import { FormsModule } from '@angular/forms';
import { MatFormField, MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { BreadcrumbComponent } from './breadcrumb/breadcrumb.component';
import { MatIconModule } from '@angular/material/icon';
import { RouterModule } from '@angular/router';

@NgModule({
  declarations: [ColorPickerComponent, LabelTextComponent, CustomStyleDirectives, TextBoxComponent, BreadcrumbComponent],
  imports: [CommonModule, FormsModule, MatFormFieldModule, MatInputModule, MatIconModule, RouterModule],
  exports: [ColorPickerComponent, LabelTextComponent, CustomStyleDirectives, TextBoxComponent, BreadcrumbComponent],
})
export class AtomicComponentsModule {}
