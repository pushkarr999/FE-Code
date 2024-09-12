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
  @Input() fullData: any
  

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
    this.updateAllHeights(false,null);
    // this.updateParentHeights(group);
    console.log('dataaaa',this.dataSource);
    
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
    

    this.updateAllHeights(true,group);
    console.log('dataaa',this.dataSource);
    
    // // this.updateParentHeights(group);
    // console.log('closedd');
    
    // Add a short delay to reset the closing state
    setTimeout(() => {
      this.isPanelClosing = false;
    }, 200);
    // this.panelClosedEvent.emit(group);
  }






  // // Recursive function to update heights based on groupId
  // updateParentHeights(item: any): number {
  //   let childrenHeight = 0; // Initialize total height for children
  
  //   // If the item has children, calculate their heights recursively first
  //   if (item.childs && (item.childs.type === 'group' || item.childs.type === 'list')) {
  //     item.childs.data.forEach((child: any) => {
  //       // Recursively calculate child heights and add them to the children's total height
  //       childrenHeight += this.updateParentHeights(child);
  //       console.log(`After adding child height, childrenHeight = ${childrenHeight}`);
  //     });
  //     childrenHeight -=52
  //   }
  
  //   // Now add the current panel's height
  //   const panelHeight = item.childs && item.childs.type === 'group' ? 52 : item.childs && item.childs.type === 'list' ? 30 : 52;
    
  //   console.log(`Adding current panel height (${panelHeight}) after calculating children: childrenHeight = ${childrenHeight}`);
    
  //   // The final total height is the children's height plus this panel's height
  //   const totalHeight = childrenHeight + panelHeight;
  
  //   // Set the calculated height as the parent's total height
  //   item.parentHeight = totalHeight +3;
  
  //   console.log(`Final parent height for current item (${item.label}): ${item.parentHeight}`);
  
  //   return item.parentHeight;
  // }
  
  

  // // Function to start height calculation for the entire structure
  // updateAllHeights() {
  //   this.dataSource.forEach((group: any) => {
  //     this.updateParentHeights(group);
  //   });
  // }

  updateAllHeights(isClosing:boolean,group:any){
    for( let node of this.fullData){
      // node.parentHeight += 55;
      this.updateTableHeight(node,isClosing,group)
    }
  }




  //yet another recursive function to calculate the height of the entire table structure

  // updateTableHeight(node: any, isClosing: boolean ): number {
  //   // Base height for group and list
  //   console.log('updated fvalue started updating table height');
  //   let baseHeight = node.childs?.type === 'group' ? 55 : node.childs?.type === 'list' ? 64 : 55;
  //   // If the node has no children or child data is empty
  //   if (!node.childs || node.childs.data.length === 0) {
  //     node.parentHeight = baseHeight;
  //     return node.parentHeight;
  //   }
  //   let totalHeight = 0;
  //   // Recursively calculate the height of each child
  //   for (let child of node.childs.data) {
  //     totalHeight += this.updateTableHeight(child);
  //   }
  //   // Add the base height to the total height of the children
  //   node.parentHeight = totalHeight;
  //   if(node.childs?.type == 'group') {
  //     console.log('iffgroup');

  //     return node.parentHeight + 55;
  //   }
  //   if(node.childs?.type == 'list'){
  //     console.log('ifflist',node);

  //     return node.parentHeight + 55;
  //   }
  //   else{
  //     console.log('iffelsee',node);
      
  //     return node.parentHeight + 55;
  //   }
  // }





updateTableHeight(node: any, isClosing: boolean, group: any): number {
  // let baseHeight = node.childs?.type === 'group' ? 55 : node.childs?.type === 'list' ? 64 : 55;
  let baseHeight = 55

  // If the node has no children or child data is empty
  if (!node.childs || node.childs.data.length === 0) {
    node.parentHeight = baseHeight;
    return node.parentHeight;
  }

  let totalHeight = 0;

  for (let child of node.childs.data) {
    console.log('baase before', structuredClone(group), structuredClone(child),);

    if (group && group.value === child.value && group.parent === child.parent) {
      // If the group being closed is found, set its height to base height
      child.parentHeight = baseHeight;
      totalHeight += baseHeight;  // Add base height to parent's total height
      console.log('baase', structuredClone(group), structuredClone(child), baseHeight,'increasing by:'+baseHeight);
    } else {
      // For other children, recursively calculate the height
      totalHeight += this.updateTableHeight(child, isClosing, group);
      console.log('baase accumulator',totalHeight);
      
    }
  }

  // Update the parent's height by summing the children's heights
  node.parentHeight = totalHeight;
console.log('baase final height: ' + node.parentHeight );
  
  return node.parentHeight + 55; // Add padding/buffer (55) to the parent's height
}
  




  getElement(group: any) {
    let ele =      {...this.element,
    fValue: group.childs.data,
    _id: `${Math.floor(Math.random() * 10000000)}`}
    console.log('gettingelementa',ele);
    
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
      itemPerPage: 6,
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
