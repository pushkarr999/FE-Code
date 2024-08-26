import { Component, EventEmitter, Input, Output } from '@angular/core';
import { MatTableDataSource } from '@angular/material/table';
import { CommonService } from 'src/app/core/commonServices/common.service';
import FieldInterface from 'src/app/utilities/interfaces/field.interface';

@Component({
  selector: 'app-table-group-by',
  templateUrl: './table-group-by.component.html',
  styleUrls: ['./table-group-by.component.scss'],
})
export class TableGroupByComponent {
  // @Input() dataSource!: MatTableDataSource<any>;
  @Input() dataSource!: any;
  @Input() column: any;
  @Input() type!: string;

  @Input() columnWidth!: number;
  @Input() groupId!: number;
  dynamicHeight: number = 500;
  @Input() element!: FieldInterface;

  @Output() panelOpenedEvent = new EventEmitter<any>();
  @Output() panelClosedEvent = new EventEmitter<any>();

  expanded = false;
  constructor(private commonService: CommonService) {}

  ngOnInit() {
    console.log('Data source in table groupby ', this.dataSource);
    this.dynamicHeight = this.dataSource.data.length * 52;
  }

  panelOpened($group: any) {
    console.log('Group while panel opened ', structuredClone($group));
    console.log('Group while panel opened not structuredclone ', $group);
    // this.panelOpenedEvent.emit(group);
    $group['paginator'] = {
      fValue: $group.count,
      itemPerPage: 2,
      pageNumber: 1,
      type: 'group',
    };
    if (!$group.check) {
      if ($group.parent == undefined) {
        this.commonService.setSelectedGroupBy(null);
        this.commonService.setPreviousSelectedGroupBy(null);
      }
      this.commonService.setExpansionOpenGroupBy($group);
      // this.expanded = true;
    }
  }

  panelClosed(group: any) {
    console.log('Group while panel closed ', group);
    group.check = false;
    // this.panelClosedEvent.emit(group);
  }

  getElement(group: any) {
    return {
      ...this.element,
      fValue: group.childs.data,
      _id: `${Math.floor(Math.random() * 10000000)}`,
    };
  }

  callCta(element: any) {}
}
