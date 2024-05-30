import { Component, Input, OnChanges } from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';
import { CommonService } from 'src/app/core/commonServices/common.service';
import FieldInterface from 'src/app/utilities/interfaces/field.interface';

@Component({
  selector: 'app-textbox',
  templateUrl: './textbox.component.html',
  styleUrls: ['./textbox.component.scss'],
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      multi: true,
      useExisting: TextboxComponent,
    },
  ],
})
export class TextboxComponent implements ControlValueAccessor {
  @Input() element!: FieldInterface;
  oldValue!: string;
  changeTimeout!: ReturnType<typeof setTimeout>;

  constructor(private commonService: CommonService) {}
  ngOnInit() {
    console.log('Change Happened');
    this.oldValue = structuredClone(this.element.fValue);
  }

  inputChanges(event: any) {
    // if(event.target.value.length > 25){
    //   console.log("Changes", event.target.value)
    //   this.element.fValue = structuredClone(this.oldValue);
    // }
    // else{
    //   this.element.fValue = event.target.value;
    //   this.oldValue = event.target.value;
    // }
    this.valueChanged(event?.target?.value);

    if (this.element.cta !== undefined) {
      clearTimeout(this.changeTimeout);
      this.changeTimeout = setTimeout(() => {
        this.commonService.callCta(this.element);
      }, 1000);
    }
  }

  valueChanged(value: any): void {
    this.onChange(value);
    this.element.fValue = value;
  }
  writeValue(input: any) {
    console.log('WRITE VALUE', input);

    this.element.fValue = input;
  }

  onChange = (input: any) => {
    console.log('WRITE VALUE', input);
  };

  registerOnChange(onChange: any) {
    this.onChange = onChange;
  }
  registerOnTouched(onTouched: any) {}
}
