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
  @Input() inMagicModal: boolean = false;

  displayLabel: string = '';
  menuOpened: boolean = false;

  @ViewChild('menuTrigger') menuTrigger!: MatMenuTrigger; // Reference to the MatMenuTrigger

  @ViewChild('colorPickerContainer', { static: false })
  colorPickerContainer!: ElementRef;
  colorPicker!: any;
  colorPickerColor!: string;
  colorPickerOpacity!: string;

  REV_VAL_REPRESENTATION = REV_VAL_REPRESENTATION;
  VISIBILITY_ENUM = VISIBILITY_ENUM;

  ngOnInit() {
    console.log('Initializations', this.element);
    this.colorPickerColor = '#000000';
    this.colorPickerOpacity = '100';
    // this.element.fValue = "#DC143C99"
    this.calculateDisplayLabel();
  }

  calculateDisplayLabel() {
    if (
      this.element?.['1240']?.valRepresentation ==
        REV_VAL_REPRESENTATION['LIST_COLORPICKER'] ||
      this.element?.['1240']?.valRepresentation ==
        REV_VAL_REPRESENTATION['THRESHOLD_COLORPICKER']
    ) {
      if (
        this.element?.fValue &&
        typeof this.element.fValue === 'object' &&
        !Array.isArray(this.element.fValue)
      ) {
        this.displayLabel = Object.entries(this.element.fValue)
          .map(([key, value]) => `${key}: ${value}`)
          .join(', ');
      }
      //  else {
      //   this.displayLabel = String(this.element?.fValue ?? '');
      // }
    } else {
      const found = this.element.valueOptions.find(
        (item: any) =>
          item?.key?.toLowerCase() == this.element?.fValue?.toLowerCase(),
      );
      console.log(found, 'ada', this.element.fValue, this.element.valueOptions);
      this.displayLabel = found ? found.label : this.element.fValue;
    }
  }

  ngAfterViewInit() {
    // if (this.colorPickerContainer) {
    //   this.initializeIro();
    // }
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
    this.calculateDisplayLabel();
    console.log('$settingDropdown writeValue ', input);
    if (input != null) {
    }
  }

  ngOnChanges(changes: SimpleChanges): void {
    console.log('chanesasd');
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

  setViewMode() {
    // triggering change to notify colormenu component
    this.menuOpened = !this.menuOpened;

    if (
      this.element?.['1240'].valRepresentation !=
        REV_VAL_REPRESENTATION['LIST_COLORPICKER'] &&
      this.element?.['1240'].valRepresentation !=
        REV_VAL_REPRESENTATION['THRESHOLD_COLORPICKER'] &&
      this.element.fValue != null &&
      this.element.fValue.startsWith('linear-gradient')
    ) {
      this.isGradient = true;
    } else {
      this.isGradient = false;
    }
    console.log('setViewMode', this.isGradient);
  }

  closed() {
    this.menuOpened = !this.menuOpened;
  }

  closeMenu() {
    console.log('closeMenucalled');
    this.onChange(this.element.fValue);
    this.menuTrigger.closeMenu();
    this.calculateDisplayLabel();
  }
}
