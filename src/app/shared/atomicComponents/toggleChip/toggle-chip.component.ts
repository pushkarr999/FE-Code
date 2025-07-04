import {
  Component,
  Input,
  ViewChild,
  ElementRef,
  EventEmitter,
  Output,
  SimpleChanges,
  OnDestroy,
} from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';
import { Subscription } from 'rxjs';
import { CommonService } from 'src/app/core/commonServices/common.service';
import { VISIBILITY_ENUM } from 'src/app/utilities/constants/constants';
import { isPresent, updateJSON } from 'src/app/utilities/helpers';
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
export class ToggleChipComponent implements ControlValueAccessor, OnDestroy {
  @Input() element!: FieldInterface;
  @Input() magicModeEnabled!: boolean;
  @Input() insideTableCard: boolean = false;
  @Input() rowId!: number;
  @Input() tableId!: string;
  tableCardAffectedChangesSubscription!: Subscription;
  @Input() tableInput!: any;
  @Output() valueChange = new EventEmitter<any>();
  @Input() inMagicModal!: boolean;

  captionLabel: string = '';

  @ViewChild('labelContent') labelContent!: ElementRef;
  tooltipText: any = '';

  VISIBILITY_ENUM = VISIBILITY_ENUM;
  constructor(private commonService: CommonService) {}
  ngOnDestroy() {
    if (this.tableCardAffectedChangesSubscription) {
      this.tableCardAffectedChangesSubscription.unsubscribe();
    }
  }
  ngOnInit() {
    //assigning default value for boolean type
    if (this.element.fType == 0 && this.element.fValue == null) {
      this.element.fValue = false;
    }

    //if this is a table textbox then deep copy the reference of row
    if (this.tableInput != undefined) {
      this.element = structuredClone(this.element);

      this.element.fValue = structuredClone(this.tableInput);
    }

    this.setCaptions();
    if (this.tableInput !== undefined) {
      this.tableCardAffectedChangesSubscription = this.commonService
        .getTableCardAffectedChanges()
        .subscribe((table: FieldInterface) => {
          // console.log(
          //   '$tableCardAffectedChangesSubscription ',
          //   this.element.name,
          //   table._id,
          //   this.rowId,
          //   this.tableId,
          // );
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
                    this.setCaptions();
                  }
                });
              }
            });
          }
        });
    }
  }

  ngOnChanges(changes: SimpleChanges) {
    if (changes['tableInput'] != undefined) {
      this.element.fValue = changes['tableInput'].currentValue;
    }
  }

  callCta(element: FieldInterface) {
    element.fValue = structuredClone(element.data.pop());
    element.data.unshift(structuredClone(element.fValue));
  }

  toggleChip(element: FieldInterface) {
    if (!this.magicModeEnabled && element.edit && element.edit.isEditable) {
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
