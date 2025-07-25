import {
  Component,
  Input,
  OnInit,
  ViewChild,
  ElementRef,
  SimpleChanges,
  OnDestroy,
} from '@angular/core';
import FieldInterface from 'src/app/utilities/interfaces/field.interface';
import { ClipboardModule } from '@angular/cdk/clipboard';
import { MatSnackBar } from '@angular/material/snack-bar';
import { ToasterComponent } from '../toaster/toaster.component';
import {
  REV_TYPE_ENUM,
  VISIBILITY_ENUM,
} from 'src/app/utilities/constants/constants';
import { Subscription } from 'rxjs';
import { CommonService } from 'src/app/core/commonServices/common.service';
import { isNotPresent, isPresent, updateJSON } from 'src/app/utilities/helpers';

@Component({
  selector: 'app-label-text',
  templateUrl: './label-text.component.html',
  styleUrls: ['./label-text.component.scss'],
})
export class LabelTextComponent implements OnInit, OnDestroy {
  headerTooltipText: string | undefined;
  constructor(
    private snackBar: MatSnackBar,
    private commonService: CommonService,
  ) {}
  @Input() item!: FieldInterface;
  @Input() isUiView!: boolean;
  @Input() element!: FieldInterface;
  @Input() visibility!: any;
  @Input() isMagicModeEnabled!: boolean;
  @Input() showToolTip: boolean = false;
  @Input() tableInput: any;
  @Input() fromTable = false;
  @Input() insideTableCard: boolean = false;
  @Input() rowId!: number;
  @Input() tableId!: string;
  tableCardAffectedChangesSubscription!: Subscription;
  @ViewChild('labelContents') labelContent!: ElementRef;
  tooltipText: any = '';
  truncated: boolean = false;
  beforeTruncated: any = '';

  VISIBILITY_ENUM = VISIBILITY_ENUM;

  ngOnDestroy() {
    if (this.tableCardAffectedChangesSubscription) {
      this.tableCardAffectedChangesSubscription.unsubscribe();
    }
  }
  ngOnInit(): void {
    // console.log("Initializing label text", this.element, this.item,this.isUiView)
    if (this.tableInput !== undefined) {
      this.item = structuredClone(this.item);
    }

    if (this.fromTable) {
      if (this.item['1240'].visibility == 1) {
        this.item['1240'].visibility = 3;
        this.element['1240'].visibility = 3;
      } else if (this.item['1240'].visibility == undefined) {
        this.item['1240'].visibility = 3;
        this.element['1240'].visibility = 3;
      }
    }

    this.beforeTruncated = structuredClone(this.item.name);
    if (
      this.item.name &&
      this.item.name.length > 25 &&
      !this.item.skipValidation &&
      this.item.elementType == 7
    ) {
      this.item.name = this.item.name.substring(0, 157) + '...';
      this.truncated = true;
    } else if (
      this.item.name &&
      this.item.name.length > 25 &&
      !this.item.skipValidation
    ) {
      this.item.name = this.item.name.substring(0, 22) + '...';
      this.truncated = true;
    }
    if (this.tableInput !== undefined) {
      //change to tableInput
      this.tableCardAffectedChangesSubscription = this.commonService
        .getTableCardAffectedChanges()
        .subscribe((table: FieldInterface) => {
          console.log(
            '$tablecard affected changes in label text',
            table,
            structuredClone(table?.fValue?.[0]?.$affected?.[0]?.key),
          );
          if (table._id == this.tableId) {
            table.fValue.forEach((row: any) => {
              if (
                (row.idx == this.rowId || row._id == this.rowId) &&
                isPresent(row?.$affected)
              ) {
                row?.$affected?.forEach((aff: any) => {
                  if (aff.key == this.item.key) {
                    this.item = structuredClone(this.item);
                    this.item = updateJSON(this.item, aff);
                  }
                });
              }
            });
          }
        });
    }
  }

