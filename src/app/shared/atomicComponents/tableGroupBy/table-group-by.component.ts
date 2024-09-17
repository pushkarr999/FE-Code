import { group } from '@angular/animations';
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
  isPanelClosing = false;
  constructor(private commonService: CommonService) {}

  ngOnInit() {
    console.log(
      'Data source in table groupby ',
      structuredClone(this.dataSource),
    );
    // this.dynamicHeight = this.dataSource.data.length * 52;
  }

  panelOpened($group: any) {
    console.log(
      '$tablegroup Group while panel opened ',
      structuredClone($group),
    );
    console.log('Group while panel opened not structuredclone ', $group);
    // this.panelOpenedEvent.emit(group);

    // $group['paginator'] = {
    //   fValue: $group.count,
    //   itemPerPage: 5,
    //   pageNumber: 1,
    //   type: 'group',
    // };
    // if (!$group.check) {
    //   if ($group.parent == undefined) {
    //     this.commonService.setSelectedGroupBy(null);
    //     this.commonService.setPreviousSelectedGroupBy(null);
    //   }
    //   this.commonService.setExpansionOpenGroupBy($group);
    //   // this.expanded = true;
    // }
  }

  panelClosed(group: any) {
    this.isPanelClosing = true;
    group.check = false;
    console.log('$tablegroup closingpanel', group);
    // Add a short delay to reset the closing state
    setTimeout(() => {
      this.isPanelClosing = false;
    }, 200);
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

  getGroupElement(group: any) {
    return { ...group, ...group.paginator };
  }

  openPanel($event: Event, $group: any) {
    if (this.isPanelClosing) {
      // Prevent the click event from firing if the panel is closing
      this.isPanelClosing = false;
      return;
    }
    console.log(
      '$tablegroup closingpanel emitting from tablegb ',
      $group.check,
    );
    $event.stopPropagation();
    $group['paginator'] = {
      fValue: $group.count,
      itemPerPage: 5,
      pageNumber: 1,
      type: 'group',
    };
    console.log('$group by', structuredClone($group.check));
    if (!$group.check) {
      // $group.check=structuredClone($group.check)
      if ($group.parent == undefined) {
        this.commonService.setSelectedGroupBy(null);
        this.commonService.setPreviousSelectedGroupBy(null);
      }
      console.log('setting expansion group', $group);

      this.commonService.setExpansionOpenGroupBy($group);

      // }
      // this.expanded = true;
    }
  }
}
