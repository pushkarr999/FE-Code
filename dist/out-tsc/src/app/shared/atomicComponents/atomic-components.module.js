import { __decorate } from "tslib";
import { CUSTOM_ELEMENTS_SCHEMA, NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ColorPickerComponent } from './colorPicker/color-picker.component';
import { ColorPickerMenuComponent } from './color-picker-menu/color-picker-menu.component';
import { LabelTextComponent } from './labelText/label-text.component';
import { CustomStyleDirectives } from '../directives/custom-style.directive';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { BreadcrumbComponent } from './breadcrumb/breadcrumb.component';
import { MatIconModule } from '@angular/material/icon';
import { RouterModule } from '@angular/router';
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
import { ToasterComponent } from './toaster/toaster.component';
import { CustomTooltipComponent } from './customTooltip/custom-tooltip.component';
import { LoaderComponent } from './loader/loader.component';
import { DropdownComponent } from './dropdown/dropdown.component';
import { FilterComponent } from './filter/filter.component';
import { TextboxComponent } from './textbox/textbox.component';
import { TextareaComponent } from './textarea/textarea.component';
import { PopupMenuComponent } from './popupMenu/popup-menu.component';
import { ContainerComponent } from './container/container.component';
import { FormBuilderComponent } from './form-builder/form-builder.component';
import { AccordionComponent } from './accordion/accordion.component';
import { TabsComponent } from './tabs/tabs.component';
import { UiBuilderComponent } from 'src/app/core/modules/main/uiBuilder/ui-builder.component';
import { DatePickerComponent } from './datePicker/date-picker.component';
import { TimepickerComponent } from './timepicker/timepicker.component';
import { DateTimePickerComponent } from './dateTimePicker/date-time-picker.component';
import { PopupComponent } from './popup/popup.component';
import { ImageComponent } from './image/image.component';
import { CardComponent } from './card/card.component';
// import { ToolTipRendererDirective } from '../directives/tooltip-renderer.directive';
import { CodeEditorComponent } from './codeEditor/code-editor.component';
import { DebounceClickDirective } from '../directives/debounceClick.directive';
import { ClipboardModule } from '@angular/cdk/clipboard';
import { RadioButtonComponent } from './radioButton/radio-button.component';
import { NoPageFoundComponent } from './no-page-found/no-page-found.component';
import { FilterContentComponent } from './filterContent/filter-content.component';
import { CustomCheckBoxComponent } from './customCheckBox/custom-check-box.component';
// import { RelatedModalComponent } from './relatedModal/relatedModal.component';
import { DeleteFilterModalComponent } from './deleteFilterModal/delete-filter-modal.component';
import { SaveFilterModalComponent } from './saveFilterModal/save-filter-modal.component';
import { AddRecourceModalComponent } from './addResourceModal/add-resource-modal.component';
import { SeeMoreModalComponent } from './seeMoreModal/seeMoreModal.component';
import { LabelButtonComponent } from './label-button/label-button.component';
import { CanvasComponent } from './canvas-component/canvas.component';
import { WidgetBuilderComponent } from './widget-builder/widget-builder.component';
import { WidgetRendererComponent } from './widget-renderer/widget-renderer.component';
import { AddWidgetModalComponent } from './addWidgetModal/add-widget-modal.component';
import { InviteModalComponent } from './invite-modal/invite-modal.component';
import { MultiCheckboxComponent } from './multiCheckbox/multiCheckbox.component';
import { ThemeDropdownComponent } from './theme-dropdown/theme-dropdown.component';
import { TimeDropdownComponent } from './time-dropdown/time-dropdown.component';
import { NgxDaterangepickerMd } from 'ngx-daterangepicker-material';
import { TableCardComponent } from './tableCard/table-card.component';
import { FocusedSearchComponent } from './focused-search/focused-search.component';
import { MatMenuModule } from '@angular/material/menu';
import { SearchSeeMoreComponent } from './search-see-more/search-see-more.component';
import { ChangePasswordModalComponent } from './change-password-modal/change-password-modal.component';
import { ChangeOrgModalComponent } from './change-org-modal/change-org-modal.component';
import { ChooseOrgUcComponent } from './choose-org-uc/choose-org-uc.component';
import { OrgCardsComponent } from './org-cards/org-cards.component';
import { RoleTableComponent } from './role-table/role-table.component';
import { ProfileIconComponent } from './profile-icon/profile-icon.component';
import { FontAwesomeIconComponent } from './font-awesome-icon/font-awesome-icon.component';
import { DigitalTwinComponent } from './digital-twin/digital-twin.component';
import { FontAwesomeIconMenuComponent } from './font-awesome-icon-menu/font-awesome-icon-menu.component';
import { ImageCarourselComponent } from './image-caroursel/image-caroursel.component';
import { CameraStreamComponent } from './camera-stream/camera-stream.component';
import { TableWidgetComponent } from './table-widget/table-widget.component';
import { FullScreenComponent } from './full-screen/full-screen.component';
import { ReadableDateTimeComponent } from './readable-date-time/readable-date-time.component';
import { ObjectToTextComponent } from './object-to-text/object-to-text.component';
import { ReOrderableDropdownComponent } from './re-orderable-dropdown/re-orderable-dropdown.component';
import { FileUploaderComponent } from './file-uploader/file-uploader.component';
import { FileUploadModule } from 'ng2-file-upload';
// import { FileUploaderModalComponent } from './file-uploader-modal/file-uploader-modal.component';
import { PreviewWindowComponent } from './preview-window/preview-window.component';
import { DetailViewModalComponent } from './detail-view-modal/detail-view-modal.component';
// import { ChooseOrgComponent } from 'src/app/core/modules/auth/choose-org/choose-org.component';
// import { NewFieldModalComponent } from './new-field-modal/new-field-modal.component';
// import { NgxDaterangepickerMd } from 'ngx-daterangepicker-material';
let AtomicComponentsModule = class AtomicComponentsModule {
};
AtomicComponentsModule = __decorate([
    NgModule({
        declarations: [
            ColorPickerComponent,
            ColorPickerMenuComponent,
            DividerComponent,
            ButtonComponent,
            TableComponent,
            UiBuilderComponent,
            BreadcrumbComponent,
            LabelTextComponent,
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
            TabsComponent,
            DatePickerComponent,
            TimepickerComponent,
            DateTimePickerComponent,
            ToasterComponent,
            CustomTooltipComponent,
            LoaderComponent,
            DropdownComponent,
            TabsComponent,
            PopupMenuComponent,
            UiBuilderComponent,
            ContainerComponent,
            FormBuilderComponent,
            PopupComponent,
            ImageComponent,
            CardComponent,
            // ToolTipRendererDirective,
            CodeEditorComponent,
            CodeEditorComponent,
            RadioButtonComponent,
            NoPageFoundComponent,
            FilterContentComponent,
            CustomCheckBoxComponent,
            //NavBarModalComponent,
            // RelatedModalComponent,
            DeleteFilterModalComponent,
            SaveFilterModalComponent,
            AddRecourceModalComponent,
            SeeMoreModalComponent,
            LabelButtonComponent,
            CanvasComponent,
            WidgetBuilderComponent,
            WidgetRendererComponent,
            AddWidgetModalComponent,
            InviteModalComponent,
            MultiCheckboxComponent,
            ThemeDropdownComponent,
            TimeDropdownComponent,
            TableCardComponent,
            FocusedSearchComponent,
            SearchSeeMoreComponent,
            ChangePasswordModalComponent,
            ChangeOrgModalComponent,
            ChooseOrgUcComponent,
            OrgCardsComponent,
            RoleTableComponent,
            ProfileIconComponent,
            FontAwesomeIconComponent,
            DigitalTwinComponent,
            FontAwesomeIconMenuComponent,
            CameraStreamComponent,
            TableWidgetComponent,
            FullScreenComponent,
            ReadableDateTimeComponent,
            ObjectToTextComponent,
            ReOrderableDropdownComponent,
            FileUploaderComponent,
            // FileUploaderModalComponent,
            PreviewWindowComponent,
            DetailViewModalComponent,
            // NewFieldModalComponent,
            // ChooseOrgComponent
            // NewFieldModalComponent,
        ],
        imports: [
            CommonModule,
            MaterialModule,
            FormsModule,
            DirectivesModule,
            GridsterModule,
            FormsModule,
            MatFormFieldModule,
            MatMenuModule,
            MatInputModule,
            MatIconModule,
            RouterModule,
            ColorPickerModule,
            ClipboardModule,
            NgxDaterangepickerMd.forRoot(),
            ImageCarourselComponent,
            FileUploadModule,
            // AuthModule, //! Need to find a solution, this brings the auth page in nav view and search-view
        ],
        schemas: [CUSTOM_ELEMENTS_SCHEMA],
        exports: [
            ColorPickerComponent,
            ColorPickerMenuComponent,
            PreviewWindowComponent,
            UiBuilderComponent,
            DividerComponent,
            ButtonComponent,
            TableComponent,
            LabelTextComponent,
            CustomStyleDirectives,
            DebounceClickDirective,
            BreadcrumbComponent,
            ChipsComponent,
            IconComponent,
            ToggleChipComponent,
            CheckboxComponent,
            ToggleComponent,
            TextboxComponent,
            TextareaComponent,
            FilterComponent,
            AccordionComponent,
            TabsComponent,
            DatePickerComponent,
            CheckboxComponent,
            ToggleComponent,
            ToasterComponent,
            CustomTooltipComponent,
            LoaderComponent,
            DropdownComponent,
            TabsComponent,
            PopupMenuComponent,
            UiBuilderComponent,
            ContainerComponent,
            FormBuilderComponent,
            PopupComponent,
            CodeEditorComponent,
            RadioButtonComponent,
            FilterContentComponent,
            // NavBarModalComponent,
            //RelatedModalComponent,
            TableGroupByComponent,
            CanvasComponent,
            PaginatorComponent,
            TimepickerComponent,
            DateTimePickerComponent,
        ],
    })
], AtomicComponentsModule);
export { AtomicComponentsModule };
//# sourceMappingURL=atomic-components.module.js.map