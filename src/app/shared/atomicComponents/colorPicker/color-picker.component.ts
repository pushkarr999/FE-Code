import { Component, ElementRef, Input, SimpleChanges, ViewChild } from '@angular/core';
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
import iro from '@jaames/iro';



@Component({
  selector: 'app-color-picker',
  templateUrl: './color-picker.component.html',
  styleUrls: ['./color-picker.component.scss'],
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      multi: true,
      useExisting: ColorPickerComponent,
    },
  ],
})
export class ColorPickerComponent implements ControlValueAccessor {
  @Input() element!: any;
  @Input() magicModeEnabled!: any;

  @ViewChild('colorPickerContainer', { static: false }) colorPickerContainer!: ElementRef;
  colorPicker!: any;
  selectedColor!: string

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
  }


  updateColor(){
    this.colorPicker.color.hexString = this.selectedColor;
  }


  ngAfterViewInit() {
    this.colorPicker = iro.ColorPicker(this.colorPickerContainer.nativeElement, {
      width: 200,
      handleSvg: '#handle',
      color: "rgb(255, 0, 0)",
      borderWidth: 1,
      borderColor: "#fff",
      layout: [
        {
          component: iro.ui.Box,
          options: {
            boxHeight: 100,
            
          }
        },
        {
          component: iro.ui.Slider,
          options: {
            id: 'hue-slider',
            sliderType: 'hue',
            handleRadius:7,
            handleColor:'#fff'
          }
        },
        {
          component: iro.ui.Slider,
          options: {
            sliderType: 'alpha',
          }
        },
      ]
    });

    // Listen for color changes
    this.colorPicker.on('color:change', (color: any) => {
      console.log("Selected color:", color.hexString);
    });
  }



  onOptionSelect(selectedKey: any) {
    this.dropdownValue = selectedKey;
    this.onChange(selectedKey); // Notify the change if using ControlValueAccessor
  }
  getGradientColor(color: any): string {
    if (!Array.isArray(color) || color.length === 0) {
      return 'transparent'; // Fallback for empty or invalid input
    }

    const gradientColors = color.length === 1 ? [color[0], color[0]] : color;

    return `linear-gradient(to right, ${gradientColors.join(', ')})`;
  }


  writeValue(input: any) {
    this.element.fValue = input;
    if (input != null) {
      console.log('$settingDropdown writeValue ', input);
      // this.findMatchingLabel(input);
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


  inputClicked(event: MouseEvent) {
    console.log('inputClicked');
    event.preventDefault();
    event.stopPropagation();
  }


}
