import { Component, ElementRef, Input, SimpleChanges, ViewChild } from '@angular/core';
import { CommonService } from 'src/app/core/commonServices/common.service';
import { VISIBILITY_ENUM } from 'src/app/utilities/constants/constants';
import FieldInterface from 'src/app/utilities/interfaces/field.interface';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';

@Component({
  selector: 'app-radio-button',
  templateUrl: './radio-button.component.html',
  styleUrls: ['./radio-button.component.scss'],
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      multi: true,
      useExisting: RadioButtonComponent,
    },
  ],
})
export class RadioButtonComponent implements ControlValueAccessor {
  @Input() magicModeEnabled!: boolean;
  @Input() element: FieldInterface = {
    name: 'mainLabel',
    edit: { isEditable: true },
    fValue: '',
    valueOptions: [
      { key: 'Label1', canEdit: true, label: 'Label 1' },
      { key: 'Label2', canEdit: true, label: 'Label 2' },
    ],
    visibility: 1,
  };

  @ViewChild('labelContent') labelContent!: ElementRef;
  tooltipText: any = '';

  constructor(private commonService: CommonService) {}

  VISIBILITY_ENUM = VISIBILITY_ENUM;

  valueChanged(event: any): void {
    this.onChange(event);
    // this.element.fValue = value;

    this.commonService.setHardCodeAffected({
      changed: this.element.key,
      type: this.element.type,
      value: this.element.fValue,
      action: 'change',
    });
  }
  writeValue(input: any) {
    if (input && input != null) this.element.fValue = input;
  }

  onChange = (input: any) => {};

  registerOnChange(onChange: any) {
    this.onChange = onChange;
  }

  registerOnTouched(onTouched: any) {}

  // toggleRadio(event: Event){
  //   event.stopPropagation();
  //   console.log('toggling radio before',structuredClone(this.element.fValue),event);
  //   this.element.fValue =!this.element.fValue;
  //   this.onChange(this.element.fValue);
  //   console.log('toggling radio after',structuredClone(this.element.fValue));

  // }

  trackByKey(index: number, item: any): any {
    // Assuming each item has a unique fieldviews_id or key
    return item.key;
  }

  ngOnInit() {
    this.magicModeEnabled = this.commonService.getMagicMode();

    // if(this.element.valueType == 0 && this.element.fType == 0 && (this.element.fValue == null || this.element.fValue == undefined)){
    //   this.element.fValue = false
    // }

    //indicating a boolean field
    // if (this.element.valueType == 0 && this.element.fType == 0) {
    //   this.element.valueOptions = [
    //     {
    //       key: true,
    //       label: '',
    //     },
    //   ];
    // }
  }

  ngAfterViewInit() {
    setTimeout(() => {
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
    }, 1000);
  }
  runAffectedOnce = false;
    ngOnChanges(changes: SimpleChanges) {
      console.log("CHANGE HAS TRIGGERED");
      if (changes['tableInput'] != undefined) {
        this.element.fValue = changes['tableInput'].currentValue;
      } else {
        this.element.fValue = this.element.fValue;
        if (!this.runAffectedOnce) {
          this.runAffectedOnce = true;
          this.commonService.setHardCodeAffected({
            changed: this.element.key,
            type: this.element.type,
            value: this.element.fValue,
            action: 'load',
          });
        }
      }
    }
}
