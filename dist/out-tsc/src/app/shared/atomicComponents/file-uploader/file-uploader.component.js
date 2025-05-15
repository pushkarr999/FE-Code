import { __decorate } from "tslib";
import { Component, EventEmitter, Input, Output, ViewChild, } from '@angular/core';
import { NG_VALUE_ACCESSOR } from '@angular/forms';
import { VISIBILITY_ENUM, REV_VAL_REPRESENTATION, } from 'src/app/utilities/constants/constants';
import { FileUploaderModalComponent } from '../file-uploader-modal/file-uploader-modal.component';
const UPLOAD_URL = 'http://localhost:3000/upload';
let FileUploaderComponent = class FileUploaderComponent {
    constructor(commonService, snackBar, _backendService, dialog) {
        this.commonService = commonService;
        this.snackBar = snackBar;
        this._backendService = _backendService;
        this.dialog = dialog;
        this.inMagicModal = false;
        this.valueChange = new EventEmitter();
        this.isChangePassModal = false;
        this.input = new EventEmitter();
        this.tooltipText = '';
        this.VISIBILITY_ENUM = VISIBILITY_ENUM;
        this.REV_VAL_REPRESENTATION = REV_VAL_REPRESENTATION;
        this.onChange = (input) => { };
    }
    ngOnInit() { }
    checkIfTruncated(el) {
        return el.offsetWidth < el.scrollWidth;
    }
    openModal() {
        if (!this.magicModeEnabled) {
            let dailogData = {
                files: this.element.fValue,
                element: this.element,
                viewmapId: this.viewmapId,
            };
            const openDialog = this.dialog.open(FileUploaderModalComponent, {
                // height: '346px',
                width: '288px',
                data: dailogData,
            });
            openDialog.afterClosed().subscribe((result) => {
                if (result !== undefined) {
                    this.element.fValue = result;
                }
                console.log('afterclose of newfieldmodal', result);
            });
        }
    }
    valueChanged(value) {
        this.onChange(value);
        this.element.fValue = value;
    }
    writeValue(input) {
        this.element.fValue = input;
    }
    registerOnChange(onChange) {
        this.onChange = onChange;
    }
    registerOnTouched(onTouched) { }
    isEditable() {
        return (this.element.edit && !this.element.edit.isEditable);
    }
    ngAfterViewInit() {
        setTimeout(() => {
            if (this.labelContent?.nativeElement?.scrollWidth >
                this.labelContent?.nativeElement?.clientWidth ||
                this.labelContent?.nativeElement?.scrollWidth >
                    this.labelContent?.nativeElement?.offsetWidth) {
                this.tooltipText = this.element.name;
            }
            else {
                this.tooltipText = undefined;
            }
        }, 1000);
    }
};
__decorate([
    Input()
], FileUploaderComponent.prototype, "element", void 0);
__decorate([
    Input()
], FileUploaderComponent.prototype, "magicModeEnabled", void 0);
__decorate([
    Input()
], FileUploaderComponent.prototype, "tableInput", void 0);
__decorate([
    Input()
], FileUploaderComponent.prototype, "inMagicModal", void 0);
__decorate([
    Input()
], FileUploaderComponent.prototype, "viewmapId", void 0);
__decorate([
    Output()
], FileUploaderComponent.prototype, "valueChange", void 0);
__decorate([
    Input()
], FileUploaderComponent.prototype, "isChangePassModal", void 0);
__decorate([
    Output()
], FileUploaderComponent.prototype, "input", void 0);
__decorate([
    ViewChild('labelContent')
], FileUploaderComponent.prototype, "labelContent", void 0);
FileUploaderComponent = __decorate([
    Component({
        selector: 'app-file-uploader',
        templateUrl: './file-uploader.component.html',
        styleUrls: ['./file-uploader.component.scss'],
        providers: [
            {
                provide: NG_VALUE_ACCESSOR,
                multi: true,
                useExisting: FileUploaderComponent,
            },
        ],
    })
], FileUploaderComponent);
export { FileUploaderComponent };
//# sourceMappingURL=file-uploader.component.js.map