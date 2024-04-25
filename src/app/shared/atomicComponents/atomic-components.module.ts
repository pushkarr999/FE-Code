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
import { TableListViewComponent } from './tableListView/table-list-view.component';
import { TableGroupByComponent } from './tableGroupBy/table-group-by.component';
import { ChipsComponent } from './chips/chips.component';
import { PaginatorComponent } from './paginator/paginator.component';
import { IconComponent } from './icon/icon.component';
import { ToggleChipComponent } from './toggleChip/toggle-chip.component';

import { ColorPickerModule } from 'ngx-color-picker';
import { CheckboxComponent } from './checkbox/checkbox.component';
import { ToggleComponent } from './toggle/toggle.component';
import { ToasterComponent } from './toaster/toaster.component';
import { CustomTooltipComponent } from './customTooltip/custom-tooltip.component';
import { LoaderComponent } from './loader/loader.component';
import { DropdownComponent } from './dropdown/dropdown.component';

@NgModule({
  declarations: [
    ColorPickerComponent, 
    DividerComponent, 
    ButtonComponent, 
    TableComponent, TableListViewComponent,
     TableGroupByComponent, ChipsComponent, PaginatorComponent, 
    IconComponent,
     ToggleChipComponent
  , CheckboxComponent, ToggleComponent,  CheckboxComponent,
    ToggleComponent,
    ToasterComponent,
    CustomTooltipComponent,
    LoaderComponent,
    DropdownComponent,],
  imports: [
    CommonModule,
    MaterialModule, 
    FormsModule,
    DirectivesModule,
    GridsterModule
  , ColorPickerModule,

],
  exports: [
    ColorPickerComponent, 
    DividerComponent,
    ButtonComponent,
    TableComponent,
    ChipsComponent,
    IconComponent,
    ToggleChipComponent
  , CheckboxComponent, ToggleComponent,  CheckboxComponent,
    ToggleComponent,
    ToasterComponent,
    CustomTooltipComponent,
    LoaderComponent,
    DropdownComponent,],
})
export class AtomicComponentsModule {}
