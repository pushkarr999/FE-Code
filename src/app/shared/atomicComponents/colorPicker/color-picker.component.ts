import {
  Component,
  ElementRef,
  Input,
  SimpleChanges,
  ViewChild,
} from '@angular/core';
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
import { MatMenu, MatMenuTrigger } from '@angular/material/menu';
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

  @ViewChild('menuTrigger') menuTrigger!: MatMenuTrigger; // Reference to the MatMenuTrigger

  @ViewChild('colorPickerContainer', { static: false })
  colorPickerContainer!: ElementRef;
  colorPicker!: any;
  selectedColor!: string;
  tempfValue!: string;

  REV_VAL_REPRESENTATION = REV_VAL_REPRESENTATION;
  VISIBILITY_ENUM = VISIBILITY_ENUM;
  dropdownValue!: any;
  activeTabIndex: number = 0;

  gradientStops = [
    { position: 0, color: '#ff0000', opacity: 100 },
    { position: 80, color: '#0000ff', opacity: 100 },
    // { position: 60, color: '#0000ff', opacity: 100 }
  ];

  addButtonPolicy: { [key: string]: any } = {
    theme: {
      '--button-click-color': '#CED4DA',
      '--button-disabled-color': '#636363',
      '--button-background-color': '#FFFFFF ',
      '--button-hover-color': '#F8F9FA',
      '--button-active-color': '#E9ECEF',
      color: '#326EE9',
      'border-radius': '4px !important',
      'margin-left': '8px',
      // 'border': '1px solid #326EE9 !important',
    },
    isVisible: true,
    valRepresentation: 2,
    // fIcon: 'select-outlined',
    name: 'Add',
    visibility: 1,
    canEdit: false,
    stroke: false,
  };
  selectButtonPolicy: { [key: string]: any } = {
    theme: {
      '--button-click-color': '#CED4DA',
      '--button-disabled-color': '#636363',
      '--button-background-color': '#FFFFFF ',
      '--button-hover-color': '#F8F9FA',
      '--button-active-color': '#E9ECEF',
      color: '#326EE9',
      'border-radius': '4px !important',
      'padding-inline': '8px',
      border: '1px solid #326EE9 !important',
    },
    isVisible: true,
    valRepresentation: 2,
    fIcon: 'select-outlined',
    name: 'Select',
    visibility: 1,
    canEdit: false,
    stroke: false,
  };
  initializationCheckInterval: any;

  ngOnInit() {}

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

  ngOnChanges(changes: SimpleChanges): void {}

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

  showSolidColorMenu() {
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
    this.gradientStops = [];
    // let result = this.convertHex(this.element.fValue)
    let result = this.convertInputToGradientStops(this.element.fValue);
    this.gradientStops = result;
    console.log(result, 'asdasd');
    // this.gradientStops.push({ position: 0, color: '#ff0000', opacity: 100 });
  }

  initializeIro() {
    // console.log('initializeIroAA',this.element.fValue);

    this.colorPicker = iro.ColorPicker(
      this.colorPickerContainer.nativeElement,
      {
        width: 200,
        handleSvg: '#handle',
        borderWidth: 1,
        color: this.element.fValue,
        borderColor: '#ADB5BD',
        layout: [
          {
            component: iro.ui.Box,
            options: {
              boxHeight: 100,
              padding: 0,
            },
          },
          {
            component: iro.ui.Slider,
            options: {
              id: 'hue-slider',
              sliderType: 'hue',
              handleRadius: 7,
              handleColor: '#fff',
              sliderSize: 12,
            },
          },
          {
            component: iro.ui.Slider,
            options: {
              id: 'opacity-slider',
              sliderType: 'alpha',
              handleRadius: 7,
              handleColor: '#fff',
              sliderSize: 12,
            },
          },
        ],
      },
    );

    // Listen for color changes
    this.colorPicker.on('color:change', (color: any) => {
      // console.log("Selected color:", color.hexString);
      // this.updateColor()
    });

    console.log('iro initialization complete', this.element.fValue);
  }

  updateGradient() {
    if (this.gradientStops.length > 1) {
      this.element.fValue = `linear-gradient(to right, ${this.gradientStops
        .map(
          (stop) =>
            `${this.convertHexOpacity(stop.color, stop.opacity)} ${stop.position}%`,
        )
        .join(', ')})`;
    } else {
      this.element.fValue = this.convertHexOpacity(
        this.gradientStops[0].color,
        this.gradientStops[0].opacity,
      );
    }
  }

  hexToRgba(hex: string, opacity: number) {
    const r = parseInt(hex.substring(1, 3), 16);
    const g = parseInt(hex.substring(3, 5), 16);
    const b = parseInt(hex.substring(5, 7), 16);
    return `rgba(${r},${g},${b},${opacity / 100})`;
  }

  addStop() {
    if (this.gradientStops.length < 8) {
      const lastStop = this.gradientStops[this.gradientStops.length - 1];
      const newPosition = lastStop ? Math.min(lastStop.position + 10, 100) : 50;
      this.gradientStops.push({
        position: newPosition,
        color: '#ffffff',
        opacity: 100,
      });
      this.updateGradient();
    }
  }

  removeStop(index: number) {
    if (this.gradientStops.length > 1) {
      this.gradientStops.splice(index, 1);
      this.updateGradient();
    }
  }

  startDrag(event: MouseEvent, index: number) {
    event.preventDefault();
    const gradientBar = document.getElementById('gradientBar');
    if (!gradientBar) return;

    const barRect = gradientBar.getBoundingClientRect();

    const onMouseMove = (e: MouseEvent) => {
      const newPosition = Math.floor(
        Math.max(
          0,
          Math.min(100, ((e.clientX - barRect.left) / barRect.width) * 100),
        ),
      );
      this.gradientStops[index].position = newPosition;
      this.updateGradient();
    };

    const onMouseUp = () => {
      document.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseup', onMouseUp);
    };

    document.addEventListener('mousemove', onMouseMove);
    document.addEventListener('mouseup', onMouseUp);
  }

  getAlphaPercentage(): number {
    return Math.round(this.colorPicker?.color?.alpha * 100); // Ensures the value is a whole number
  }

  assignColor(color: string) {
    console.log('selected Color:', color);

    if (!/linear-gradient/.test(color)) {
      this.colorPicker.color.hexString = color;
    }

    this.element.fValue = color;
    this.menuTrigger.closeMenu();
  }

  addToLibrary() {
    // Get the hex and alpha from iro.js
    const hexString = this.colorPicker?.color?.hexString; // 6-digit hex color (e.g., #RRGGBB)
    const opacity = this.colorPicker?.color?.alpha; // Alpha value (0 to 1)

    let result = this.convertHexOpacity(hexString, opacity);
  }
  selectColor() {
    // Get the hex and alpha from iro.js
    const hexString = this.colorPicker?.color?.hexString; // 6-digit hex color (e.g., #RRGGBB)
    const opacity = this.colorPicker?.color?.alpha; // Alpha value (0 to 1)

    // // Convert alpha to a range of 0-255 and format it as a 2-digit hex value
    // const alphaHex = Math.round(opacity * 255).toString(16).padStart(2, '0');

    // // Combine the 6-digit hex with the 2-digit alpha
    // const hexWithAlpha = `${hexString}${alphaHex}`;

    if (!this.isGradient)
      this.element.fValue = this.convertHexOpacity(hexString, opacity);

    this.menuTrigger.closeMenu();
  }

  convertHexOpacity(hex: string, opacity: number): string {
    console.log(hex, opacity, 'convertHexOpacity');
    let normalizedOpacity: any;
    if (opacity > 1) {
      // Ensure opacity is within the range 0-1 (not 0-100)
      normalizedOpacity = Math.min(Math.max(opacity / 100, 0), 1); // Normalize opacity to 0-1 range
    } else {
      normalizedOpacity = opacity;
    }
    // Convert opacity to a hex value (from 0 to 255)
    const alphaHex = Math.round(normalizedOpacity * 255)
      .toString(16)
      .padStart(2, '0');

    // Combine the 6-digit hex with the 2-digit alpha
    const hexWithAlpha = `${hex}${alphaHex}`;
    console.log(hexWithAlpha, hex, alphaHex, 'convertHexOpacityoutput');

    return hexWithAlpha;
  }

  // convertHex(input:any) {
  //   // Check if the input is a valid 8-digit hex (including alpha channel)
  //   if (input.length === 8 && /^#[0-9A-Fa-f]{8}$/.test(input)) {
  //       // Extract the 6-digit hex and the alpha value
  //       const hex = input.slice(0, 7); // Extracts the color part (e.g. #RRGGBB)
  //       const alpha = parseInt(input.slice(7), 16) / 255; // Convert alpha part to opacity (0-1 scale)
  //       return { hex: hex, opacity: alpha };
  //   }
  //   // If it's a valid 6-digit hex, return with 100% opacity
  //   else if (input.length === 7 && /^#[0-9A-Fa-f]{6}$/.test(input)) {
  //       return { hex: input, opacity: 1 };
  //   } else {
  //       throw new Error('Invalid hex code');
  //   }
  // }

  convertInputToGradientStops(input: any) {
    // Case 1: If the input is a 6-digit hex code
    if (/^#[0-9A-Fa-f]{6}$/i.test(input)) {
      return [
        {
          color: input,
          opacity: 100,
          position: 100,
        },
      ];
    }

    // Case 2: If the input is an 8-digit hex code
    if (/^#[0-9A-Fa-f]{8}$/i.test(input)) {
      const color = input.slice(0, 7); // Extracts the color part (#RRGGBB)
      const alpha = Math.round((parseInt(input.slice(7), 16) / 255) * 100); // Convert alpha to opacity
      return [
        {
          color: color,
          opacity: alpha,
          position: 100,
        },
      ];
    }

    // Case 3: If the input is a linear-gradient string
    if (/linear-gradient/.test(input)) {
      return this.gradientToStops(input);
    }

    throw new Error('Invalid input');
  }

  // Convert gradient string to stops
  gradientToStops(gradientString: any) {
    console.log('gradientToStops', gradientString);

    // Normalize whitespace to ensure clean input
    const normalizedGradientString = gradientString.replace(/\s+/g, ' ').trim();

    // Regex to match the full linear-gradient syntax (including the direction and stops)
    const gradientRegex = /linear-gradient\([^\)]*\)/;

    // Regex to match each color stop in the linear-gradient, capturing 8-digit hex (color + alpha) and position (percentage)
    const stopRegex = /#([0-9A-Fa-f]{6})([0-9A-Fa-f]{2})\s*(\d+)%?/g;

    const stops: any = [];

    // Match the entire gradient string
    const match = normalizedGradientString.match(gradientRegex);

    if (match) {
      // Extract the part inside the parentheses after "linear-gradient(...)"
      const stopsString = match[0].slice('linear-gradient('.length, -1).trim();

      // Split by comma and trim any excess spaces around the stop values
      const stopArray = stopsString.split(/\s*,\s*/);

      // Loop through the stopArray to capture all color stops
      stopArray.forEach((stop: any) => {
        let rgbaMatch;
        while ((rgbaMatch = stopRegex.exec(stop)) !== null) {
          // Destructure the match result into individual parts: color (RGB), alpha (opacity), and position
          const [_, color, alphaHex, position] = rgbaMatch;
          const colorHex = `#${color}`; // Combine the RGB portion into a hex code (e.g., #FF7F50)
          const alpha = Math.round((parseInt(alphaHex, 16) / 255) * 100); // Convert alpha from 0-255 to 0-100 (percent)
          const positionValue = parseFloat(position) || 0; // Ensure the position is a number

          // Push the result into the stops array with color, opacity, and position
          stops.push({
            color: colorHex,
            opacity: alpha,
            position: positionValue,
          });
        }
      });
    }

    return stops;
  }

  // Convert RGB to hex
  rgbToHex(r: any, g: any, b: any) {
    return `#${((1 << 24) | (r << 16) | (g << 8) | b).toString(16).slice(1).toUpperCase()}`;
  }
}
