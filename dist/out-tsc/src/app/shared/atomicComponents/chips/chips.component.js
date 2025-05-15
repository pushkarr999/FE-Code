import { __decorate } from "tslib";
import { Component, EventEmitter, Input, Output, ViewChild, } from '@angular/core';
import { VISIBILITY_ENUM } from 'src/app/utilities/constants/constants';
import { isPresent, updateJSON } from 'src/app/utilities/helpers';
let ChipsComponent = class ChipsComponent {
    constructor(commonService) {
        this.commonService = commonService;
        this.chips = [];
        this.chipRemoved = new EventEmitter();
        this.valueChange = new EventEmitter();
        this.insideTableCard = false;
        this.tooltipText = '';
        this.isHovered = false;
        this.isActive = false;
        this.VISIBILITY_ENUM = VISIBILITY_ENUM;
    }
    removeChip(chip) {
        this.chipRemoved.emit(chip); // Remove chip
    }
    ngOnInit() {
        // this.iconElement = {
        //   key: this.element.key + 'icon' || '',
        //   fValue: this.element.fIcon,
        //   theme: {
        //     scale: 0.34,
        //     'background-color': 'pink',
        //   },
        // };
        if (this.element.name !== undefined && this.element.name?.length > 22) {
            this.element.name = this.element.name.substring(0, 22) + '...';
        }
        if (this.chips.length == 0 && this.tableInput) {
            // this.chips = this.tableInput.split(',') || [];
            this.chips.push(this.tableInput || ['']);
        }
        if (this.chips.length == 0 && this.tableInput == undefined) {
            // this.chips = this.element.fValue?.split(',') || [];
            this.chips.push(this.element.fValue || ['']);
        }
        if (this.tableInput !== undefined) {
            this.tableCardAffectedChangesSubscription = this.commonService
                .getTableCardAffectedChanges()
                .subscribe((table) => {
                console.log('$tableCardAffectedChangesSubscription ', this.element.name, table._id, this.rowId, this.tableId);
                if (table._id == this.tableId) {
                    table.fValue.forEach((row) => {
                        if (this.tableId == '00056719')
                            console.log('$chips affected ', row.idx, row._id, this.rowId);
                        if ((row.idx == this.rowId || row._id == this.rowId) &&
                            isPresent(row?.$affected)) {
                            row?.$affected?.forEach((aff) => {
                                if (aff.key == this.element.key) {
                                    this.element = structuredClone(this.element);
                                    this.element = updateJSON(this.element, aff);
                                    console.log('$VALUS SETCHOS ', row, aff, this.element);
                                    this.chips = [];
                                    this.chips.push(this.element.fValue || ['']);
                                }
                            });
                        }
                    });
                }
            });
        }
    }
    ngOnDestroy() {
        if (this.tableCardAffectedChangesSubscription) {
            this.tableCardAffectedChangesSubscription.unsubscribe();
        }
    }
    ngOnChanges(changes) {
        console.log('CHipssss', changes, this.element.fValue);
        if (this.tableInput != undefined) {
            this.element.fValue = this.tableInput;
        }
    }
    ngAfterViewInit() {
        setTimeout(() => {
            if (this.labelContent?.nativeElement?.scrollWidth >
                this.labelContent?.nativeElement?.clientWidth ||
                this.labelContent?.nativeElement?.scrollWidth >
                    this.labelContent?.nativeElement?.offsetWidth ||
                this.labelContent?.nativeElement?.innerHTML.trim().endsWith('...')) {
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
], ChipsComponent.prototype, "element", void 0);
__decorate([
    Input()
], ChipsComponent.prototype, "chips", void 0);
__decorate([
    Input()
], ChipsComponent.prototype, "tableInput", void 0);
__decorate([
    Output()
], ChipsComponent.prototype, "chipRemoved", void 0);
__decorate([
    Output()
], ChipsComponent.prototype, "valueChange", void 0);
__decorate([
    ViewChild('labelContent')
], ChipsComponent.prototype, "labelContent", void 0);
__decorate([
    Input()
], ChipsComponent.prototype, "insideTableCard", void 0);
__decorate([
    Input()
], ChipsComponent.prototype, "rowId", void 0);
__decorate([
    Input()
], ChipsComponent.prototype, "tableId", void 0);
ChipsComponent = __decorate([
    Component({
        selector: 'app-chips',
        templateUrl: './chips.component.html',
        styleUrls: ['./chips.component.scss'],
    })
], ChipsComponent);
export { ChipsComponent };
//# sourceMappingURL=chips.component.js.map