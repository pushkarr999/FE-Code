import { __decorate } from "tslib";
import { Component, EventEmitter, Input, Output, ViewChild, } from '@angular/core';
import { NG_VALUE_ACCESSOR } from '@angular/forms';
import { AFFECTED_ACTION, VISIBILITY_ENUM, } from 'src/app/utilities/constants/constants';
import { isNotPresent, isPresent, updateJSON } from 'src/app/utilities/helpers';
let ToggleComponent = class ToggleComponent {
    set fValue(value) {
        // console.log("Checking fValue and value before setting it to onchange", this.element.fValue, value)
        this.onChange(value);
    }
    constructor(commonService) {
        this.commonService = commonService;
        this.isInsideForm = false;
        this.inMagicModal = false;
        this.valueChange = new EventEmitter();
        this.insideTableCard = false;
        this.tooltipText = '';
        this.VISIBILITY_ENUM = VISIBILITY_ENUM;
        this.captionLabel = '';
        this.onChange = (input) => {
            // console.log("On change triggered ")
            if (!this.isInsideForm) {
                if (this.element.affectee) {
                    for (let aff of this.element.affectee) {
                        if (!!aff &&
                            !!aff.action &&
                            aff.action.includes(AFFECTED_ACTION['onClick'])) {
                            this.commonService.setApplyAffectee(aff);
                        }
                    }
                }
            }
            if (this.element['1240']?.cta?.click?.detail?.url == 'developerToggle') {
                if (this.element.affectee) {
                    for (let aff of this.element.affectee) {
                        if (!!aff &&
                            !!aff.action &&
                            aff.action.includes(AFFECTED_ACTION['onChange'])) {
                            // console.log('$toggle cta devmode', this.element);
                            setTimeout(() => {
                                this.commonService.setApplyAffectee(aff);
                            }, 500);
                        }
                    }
                }
            }
            // setTimeout(() => { //why timeout
            this.commonService.callCta(this.element);
            // console.log('$toggle cta ', this.element);
            // }, 500);
        };
    }
    ngOnDestroy() {
        if (this.tableCardAffectedChangesSubscription) {
            this.tableCardAffectedChangesSubscription.unsubscribe();
        }
    }
    ngOnInit() {
        if (this.element) {
            // this.element.canEdit=this.element.edit.is
        }
        // this.commonService.setCanvasState(this.element.key as string,false)
        // if (!this.element.label?.endsWith(' ')) {
        //   this.element.label += ' ';
        //   console.log('yesse', this.element.label);
        // }
        //if this is a table textbox then deep copy the reference of row
        if (this.tableInput != undefined) {
            this.element = structuredClone(this.element);
            this.element.fValue = structuredClone(this.tableInput);
        }
        //!WHAT WAS THIS USED FOR
        //! used for dashboard canvas
        let toggleValue = this.commonService.getCanvasState(this.element.key);
        // console.log('$toggleOnInit ', this.element, toggleValue, this.inDashboard);
        if (!isNotPresent(toggleValue) &&
            this.inDashboard &&
            this.tableInput == undefined) {
            // console.log('$toggleOnInit yes', this.element, toggleValue, this.inDashboard);
            this.element.fValue = toggleValue;
        }
        let developerMode = this.commonService.getDeveloperMode();
        let developerAccess = this.commonService.getDeveloperAccess();
        if (developerMode == true && developerAccess == false) {
            developerMode = false;
            this.commonService.setDeveloperModeSubscription(developerMode);
        }
        if (developerMode &&
            this.element.key == 'developerToggle' &&
            this.element['dbConfig']?.source == 'navbars') {
            this.element.fValue = developerMode;
        }
        //Set the value of caption label
        if (this.element['1240'] &&
            !!this.element['1240'].visibility &&
            this.tableInput == undefined) {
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
        if (this.tableInput !== undefined) {
            this.tableCardAffectedChangesSubscription = this.commonService
                .getTableCardAffectedChanges()
                .subscribe((table) => {
                console.log('$tableCardAffectedChangesSubscription ', this.element.name, table._id, this.rowId, this.tableId);
                console.log('$VALUS SETTOGGLE ', table, this.tableId, this.element);
                if (table._id == this.tableId) {
                    table.fValue.forEach((row) => {
                        if ((row.idx == this.rowId || row._id == this.rowId) &&
                            isPresent(row?.$affected)) {
                            row?.$affected?.forEach((aff) => {
                                if (aff.key == this.element.key) {
                                    this.element = structuredClone(this.element);
                                    this.element = updateJSON(this.element, aff);
                                    const visibility = this.element['1240'].visibility;
                                    const valueOptions = this.element.valueOptions || [
                                        { key: true, label: 'True' },
                                        { key: false, label: 'False' },
                                    ];
                                    const isCaptionVisible = visibility ===
                                        VISIBILITY_ENUM.LABEL_WITH_VALUE_AND_CAPTION ||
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
                                    console.log('$VALUS SETTOGGLE ', row, this.element);
                                }
                            });
                        }
                    });
                }
            });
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
    ngOnChanges(changes) {
        // console.log("CHANGE HAS TRIGGERED");
        if (changes['tableInput'] != undefined) {
            this.element.fValue = changes['tableInput'].currentValue;
        }
        else {
            this.element.fValue = this.element.fValue;
        }
    }
    stopPropogation(event) {
        console.log('Clicked the toggle', event, this.element.key);
        //!HARDCODE FOR NOW
        if (this.element.key == 'developerToggle') {
            event.stopPropagation();
        }
    }
    valueChanged(value) {
        // console.log('$toggle change ');
        this.element.fValue = value;
        this.valueChange.emit({ value: value, key: this.element.key });
        //This is for caption label
        if (this.element['1240'] && !!this.element['1240'].visibility) {
            const visibility = this.element['1240'].visibility;
            const valueOptions = this.element.valueOptions || [];
            const isCaptionVisible = visibility === VISIBILITY_ENUM.LABEL_WITH_VALUE_AND_CAPTION ||
                visibility === VISIBILITY_ENUM.VALUE_WITH_CAPTION;
            if (isCaptionVisible) {
                const trueOption = valueOptions.find((option) => option.key === value);
                const falseOption = valueOptions.find((option) => option.key === value);
                if (value) {
                    this.captionLabel = trueOption?.label ?? 'True';
                }
                else {
                    this.captionLabel = falseOption?.label ?? 'False';
                }
            }
        }
        this.onChange(value);
        this.commonService.setCanvasState(this.element.key, value);
    }
    writeValue(input) {
        // console.log("CHANGE HAS TRIGGERED");
        if (this.tableInput != undefined) {
            this.element.fValue = structuredClone(this.tableInput);
        }
        else {
            this.element.fValue = input;
        }
        if (this.element['1240'] && !!this.element['1240'].visibility) {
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
    registerOnChange(onChange) {
        this.onChange = onChange;
    }
    registerOnTouched(onTouched) { }
    isOverflowing(element) {
        if (!!element)
            console.log('overflw', element.clientWidth, element.scrollWidth);
    }
};
__decorate([
    Input()
], ToggleComponent.prototype, "element", void 0);
__decorate([
    Input()
], ToggleComponent.prototype, "magicModeEnabled", void 0);
__decorate([
    Input()
], ToggleComponent.prototype, "inDashboard", void 0);
__decorate([
    Input()
], ToggleComponent.prototype, "hideLabel", void 0);
__decorate([
    Input()
], ToggleComponent.prototype, "isInsideForm", void 0);
__decorate([
    Input()
], ToggleComponent.prototype, "tableInput", void 0);
__decorate([
    Input()
], ToggleComponent.prototype, "inMagicModal", void 0);
__decorate([
    Input()
], ToggleComponent.prototype, "fValue", null);
__decorate([
    Output()
], ToggleComponent.prototype, "valueChange", void 0);
__decorate([
    ViewChild('labelContent')
], ToggleComponent.prototype, "labelContent", void 0);
__decorate([
    Input()
], ToggleComponent.prototype, "insideTableCard", void 0);
__decorate([
    Input()
], ToggleComponent.prototype, "rowId", void 0);
__decorate([
    Input()
], ToggleComponent.prototype, "tableId", void 0);
ToggleComponent = __decorate([
    Component({
        selector: 'app-toggle',
        templateUrl: './toggle.component.html',
        styleUrls: ['./toggle.component.scss'],
        providers: [
            {
                provide: NG_VALUE_ACCESSOR,
                multi: true,
                useExisting: ToggleComponent,
            },
        ],
    })
], ToggleComponent);
export { ToggleComponent };
//# sourceMappingURL=toggle.component.js.map