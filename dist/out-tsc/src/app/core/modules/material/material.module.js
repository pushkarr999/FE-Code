import { __decorate } from "tslib";
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatExpansionModule } from '@angular/material/expansion';
import { MatInputModule } from '@angular/material/input';
import { RouterModule } from '@angular/router';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatMenuModule } from '@angular/material/menu';
import { MatDividerModule } from '@angular/material/divider';
import { MatTableModule } from '@angular/material/table';
import { MatChipsModule } from '@angular/material/chips';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { DragDropModule } from '@angular/cdk/drag-drop';
import { OwlDateTimeModule, OwlNativeDateTimeModule, } from '@danielmoncada/angular-datetime-picker';
import { MatSnackBarModule } from '@angular/material/snack-bar';
import { MatSelectModule } from '@angular/material/select';
import { MatTabsModule } from '@angular/material/tabs';
import { MatRippleModule } from '@angular/material/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatRadioModule } from '@angular/material/radio';
let MaterialModule = class MaterialModule {
};
MaterialModule = __decorate([
    NgModule({
        declarations: [],
        imports: [
            CommonModule,
            MatIconModule,
            MatTooltipModule,
            MatExpansionModule,
            MatFormFieldModule,
            MatInputModule,
            MatMenuModule,
            MatDividerModule,
            MatTableModule,
            FormsModule,
            RouterModule,
            MatRadioModule,
            MatChipsModule,
            MatDatepickerModule,
            MatNativeDateModule,
            OwlDateTimeModule,
            OwlNativeDateTimeModule,
            MatSnackBarModule,
            MatSelectModule,
            MatTabsModule,
            MatRippleModule,
            FormsModule,
            ReactiveFormsModule,
            MatDialogModule,
            DragDropModule,
        ],
        exports: [
            MatTooltipModule,
            MatIconModule,
            MatExpansionModule,
            MatFormFieldModule,
            MatInputModule,
            MatMenuModule,
            MatDividerModule,
            MatTableModule,
            FormsModule,
            MatRadioModule,
            MatChipsModule,
            MatDatepickerModule,
            MatNativeDateModule,
            OwlDateTimeModule,
            OwlNativeDateTimeModule,
            MatSnackBarModule,
            MatSelectModule,
            MatTabsModule,
            MatRippleModule,
            FormsModule,
            ReactiveFormsModule,
            MatDialogModule,
            DragDropModule,
        ],
        providers: [
            {
                provide: MatDialogRef,
                useValue: {},
            },
            {
                provide: 'MAT_DAILOG_DATA',
                useValue: {},
            },
        ],
    })
], MaterialModule);
export { MaterialModule };
//# sourceMappingURL=material.module.js.map