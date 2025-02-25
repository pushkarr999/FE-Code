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
  @Input() isGradient: boolean = false;

  @ViewChild('colorPickerContainer', { static: false }) colorPickerContainer!: ElementRef;
  colorPicker!: any;
  selectedColor!: string

  REV_VAL_REPRESENTATION = REV_VAL_REPRESENTATION;
  VISIBILITY_ENUM = VISIBILITY_ENUM;
  dropdownValue!: any;
  activeTabIndex!: number;

  gradientStops = [
    { position: 0, color: '#ff0000', opacity: 100 },
    { position: 100, color: '#0000ff', opacity: 100 }
  ];


  closeButtonPolicy: { [key: string]: any } = {
    theme: {
      '--button-click-color': '#CED4DA',
      '--button-disabled-color': '#636363',
      '--button-background-color': '#FFFFFF ',
      '--button-hover-color': '#F8F9FA',
      '--button-active-color': '#E9ECEF',
      color: '#326EE9',
      'border-radius': '4px !important',
      'padding-inline': '8px',
    },
    isVisible: true,
    valRepresentation: 2,
    fIcon: 'saveBlue',
    name: 'Save',
    visibility: 1,
    canEdit: false,
    stroke: false,
  };
    initializationCheckInterval: any;



  ngOnInit() {
  }


  // updateColor(){
  //   console.log('updateColor', this.selectedColor);
  //   this.colorPicker.color.hexString = this.selectedColor;
  // }


  ngAfterViewInit() {
      if (this.colorPickerContainer) {
        this.initializeIro();
      }
  }




  writeValue(input: any) {
    this.element.fValue = input;
    if (input != null) {
      console.log('$settingDropdown writeValue ', input);
      // this.findMatchingLabel(input);
    }
  }

  ngOnChanges(changes: SimpleChanges): void {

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


  stopPropagation(event: any) {
    event.stopPropagation();
  }


  showSolidColorMenu(){
    this.isGradient = false;

    setTimeout(() => {
      if (this.colorPickerContainer) {
        this.initializeIro();
        // this.updateColor()

      }
    }, 20);
  }

  showGradientMenu() {
    this.isGradient = true;
  }


  initializeIro(){
    this.colorPicker = iro.ColorPicker(this.colorPickerContainer.nativeElement, {
      width: 200,
      handleSvg: '#handle',
      borderWidth: 1,
      borderColor: "#ADB5BD",
      layout: [
        {
          component: iro.ui.Box,
          options: {
            boxHeight: 100,
            padding:0,
          }
        },
        {
          component: iro.ui.Slider,
          options: {
            id: 'hue-slider',
            sliderType: 'hue',
            handleRadius:7,
            handleColor:'#fff',
            sliderSize:12,
          }
        },
        {
          component: iro.ui.Slider,
          options: {
            id: 'opacity-slider',
            sliderType: 'alpha',
            handleRadius:7,
            handleColor:'#fff',
            sliderSize:12,
          }
        },
      ]
    });

    // Listen for color changes
    this.colorPicker.on('color:change', (color: any) => {
      // console.log("Selected color:", color.hexString);
      // this.updateColor()
    });
    console.log('iro initialization complete');
  }













  updateGradient() {
    this.element.fValue = `linear-gradient(to right, ${this.gradientStops
      .map(stop => `${this.hexToRgba(stop.color, stop.opacity)} ${stop.position}%`)
      .join(', ')})`;
  }

  hexToRgba(hex: string, opacity: number) {
    const r = parseInt(hex.substring(1, 3), 16);
    const g = parseInt(hex.substring(3, 5), 16);
    const b = parseInt(hex.substring(5, 7), 16);
    return `rgba(${r},${g},${b},${opacity / 100})`;
  }

  addStop() {
    if (this.gradientStops.length < 8) {
      this.gradientStops.push({ position: 50, color: '#ffffff', opacity: 100 });
      this.updateGradient();
    }
  }

  removeStop(index: number) {
    if (this.gradientStops.length > 2) {
      this.gradientStops.splice(index, 1);
      this.updateGradient();
    }
  }

  startDrag(event: MouseEvent, index: number) {
    event.preventDefault();
    const onMouseMove = (e: MouseEvent) => {
      const newPosition = Math.max(0, Math.min(100, ((e.clientX - 50) / 300) * 100));
      this.gradientStops[index].position = newPosition;
      this.updateGradient();
    };
    const onMouseUp = () => document.removeEventListener('mousemove', onMouseMove);
    document.addEventListener('mousemove', onMouseMove);
    document.addEventListener('mouseup', onMouseUp, { once: true });
  }
}
