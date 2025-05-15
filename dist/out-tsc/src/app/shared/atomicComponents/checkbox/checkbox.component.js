import { __decorate } from "tslib";
import { Component, EventEmitter, Input, Output, ViewChild, } from '@angular/core';
import { NG_VALUE_ACCESSOR } from '@angular/forms';
import { VISIBILITY_ENUM } from 'src/app/utilities/constants/constants';
import { applyAffectee } from 'src/app/utilities/helpers';
let CheckboxComponent = class CheckboxComponent {
    set fValue(value) {
        this.element.fValue = value;
    }
    constructor(commonService) {
        this.commonService = commonService;
        this.tooltipText = '';
        this.valueChange = new EventEmitter();
        this.inMagicModal = false;
        this.VISIBILITY_ENUM = VISIBILITY_ENUM;
        this.captionLabel = '';
        this.selectedCheckBoxes = {};
        this.onChange = (input) => { };
    }
    ngOnInit() {
        //if this is a table textbox then deep copy the reference of row
        if (!!this.tableInput) {
            this.element = structuredClone(this.element);
        }
        //assigning default value for boolean type
        if (this.element.fType == 0 && this.element.fValue == null) {
            this.element.fValue = false;
        }
        else if (this.element.fType == 16 && this.element.fValue == null) {
            this.element.fValue = [];
        }
        //store the selected options
        if (this.element.fType == 16 && this.element.valueOptions) {
            for (let valOption of this.element.valueOptions) {
                let key = valOption.key;
                if (this.element.fValue.includes(key)) {
                    this.selectedCheckBoxes[key] = true;
                }
                else {
                    this.selectedCheckBoxes[key] = false;
                }
            }
        }
        this.element = structuredClone(this.element);
        if (this.rowValue !== undefined) {
            if (this.element.valueOptions !== undefined)
                this.element.valueOptions[0].key =
                    this.element.valueOptions[0].key + this.rowValue['_id'];
        }
        //Set the value of caption label
        if (this.element['1240'] &&
            !!this.element['1240'].visibility &&
            this.element.fType == 0) {
            const visibility = this.element['1240'].visibility;
            const valueOptions = this.element.valueOptions || [
                { key: true, label: 'True' },
                { key: false, label: 'False' },
            ];
            const isCaptionVisible = visibility === VISIBILITY_ENUM.LABEL_WITH_VALUE_AND_CAPTION ||
                visibility === VISIBILITY_ENUM.VALUE_WITH_CAPTION;
            if (isCaptionVisible) {
                const trueOption = valueOptions.find((option) => option.key == true);
                const falseOption = valueOptions.find((option) => option.key == false);
                if (this.element.fValue) {
                    this.captionLabel = trueOption?.label ?? 'True';
                }
                else {
                    this.captionLabel = falseOption?.label ?? 'False';
                }
            }
        }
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
    toggleCheckbox(key) {
        if (this.element.fType == 0 && this.element.fValue == null) {
            this.element.fValue = false;
        }
        // Check element type before proceeding
        if (this.element['1240'].elementType != 10) {
            if (this.element.edit?.isEditable) {
                // Initialize fValue properly as an array or boolean
                if (Array.isArray(this.element.fValue)) {
                    const index = this.element.fValue.indexOf(key);
                    // Toggle the presence of the key in the array
                    if (index === -1) {
                        this.element.fValue.push(key);
                    }
                    else {
                        this.element.fValue.splice(index, 1);
                    }
                }
                else if (typeof this.element.fValue === 'boolean') {
                    // Toggle boolean value
                    this.element.fValue = !this.element.fValue;
                    //This is for caption label
                    if (this.element['1240'] && !!this.element['1240'].visibility) {
                        const visibility = this.element['1240'].visibility;
                        const valueOptions = this.element.valueOptions || [];
                        const isCaptionVisible = visibility === VISIBILITY_ENUM.LABEL_WITH_VALUE_AND_CAPTION ||
                            visibility === VISIBILITY_ENUM.VALUE_WITH_CAPTION;
                        if (isCaptionVisible) {
                            const trueOption = valueOptions.find((option) => option.key === this.element.fValue);
                            const falseOption = valueOptions.find((option) => option.key === this.element.fValue);
                            if (this.element.fValue) {
                                this.captionLabel = trueOption?.label ?? 'True';
                            }
                            else {
                                this.captionLabel = falseOption?.label ?? 'False';
                            }
                        }
                    }
                }
                else {
                    // Set fValue to default if undefined or another type
                    this.element.fValue = false;
                }
                this.onChange(this.element.fValue);
                if (this.element.affectee && this.element.affectee.length != 0) {
                    applyAffectee(this.element.affectee, this.commonService);
                }
            }
        }
        else if (this.element.valueType == 0) {
            if (this.element.fValue == undefined) {
                this.element.fValue = false;
            }
            this.element.fValue = !this.element.fValue;
            this.onChange(this.element.fValue);
            if (this.element.affectee) {
                applyAffectee(this.element.affectee, this.commonService);
            }
        }
        else if (this.element.valueType == 16) {
            if (this.element.fValue == undefined) {
                this.element.fValue = [];
            }
            this.element.fValue = !this.element.fValue;
            this.onChange(this.element.fValue);
            if (this.element.affectee) {
                applyAffectee(this.element.affectee, this.commonService);
            }
        }
    }
    writeValue(input) {
        this.valueChange.emit({ value: input, key: this.element.key });
        if (this.element.fType == 0) {
            this.element.fValue = input;
        }
        else if (this.element.fType == 16) {
            if (input == null) {
                this.element.fValue = [];
            }
            else {
                if (this.element.valueOptions) {
                    for (let valOption of this.element.valueOptions) {
                        let key = valOption.key;
                        if (input.includes(key)) {
                            this.selectedCheckBoxes[key] = true;
                        }
                        else {
                            this.selectedCheckBoxes[key] = false;
                        }
                    }
                }
                this.element.fValue = input;
            }
        }
        else {
            this.element.fValue = input;
        }
    }
    registerOnChange(onChange) {
        this.onChange = onChange;
    }
    registerOnTouched(onTouched) { }
    trackByKey(index, item) {
        // Assuming each item has a unique fieldviews_id or key
        return item.key;
    }
    isOverflowing(element) {
        if (element && element.scrollWidth > element.clientWidth) {
            this.tooltipText = this.element.name?.slice(0, 5); // Return the name if the text is overflowing
        }
        else {
            this.tooltipText = undefined; // Return undefined otherwise
        }
    }
};
__decorate([
    ViewChild('labelContent')
], CheckboxComponent.prototype, "labelContent", void 0);
__decorate([
    Input()
], CheckboxComponent.prototype, "element", void 0);
__decorate([
    Input()
], CheckboxComponent.prototype, "rowValue", void 0);
__decorate([
    Input()
], CheckboxComponent.prototype, "tableInput", void 0);
__decorate([
    Output()
], CheckboxComponent.prototype, "valueChange", void 0);
__decorate([
    Input()
], CheckboxComponent.prototype, "magicModeEnabled", void 0);
__decorate([
    Input()
], CheckboxComponent.prototype, "fValue", null);
__decorate([
    Input()
], CheckboxComponent.prototype, "inMagicModal", void 0);
CheckboxComponent = __decorate([
    Component({
        selector: 'app-checkbox',
        templateUrl: './checkbox.component.html',
        styleUrls: ['./checkbox.component.scss'],
        providers: [
            {
                provide: NG_VALUE_ACCESSOR,
                multi: true,
                useExisting: CheckboxComponent,
            },
        ],
    })
], CheckboxComponent);
export { CheckboxComponent };
//# sourceMappingURL=checkbox.component.js.map