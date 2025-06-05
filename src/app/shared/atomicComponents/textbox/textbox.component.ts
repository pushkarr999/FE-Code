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
} from 'src/app/utilities/constants/constants';
import {
  isPresent,
  showAPIStatus,
  updateJSON,
} from 'src/app/utilities/helpers';
import { Subscription } from 'rxjs';
import { PopupComponent } from '../popup/popup.component';
import { MatDialog } from '@angular/material/dialog';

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

  constructor(
    private commonService: CommonService,
    private snackBar: MatSnackBar,
    private dialog: MatDialog,
  ) {}
  ngOnDestroy() {
    if (this.tableCardAffectedChangesSubscription) {
      this.tableCardAffectedChangesSubscription.unsubscribe();
    }
  }

  cronInputModalPolicy = {
    '00000123': {
      '1240': {
        layout: {
          x: 0,
          y: 0,
          rows: 1,
          cols: 30,
        },
        theme: {
          'background-color': '#484C50',
          'font-family': 'poppins',
          color: 'white !important',
          'font-weight': '500',
          'font-size': '0.75rem !important',
          'line-height': '0.975rem',
        },
        isVisible: true,
        valRepresentation: 71,
        fIcon: 'devices',
        name: 'Devices',

        visibility: 1,
        edit: { isEditable: false },
        key: 'devices',
        _id: '00000303',
        fieldviews_id: '00001303',
        stroke: false,
      },
      isVisible: true,
      fValue: '',
    },
  };
  openCronInput(event: any) {
    if (this.element['1240'].valRepresentation == 70) {
      event.preventDefault();
      console.log('openCronInputopenCronInputopenCronInput');
      this.cronInputModalPolicy['00000123'].fValue = this.element.fValue;
      const dialogRef = this.dialog.open(PopupComponent, {
        height: '12rem', // 55rem
        width: '40rem', // 35rem
        data: {
          key: 'edit theme',
          title: `Scheduler`,
          theme: {
            height: '2rem',
          },
          elementType: 8,
          buttonLabel: 'Set',
          buttonStyle: {
            // 'background-color': '#282B2E !important',
            width: '5rem !important',
            height: '2rem !important',
            // color: '#F36565',

            position: 'absolute',
            right: '0.75rem',
          },
          cronInput: this.element.fValue,
          modalPolicy: this.cronInputModalPolicy,
        },
      });
      dialogRef.afterClosed().subscribe((value) => {
        console.log('dialogdialogdialog ', value);
        if (isPresent(value))
          this.inputChanges({
            target: {
              value: value,
            },
          });
      });
    }
  }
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
    if (this.tableInput !== undefined) {
      this.tableCardAffectedChangesSubscription = this.commonService
        .getTableCardAffectedChanges()
        .subscribe((table: FieldInterface) => {
          console.log(
            '$tableCardAffectedChangesSubscription ',
            this.element.name,
            table._id,
            this.rowId,
            this.tableId,
          );
          if (table._id == this.tableId) {
            table.fValue.forEach((row: any) => {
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
    this.onChange(value);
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
