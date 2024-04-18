import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ColorPickerComponent } from './colorPicker/color-picker.component';
import { MaterialModule } from 'src/app/core/modules/material/material.module';
import { FormsModule } from '@angular/forms';
import { DividerComponent } from './divider/divider.component';
import { DirectivesModule } from '../directives/directives.module';
import { ButtonComponent } from './button/button.component';
import { TableComponent } from './table/table.component';
import { GridsterModule } from 'angular-gridster2';

@NgModule({
  declarations: [
    ColorPickerComponent, 
    DividerComponent, 
    ButtonComponent, TableComponent,
  ],
  imports: [
    CommonModule,
    MaterialModule, 
    FormsModule,
    DirectivesModule,
    GridsterModule
  ],
  exports: [
    ColorPickerComponent, 
    DividerComponent,
    ButtonComponent,
    TableComponent
  ],
})
export class AtomicComponentsModule {}
