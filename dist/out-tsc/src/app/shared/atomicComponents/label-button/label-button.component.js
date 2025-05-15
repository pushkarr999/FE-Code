import { __decorate } from "tslib";
import { Component, EventEmitter, Input, Output, } from '@angular/core';
import { ValOptionsComponent } from '../valOptions/valOptions.component';
import { VISIBILITY_ENUM } from 'src/app/utilities/constants/constants';
let LabelButtonComponent = class LabelButtonComponent {
    constructor(dialog, commonService) {
        this.dialog = dialog;
        this.commonService = commonService;
        this.inMagicModal = false;
        this.dataEmitted = new EventEmitter();
        this.VISIBILITY_ENUM = VISIBILITY_ENUM;
        this.valOptions = [];
        this.onChange = () => { };
        this.onTouched = () => { };
        this.buttonElement = {
            name: '',
            key: 'edit',
            edit: { isEditable: true },
            theme: {
                stroke: 'none !important',
                color: '#326ee9',
                fill: '#326ee9 ',
                disabledFill: '#86A5E5',
                '--disabled-color': '',
                '--button-hover-color': '#F8F9FA',
                '--button-click-color': '#E9ECEF',
                '--button-disabled-color': '#DEE2E6',
                'font-family': 'poppins',
                'font-weight': '500',
                width: '70px !important',
                'justify-content': 'space-around !important',
            },
            '1240': { isVisible: true },
            fIcon: '',
            valRepresentation: 2,
            // label: 'edit',
            // key: 'edit',
            // theme: {
            //   stroke: 'none !important',
            //   color: '#326ee9',
            //   fill: '#326ee9 ',
            //   '--button-hover-color': '#F8F9FA',
            //   '--button-click-color': '#E9ECEF',
            //   '--button-disabled-color': '#000000',
            //   'font-family': 'poppins',
            //   'font-weight': '500',
            //   width: '70px !important',
            //   'justify-content': 'space-around !important',
            // },
            // fIcon: this.element['1240'].fIcon + '',
            // valRepresentation: 2,
        };
    }
    ngOnInit() {
        // this.element=structuredClone(this.element)
        this.valOptions = structuredClone(this.element.fValue || []);
        // this.valOptions = [
        //   // { label: 'test11', key: 'test11' },
        //   // { label: 'test12', key: 'test12' },
        //   // { label: 'test13', key: 'test13' },
        //   // { label: 'test14', key: 'test14' },
        // ];
        this.buttonElement = {
            // disabled: !this.element.edit?.isEditable,
            name: this.element.value ? this.element.value[0] : 'Edit',
            key: 'edit',
            edit: { isEditable: this.element.edit?.isEditable },
            theme: {
                stroke: 'none !important',
                color: '#326ee9',
                fill: '#326ee9 ',
                disabledFill: '#86A5E5',
                '--disabled-color': '',
                '--button-hover-color': '#F8F9FA',
                '--button-click-color': '#E9ECEF',
                '--button-disabled-color': '#DEE2E6',
                'font-family': 'poppins',
                'font-weight': '500',
                width: '70px !important',
                'justify-content': 'space-around !important',
            },
            '1240': { isVisible: true },
            fIcon: this.element['1240'].fIcon + '',
            valRepresentation: 2,
        };
    }
    ngOnChanges(changes) {
        // console.log();
        this.valOptions = structuredClone(this.element.fValue || []);
    }
    ngOnDestroy() {
        if (this.newDataSubscription) {
            this.newDataSubscription.unsubscribe();
        }
    }
    openValOptions(valOptions, placeHolder) {
        let action = 'edit';
        let valueType = this.commonService.getLabelButtonValueType();
        this.dialog.open(ValOptionsComponent, {
            height: '41.3rem',
            width: '20rem',
            data: {
                action,
                valOptions,
                placeHolder,
                viewmapId: this.viewMapId,
                apiData: {
                    _id: this.selectedElement._id,
                    fieldKey: this.selectedElement.key,
                    collectionKey: this.selectedElement.dbConfig?.source,
                },
                valueType: valueType,
                title: this.selectedElement?.name,
                inMagicModal: this.inMagicModal,
            },
        });
    }
    onClickAction() {
        // if (this.selectedElement.fType == 4) {
        this.newDataSubscription = this.commonService
            .getCodeUpdate()
            .subscribe((newCode) => {
            if (newCode != undefined) {
                //formatting
                const updatedArray = newCode.map((item) => {
                    return {
                        label: item.label,
                        key: item.key,
                    };
                });
                // this.selectedElement.valueOptions = updatedArray;
                this.element.fValue = updatedArray;
                this.valOptions = updatedArray;
                this.dataEmitted.emit({
                    value: this.element.fValue,
                });
                this.onChange(this.element.fValue);
                this.newDataSubscription && this.newDataSubscription.unsubscribe();
            }
        });
        this.openValOptions(this.valOptions, this.element.placeHolder + '');
        this.onChange(this.element.fValue);
    }
    writeValue(input) {
        this.element.fValue = input;
    }
    registerOnChange(onChange) {
        this.onChange = onChange;
    }
    registerOnTouched(onTouched) {
        this.onTouched = onTouched;
    }
};
__decorate([
    Input()
], LabelButtonComponent.prototype, "element", void 0);
__decorate([
    Input()
], LabelButtonComponent.prototype, "viewMapId", void 0);
__decorate([
    Input()
], LabelButtonComponent.prototype, "selectedElement", void 0);
__decorate([
    Input()
], LabelButtonComponent.prototype, "inMagicModal", void 0);
__decorate([
    Output()
], LabelButtonComponent.prototype, "dataEmitted", void 0);
LabelButtonComponent = __decorate([
    Component({
        selector: 'app-label-button',
        templateUrl: './label-button.component.html',
        styleUrls: ['./label-button.component.scss'],
    })
], LabelButtonComponent);
export { LabelButtonComponent };
// }s
//# sourceMappingURL=label-button.component.js.map