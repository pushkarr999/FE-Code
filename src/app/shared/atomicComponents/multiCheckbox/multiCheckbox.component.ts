import { Component, Input, OnInit, ElementRef, ViewChild } from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';
import {
  REV_TYPE_ENUM,
  TYPE_ENUM_ICON,
  VISIBILITY_ENUM,
} from 'src/app/utilities/constants/constants';
import FieldInterface from 'src/app/utilities/interfaces/field.interface';

@Component({
  selector: 'app-multiCheckbox',
  templateUrl: './multiCheckbox.component.html',
  styleUrls: ['./multiCheckbox.component.scss'],
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      multi: true,
      useExisting: MultiCheckboxComponent,
    },
  ],
})
export class MultiCheckboxComponent implements ControlValueAccessor, OnInit {
  @Input() element!: FieldInterface;
  @Input() rowValue!: any;
  @Input() magicModeEnabled!: boolean;

  @ViewChild('labelContent') labelContent!: ElementRef;
  tooltipText: any = '';

  VISIBILITY_ENUM = VISIBILITY_ENUM;
  REV_TYPE_ENUM = REV_TYPE_ENUM;
  TYPE_ENUM = TYPE_ENUM_ICON;
  checkboxStatus: boolean[] = [];

  ngOnInit(): void {
    console.log(
      'log for checkbox init, checking visibility',
      this.element.visibility,
      this.element,
    );
    if (this.element.fType == 4 && this.element.fValue == null) {
      this.element.fValue = [];
      console.log('fvalueset', this.element.fValue, this.element.valueOptions);
    } else if (
      this.element.type == REV_TYPE_ENUM['SELECTION'] &&
      this.element.fValue != null &&
      this.element.valueOptions
    ) {
      this.checkboxStatus = this.element?.valueOptions.map((item) =>
        this.element.fValue.includes(item.key),
      );
      console.log(
        'fvalueset forvalue',
        this.element.fValue,
        this.checkboxStatus,
      );
    }
    this.element = structuredClone(this.element);
    if (this.rowValue !== undefined) {
      if (this.element.valueOptions !== undefined)
        this.element.valueOptions[0].key =
          this.element.valueOptions[0].key + this.rowValue['_id'];
    }
  }
  toggleCheckbox(key: string): void {
    console.log('toggle checkbox ', key, this.element);

    // Check element type before proceeding
    if (this.element['1240'].elementType != 10) {
      if (this.element.canEdit) {
        // Initialize fValue properly as an array or boolean
        if (Array.isArray(this.element.fValue)) {
          const index = this.element.fValue.indexOf(key);

          // Toggle the presence of the key in the array
          if (index === -1) {
            this.element.fValue.push(key);
          } else {
            this.element.fValue.splice(index, 1);
          }
        } else if (typeof this.element.fValue === 'boolean') {
          // Toggle boolean value
          this.element.fValue = !this.element.fValue;
        } else {
          // Set fValue to default if undefined or another type
          this.element.fValue = false;
        }
        this.onChange(this.element.fValue);
      }
    } else {
      if (this.element.fValue == undefined) {
        this.element.fValue == false;
      }
      this.element.fValue = !this.element.fValue;
      console.log(
        'Fvalue of ',
        this.element.key,
        'in togglecheckbox',
        this.element.fValue,
      );

      this.onChange(this.element.fValue);
    }
  }

  writeValue(input: any) {
    console.log('writeValuecalled', input);
    if (input && input != null) {
      this.element.fValue = input;
      if (
        this.element.type == REV_TYPE_ENUM['SELECTION'] &&
        this.element.fValue == null
      ) {
        this.element.fValue = [];
        console.log(
          'fvalueset',
          this.element.fValue,
          this.element.valueOptions,
        );
      } else if (
        this.element.type == REV_TYPE_ENUM['SELECTION'] &&
        this.element.fValue != null &&
        this.element.valueOptions
      ) {
        this.checkboxStatus = this.element?.valueOptions.map((item) =>
          this.element.fValue.includes(item.key),
        );
        console.log(
          'fvalueset forvalue',
          this.element.fValue,
          this.checkboxStatus,
        );
      }
    }
  }

  onChange = (input: any) => {};

  registerOnChange(onChange: any) {
    this.onChange = onChange;
  }
  registerOnTouched(onTouched: any) {}

  trackByKey(index: number, item: any): any {
    // Assuming each item has a unique fieldviews_id or key
    return item.key;
  }

  ngAfterViewInit() {
    if (
      this.labelContent?.nativeElement?.scrollWidth >
        this.labelContent?.nativeElement?.clientWidth ||
      this.labelContent?.nativeElement?.scrollWidth >
        this.labelContent?.nativeElement?.offsetWidth
    ) {
      this.tooltipText = this.element.name;
    } else {
      this.tooltipText = undefined;
    }
  }
}
