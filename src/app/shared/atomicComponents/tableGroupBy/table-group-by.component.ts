import {
  Component,
  ElementRef,
  EventEmitter,
  Input,
  Output,
  QueryList,
  ViewChild,
  ViewChildren,
} from '@angular/core';
import { MatExpansionPanel } from '@angular/material/expansion';
import { MatTableDataSource } from '@angular/material/table';
import { CommonService } from 'src/app/core/commonServices/common.service';
import { IGroupBy } from 'src/app/utilities/interfaces/common.interface';
import FieldInterface from 'src/app/utilities/interfaces/field.interface';
import { TableComponent } from '../table/table.component';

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

  @ViewChildren('groupByPanel')
  expansionPanels!: QueryList<ElementRef>;

  parentHeight = 0;
  expanded = false;
  isPanelClosing = false;
  constructor(private commonService: CommonService) {}

  ngOnInit() {
    // this.dynamicHeight = this.dataSource.data.length * 52;
  }

  panelOpened($group: any) {
    this.updateAllHeights(false, null);
    // this.updateParentHeights(group);
    //console.log('dataaaa', this.dataSource);

    if ($group.check) {
      this.setAutoScroll($group);
    }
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

    this.updateAllHeights(true, group);
    if (group.childs) delete group.childs;
    // // this.updateParentHeights(group);
    // console.log('closedd');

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

  updateTableHeight(node: any, isClosing: boolean, group: any): number {
    const baseHeight = 55;

    if (!node.childs || node.childs.data.length === 0) {
      if (node.sfg_type == 'group') {
        node.parentHeight = baseHeight;
      } else if (node.sfg_type == 'list') {
        node.parentHeight = 33;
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

    node.parentHeight = totalHeight;
    // If not closing, add the base height, otherwise use only the totalHeight
    if (node.sfg_type == 'group') return totalHeight + baseHeight;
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

    return {
      ...this.element,
      fValue: group.childs.data,
      _id: `${Math.floor(Math.random() * 10000000)}`,
    };
  }

  callCta(element: any) {}

  getGroupElement(group: any) {
    return { ...group, ...group.paginator, page_type: 'group' };
  }

  openPanel($event: Event, $group: any, index: number) {
    if (this.isPanelClosing) {
      // Prevent the click event from firing if the panel is closing
      this.isPanelClosing = false;
      return;
    }
    console.log(
      '$tablegroup closingpanel emitting from tablegb ',
      $group.check
    );
    $event.stopPropagation();
    $group['paginator'] = {
      fValue: $group.count,
      itemPerPage:
        this.commonService.getItemsPerPage() != undefined
          ? this.commonService.getItemsPerPage()
          : 10,
      pageNumber: 1,
      type: 'group',
    };
    // this.updateAllHeights(false, null);
    if (!$group.check) {
      // $group.check=structuredClone($group.check)
      if ($group.parent == undefined) {
        this.commonService.setSelectedGroupBy(null);
        this.commonService.setPreviousSelectedGroupBy(null);
      }
      this.commonService.setExpansionOpenGroupBy($group);

      // }
      // this.expanded = true;
    }
  }

  setAutoScroll($group: IGroupBy) {
    setTimeout(() => {
      // const panel = this.expansionPanels.toArray()[index].nativeElement;
      const panel = document.getElementById($group.g_id);
      this.scrollToPanel(panel as HTMLElement);

      if (panel) {
        panel.focus();
      }
    }, 500);
  }

  scrollToPanel(panel: HTMLElement) {
    if (panel) {
      panel.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }
}
