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
import FieldInterface from 'src/app/utilities/interfaces/field.interface';
import { VISIBILITY_ENUM } from 'src/app/utilities/constants/constants';
import { Subscription } from 'rxjs';
import { isPresent, updateJSON } from 'src/app/utilities/helpers';
import { CommonService } from 'src/app/core/commonServices/common.service';

@Component({
  selector: 'app-chips',
  templateUrl: './chips.component.html',
  styleUrls: ['./chips.component.scss'],
})
export class ChipsComponent implements OnChanges, OnDestroy {
  @Input() element!: FieldInterface;
  @Input() chips: string[] = [];
  @Input() tableInput!: any;
  @Output() chipRemoved = new EventEmitter<string>();
  @Output() valueChange = new EventEmitter<any>();
  @ViewChild('labelContent') labelContent!: ElementRef;
  @Input() insideTableCard: boolean = false;
  @Input() rowId!: number;
  @Input() tableId!: string;
  tableCardAffectedChangesSubscription!: Subscription;
  tooltipText: any = '';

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
          console.log(
            '$tableCardAffectedChangesSubscription ',
            this.element.name,
            table._id,
            this.rowId,
            this.tableId,
          );

          if (table._id == this.tableId) {
            table.fValue.forEach((row: any) => {
              if (this.tableId == '00056719')
                console.log('$chips affected ', row.idx, row._id, this.rowId);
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
    console.log('CHipssss', changes, this.element.fValue);
    if (this.tableInput != undefined) {
      this.element.fValue = this.tableInput;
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
