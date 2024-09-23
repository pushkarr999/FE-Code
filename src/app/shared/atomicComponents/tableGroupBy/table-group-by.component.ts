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
  @Input() fullData: any;

  @Output() panelOpenedEvent = new EventEmitter<any>();
  @Output() panelClosedEvent = new EventEmitter<any>();

  parentHeight = 0;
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
    this.updateAllHeights(false, null);
    // this.updateParentHeights(group);
    //console.log('dataaaa', this.dataSource);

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
    //console.log('$tablegroup closingpanel', group);

    this.updateAllHeights(true, group);
    //console.log('dataaa', this.dataSource);

    // // this.updateParentHeights(group);
    // //console.log('closedd');

    // Add a short delay to reset the closing state
    setTimeout(() => {
      this.isPanelClosing = false;
    }, 200);
    // this.panelClosedEvent.emit(group);
  }

  updateAllHeights(isClosing: boolean, group: any) {
    for (let node of this.fullData) {
      // node.parentHeight += 55;
      this.updateTableHeight(node, isClosing, group);
    }
  }

  //   console.log('updated fvalue started updating table height');
  //   let baseHeight = node.childs?.type === 'group' ? 55 : node.childs?.type === 'list' ? 64 : 55;

  // updateTableHeight(node: any, isClosing: boolean, group: any): number {
  //   // let baseHeight = node.childs?.type === 'group' ? 55 : node.childs?.type === 'list' ? 64 : 55;
  //   let baseHeight = 55

  //   // If the node has no children or child data is empty
  //   if (!node.childs || node.childs.data.length === 0) {
  //     node.parentHeight = baseHeight;
  //     return node.parentHeight;
  //   }

  //   let totalHeight = 0;

  //   for (let child of node.childs.data) {
  //     console.log('baase before', structuredClone(group), structuredClone(child),);

  //     if (group && group.value === child.value && group.parent === child.parent) {
  //       // If the group being closed is found, set its height to base height
  //       child.parentHeight = baseHeight;
  //       totalHeight += baseHeight;  // Add base height to parent's total height
  //       console.log('baase', structuredClone(group), structuredClone(child), baseHeight,'increasing by:'+baseHeight);
  //     } else {
  //       // For other children, recursively calculate the height
  //       totalHeight += this.updateTableHeight(child, isClosing, group);
  //       console.log('baase accumulator',totalHeight);

  //     }
  //   }

  //   // Update the parent's height by summing the children's heights
  //   node.parentHeight = totalHeight;
  // console.log('baase final height: ' + node.parentHeight );

  //   return node.parentHeight + 55; // Add padding/buffer (55) to the parent's height
  // }

  // updateTableHeight(node: any, isClosing: boolean, group: any): number {
  //   let baseHeight = 55;

  //   // If the node has no children or child data is empty
  //   if (!node.childs || node.childs.data.length === 0) {
  //     node.parentHeight = baseHeight;
  //     return node.parentHeight;
  //   }

  //   let totalHeight = 0;

  //   for (let child of node.childs.data) {
  //     console.log('baase before', structuredClone(group), structuredClone(child));

  //     if (group && group.value === child.value && group.parent === child.parent) {
  //       // If the group being closed is found, set its height to base height and its child's height to 0
  //       child.parentHeight = baseHeight;
  //       totalHeight += baseHeight;
  //       console.log('baase', structuredClone(group), structuredClone(child), baseHeight,'increasing by:'+baseHeight);

  //       // Recursively set the height of all child elements to 0
  //       if (isClosing) {
  //         this.setChildHeightsToZero(child);
  //         console.log('baasechild height 0');

  //       }
  //     } else {
  //       // For other children, recursively calculate the height
  //       totalHeight += this.updateTableHeight(child, isClosing, group);
  //       console.log('baase accumulator',totalHeight);

  //     }
  //   }

  //   // Update the parent's height by summing the children's heights
  //   node.parentHeight = totalHeight;
  // console.log('baase final height: ' + node.parentHeight );

  //   return node.parentHeight + 55; // Add padding/buffer (55) to the parent's height
  // }

  // setChildHeightsToZero(node: any) {
  //   if (node.childs && node.childs.data.length > 0) {
  //     for (let child of node.childs.data) {
  //       child.parentHeight = 0; // Set child height to 0
  //       this.setChildHeightsToZero(child); // Recursively set height of nested children to 0
  //     }
  //   }
  // }

  updateTableHeight(node: any, isClosing: boolean, group: any): number {
    const baseHeight = 55;

    // If the node has no children or child data is empty
    if (!node.childs || node.childs.data.length === 0) {
      if (node.type == 'group') {
        node.parentHeight = baseHeight;
      } else if (node.type == 'list') {
        node.parentHeight = 35;
        console.log('baaseeeeeeeee', node);
      } else {
        node.parentHeight = baseHeight;
      }
      // console.log('baaseeeeeeeee',node);
      return node.parentHeight;
    }

    let totalHeight = 0;

    for (let child of node.childs.data) {
      // console.log('baase before', structuredClone(group), structuredClone(child));
      if (
        group &&
        group.value === child.value &&
        group.parent === child.parent
      ) {
        child.parentHeight = 0;

        if (isClosing) {
          this.setChildHeightsToZero(child);
          totalHeight += baseHeight; // Add base height once for the closed group
        }
      } else {
        if (!child.isClosed) {
          totalHeight += this.updateTableHeight(child, isClosing, group);
        }
      }
    }

    // Update the parent's height by summing the children's heights
    node.parentHeight = totalHeight;
    console.log('baase final height: ' + node.parentHeight);
    // If not closing, add the base height, otherwise use only the totalHeight
    if (node.type == 'group') return totalHeight + baseHeight;
    else return totalHeight;
  }

  setChildHeightsToZero(node: any) {
    if (node.childs && node.childs.data.length > 0) {
      for (let child of node.childs.data) {
        child.parentHeight = 0; // Set child height to 0
        child.isClosed = true; // Mark the child group as closed
        this.setChildHeightsToZero(child); // Recursively set height of nested children to 0
      }
    }
  }

  getElement(group: any) {
    let ele = {
      ...this.element,
      fValue: group.childs.data,
      _id: `${Math.floor(Math.random() * 10000000)}`,
    };
    // console.log('gettingelement',ele);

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
