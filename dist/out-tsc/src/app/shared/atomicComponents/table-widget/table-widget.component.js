import { __decorate } from "tslib";
import { Component, Input } from '@angular/core';
import { REV_VAL_REPRESENTATION } from 'src/app/utilities/constants/constants';
let TableWidgetComponent = class TableWidgetComponent {
    constructor() {
        this.data = [];
        this.fields = [];
        this.isMagicModal = false;
        // element:any={}
        this.element = {
            name: 'List Table',
            childs: {},
            fValue: [],
        };
        this.fieldview = {
            view: {
                '1240': {
                    valRepresentation: 0,
                    layout: {
                        x: 0,
                        y: 0,
                        rows: 1,
                        cols: 16,
                    },
                    visible: {
                        isVisible: true,
                        condition: {
                            dependentField: [],
                            expr: '',
                        },
                    },
                },
            },
        };
        this.isTableLoaded = false;
    }
    ngOnInit() {
        this.element.fValue = this.data;
        const downloadFieldIdx = this.fields.findIndex((field) => field.key === 'download');
        if (downloadFieldIdx != -1) {
            const downloadField = this.fields[downloadFieldIdx];
            this.fields.splice(downloadFieldIdx, 1);
            this.fields.push(downloadField);
        }
        for (let body in this.tableElement.body) {
            if (this.tableElement.body[body]['1240'].valRepresentation === 56) {
                this.element._id = this.tableElement.body[body].widget_id;
            }
        }
        this.fields.forEach((field) => {
            console.log('$FIELD ', field);
            const id = field?._id;
            if (field) {
                let maxLength = this.clampNumber(this.getMaxKeyLength(this.data, field?.key + ''), 15, 20);
                field = structuredClone({
                    ...field,
                    1240: { ...this.fieldview['view']['1240'], name: field.name },
                });
                if (field.key === 'download') {
                    field['1240']['valRepresentation'] = REV_VAL_REPRESENTATION['ICON'];
                    field['1240']['fIcon'] = 'download';
                    field['1240']['edit'] = {
                        isEditable: true,
                    };
                    field['1240']['cta'] = {
                        click: {
                            type: 0,
                            detail: {
                                url: 'download',
                            },
                        },
                    };
                    field['1240']['theme'] = {
                        'justify-content': 'unset !important',
                    };
                    field['1240']['edit']['isEditable'] = true;
                    field.edit.isEditable = true;
                    // field['1240']['canEdit'] = true;
                    // field.canEdit = true;
                    field.widget_id = this.element._id;
                    field['1240'].widget_id = this.element._id;
                    maxLength = 5;
                }
                else if (field.key?.includes('url')) {
                    field['1240']['visible']['isVisible'] = false;
                    field['visible']['isVisible'] = false;
                }
                else if (field.key === 'ts') {
                    field['1240']['valRepresentation'] =
                        REV_VAL_REPRESENTATION['RELATED_TEXT'];
                    field.visibility = 3;
                }
                else if (field.key === 'name') {
                    maxLength = 25;
                }
                field['1240']['layout']['cols'] = structuredClone(maxLength);
                console.log('MAXKEY LENGTH ', maxLength, field['1240']['layout']);
            }
            this.element.childs[id] = field;
        });
        this.isTableLoaded = true;
    }
    ngOnChanges(changes) {
        console.log('Changes in ngOnChanges in table Widget ', changes);
        if (changes['data']) {
            this.element.fValue = this.data;
        }
    }
    clampNumber(num, min, max) {
        return Math.max(min, Math.min(num, max));
    }
    getMaxKeyLength(arr, key) {
        if (!Array.isArray(arr) || arr.length === 0)
            return 0;
        return arr.reduce((maxLength, obj) => {
            if (obj.hasOwnProperty(key) && typeof obj[key] === 'string') {
                return Math.max(maxLength, obj[key].length);
            }
            return maxLength;
        }, 0);
    }
};
__decorate([
    Input()
], TableWidgetComponent.prototype, "data", void 0);
__decorate([
    Input()
], TableWidgetComponent.prototype, "fields", void 0);
__decorate([
    Input('element')
], TableWidgetComponent.prototype, "tableElement", void 0);
__decorate([
    Input()
], TableWidgetComponent.prototype, "isMagicModal", void 0);
TableWidgetComponent = __decorate([
    Component({
        selector: 'app-table-widget',
        templateUrl: './table-widget.component.html',
        styleUrls: ['./table-widget.component.scss'],
    })
], TableWidgetComponent);
export { TableWidgetComponent };
//# sourceMappingURL=table-widget.component.js.map