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
import { TabsComponent } from './tabs/tabs.component';
import { UiBuilderComponent } from 'src/app/core/modules/main/uiBuilder/ui-builder.component';
import { DatePickerComponent } from './datePicker/date-picker.component';
import { TimepickerComponent } from './timepicker/timepicker.component';
import { DateTimePickerComponent } from './dateTimePicker/date-time-picker.component';

@NgModule({
  declarations: [
    ColorPickerComponent, 
    DividerComponent, 
    ButtonComponent, 
    TableComponent, UiBuilderComponent,
    TableGroupByComponent, ChipsComponent, PaginatorComponent, 
    IconComponent,
    ToggleChipComponent
  , CheckboxComponent, ToggleComponent, FilterComponent, TextboxComponent, TextareaComponent, AccordionComponent, TabsComponent, DatePickerComponent, TimepickerComponent, DateTimePickerComponent],
  imports: [
    CommonModule,
    MaterialModule, 
    FormsModule,
    DirectivesModule,
    GridsterModule
  , ColorPickerModule],
  exports: [
    ColorPickerComponent,
    UiBuilderComponent, 
    DividerComponent,
    ButtonComponent,
    TableComponent,
    ChipsComponent,
    IconComponent,
    ToggleChipComponent
  , CheckboxComponent, ToggleComponent, TextboxComponent, TextareaComponent,
FilterComponent, AccordionComponent, TabsComponent, DatePickerComponent],
})
export class AtomicComponentsModule {}
