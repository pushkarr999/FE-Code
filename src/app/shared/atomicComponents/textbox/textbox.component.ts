import {
  Component,
  EventEmitter,
  Input,
  OnChanges,
  Output,
  SimpleChanges,
  ViewChild,
  ElementRef,
} from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR, NgModel } from '@angular/forms';
import { MatSnackBar } from '@angular/material/snack-bar';
import { CommonService } from 'src/app/core/commonServices/common.service';
import FieldInterface from 'src/app/utilities/interfaces/field.interface';
import { ToasterComponent } from '../toaster/toaster.component';
import {
  VISIBILITY_ENUM,
  REV_VAL_REPRESENTATION,
} from 'src/app/utilities/constants/constants';
import { showAPIStatus } from 'src/app/utilities/helpers';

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
  @Input() tableInput!: any;
  @Input() inMagicModal: boolean = false;
  @Output() valueChange = new EventEmitter<any>();
  @Input() isChangePassModal: boolean = false;
  @Output() input = new EventEmitter<any>();
  @Input() set fValue (value: string){
    this.onChange(value)
  }

  @ViewChild('labelContent') labelContent!: ElementRef;
  tooltipText: any = '';

  VISIBILITY_ENUM = VISIBILITY_ENUM;
  REV_VAL_REPRESENTATION = REV_VAL_REPRESENTATION;
  oldValue!: string;
  changeTimeout!: ReturnType<typeof setTimeout>;
  hide!: boolean;

  constructor(
    private commonService: CommonService,
    private snackBar: MatSnackBar,
  ) {}
  ngOnInit() {
    // console.log('element in textbox', this.element, this.element.help);
    //if this is a table textbox then deep copy the reference of row
    if (this.tableInput != undefined) {
      this.element = structuredClone(this.element);
    }

    this.oldValue = structuredClone(this.element.fValue);

    if (
      this.element.valRepresentation == 29 ||
      this.element['1240']?.valRepresentation
    ) {
      this.hide = true;
    } else {
      this.hide = false;
    }
  }

  ngOnChanges(change: SimpleChanges) {
    if (change['tableInput'] != undefined) {
      if (this.tableInput == '--') {
        this.element.fValue = null;
      } else {
        this.element.fValue = structuredClone(this.tableInput);
      }
    }
  }

  inputChanges(event: any) {
    this.valueChange.emit({ value: event.target.value, key: this.element.key });
    this.valueChanged(event?.target?.value);
    this.input.emit(event);
    if (this.element.cta !== undefined) {
      clearTimeout(this.changeTimeout);
      this.changeTimeout = setTimeout(() => {
        this.commonService.callCta(this.element);
      }, 1000);
    }
  }

  copyClicked(element: FieldInterface) {
    const textarea = document.createElement('textarea');
    textarea.value = this.element.fValue;
    document.body.appendChild(textarea);
    textarea.select();
    document.execCommand('copy');
    document.body.removeChild(textarea);

    this.snackBar.openFromComponent(
      ToasterComponent,
      showAPIStatus(
        [{ isSuccess: true }],
        element.name + ' copied to clipboard!!',
      ),
    );
  }

  // toggleVisibility() {
  //   this.hide = !this.hide;
  // }

  valueChanged(value: any): void {
    console.log("Value changed is triggerd in textbox")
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

  isEditable() {
    return (this.element.edit && !this.element.edit.isEditable) as boolean;
  }

  ngAfterViewInit() {
    console.log("Ng after view init is triggered in textbox")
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
}
