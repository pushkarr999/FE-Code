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
import { TableGroupByComponent } from './tableGroupBy/table-group-by.component';
import { ChipsComponent } from './chips/chips.component';
import { PaginatorComponent } from './paginator/paginator.component';
import { IconComponent } from './icon/icon.component';
import { ToggleChipComponent } from './toggleChip/toggle-chip.component';

import { ColorPickerModule } from 'ngx-color-picker';
import { CheckboxComponent } from './checkbox/checkbox.component';
import { ToggleComponent } from './toggle/toggle.component';
import { FilterComponent } from './filter/filter.component';
import { TextboxComponent } from './textbox/textbox.component';
import { TextareaComponent } from './textarea/textarea.component';
import { AccordionComponent } from './accordion/accordion.component';

@NgModule({
  declarations: [
    ColorPickerComponent, 
    DividerComponent, 
    ButtonComponent, 
    TableComponent,
     TableGroupByComponent, ChipsComponent, PaginatorComponent, 
    IconComponent,
     ToggleChipComponent
  , CheckboxComponent, ToggleComponent, FilterComponent, TextboxComponent, TextareaComponent, AccordionComponent],
  imports: [
    CommonModule,
    MaterialModule, 
    FormsModule,
    DirectivesModule,
    GridsterModule
  , ColorPickerModule],
  exports: [
    ColorPickerComponent, 
    DividerComponent,
    ButtonComponent,
    TableComponent,
    ChipsComponent,
    IconComponent,
    ToggleChipComponent
  , CheckboxComponent, ToggleComponent, TextboxComponent, TextareaComponent,
FilterComponent, AccordionComponent],
})
export class AtomicComponentsModule {}