  ngOnChanges(changes: SimpleChanges) {
    //this is for related
    //this is a failsafe condition for visibility

    if (isPresent(this.tableInput)) {
      this.item.fValue = structuredClone(this.tableInput);
    }

    if (this.tableInput != undefined && changes['tableInput']) {
      this.item = structuredClone(this.item);
      if (this.item.fType == REV_TYPE_ENUM['SELECTION']) {
        let value = this.tableInput;
        if (this.item.valueOptions && this.item.valueOptions.length > 0) {
          let valueFound = false;
          for (let option of this.item.valueOptions) {
            if (option.key == value) {
              this.item.fValue = option.label;
              valueFound = true;
            }
          }

          if (!valueFound) {
            // this.item.fValue = "--"
          }
        }
      } else if (this.item.fType == REV_TYPE_ENUM['MULTI_SELECTION']) {
        let value = this.tableInput;
        let text = '';
        if (this.item.valueOptions && this.item.valueOptions.length > 0) {
          for (let option of this.item.valueOptions) {
            if (value.includes(option.key)) {
              text += option.label + ',';
            }
          }

          if (text.length == 0) {
            // this.item.fValue = "--"
          } else {
            this.item.fValue = text.substring(0, text.length - 1);
          }
        } else {
          this.item.fValue = '--';
        }
      } else if (this.item.fType == REV_TYPE_ENUM['MANY2ONE']) {
        if (this.tableInput.name) {
          this.item.fValue = structuredClone(this.tableInput.name);
          this.item.valueOptions = structuredClone([this.tableInput]);
        } else {
          // this.item.fValue = '--'
        }
      } else if (this.item.fType == REV_TYPE_ENUM['MANY2MANY']) {
        if (Array.isArray(this.tableInput) && this.tableInput.length > 0) {
          let text = '';
          for (let input of this.tableInput) {
            if (input.name) {
              text += structuredClone(input.name) + ',';
            }
          }
          if (text.length == 0) {
            // this.item.fValue = '--'
          } else {
            this.item.fValue = text.substring(0, text.length - 1);
          }

          this.item.valueOptions = structuredClone(this.tableInput);
        } else {
          // this.item.fValue = '--'
        }
      } else if (this.item.fType == REV_TYPE_ENUM['DATETIME']) {
        console.log('Date time is here ', this.tableInput);
        if (this.tableInput != null && this.tableInput != '--') {
          const date = new Date(this.tableInput * 1000);
          const day = date.getDate();
          const month = date.toLocaleString('default', { month: 'long' });
          const year = date.getFullYear();
          let hours = date.getHours();
          const minutes = date.getMinutes().toString().padStart(2, '0');
          const seconds = date.getSeconds().toString().padStart(2, '0');
          const amPm = hours >= 12 ? 'PM' : 'AM';
          hours = hours % 12 || 12;
          this.item.fValue = `${day} ${month} ${year} ${hours}:${minutes}:${seconds} ${amPm}`;
        } else this.item.fValue = 'No data';
      } else if (this.item.fType == REV_TYPE_ENUM['BOOLEAN']) {
        let value = this.tableInput;
        if (this.item.valueOptions && this.item.valueOptions.length > 0) {
          let valueFound = false;
          for (let option of this.item.valueOptions) {
            if (option.key == value) {
              this.item.fValue = option.label;
              valueFound = true;
            }
          }

          if (!valueFound) {
            // this.item.fValue = "--"
          }
        }
      }
    }

    if (this.tableInput == null && this.fromTable) {
      this.item.fValue = '--';
    }
  }

  ngAfterViewInit() {
    setTimeout(() => {
      if (
        this.labelContent?.nativeElement?.scrollWidth >
          this.labelContent?.nativeElement?.clientWidth ||
        this.labelContent?.nativeElement?.scrollWidth >
          this.labelContent?.nativeElement?.offsetWidth ||
        this.truncated
      ) {
        this.tooltipText = this.beforeTruncated;
        this.headerTooltipText = this.item.fValue
          ? this.item.fValue
          : this.item.name
            ? this.item.name
            : '';
      } else {
        this.tooltipText = undefined;
        this.headerTooltipText = undefined;
      }
    }, 1000);
  }

  copyClicked(label: any) {
    this.snackBar.openFromComponent(ToasterComponent, {
      duration: 5000,
      horizontalPosition: 'end',
      verticalPosition: 'top',
      data: {
        isSuccess: true,
        title: name + ' copied to clipboard!!',
      },
    });
  }
}
