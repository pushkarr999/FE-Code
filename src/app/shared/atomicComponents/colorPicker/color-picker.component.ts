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
  gradientColor!: string;
  colorPickerColor!: string;
  colorPickerOpacity!: string;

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

  childElement: FieldInterface = {
    fValue: '#d3d3d3',
    key: 'colorpicker',
    fieldviews_id: '00056369',
    isVisible: true,
    _id: '00057601',
    name: 'ColorPicker',
    valueType: 6,
    valueOptions: [
      {
        label: 'red',
        key: 'red',
      },
      {
        label: 'blue',
        key: 'blue',
      },
      {
        label: 'orange',
        key: 'orange',
      },
      {
        label: 'yellow',
        key: 'yellow',
      },
      {
        label: 'pink',
        key: 'pink',
      },
      {
        label: 'black',
        key: 'black',
      },
      {
        label: 'cyan',
        key: 'cyan',
      },
      {
        label: 'magenta',
        key: 'magenta',
      },
      {
        label: 'brown',
        key: 'brown',
      },
      {
        label: 'grey',
        key: 'grey',
      },
      {
        label: 'white',
        key: 'white',
      },
      {
        label: 'purple',
        key: 'purple',
      },
      {
        label: 'Marine Blue',
        key: '#0D4A8C',
      },
      {
        label: 'Random',
        key: '#F0F0F0',
      },
      {
        label: 'Gradient',
        key: 'linear-gradient(to right,      #FF7F50FF 0%,      #FF6347FF 20%,     #FF4500FF 40%,      #FFD700FF 60%,      #32CD32FF 80%,      #00BFFFFF 100%  )',
      },
    ],
  };

  ngOnInit() {
    console.log('Initializations', this.element);
    this.colorPickerColor = '#000000';
    this.colorPickerOpacity = '100';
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

  ngAfterViewChecked() {
    const activeTabContent = document.querySelector(
      '.mat-mdc-tab-body-active .mat-mdc-tab-body-content',
    );
    if (activeTabContent) {
      const contentElement = activeTabContent as HTMLElement;
      contentElement.style.visibility = 'visible'; // Explicitly set visibility
      contentElement.style.background = 'white';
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
    let result;
    if (this.element.fValue === null)
      result = this.convertInputToGradientStops('#000000ff');
    else result = this.convertInputToGradientStops(this.element.fValue);

    this.gradientStops = result;
    this.updateGradient();
    // this.gradientStops.push({ position: 0, color: '#ff0000', opacity: 100 });
  }

  setViewMode() {
    if (
      this.element.fValue != null &&
      this.element.fValue.startsWith('linear-gradient')
    ) {
      this.isGradient = true;
      this.gradientStops = [];
      this.gradientStops = this.convertInputToGradientStops(
        this.element.fValue,
      );
      this.updateGradient();
    } else {
      this.isGradient = false;
    }
  }

  initializeIro() {
    // Destroy the existing color picker instance if it exists
    if (this.colorPicker) {
      // this.colorPicker.destroy();
      this.colorPicker = null; // Optionally set it to null to clear the reference
    }

    console.log('initializeIroAA', this.element.fValue, this.colorPicker);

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
      this.colorPickerColor = color.hexString;
      // console.log("Selected color:", color.hexString);
      // this.updateColor()
    });

    console.log('iro initialization complete', this.element.fValue);
  }

  updateGradient() {
    if (this.gradientStops.length > 1) {
      this.gradientColor = `linear-gradient(to right, ${this.gradientStops
        .map(
          (stop) =>
            `${this.convertHexOpacity(stop.color, stop.opacity)} ${stop.position}%`,
        )
        .join(', ')})`;
    } else {
      this.gradientColor = this.convertHexOpacity(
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
      if (this.gradientStops.length == 1) {
        this.gradientStops.push({
          position: 0,
          color: '#ffffff',
          opacity: 100,
        });
      } else {
        const lastStop = this.gradientStops[this.gradientStops.length - 1];
        const secondLastStop =
          this.gradientStops[this.gradientStops.length - 2];
        // const newPosition = lastStop ? Math.min(lastStop.position + 10, 100) : 50;
        const newPosition = (lastStop.position + secondLastStop.position) / 2;
        let newColorObj = this.getGradientColor(
          this.gradientStops,
          newPosition,
        );
        this.gradientStops.push({
          position: newPosition,
          color: newColorObj.color,
          opacity: 100,
        });
      }
      this.gradientStops = this.sortGradientByPosition(this.gradientStops);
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
    // using .map function
    let stopsArray = this.gradientStops.map((stop) => {
      return stop.position;
    });
    let currentPostiton = this.gradientStops[index].position;
    console.log(this.gradientStops[index].position, 'newPositiona', stopsArray);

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

      //sorting if stops intersect
      console.log(this.gradientStops[index].position, 'newPosition');
      if (
        currentPostiton < stopsArray[index - 1] ||
        currentPostiton > stopsArray[index + 1]
      ) {
        console.log(this.gradientStops[index].position, 'newPositionyessss');

        // this.gradientStops= this.sortGradientByPosition(this.gradientStops)
        this.gradientStops.sort(
          (a, b) => Number(a.position) - Number(b.position),
        );
        console.log(
          this.gradientStops.sort(
            (a, b) => Number(a.position) - Number(b.position),
          ),
          structuredClone(this.gradientStops),
          'newPositionyessssfinal',
        );
      }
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

    setTimeout(() => {
      this.activeTabIndex = 0;
    }, 100);

    this.menuTrigger.closeMenu();
  }

  addToLibrary() {
    // Get the hex and alpha from iro.js
    const hexString = this.colorPicker?.color?.hexString; // 6-digit hex color (e.g., #RRGGBB)
    const opacity = this.colorPicker?.color?.alpha; // Alpha value (0 to 1)

    let result = this.convertHexOpacity(hexString, opacity);
  }
  deleteFromLibrary(key: string): void {
    this.element.valueOptions = this.element.valueOptions.filter(
      (value: any) => value.key != key,
    );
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

    if (this.isGradient) this.element.fValue = this.gradientColor;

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

  onColorInputChange(event: any): void {
    const input = event.target as HTMLInputElement;
    if (!input) return; // Ensure input exists

    let opacity: number = +this.colorPickerOpacity; // Convert to number

    console.log(
      'onColorInputChange',
      event,
      this.colorPickerColor,
      this.colorPickerOpacity,
      opacity,
    );

    // Ensure opacity is a valid number and within the range [0, 100]
    if (isNaN(opacity) || opacity < 0) {
      this.colorPickerOpacity = '0'; // Set to minimum if invalid or less than 0
    } else if (opacity > 100) {
      this.colorPickerOpacity = '100'; // Set to maximum if greater than 100
    } else {
      this.colorPickerOpacity = opacity.toString(); // Set within range, keeping as string
    }

    console.log(
      'onColorInputChange after',
      event,
      this.colorPickerColor,
      this.colorPickerOpacity,
    );

    //updating ui
    input.value = this.colorPickerOpacity.toString();

    if (this.colorPickerColor.length > 6)
      this.colorPicker.color.hexString = this.colorPickerColor;
    this.colorPicker.color.alpha = +this.colorPickerOpacity / 100;
  }

  stopChanged(positionVal: any, index: number, event: Event) {
    const input = event.target as HTMLInputElement; // Explicitly cast
    if (!input) return; // Ensure input is not null
    let numValue = Number(positionVal);
    numValue = Math.min(100, Math.max(0, numValue)); // Clamp the value
    this.gradientStops[index].position = numValue;
    input.value = numValue.toString();
  }

  sortGradientByPosition(arr: any) {
    console.log(
      'sortGradientByPosition',
      arr,
      arr.sort((a: any, b: any) => a.position - b.position),
    );
    return arr.sort((a: any, b: any) => a.position - b.position);
  }

  // type GradientStop = { position: number; color: string; opacity: number };

  hexToRgbColor = (hex: string): number[] =>
    hex.match(/\w\w/g)!.map((h) => parseInt(h, 16));
  rgbToHexColor = (rgb: number[]): string =>
    `#${rgb.map((c) => c.toString(16).padStart(2, '0')).join('')}`;
  lerp = (a: number, b: number, t: number): number =>
    Math.round(a + (b - a) * t);

  getGradientColor = (gradient: any, position: number): any => {
    console.log('getGradientColor', gradient, position);

    gradient.sort((a: any, b: any) => a.position - b.position);
    let [start, end] = [gradient[0], gradient.at(-1)!];

    if (position <= start.position) return start;
    if (position >= end.position) return end;

    [start, end] = [
      ...gradient.filter((g: any) => g.position <= position).slice(-1),
      gradient.find((g: any) => g.position > position) || end, // Ensure `end` is never undefined
    ];

    let t = (position - start.position) / (end.position - start.position);
    return {
      position,
      color: this.rgbToHexColor(
        this.hexToRgbColor(start.color).map((c, i) =>
          this.lerp(c, this.hexToRgbColor(end.color)[i], t),
        ),
      ),
      opacity: this.lerp(start.opacity, end.opacity, t),
    };
  };
}
