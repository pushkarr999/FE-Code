import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MagicNavbarComponent } from './magicNavbar/magic-navbar.component';
import { MaterialModule } from '../material/material.module';
import { MagicCardsComponent } from './magicCards/magic-cards.component';
import { MagicAccordionsComponent } from './magic-accordions/magic-accordions.component';

import { MagicTextboxComponent } from './magicTextbox/magic-textbox.component';
import { MagicDropdownComponent } from './magicDropdown/magic-dropdown.component';
import { MagicToggleComponent } from './magicToggle/magic-toggle.component';
import { MagicCheckboxComponent } from './magicCheckbox/magic-checkbox.component';
import { MagicButtonComponent } from './magicButton/magic-button.component';
import { MagicTextareaComponent } from './magicTextarea/magic-textarea.component';
import { DirectivesModule } from 'src/app/shared/directives/directives.module';
import { FormsModule } from '@angular/forms';
import { MagicNavigationComponent } from './magicNavigation/magic-navigation.component';
import { GridstackModule } from 'gridstack/dist/angular';
import { MagicExpressionBuilderComponent } from './magic-expression-builder/magic-expression-builder.component';
import { ExpressionComponent } from './expression/expression.component';

@NgModule({
  declarations: [
    MagicNavbarComponent,
    MagicCardsComponent,
    MagicAccordionsComponent,
    MagicTextboxComponent,
    MagicDropdownComponent,
    MagicToggleComponent,
    MagicCheckboxComponent,
    MagicButtonComponent,
    MagicTextareaComponent,
    MagicNavigationComponent,
    MagicExpressionBuilderComponent,
    ExpressionComponent,
  ],
  // imports: [CommonModule, MaterialModule, DirectivesModule, FormsModule],
  // exports: [
  //   MagicNavbarComponent,
  //   MagicNavigationComponent,
  //   MagicExpressionBuilderComponent,
  // ],
  imports: [
    CommonModule,
    MaterialModule,
    DirectivesModule,
    FormsModule,
    GridstackModule,
  ],
  exports: [MagicNavbarComponent, MagicNavigationComponent],
})
export class MagicModule {}
