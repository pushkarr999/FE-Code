import { __decorate } from "tslib";
import { Component, EventEmitter, Input, Output, ViewChild, } from '@angular/core';
import { NG_VALUE_ACCESSOR } from '@angular/forms';
import { ToasterComponent } from '../toaster/toaster.component';
import { VISIBILITY_ENUM, REV_VAL_REPRESENTATION, AFFECTED_ACTION, } from 'src/app/utilities/constants/constants';
import { isPresent, showAPIStatus, updateJSON, } from 'src/app/utilities/helpers';
let TextboxComponent = class TextboxComponent {
    constructor(commonService, snackBar) {
        this.commonService = commonService;
        this.snackBar = snackBar;
        this.inMagicModal = false;
        this.valueChange = new EventEmitter();
        this.isChangePassModal = false;
        this.input = new EventEmitter();
        this.insideTableCard = false;
        this.tooltipText = '';
        this.VISIBILITY_ENUM = VISIBILITY_ENUM;
        this.REV_VAL_REPRESENTATION = REV_VAL_REPRESENTATION;
        this.onChange = (input) => { };
    }
    ngOnDestroy() {
        if (this.tableCardAffectedChangesSubscription) {
            this.tableCardAffectedChangesSubscription.unsubscribe();
        }
    }
    ngOnInit() {
        // console.log('element in textbox', this.element, this.element.help);
        //if this is a table textbox then deep copy the reference of row
        if (this.tableInput != undefined) {
            this.element = structuredClone(this.element);
        }
        this.oldValue = structuredClone(this.element.fValue);
        if (this.element.valRepresentation == 29 ||
            this.element['1240']?.valRepresentation) {
            this.hide = true;
        }
        else {
            this.hide = false;
        }
        if (this.tableInput !== undefined) {
            this.tableCardAffectedChangesSubscription = this.commonService
                .getTableCardAffectedChanges()
                .subscribe((table) => {
                console.log('$tableCardAffectedChangesSubscription ', this.element.name, table._id, this.rowId, this.tableId);
                if (table._id == this.tableId) {
                    table.fValue.forEach((row) => {
                        if ((row.idx == this.rowId || row._id == this.rowId) &&
                            isPresent(row?.$affected)) {
                            row?.$affected?.forEach((aff) => {
                                if (aff.key == this.element.key) {
                                    this.element = structuredClone(this.element);
                                    this.element = updateJSON(this.element, aff);
                                    console.log('$VALUS SET ', row, this.element);
                                }
                            });
                        }
                    });
                }
            });
        }
    }
    ngOnChanges(change) {
        if (change['tableInput'] != undefined) {
            if (this.tableInput == '--') {
                this.element.fValue = null;
            }
            else {
                this.element.fValue = structuredClone(this.tableInput);
            }
        }
    }
    inputChanges(event) {
        this.valueChange.emit({ value: event.target.value, key: this.element.key });
        this.valueChanged(event?.target?.value);
        this.input.emit(event);
        if (this.element.cta !== undefined) {
            clearTimeout(this.changeTimeout);
            this.changeTimeout = setTimeout(() => {
                this.commonService.callCta(this.element);
            }, 1000);
        }
    }
    copyClicked(element) {
        const textarea = document.createElement('textarea');
        textarea.value = this.element.fValue;
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
        this.snackBar.openFromComponent(ToasterComponent, showAPIStatus([{ isSuccess: true }], element.name + ' copied to clipboard!!'));
    }
    // toggleVisibility() {
    //   this.hide = !this.hide;
    // }
    valueChanged(value) {
        this.onChange(value);
        this.element.fValue = value;
        if (this.tableInput !== undefined) {
            for (let aff of this.element?.affectee || []) {
                if (!!aff &&
                    !!aff.action &&
                    aff.action.includes(AFFECTED_ACTION['onChange'])) {
                    console.log('$affectee in dropdown ', this.element, aff);
                    this.commonService.setTableCardValueChanges({
                        id: this.rowId,
                        aff: aff,
                    });
                    // this.commonService.setApplyAffectee(aff);
                }
            }
        }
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
], TextboxComponent.prototype, "element", void 0);
__decorate([
    Input()
], TextboxComponent.prototype, "magicModeEnabled", void 0);
__decorate([
    Input()
], TextboxComponent.prototype, "tableInput", void 0);
__decorate([
    Input()
], TextboxComponent.prototype, "inMagicModal", void 0);
__decorate([
    Output()
], TextboxComponent.prototype, "valueChange", void 0);
__decorate([
    Input()
], TextboxComponent.prototype, "isChangePassModal", void 0);
__decorate([
    Output()
], TextboxComponent.prototype, "input", void 0);
__decorate([
    Input()
], TextboxComponent.prototype, "insideTableCard", void 0);
__decorate([
    Input()
], TextboxComponent.prototype, "rowId", void 0);
__decorate([
    Input()
], TextboxComponent.prototype, "tableId", void 0);
__decorate([
    ViewChild('labelContent')
], TextboxComponent.prototype, "labelContent", void 0);
TextboxComponent = __decorate([
    Component({
        selector: 'app-textbox',
        templateUrl: './textbox.component.html',
        styleUrls: ['./textbox.component.scss'],
        providers: [
            {
                provide: NG_VALUE_ACCESSOR,
                multi: true,
                useExisting: TextboxComponent,
            },
        ],
    })
], TextboxComponent);
export { TextboxComponent };
//# sourceMappingURL=textbox.component.js.map