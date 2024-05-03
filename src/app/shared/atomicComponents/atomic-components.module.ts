import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ColorPickerComponent } from './colorPicker/color-picker.component';
import { LabelTextComponent } from './labelText/label-text.component';
import { MainModule } from 'src/app/core/modules/main/main.module';
import { CustomStyleDirectives } from '../directives/custom-style.directive';
import { TextBoxComponent } from './textBox/text-box.component';
import { MatFormField, MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { BreadcrumbComponent } from './breadcrumb/breadcrumb.component';
import { MatIconModule } from '@angular/material/icon';
import { RouterModule } from '@angular/router';

import { MaterialModule } from 'src/app/core/modules/material/material.module';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { DividerComponent } from './divider/divider.component';
import { DirectivesModule } from '../directives/directives.module';
import { ButtonComponent } from './button/button.component';
import { TableComponent } from './table/table.component';
import { GridsterModule } from 'angular-gridster2';

@NgModule({
  declarations: [
    ColorPickerComponent, 
    DividerComponent, 
    ButtonComponent,
    TableComponent,
    LabelTextComponent,
    TextBoxComponent,
    BreadcrumbComponent
  ],
  imports: [
    CommonModule,
    MaterialModule,
    ReactiveFormsModule,
    DirectivesModule,
    GridsterModule,
    FormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatIconModule,
    RouterModule
  ],
  exports: [
    ColorPickerComponent, 
    DividerComponent,
    ButtonComponent,
    TableComponent,
    LabelTextComponent,
    CustomStyleDirectives,
    TextBoxComponent,
    BreadcrumbComponent
  ],
})
export class AtomicComponentsModule {}
