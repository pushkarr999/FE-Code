import { __decorate } from "tslib";
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MagicNavbarComponent } from './magicNavbar/magic-navbar.component';
import { MaterialModule } from '../material/material.module';
import { MagicCardsComponent } from './magicCards/magic-cards.component';
import { MagicAccordionsComponent } from './magic-accordions/magic-accordions.component';
import { MagicLabelButtonComponent } from './magic-label-button/magic-label-button.component';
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
import { AtomicComponentsModule } from 'src/app/shared/atomicComponents/atomic-components.module';
import { RelatedModalComponent } from 'src/app/shared/atomicComponents/relatedModal/relatedModal.component';
import { ValOptionsComponent } from 'src/app/shared/atomicComponents/valOptions/valOptions.component';
import { NavBarModalComponent } from 'src/app/shared/atomicComponents/navBarModal/navBarModal.component';
import { MagicModalComponent } from './magic-modal/magic-modal.component';
import { NewFieldModalComponent } from 'src/app/shared/atomicComponents/new-field-modal/new-field-modal.component';
import { FileUploaderModalComponent } from 'src/app/shared/atomicComponents/file-uploader-modal/file-uploader-modal.component';
import { FileUploadModule } from 'ng2-file-upload';
import { MagicSeeMoreComponent } from 'src/app/core/modules/magic/magic-see-more/magic-see-more.component';
let MagicModule = class MagicModule {
};
MagicModule = __decorate([
    NgModule({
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
            MagicLabelButtonComponent,
            ExpressionComponent,
            RelatedModalComponent,
            NavBarModalComponent,
            NewFieldModalComponent,
            ValOptionsComponent,
            MagicModalComponent,
            MagicSeeMoreComponent,
            FileUploaderModalComponent,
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
            AtomicComponentsModule, // ! importing for datepicker component should be removed when magic datepicker created
            FileUploadModule,
        ],
        exports: [
            MagicNavbarComponent,
            MagicNavigationComponent,
            MagicExpressionBuilderComponent,
            MagicToggleComponent,
        ],
    })
], MagicModule);
export { MagicModule };
//# sourceMappingURL=magic.module.js.map