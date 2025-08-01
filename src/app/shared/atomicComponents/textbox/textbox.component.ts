import {
  Component,
  EventEmitter,
  Input,
  OnChanges,
  Output,
  SimpleChanges,
  ViewChild,
  ElementRef,
  OnDestroy,
} from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';
import { MatSnackBar } from '@angular/material/snack-bar';
import { CommonService } from 'src/app/core/commonServices/common.service';
import FieldInterface from 'src/app/utilities/interfaces/field.interface';
import { ToasterComponent } from '../toaster/toaster.component';
import {
  VISIBILITY_ENUM,
  REV_VAL_REPRESENTATION,
  AFFECTED_ACTION,
  HARDCODE_AFFECTED,
} from 'src/app/utilities/constants/constants';
import {
  isPresent,
  showAPIStatus,
  updateJSON,
} from 'src/app/utilities/helpers';
import { Subscription } from 'rxjs';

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
export class TextboxComponent implements ControlValueAccessor, OnDestroy {
  toggleHideVisibility() {
    this.hide = !this.hide;
  }
  @Input() element!: FieldInterface;
  @Input() magicModeEnabled!: boolean;
  @Input() tableInput!: any;
  @Input() inMagicModal: boolean = false;
  @Output() valueChange = new EventEmitter<any>();
  @Input() isChangePassModal: boolean = false;
  @Output() input = new EventEmitter<any>();
  @Input() insideTableCard: boolean = false;
  @Input() rowId!: number;
  @Input() tableId!: string;
  tableCardAffectedChangesSubscription!: Subscription;
  @ViewChild('labelContent') labelContent!: ElementRef;
  tooltipText: any = '';

  VISIBILITY_ENUM = VISIBILITY_ENUM;
  REV_VAL_REPRESENTATION = REV_VAL_REPRESENTATION;
  oldValue!: string;
  changeTimeout!: ReturnType<typeof setTimeout>;
  hide!: boolean;
  hardcodeAffectedSubscription!: Subscription;

  constructor(
    private commonService: CommonService,
    private snackBar: MatSnackBar,
  ) {}
  ngOnDestroy() {
    if (this.tableCardAffectedChangesSubscription) {
      this.tableCardAffectedChangesSubscription.unsubscribe();
    }
    if (this.hardcodeAffectedSubscription)
      this.hardcodeAffectedSubscription.unsubscribe;
  }
  ngOnInit() {
    // console.log('element in textbox', this.element, this.element.help);
    //if this is a table textbox then deep copy the reference of row
    if (this.tableInput != undefined) {
      this.element = structuredClone(this.element);
    }
    // this.tooltipText='Tooltip loading...'
    this.oldValue = structuredClone(this.element.fValue);
    let objectKeys = Object.keys(HARDCODE_AFFECTED);
    let isHardCodeAffected = false;
    for (let key of objectKeys) {
      if (HARDCODE_AFFECTED[key].change.includes(this.element.key)) {
        isHardCodeAffected = true;
      }
    }
    if (isHardCodeAffected) {
      this.hardcodeAffectedSubscription = this.commonService
        .getHardCodeAffected()
        .subscribe((value: any) => {
          if (value.type == 'valuechange' && value.key == this.element.key) {
            console.log('HARDCODE EFFECTED FOUND', value);
            this.element.fValue = value.value;
            this.element['1240'].fValue = value.value;
            // this.selectedElement.fValue = value.value;
            // this.selectedElement['1240'].fValue = value.value;
            this.onChange(value.value);
            this.valueChange.emit({
              value: value.value,
              key: this.element.key,
            });
            // this.getModel = value.value;
            // if (typeof value.value == 'object') {
            //   this.getModel = JSON.stringify(value.value, null, 2);
            // } else {
            //   this.getModel = value.value;
            // }
          }
        });
    }

    if (
      this.element.valRepresentation == 29 ||
      this.element['1240']?.valRepresentation
    ) {
      this.hide = true;
    } else {
      this.hide = false;
    }
    if (this.tableInput !== undefined) {
      this.tableCardAffectedChangesSubscription = this.commonService
        .getTableCardAffectedChanges()
        .subscribe((table: FieldInterface) => {
          // console.log('INPUT CHANGES', this.rowId);
          if (table._id == this.tableId) {
            table.fValue?.forEach((row: any) => {
              if (
                (row.idx == this.rowId || row._id == this.rowId) &&
                isPresent(row?.$affected)
              ) {
                row?.$affected?.forEach((aff: any) => {
                  if (aff.key == this.element.key) {
                    this.element = structuredClone(this.element);
                    this.element = updateJSON(this.element, aff);
                    console.log('$VALUS SET ', row, this.element);
                  }
                });
              }
            });
          }
        });
    }
  }

  ngOnChanges(change: SimpleChanges) {
    // console.log('INPUT CHANGES', this.rowId);
    if (change['tableInput'] != undefined) {
      if (this.tableInput == '--') {
        this.element.fValue = null;
      } else {
        this.element.fValue = structuredClone(this.tableInput);
      }
    }
  }

  inputChanges(event: any) {
    // console.log('INPUT CHANGES', this.rowId);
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
    // console.log('INPUT CHANGES', this.rowId);
    // console.log('textbox changed ', value, this.element);
    if (
      (this.element.valueType == 2 || this.element.valueType == 1) &&
      value == ''
    ) {
      this.onChange(null);
    } else {
      this.onChange(value);
    }
    this.element.fValue = value;
    if (this.tableInput !== undefined) {
      for (let aff of this.element?.affectee || []) {
        if (
          !!aff &&
          !!aff.action &&
          (aff.action as any).includes(AFFECTED_ACTION['onChange'])
        ) {
          console.log('$affectee in dropdown ', this.element, aff);

          this.commonService.setTableCardValueChanges({
            id: this.rowId,
            aff: aff,
          });
          // this.commonService.setApplyAffectee(aff);
        }
      }
    }
  }

  writeValue(input: any) {
    // console.log('INPUT CHANGES', this.rowId);

    this.element.fValue = input;
  }

  onChange = (input: any) => {};

  registerOnChange(onChange: any) {
    // console.log('INPUT CHANGES', this.rowId);
    this.onChange = onChange;
  }
  registerOnTouched(onTouched: any) {}

  isEditable() {
    return (this.element.edit && !this.element.edit.isEditable) as boolean;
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
        // this.tooltipText='abc'
      } else {
        this.tooltipText = undefined;
      }
      // console.log("This is the tooltip textttt",structuredClone(this.tooltipText))
    }, 1000);
  }
}
