import { Component, Input, OnInit } from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';
import { CommonService } from 'src/app/core/commonServices/common.service';
import { VISIBILITY_ENUM } from 'src/app/utilities/constants/constants';
import { applyAffectee } from 'src/app/utilities/helpers';
import FieldInterface from 'src/app/utilities/interfaces/field.interface';

@Component({
  selector: 'app-checkbox',
  templateUrl: './checkbox.component.html',
  styleUrls: ['./checkbox.component.scss'],
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      multi: true,
      useExisting: CheckboxComponent,
    },
  ],
})
export class CheckboxComponent implements ControlValueAccessor, OnInit {
  @Input() element!: FieldInterface;
  @Input() rowValue!: any;
  @Input() magicModeEnabled!: boolean;
  VISIBILITY_ENUM = VISIBILITY_ENUM;

  constructor(private commonService: CommonService) {}

  ngOnInit(): void {
    console.log(
      'log for checkbox init, checking visibility',
      this.element.visibility,
      this.element,
    );

    //assigning default value for boolean type
    if (this.element.fType == 0 && this.element.fValue == null) {
      this.element.fValue = false;
      console.log('defaultvalset');
    }

    this.element = structuredClone(this.element);
    if (this.rowValue !== undefined) {
      if (this.element.valueOptions !== undefined)
        this.element.valueOptions[0].key =
          this.element.valueOptions[0].key + this.rowValue['_id'];
    }
  }
  toggleCheckbox(key: string): void {
    console.log(
      'toggle checkbox ',
      key,
      structuredClone(this.element),
      typeof structuredClone(this.element.fValue),
    );
    if (this.element.fType == 0 && this.element.fValue == null) {
      this.element.fValue = false;
      console.log('defaultvalset');
    }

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
          console.log('Elementinelse', this.element);
        }
        console.log('Element in elementType 10 ', this.element);
        this.onChange(this.element.fValue);
        if (this.element.affectee && this.element.affectee.length != 0) {
          applyAffectee(this.element.affectee, this.commonService);
        }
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
        ' element value ',
        this.element,
      );

      this.onChange(this.element.fValue);
      if (this.element.affectee) {
        applyAffectee(this.element.affectee, this.commonService);
      }
    }
  }

  writeValue(input: any) {
    this.element.fValue = input;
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
}
