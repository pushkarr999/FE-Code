import {
  Component,
  Input,
  OnChanges,
  OnDestroy,
  OnInit,
  SimpleChanges,
} from '@angular/core';
import { Subscription } from 'rxjs';
import { CommonService } from 'src/app/core/commonServices/common.service';
import { isPresent, updateJSON } from 'src/app/utilities/helpers';
import FieldInterface from 'src/app/utilities/interfaces/field.interface';

@Component({
  selector: 'app-font-awesome-icon',
  templateUrl: './font-awesome-icon.component.html',
  styleUrls: ['./font-awesome-icon.component.scss'],
})
export class FontAwesomeIconComponent implements OnInit, OnDestroy, OnChanges {
  // fValue!: string;
  @Input() element!: FieldInterface;
  @Input() insideTableCard: boolean = false;
  @Input() insideTable: boolean = false;
  @Input() rowId!: number;
  @Input() tableId!: string;
  tableCardAffectedChangesSubscription!: Subscription;
  parsedFvalue!: string;
  constructor(private commonService: CommonService) {}
  ngOnDestroy() {
    if (this.tableCardAffectedChangesSubscription) {
      this.tableCardAffectedChangesSubscription.unsubscribe();
    }
  }
  ngOnInit() {
    console.log(
      'Font Awesome Icon Component',
      this.element,
      this.element['1240'].fValue
    );
    if (this.element['1240'].fValue) {
      this.parsedFvalue = 'fa-' + this.element['1240'].fValue;
    }
    if (this.insideTable) {
      this.tableCardAffectedChangesSubscription = this.commonService
        .getTableCardAffectedChanges()
        .subscribe((table: FieldInterface) => {
          console.log(
            '$tableCardAffectedChangesSubscription ',
            this.element.name,
            table._id,
            this.rowId,
            this.tableId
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
  ngOnChanges(changes: SimpleChanges): void {
    console.log('Font Awesome Icon Component', this.element);
    if (this.element['1240'].fValue) {
      this.parsedFvalue = 'fa-' + this.element['1240'].fValue;
    }
  }
}
