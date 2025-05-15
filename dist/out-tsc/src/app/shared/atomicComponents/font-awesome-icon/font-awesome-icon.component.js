import { __decorate } from "tslib";
import { Component, Input, } from '@angular/core';
import { isPresent, updateJSON } from 'src/app/utilities/helpers';
let FontAwesomeIconComponent = class FontAwesomeIconComponent {
    constructor(commonService) {
        this.commonService = commonService;
        this.insideTableCard = false;
        this.insideTable = false;
    }
    ngOnDestroy() {
        if (this.tableCardAffectedChangesSubscription) {
            this.tableCardAffectedChangesSubscription.unsubscribe();
        }
    }
    ngOnInit() {
        console.log('Font Awesome Icon Component', this.element['1240'].fValue);
        if (this.element['1240'].fValue) {
            this.parsedFvalue = 'fa-' + this.element['1240'].fValue;
        }
        if (this.insideTable) {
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
    ngOnChanges(changes) {
        console.log('Font Awesome Icon Component', this.element);
        if (this.element['1240'].fValue) {
            this.parsedFvalue = 'fa-' + this.element['1240'].fValue;
        }
    }
};
__decorate([
    Input()
], FontAwesomeIconComponent.prototype, "element", void 0);
__decorate([
    Input()
], FontAwesomeIconComponent.prototype, "insideTableCard", void 0);
__decorate([
    Input()
], FontAwesomeIconComponent.prototype, "insideTable", void 0);
__decorate([
    Input()
], FontAwesomeIconComponent.prototype, "rowId", void 0);
__decorate([
    Input()
], FontAwesomeIconComponent.prototype, "tableId", void 0);
FontAwesomeIconComponent = __decorate([
    Component({
        selector: 'app-font-awesome-icon',
        templateUrl: './font-awesome-icon.component.html',
        styleUrls: ['./font-awesome-icon.component.scss'],
    })
], FontAwesomeIconComponent);
export { FontAwesomeIconComponent };
//# sourceMappingURL=font-awesome-icon.component.js.map