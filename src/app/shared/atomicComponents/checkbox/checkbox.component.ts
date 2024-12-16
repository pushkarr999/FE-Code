import {
  Component,
  ElementRef,
  EventEmitter,
  Input,
  OnInit,
  Output,
  SimpleChange,
  ViewChild,
} from '@angular/core';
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
  @ViewChild('labelContent') labelContent!: ElementRef;
  tooltipText: any = '';

  @Input() element!: FieldInterface;
  @Input() rowValue!: any;
  @Input() tableInput!: any;
  @Output() valueChange = new EventEmitter<any>();
  @Input() magicModeEnabled!: boolean;
  @Input() set fValue(value: any) {
    this.element.fValue = value;
  }
  @Input() inMagicModal: boolean = false;
  VISIBILITY_ENUM = VISIBILITY_ENUM;
  captionLabel: string = '';
  selectedCheckBoxes: any = {};

  constructor(private commonService: CommonService) {}

  ngOnInit(): void {
    console.log(
      'log for checkbox init, checking visibility',
      this.element.visibility,
      this.element,
    );

    //if this is a table textbox then deep copy the reference of row
    if (!!this.tableInput) {
      this.element = structuredClone(this.element);
    }

    //assigning default value for boolean type
    if (this.element.fType == 0 && this.element.fValue == null) {
      this.element.fValue = false;
      console.log('defaultvalset');
    } else if (this.element.fType == 16 && this.element.fValue == null) {
      this.element.fValue = [];
      console.log('defaultvalset');
    }

    //store the selected options
    if (this.element.fType == 16 && this.element.valueOptions) {
      for (let valOption of this.element.valueOptions) {
        let key: string = valOption.key;

        if (this.element.fValue.includes(key)) {
          this.selectedCheckBoxes[key] = true;
        } else {
          this.selectedCheckBoxes[key] = false;
        }
      }
    }

    this.element = structuredClone(this.element);
    if (this.rowValue !== undefined) {
      if (this.element.valueOptions !== undefined)
        this.element.valueOptions[0].key =
          this.element.valueOptions[0].key + this.rowValue['_id'];
    }

    //Set the value of caption label
    if (
      this.element['1240'] &&
      !!this.element['1240'].visibility &&
      this.element.fType == 0
    ) {
      const visibility = this.element['1240'].visibility;
      const valueOptions = this.element.valueOptions || [
        { key: true, label: 'True' },
        { key: false, label: 'False' },
      ];
      const isCaptionVisible =
        visibility === VISIBILITY_ENUM.LABEL_WITH_VALUE_AND_CAPTION ||
        visibility === VISIBILITY_ENUM.VALUE_WITH_CAPTION;

      if (isCaptionVisible) {
        const trueOption = valueOptions.find((option) => option.key == true);
        const falseOption = valueOptions.find((option) => option.key == false);

        if (this.element.fValue) {
          this.captionLabel = trueOption?.label ?? 'True';
        } else {
          this.captionLabel = falseOption?.label ?? 'False';
        }
      }
    }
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

  toggleCheckbox(key: string): void {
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
          //This is for caption label
          if (this.element['1240'] && !!this.element['1240'].visibility) {
            const visibility = this.element['1240'].visibility;
            const valueOptions = this.element.valueOptions || [];
            const isCaptionVisible =
              visibility === VISIBILITY_ENUM.LABEL_WITH_VALUE_AND_CAPTION ||
              visibility === VISIBILITY_ENUM.VALUE_WITH_CAPTION;

            if (isCaptionVisible) {
              const trueOption = valueOptions.find(
                (option) => option.key === this.element.fValue,
              );
              const falseOption = valueOptions.find(
                (option) => option.key === this.element.fValue,
              );

              if (this.element.fValue) {
                this.captionLabel = trueOption?.label ?? 'True';
              } else {
                this.captionLabel = falseOption?.label ?? 'False';
              }
            }
          }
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
    } else if (this.element.valueType == 0) {
      if (this.element.fValue == undefined) {
        this.element.fValue = false;
      }
      this.element.fValue = !this.element.fValue;
      this.onChange(this.element.fValue);
      if (this.element.affectee) {
        applyAffectee(this.element.affectee, this.commonService);
      }
    } else if (this.element.valueType == 16) {
      if (this.element.fValue == undefined) {
        this.element.fValue = [];
      }
      this.element.fValue = !this.element.fValue;
      this.onChange(this.element.fValue);
      if (this.element.affectee) {
        applyAffectee(this.element.affectee, this.commonService);
      }
    }
  }

  writeValue(input: any) {
    console.log('This is the input', input);
    this.valueChange.emit({ value: input, key: this.element.key });
    if (this.element.fType == 0) {
      this.element.fValue = input;
    } else if (this.element.fType == 16) {
      if (input == null) {
        this.element.fValue = [];
      } else {
        if (this.element.valueOptions) {
          for (let valOption of this.element.valueOptions) {
            let key: string = valOption.key;

            if (input.includes(key)) {
              this.selectedCheckBoxes[key] = true;
            } else {
              this.selectedCheckBoxes[key] = false;
            }
          }
        }
        this.element.fValue = input;
      }
    } else {
      this.element.fValue = input;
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

  isOverflowing(element: HTMLElement) {
    if (element && element.scrollWidth > element.clientWidth) {
      this.tooltipText = this.element.name?.slice(0, 5); // Return the name if the text is overflowing
      console.log(
        'Overflowingss',
        element.scrollWidth,
        element.clientWidth,
        this.tooltipText,
        this.element.name,
      );
    } else {
      console.log(
        'Overflowingssnoo',
        element.scrollWidth,
        element.clientWidth,
        this.tooltipText,
      );
      this.tooltipText = undefined; // Return undefined otherwise
    }
  }
}
