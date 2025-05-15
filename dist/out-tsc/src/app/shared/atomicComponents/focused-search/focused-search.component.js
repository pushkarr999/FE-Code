import { __decorate } from "tslib";
import { Component, EventEmitter, Output, ViewChild, Input, } from '@angular/core';
import { isNotPresent } from 'src/app/utilities/helpers';
let FocusedSearchComponent = class FocusedSearchComponent {
    constructor(renderer, commonService) {
        this.renderer = renderer;
        this.commonService = commonService;
        this.fValue = ''; // User input
        this.index = 0;
        this.chips = []; // Array to store chip data
        this.textTyped = new EventEmitter();
        this.enterPressedEmit = new EventEmitter();
        this.showChipHighlighted = new EventEmitter();
        this.isMenuOpen = false;
        this.sourceFieldView = '';
        this.separatorKeysCodes = [13, 188];
        this.addOnBlur = true;
        this.enterCount = 0;
    }
    ngOnInit() {
        console.log('isMenuOpen', this.isMenuOpen);
        this.getChipDataSubscription = this.commonService
            .getDataForChip()
            .subscribe((data) => {
            console.log('focused search is here Receiving data from service:', data);
            if (!isNotPresent(data.data.key)) {
                this.addChip(data.data);
            }
            else if (isNotPresent(data.data.key) &&
                !isNotPresent(data.pointer.key)) {
                this.changeNameInChip(data.pointer, this.index);
            }
        });
        this.tempChips = structuredClone(this.commonService.getChipsForFilter());
        console.log('focused search is here tempChips ', this.tempChips);
        if (this.tempChips && this.tempChips.length > 0) {
            this.chips = this.tempChips;
        }
    }
    ngAfterViewInit() {
        console.log('$afterViewInit ');
        if (this.inputElement) {
            this.inputElement.nativeElement.focus();
        }
    }
    changedNgModel(event) {
        console.log('detecting change in model', event);
        this.commonService.setChipsForFilter(this.chips);
    }
    ngOnChanges(changes) {
        if (changes['isMenuOpen']) {
            console.log('Firstelememt in focused search', this.firstElement, this.inputElement, this.isMenuOpen);
            this.textTyped.emit('');
            if (this.inputElement) {
                setTimeout(() => {
                    this.inputElement.nativeElement.focus();
                }, 0);
            }
        }
    }
    ngOnDestroy() {
        if (this.getChipDataSubscription) {
            this.getChipDataSubscription.unsubscribe();
        }
    }
    chipInput(event) { }
    backspaceCalled(event, index) {
        event.stopImmediatePropagation();
        if (event.key === 'Backspace') {
        }
        if (event instanceof KeyboardEvent && event.key == 'Enter') {
            if (this.inputElement) {
                this.inputElement.nativeElement.focus();
                this.stopPropogation(event);
            }
            if (this.chips[index].editableValue === '') {
                this.removeChip(index);
            }
        }
    }
    containerClicked(event) {
        event.stopPropagation();
        if (this.inputElement) {
            this.inputElement.nativeElement.focus();
        }
    }
    enterPressed(event) {
        if (this.fValue) {
            this.addChip(this.firstElement);
            if (this.inputElement) {
                this.inputElement.nativeElement.focus();
            }
            this.textTyped.emit('');
        }
        else if (!this.fValue) {
            if (this.chips) {
                this.enterPressedEmit.emit(this.chips);
            }
            else {
                this.enterPressedEmit.emit([]);
            }
        }
        this.commonService.setChipsForFilter(this.chips);
    }
    onInput(event, chip, index) {
        if (event instanceof InputEvent) {
            // Handle InputEvent logic
            const input = event.target.value.trim();
            this.textTyped.emit(input);
        }
        else if (event instanceof PointerEvent) {
            // Handle PointerEvent logic
            this.textTyped.emit('$pointer$');
            this.index = index;
        }
        this.showChipHighlighted.emit(chip);
    }
    stopPropogation(event) {
        event.stopPropagation();
    }
    changeNameInChip(data, index) {
        if (data) {
            if (index >= 0 && index < this.chips.length) {
                // Update only matching keys
                this.chips[index] = {
                    ...this.chips[index], // Preserve existing keys
                    ...data, // Update with matching keys from newContent
                };
                this.commonService.setChipsForFilter(this.chips);
            }
            else {
                console.warn(`Index ${index} is out of bounds for the chips array.`);
            }
        }
    }
    addChip(data) {
        if (data && this.fValue != '') {
            this.chips.push({
                id: data._id,
                name: data.name,
                editableValue: this.fValue,
                isEditing: true,
                type: 'value',
                key: data.key,
            });
            if (this.chips.length > 1) {
                if (this.chips[this.chips.length - 2].type === 'value') {
                    this.chips.splice(this.chips.length - 1, 0, {
                        id: (this.chips.length - 1).toString(),
                        name: '&',
                        type: 'operator',
                        editableValue: '',
                        isEditing: true,
                        key: 'and',
                    });
                }
            }
            this.commonService.setChipsForFilter(this.chips);
            this.fValue = '';
            console.log('Adding chip', data, this.fValue, this.chips);
        }
        if (this.inputElement) {
            this.inputElement.nativeElement.focus();
        }
    }
    toggleOperator(index) {
        if (this.chips[index] && this.chips[index].type === 'operator') {
            this.chips[index].name = this.chips[index].name === '||' ? '&' : '||';
            this.chips[index].key = this.chips[index].key === 'or' ? 'and' : 'or';
            this.commonService.setChipsForFilter(this.chips);
        }
    }
    removeChip(index) {
        // Remove the selected chip
        this.chips.splice(index, 1);
        // Handle operators
        if (this.chips.length > 0) {
            if (index > 0 && this.chips[index - 1]?.type === 'operator') {
                // Remove the preceding operator
                this.chips.splice(index - 1, 1);
            }
            else if (index < this.chips.length &&
                this.chips[index]?.type === 'operator') {
                // Remove the succeeding operator
                this.chips.splice(index, 1);
            }
        }
        if (this.inputElement) {
            this.inputElement.nativeElement.focus();
        }
        this.commonService.setChipsForFilter(this.chips);
        console.log('Filter data in filter.component.ts Chip removed. Updated chips:', this.chips, this.inputElement);
    }
    clearChips(event) {
        console.log('Clearing Chip');
        if (event) {
            event.stopPropagation();
        }
        const filterData = this.commonService.getFilter()[this.sourceFieldView];
        console.log('Filter Data in focused search ', filterData);
        if (this.chips && this.chips.length > 0) {
            this.chips = [];
            this.commonService.setChipsForFilter([]);
            if (filterData &&
                (filterData.parameters ||
                    (filterData.parameters != undefined &&
                        filterData.parameters.length == 0))) {
                this.enterPressedEmit.emit([]);
            }
        }
    }
};
__decorate([
    Input()
], FocusedSearchComponent.prototype, "firstElement", void 0);
__decorate([
    Output()
], FocusedSearchComponent.prototype, "textTyped", void 0);
__decorate([
    Output()
], FocusedSearchComponent.prototype, "enterPressedEmit", void 0);
__decorate([
    Output()
], FocusedSearchComponent.prototype, "showChipHighlighted", void 0);
__decorate([
    Input()
], FocusedSearchComponent.prototype, "isMenuOpen", void 0);
__decorate([
    Input()
], FocusedSearchComponent.prototype, "sourceFieldView", void 0);
__decorate([
    ViewChild('inputElement', { static: false })
], FocusedSearchComponent.prototype, "inputElement", void 0);
FocusedSearchComponent = __decorate([
    Component({
        selector: 'app-focused-search',
        templateUrl: './focused-search.component.html',
        styleUrls: ['./focused-search.component.scss'],
    })
], FocusedSearchComponent);
export { FocusedSearchComponent };
//# sourceMappingURL=focused-search.component.js.map