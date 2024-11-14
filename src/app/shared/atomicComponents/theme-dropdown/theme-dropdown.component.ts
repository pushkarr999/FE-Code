import { Component, Input, SimpleChanges } from '@angular/core';
import { VISIBILITY_ENUM } from 'src/app/utilities/constants/constants';
import { MatSelect, MatSelectChange } from '@angular/material/select';
import FieldInterface from 'src/app/utilities/interfaces/field.interface';
import IValueOptions from 'src/app/utilities/interfaces/common.interface';
import { OnChanges } from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';

@Component({
  selector: 'app-theme-dropdown',
  templateUrl: './theme-dropdown.component.html',
  styleUrls: ['./theme-dropdown.component.scss'],
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      multi: true,
      useExisting: ThemeDropdownComponent,
    },
  ],
})
export class ThemeDropdownComponent implements OnChanges, ControlValueAccessor {
  @Input() element!: any;
  VISIBILITY_ENUM = VISIBILITY_ENUM;
  dropdownValue!: any;
  valueIndex!: number;
  keyToMap: keyof IValueOptions = 'key';
  ngOnInit() {
    // this.findMatchingLabel(this.element.fValue)
  }

  // getObjectById(id: string) {
  //   console.log('gettingObjectById ', this.keyToMap);
  //   console.log(
  //     '$dropdown themeeee',
  //     this.element.valueOptions?.find(
  //       (option: IValueOptions) => option[this.keyToMap] === id,
  //     ),
  //   );

  //   return this.element.valueOptions?.find(
  //     (option: IValueOptions) => option[this.keyToMap] === id,
  //   );
  // }

  getGradientColor(color: any): string {
    return `linear-gradient(to right, ${color?.join(', ')})`;
  }
  callDropDownCta(event: MatSelectChange, dropdown: FieldInterface) {
    console.log('Dropdown cta called', event);

    console.log('$id fvalue', this.element.fValue, event.value);

    this.element.fValue = event.value;
    // this.findMatchingLabel(event.value)

    this.onChange(this.element.fValue);
  }
  // findMatchingLabel(input:any){
  //   const matchedOption = this.element.valueOptions?.find(
  //     (option: IValueOptions) =>
  //       JSON.stringify(option[this.keyToMap]) === JSON.stringify(input)
  //   );
  //   if(matchedOption){
  //     // this.element.fValue=matchedOption.label;
  //     this.dropdownValue=matchedOption.label
  //     console.log('$settingDropdown writeValue ',matchedOption, this.element.fValue)
  //     this.onChange(this.element.fValue)
  //   }
  // }
  writeValue(input: any) {
    this.element.fValue = input;
    if (input != null && Array.isArray(input)) {
      console.log('$settingDropdown writeValue ', input);
      // this.findMatchingLabel(input)
      // this.onChange(this.element.fValue)
      // this.element.fValue = input.map((i) => i[this.keyToMap]);
    } else if (input != null && typeof input === 'object') {
      // this.element.fValue = input.key;
    } else {
      // this.element.fValue = input;
    }
    console.log(
      '$dropdownd writeValue fvalue',
      this.element.fValue,
      this.dropdownValue,
      ' element ',
      this.element,
    );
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
}
