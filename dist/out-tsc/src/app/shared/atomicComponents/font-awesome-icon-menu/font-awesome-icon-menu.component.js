import { __decorate } from "tslib";
import { Component, Input } from '@angular/core';
import { REV_VAL_REPRESENTATION, VISIBILITY_ENUM, } from 'src/app/utilities/constants/constants';
import { NG_VALUE_ACCESSOR } from '@angular/forms';
import { arraysAreDifferent } from 'src/app/utilities/helpers';
let FontAwesomeIconMenuComponent = class FontAwesomeIconMenuComponent {
    constructor() {
        this.REV_VAL_REPRESENTATION = REV_VAL_REPRESENTATION;
        this.VISIBILITY_ENUM = VISIBILITY_ENUM;
        this.keyToMap = 'key';
        this.isChecked = false;
        this.onChange = (input) => {
            console.log('$dropdownd VALUE onchange', input);
        };
    }
    ngOnInit() {
        // this.findMatchingLabel(this.element.fValue)
        // this.dropdownValue = 2;
        this.filteredOptions = this.element.valueOptions;
        this.filteredOptions.forEach((obj) => (obj.hidden = false));
        if (this.element.valueOptions &&
            this.element.valueOptions.some((option) => option.key === this.element.fValue && 'fIcon' in option)) {
            this.filteredFIcon = this.findFIcon(this.element.valueOptions, this.element.fValue);
        }
        else {
            this.filteredFIcon = this.element.fValue;
        }
        this.fValueToShow = this.findLabel(this.element.valueOptions, this.element.fValue);
    }
    onOptionSelect(selectedKey) {
        this.dropdownValue = selectedKey;
        this.onChange(selectedKey); // Notify the change if using ControlValueAccessor
    }
    findFIcon(array, key) {
        for (const obj of array) {
            if (obj.key === key) {
                return obj.fIcon;
            }
        }
        return null; // Return null if no matching key is found
    }
    findLabel(array, key) {
        for (const obj of array) {
            if (obj.key === key) {
                return obj.label;
            }
        }
        return null; // Return null if no matching key is found
    }
    getObjectById(id) {
        return this.element.valueOptions?.find((option) => option[this.keyToMap] === id);
    }
    getGradientColor(color) {
        if (!Array.isArray(color) || color.length === 0) {
            return 'transparent'; // Fallback for empty or invalid input
        }
        const gradientColors = color.length === 1 ? [color[0], color[0]] : color;
        return `linear-gradient(to right, ${gradientColors.join(', ')})`;
    }
    callDropDownCta(event, dropdown) {
        console.log('Dropdown cta called', event);
        // this.element.fValue = this.getKeyByLabel(event.value)
        this.element.fValue = this.element.valueOptions[event.value].key;
        this.filteredFIcon = this.findFIcon(this.element.valueOptions, this.element.fValue);
        this.fValueToShow = this.findLabel(this.element.valueOptions, this.element.fValue);
        // this.element.fValue = event.value;
        // this.findMatchingLabel(this.element.fValue)
        this.onChange(this.element.fValue);
    }
    getKeyByLabel(label) {
        const matchedOption = this.element.valueOptions?.find((option) => option.label === label);
        return matchedOption ? matchedOption.key : undefined;
    }
    findMatchingLabel(input) {
        console.log('$Dropdown  ', input);
        const index = this.element.valueOptions.findIndex((option) => {
            return !arraysAreDifferent(option.key, input);
        });
        if (index != undefined) {
            this.dropdownValue = index;
            this.onChange(this.element.fValue);
        }
    }
    writeValue(input) {
        this.element.fValue = input;
        if (input != null) {
            console.log('$settingDropdown writeValue ', input);
            this.findMatchingLabel(input);
        }
    }
    ngOnChanges(changes) {
        console.log('On changes in dropdown ', changes);
        if (changes['element']) {
            if (this.element.key == 'parameters')
                console.log('$settingDropdown ngonchanges');
        }
    }
    registerOnChange(onChange) {
        this.onChange = onChange;
    }
    registerOnTouched(onTouched) { }
    filterOptions(event) {
        const query = this.searchQuery.toLowerCase();
        // Ensure that valueOptions exists before trying to filter
        if (this.element.valueOptions && this.searchQuery != '') {
            // Filter options based on the search query
            this.filteredOptions = this.element.valueOptions.map((option) => {
                const matches = option.label.toLowerCase().includes(query);
                // Set the 'hidden' property to true for non-matching options
                return {
                    ...option,
                    hidden: !matches,
                };
            });
        }
        else if (this.searchQuery == '') {
            this.filteredOptions = this.filteredOptions.map((option) => {
                return {
                    ...option,
                    hidden: false,
                };
            });
        }
    }
    inputClicked(event) {
        console.log('inputClicked');
        event.preventDefault();
        event.stopPropagation();
    }
    onClose() {
        this.searchQuery = '';
        //clearing filters on options
        this.filteredOptions = this.filteredOptions.map((option) => {
            return {
                ...option,
                hidden: false,
            };
        });
        console.log('Select dropdown closed', this.searchQuery, this.filteredOptions);
    }
    onSelectToggle(opened) {
        if (!opened) {
            console.log('Select dropdown closed');
            // You can perform any action when the dropdown closes here
            if (this.element['1240'].valRepresentation == 42) {
                this.onClose();
            }
        }
    }
};
__decorate([
    Input()
], FontAwesomeIconMenuComponent.prototype, "element", void 0);
__decorate([
    Input()
], FontAwesomeIconMenuComponent.prototype, "magicModeEnabled", void 0);
FontAwesomeIconMenuComponent = __decorate([
    Component({
        selector: 'app-font-awesome-icon-menu',
        templateUrl: './font-awesome-icon-menu.component.html',
        styleUrls: ['./font-awesome-icon-menu.component.scss'],
        providers: [
            {
                provide: NG_VALUE_ACCESSOR,
                multi: true,
                useExisting: FontAwesomeIconMenuComponent,
            },
        ],
    })
], FontAwesomeIconMenuComponent);
export { FontAwesomeIconMenuComponent };
//# sourceMappingURL=font-awesome-icon-menu.component.js.map