import { Component, Input, SimpleChanges } from '@angular/core';
import {
  REV_VAL_REPRESENTATION,
  VISIBILITY_ENUM,
} from 'src/app/utilities/constants/constants';
import { MatSelect, MatSelectChange } from '@angular/material/select';
import FieldInterface from 'src/app/utilities/interfaces/field.interface';
import IValueOptions from 'src/app/utilities/interfaces/common.interface';
import { OnChanges } from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';
import { arraysAreDifferent } from 'src/app/utilities/helpers';

@Component({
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
export class FontAwesomeIconMenuComponent implements ControlValueAccessor {
  @Input() element!: any;
  @Input() magicModeEnabled!: any;
  @Input() inMagicModal!:boolean 

  REV_VAL_REPRESENTATION = REV_VAL_REPRESENTATION;
  VISIBILITY_ENUM = VISIBILITY_ENUM;
  dropdownValue!: any;
  valueIndex!: number;
  keyToMap: keyof IValueOptions = 'key';
  isChecked: boolean = false;
  searchQuery!: string;
  filteredOptions: any;
  filteredFIcon!: string;
  fValueToShow!: string;
  ngOnInit() {
    // this.findMatchingLabel(this.element.fValue)

    // this.dropdownValue = 2;
    this.filteredOptions = this.element.valueOptions;
    this.filteredOptions.forEach((obj: any) => (obj.hidden = false));
    if (
      this.element.valueOptions &&
      this.element.valueOptions.some(
        (option: { key: any }) =>
          option.key === this.element.fValue && 'fIcon' in option,
      )
    ) {
      this.filteredFIcon = this.findFIcon(
        this.element.valueOptions,
        this.element.fValue,
      );
    } else {
      this.filteredFIcon = this.element.fValue;
    }

    this.fValueToShow = this.findLabel(
      this.element.valueOptions,
      this.element.fValue,
    );
  }
  onOptionSelect(selectedKey: any) {
    this.dropdownValue = selectedKey;
    this.onChange(selectedKey); // Notify the change if using ControlValueAccessor
  }
  findFIcon(array: any, key: any) {
    for (const obj of array) {
      if (obj.key === key) {
        return obj.fIcon;
      }
    }
    return null; // Return null if no matching key is found
  }
  findLabel(array: any, key: any) {
    for (const obj of array) {
      if (obj.key === key) {
        return obj.label;
      }
    }
    return null; // Return null if no matching key is found
  }
  getObjectById(id: string) {
    return this.element.valueOptions?.find(
      (option: IValueOptions) => option[this.keyToMap] === id,
    );
  }

  getGradientColor(color: any): string {
    if (!Array.isArray(color) || color.length === 0) {
      return 'transparent'; // Fallback for empty or invalid input
    }

    const gradientColors = color.length === 1 ? [color[0], color[0]] : color;

    return `linear-gradient(to right, ${gradientColors.join(', ')})`;
  }

  callDropDownCta(event: MatSelectChange, dropdown: FieldInterface) {
    console.log('Dropdown cta called', event);

    // this.element.fValue = this.getKeyByLabel(event.value)
    this.element.fValue = this.element.valueOptions[event.value].key;
    this.filteredFIcon = this.findFIcon(
      this.element.valueOptions,
      this.element.fValue,
    );
    this.fValueToShow = this.findLabel(
      this.element.valueOptions,
      this.element.fValue,
    );
    // this.element.fValue = event.value;
    // this.findMatchingLabel(this.element.fValue)

    this.onChange(this.element.fValue);
  }
  getKeyByLabel(label: string): string | undefined {
    const matchedOption = this.element.valueOptions?.find(
      (option: IValueOptions) => option.label === label,
    );
    return matchedOption ? matchedOption.key : undefined;
  }

  findMatchingLabel(input: any) {
    console.log('$Dropdown  ', input);
    const index = this.element.valueOptions.findIndex((option: any) => {
      return !arraysAreDifferent(option.key, input);
    });
    if (index != undefined) {
      this.dropdownValue = index;
      this.onChange(this.element.fValue);
    }
  }
  writeValue(input: any) {
    this.element.fValue = input;
    if (input != null) {
      console.log('$settingDropdown writeValue ', input);
      this.findMatchingLabel(input);
    }
  }
  ngOnChanges(changes: SimpleChanges): void {
    console.log('On changes in dropdown ', changes);
    if (changes['element']) {
      if (this.element.key == 'parameters')
        console.log('$settingDropdown ngonchanges');
    }
  }
  onChange = (input: any) => {
    console.log('$dropdownd VALUE onchange', input);
  };
  registerOnChange(onChange: any) {
    this.onChange = onChange;
  }
  registerOnTouched(onTouched: any) {}
  filterOptions(event: MouseEvent): any {
    const query = this.searchQuery.toLowerCase();

    // Ensure that valueOptions exists before trying to filter
    if (this.element.valueOptions && this.searchQuery != '') {
      // Filter options based on the search query
      this.filteredOptions = this.element.valueOptions.map((option: any) => {
        const matches = option.label.toLowerCase().includes(query);

        // Set the 'hidden' property to true for non-matching options
        return {
          ...option,
          hidden: !matches,
        };
      });
    } else if (this.searchQuery == '') {
      this.filteredOptions = this.filteredOptions.map((option: any) => {
        return {
          ...option,
          hidden: false,
        };
      });
    }
  }

  inputClicked(event: MouseEvent) {
    console.log('inputClicked');
    event.preventDefault();
    event.stopPropagation();
  }

  onClose() {
    this.searchQuery = '';
    //clearing filters on options
    this.filteredOptions = this.filteredOptions.map((option: any) => {
      return {
        ...option,
        hidden: false,
      };
    });
    console.log(
      'Select dropdown closed',
      this.searchQuery,
      this.filteredOptions,
    );
  }
  onSelectToggle(opened: boolean) {
    if (!opened) {
      console.log('Select dropdown closed');
      // You can perform any action when the dropdown closes here
      if (this.element['1240'].valRepresentation == 42) {
        this.onClose();
      }
    }
  }
}
