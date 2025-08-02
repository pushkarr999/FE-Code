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
  forwardRef
} from '@angular/core';
import FieldInterface from 'src/app/utilities/interfaces/field.interface';
import { VISIBILITY_ENUM } from 'src/app/utilities/constants/constants';
import { Subscription } from 'rxjs';
import { isPresent, updateJSON } from 'src/app/utilities/helpers';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';
import { CommonService } from 'src/app/core/commonServices/common.service';

@Component({
  selector: 'app-chips',
  templateUrl: './chips.component.html',
  styleUrls: ['./chips.component.scss'],
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => ChipsComponent),
      multi: true
    }
  ]
})
export class ChipsComponent
  implements OnChanges, OnDestroy, ControlValueAccessor
{
  @Input() element!: FieldInterface;
  @Input() chips: string[] = [];
  @Input() isForm: boolean = false;
  @Input() tableInput!: any;
  @Output() chipRemoved = new EventEmitter<string>();
  @Output() valueChange = new EventEmitter<any>();
  @ViewChild('labelContent') labelContent!: ElementRef;
  @Input() insideTableCard: boolean = false;
  @Input() rowId!: number;
  @Input() tableId!: string;
  tableCardAffectedChangesSubscription!: Subscription;
  tooltipText: any = '';

  private internalValue: any;
  private onChange = (value: any) => {
    console.log('CHipssss');
  };
  private onTouched = () => {};

  writeValue(value: any): void {
    this.internalValue = value;

    if (this.isForm && this.element.valueOptions) {
      const foundOption = this.element.valueOptions.find(
        (vop) => vop.key === value
      );
      if (foundOption) {
        this.element.fValue = foundOption.label;
      }
    }
    this.element = structuredClone(this.element);
    // console.log(
    //   'CHipssss',
    //   structuredClone(value),
    //   structuredClone(this.element),
    //   this.isForm
    // );
  }

  registerOnChange(fn: any): void {
    this.onChange = fn;
    console.log('CHipssss');
  }

  registerOnTouched(fn: any): void {
    this.onTouched = fn;
  }

  // You must call this when value changes from the template
  onInputChange(value: any): void {
    this.internalValue = value;
    console.log('CHipssss');
    this.onChange(value);
    this.onTouched();
  }

  isHovered: boolean = false;
  isActive: boolean = false;

  iconElement!: FieldInterface;
  VISIBILITY_ENUM = VISIBILITY_ENUM;

  constructor(private commonService: CommonService) {}

  removeChip(chip: string) {
    this.chipRemoved.emit(chip); // Remove chip
  }
  ngOnInit() {
    // this.iconElement = {
    //   key: this.element.key + 'icon' || '',
    //   fValue: this.element.fIcon,
    //   theme: {
    //     scale: 0.34,
    //     'background-color': 'pink',
    //   },
    // };

    if (this.element.name !== undefined && this.element.name?.length > 22) {
      this.element.name = this.element.name.substring(0, 22) + '...';
    }
    if (this.chips.length == 0 && this.tableInput) {
      // this.chips = this.tableInput.split(',') || [];
      this.chips.push(this.tableInput || ['']);
    }
    if (this.chips.length == 0 && this.tableInput == undefined) {
      // this.chips = this.element.fValue?.split(',') || [];
      this.chips.push(this.element.fValue || ['']);
    }
    if (this.tableInput !== undefined) {
      this.tableCardAffectedChangesSubscription = this.commonService
        .getTableCardAffectedChanges()
        .subscribe((table: FieldInterface) => {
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
                    console.log('$VALUS SETCHOS ', row, aff, this.element);
                    this.chips = [];
                    this.chips.push(this.element.fValue || ['']);
                  }
                });
              }
            });
          }
        });
    }
  }

  ngOnDestroy() {
    if (this.tableCardAffectedChangesSubscription) {
      this.tableCardAffectedChangesSubscription.unsubscribe();
    }
  }

  ngOnChanges(changes: SimpleChanges) {
    // console.log('CHipssss', changes, this.element.fValue);
    if (this.tableInput != undefined) {
      if (this.element.valueOptions) {
        const foundOption = this.element.valueOptions.find(
          (vop) => vop.key === this.tableInput
        );
        // console.log(
        //   'CHipssss',
        //   changes,
        //   this.tableInput,
        //   this.element,
        //   foundOption
        // );
        if (foundOption) {
          this.element.fValue = foundOption.label;
          this.chips = [];
          this.chips.push(foundOption.label + '');
          // this.element = structuredClone(this.element);
        }
      } else this.element.fValue = this.tableInput;
    }
  }

  ngAfterViewInit() {
    setTimeout(() => {
      if (
        this.labelContent?.nativeElement?.scrollWidth >
          this.labelContent?.nativeElement?.clientWidth ||
        this.labelContent?.nativeElement?.scrollWidth >
          this.labelContent?.nativeElement?.offsetWidth ||
        this.labelContent?.nativeElement?.innerHTML.trim().endsWith('...')
      ) {
        this.tooltipText = this.element.name;
      } else {
        this.tooltipText = undefined;
      }
    }, 1000);
  }
}
