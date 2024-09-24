import { Component, Input, OnChanges } from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';
import { MatSnackBar } from '@angular/material/snack-bar';
import { CommonService } from 'src/app/core/commonServices/common.service';
import FieldInterface from 'src/app/utilities/interfaces/field.interface';
import { ToasterComponent } from '../toaster/toaster.component';
import { VISIBILITY_ENUM } from 'src/app/utilities/constants/constants';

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
  @Input() magicModeEnabled!: boolean;
  VISIBILITY_ENUM = VISIBILITY_ENUM;
  oldValue!: string;
  changeTimeout!: ReturnType<typeof setTimeout>;
  hide!: boolean;

  constructor(
    private commonService: CommonService,
    private snackBar: MatSnackBar,
  ) {}
  ngOnInit() {
    console.log('element in textbox', this.element, this.element.help);

    this.oldValue = structuredClone(this.element.fValue);

    if (this.element.valRepresentation == 29) {
      this.hide = true;
    } else {
      this.hide = false;
    }
  }

  inputChanges(event: any) {
    // if(event.target.value.length > 25){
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

  copyClicked(element: FieldInterface) {
    this.snackBar.openFromComponent(ToasterComponent, {
      duration: 5000,
      horizontalPosition: 'end',
      verticalPosition: 'top',
      data: {
        isSuccess: true,
        title: element.label + ' copied to clipboard!!',
      },
    });
  }

  toggleVisibility() {
    this.hide = !this.hide;
  }

  valueChanged(value: any): void {
    this.onChange(value);
    this.element.fValue = value;
  }
  writeValue(input: any) {
    this.element.fValue = input;
  }

  onChange = (input: any) => {};

  registerOnChange(onChange: any) {
    this.onChange = onChange;
  }
  registerOnTouched(onTouched: any) {}
}
