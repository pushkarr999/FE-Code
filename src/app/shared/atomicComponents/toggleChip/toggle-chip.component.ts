import {
  Component,
  Input,
  ViewChild,
  ElementRef,
  EventEmitter,
  Output,
  SimpleChanges,
} from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';
import { VISIBILITY_ENUM } from 'src/app/utilities/constants/constants';
import FieldInterface from 'src/app/utilities/interfaces/field.interface';

@Component({
  selector: 'app-toggle-chip',
  templateUrl: './toggle-chip.component.html',
  styleUrls: ['./toggle-chip.component.scss'],
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      multi: true,
      useExisting: ToggleChipComponent,
    },
  ],
})
export class ToggleChipComponent implements ControlValueAccessor {
  @Input() element!: FieldInterface;
  @Input() magicModeEnabled!: boolean;

  @Input() tableInput!: any;
  @Output() valueChange = new EventEmitter<any>();

  captionLabel: string = '';

  @ViewChild('labelContent') labelContent!: ElementRef;
  tooltipText: any = '';

  VISIBILITY_ENUM = VISIBILITY_ENUM;

  ngOnInit() {
    //assigning default value for boolean type
    if (this.element.fType == 0 && this.element.fValue == null) {
      this.element.fValue = false;
      console.log('defaultvalset');
    }

    //if this is a table textbox then deep copy the reference of row
    if (this.tableInput != undefined) {
      this.element = structuredClone(this.element);

      this.element.fValue = structuredClone(this.tableInput);
    }

    this.setCaptions();
  }

  ngOnChanges(changes: SimpleChanges) {
    console.log('$TOGGLE CHANGES', changes, this.element);

    if (changes['tableInput'] != undefined) {
      this.element.fValue = changes['tableInput'].currentValue;
    }
  }

  callCta(element: FieldInterface) {
    console.log(element);
    element.fValue = structuredClone(element.data.pop());
    element.data.unshift(structuredClone(element.fValue));
  }

  toggleChip(element: FieldInterface) {
    if (!this.magicModeEnabled && element.canEdit) {
      if (this.element && this.element.fType == 0) {
        this.element.fValue = !this.element.fValue;
        this.valueChange.emit({
          value: this.element.fValue,
          key: this.element.key,
        });
      }
      this.setCaptions();
      this.onChange(element.fValue);
    }
  }

  writeValue(value: any): void {
    console.log('writevalueboolean', value);
    this.valueChange.emit({ value: value, key: this.element.key });
    this.element.fValue = value;
    this.setCaptions();
    //set caption label accordingly
  }
  onChange = (input: any) => {
    // setTimeout(() => {
    //   this.commonService.callCta(this.element);
    // }, 500);
  };
  registerOnChange(onChange: any) {
    this.onChange = onChange;
  }
  registerOnTouched(onTouched: any) {}

  //fucntion to set captions to call oninit,toggle and write value
  setCaptions() {
    if (this.element && this.element.fType == 0) {
      const valueOptions = this.element.valueOptions || [
        { key: true, label: 'True' },
        { key: false, label: 'False' },
      ];

      const trueOption = valueOptions.find((option) => option.key == true);
      const falseOption = valueOptions.find((option) => option.key == false);

      if (this.element.fValue) {
        this.captionLabel = trueOption?.label ?? 'True';
      } else {
        this.captionLabel = falseOption?.label ?? 'False';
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
}
