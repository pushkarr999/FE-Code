import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ColorPickerComponent } from './colorPicker/color-picker.component';
import { LabelTextComponent } from './labelText/label-text.component';
import { MainModule } from 'src/app/core/modules/main/main.module';
import { CustomStyleDirectives } from '../directives/custom-style.directive';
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
    TableGroupByComponent,
    ChipsComponent,
    PaginatorComponent,
    IconComponent,
    ToggleChipComponent,
    CheckboxComponent,
    ToggleComponent,
    FilterComponent,
    TextboxComponent,
    TextareaComponent,
    AccordionComponent,
    LabelTextComponent,
    BreadcrumbComponent,
  ],
  imports: [
    CommonModule,
    MaterialModule,
    ReactiveFormsModule,
    DirectivesModule,
    FormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatIconModule,
    ColorPickerModule,
    RouterModule,
    GridsterModule,
  ],
  exports: [
    ColorPickerComponent,
    DividerComponent,
    ButtonComponent,
    TableComponent,
    ChipsComponent,
    IconComponent,
    ToggleChipComponent,
    CheckboxComponent,
    ToggleComponent,
    TextboxComponent,
    TextareaComponent,
    FilterComponent,
    AccordionComponent,
    LabelTextComponent,
    CustomStyleDirectives,
    TextboxComponent,
    BreadcrumbComponent,
  ],
})
export class AtomicComponentsModule {}
