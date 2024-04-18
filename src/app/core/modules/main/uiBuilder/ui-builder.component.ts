import {
  Component,
  EventEmitter,
  HostListener,
  Input,
  Output,
  SimpleChanges,
} from '@angular/core';
import { VAL_REPRESENTATION } from 'src/app/utilities/constants/constants';
import EnumInterface from 'src/app/utilities/interfaces/common.interface';
import FieldInterface from 'src/app/utilities/interfaces/field.interface';
import {
  CompactType,
  DisplayGrid,
  GridType,
  GridsterItem,
  GridsterConfig,
} from 'angular-gridster2';
import { CommonService } from 'src/app/core/commonServices/common.service';
import { Router } from '@angular/router';

export interface BreadCrumb {
  label?: string;
  url?: string;
};

@Component({
  selector: 'app-ui-builder',
  templateUrl: './ui-builder.component.html',
  styleUrls: ['./ui-builder.component.scss'],
})
export class UiBuilderComponent {
  /**
   * This component provides a rule engine that takes merged policy as an input and outputs the UI.
   */

  @Input() gridsterPolicy: { [key: string]: FieldInterface } = {};
  
  VAL_REPRESENTATION:EnumInterface=VAL_REPRESENTATION;
  @Input() gridsterOptions!: GridsterConfig;
  isMagic: boolean = false;
  selectedItem!: FieldInterface | null;

  setGridsterOptions() {
    this.gridsterOptions = {
      gridType: GridType.VerticalFixed,
      compactType: CompactType.None,
      margin: 0,
      outerMargin: true,
      outerMarginTop: null,
      outerMarginRight: null,
      outerMarginBottom: null,
      outerMarginLeft: null,
      useTransformPositioning: true,
      mobileBreakpoint: 2,
      minCols: 60,
      maxCols: 60,
      minRows: 1,
      maxRows: 100,
      maxItemCols: 60,
      minItemCols: 1,
      maxItemRows: 100,
      minItemRows: 1,
      maxItemArea: 50000,
      minItemArea: 1,
      defaultItemCols: 1,
      defaultItemRows: 1,
      fixedRowHeight: 16,
      keepFixedHeightInMobile: false,
      keepFixedWidthInMobile: false,
      scrollSensitivity: 10,
      scrollSpeed: 20,
      enableEmptyCellClick: false,
      enableOccupiedCellDrop: true,
      enableEmptyCellContextMenu: true,
      enableEmptyCellDrop: true,
      enableEmptyCellDrag: false,
      emptyCellDragMaxCols: 50,
      emptyCellDragMaxRows: 50,
      ignoreMarginInRow: false,
      draggable: {
        enabled: true,
      },
      resizable: {
        enabled: true,
      },
      swap: true,
      pushItems: true,
      disablePushOnDrag: false,
      disablePushOnResize: false,
      pushDirections: { north: true, east: true, south: true, west: true },
      pushResizeItems: false,
      displayGrid: DisplayGrid.Always,
      disableWindowResize: false,
      disableWarnings: false,
      scrollToNewItems: false,
    };
  }

  constructor(private commonService: CommonService, private router: Router) {
    console.log('isMagic', this.isMagic);
  }

  field: FieldInterface = {
    fKey: "key1",
    fLabel: "label1"
  }
  // onResized() {
  //   window.dispatchEvent(new Event('resize'));
  //   console.log('// this.adjustNameGap( itemComponent)');
  // }

  // @HostListener('window:resize', ['$event'])
  // windowResized() {
  //   this.onResized();
  // }

  breadcrumbs!:[BreadCrumb];

  ngOnInit(): void {

    const str = localStorage.getItem('breadcrumbs');

    console.log(">>>>>", str);
    
    
    if(str != null){
      this.breadcrumbs = JSON.parse(str)
    }
    console.log(">>>>>>", this.breadcrumbs);

    //calculate width
    // this.calculate(window.innerWidth);
    // this.isMagic = this.commonService.getIsMagic();
    // this.setGridsterOptions();
    // this.commonService.getMagicListener().subscribe((element: any) => {
    //   //   this.toggleCustomizeWindow();
    //   this.isMagic = element.fValue;
    //   this.commonService.setIsMagic(element.fValue);
    //   this.selectedItem = null;
    //   this.setGridsterOptions();
    //   console.log('Magic listener', element);
    // });
    
    console.log("received policy",this.gridsterPolicy)
  }

  ngAfterViewInit(): void {
    // this.onResized();
  }

  ngOnChanges(changes: SimpleChanges): void {
    this.isMagic = this.commonService.getIsMagic();
    console.log("changes have occurred")
  }

  // onEmptyCell(item: any, itemComponent: any) {
  //   console.log(' layout empty in div on  ', item);

  //   let draggedItem = JSON.parse(item.dataTransfer.getData('application/json'));
  //   draggedItem['layout']['rows'] =
  //     draggedItem['layout']['rows'] || itemComponent.rows;
  //   draggedItem['layout']['cols'] =
  //     draggedItem['layout']['cols'] || itemComponent;
  //   draggedItem['layout']['x'] = itemComponent.x;
  //   draggedItem['layout']['y'] = itemComponent.y;
  //   draggedItem['action'] = 'create';
  //   draggedItem['policy'] = this.gridsterPolicy;
  //   draggedItem['gridKey'] = this.gridKey;
  //   draggedItem['section'] = this.section;
  //   console.log('DRAGGGED ITEM ', structuredClone(draggedItem));
  //   this.recursiveSetFkeys(draggedItem,{});
  //   this.commonService.selectedElement(draggedItem);
  //   // this.gridsterPolicy.view.push(draggedItem);
  //   // this.commonService.setGridsterPolicy(this.gridsterPolicy)
  //   console.log(
  //     ' layout empty in div on  ',
  //     item,
  //     itemComponent,
  //     draggedItem,
  //     this.gridsterPolicy
  //   );
  // }

  // selectItem(item: any, event: any): void {
  //   // Toggle the selected state of the item

  //   event.stopPropagation();
  //   this.isMagic = this.commonService.getisMagic();
  //   console.log('ITEMMMM', item, this.isMagic, this.gridsterPolicy);
  //   if (this.isMagic && isNotPresent(item.notGrid)) {
  //     console.log('ITEMMMM', item, this.selectedItem);
  //     this.selectedItem = this.selectedItem === item ? null : item;
  //     if (this.selectedItem != null) {
  //       this.selectedItem['action'] = 'open';
  //       this.commonService.selectedElement(this.selectedItem);
  //     } else {
  //       this.commonService.selectedElement(null);
  //     }
  //   }
  // }

  // affectedEvent(item:any, event:any): void{
  //   console.log("Hiiiiiiiiii",item)
  //   event?.stopPropagation;
  //   if(!isNotPresent(item.references) && item.references.length > 0){
  //     item['action'] = 'affected'
  //     this.commonService.selectedElement(item)
  //   }
  // }

  // @HostListener('window:resize', ['$event'])
  // onResize(event: any) {
  //   clearTimeout(this.resizeTimeout);
  //   this.resizeTimeout = setTimeout(() => {
  //     this.calculate(window.innerWidth);
  //   }, 500);
  // }

  // calculate(width: number) {
  //   if (width >= TABLET_SCREEN) {
  //     this.screenSize = LAPTOP_SCREEN;
  //   } else if (width > MOBILE_SCREEN) {
  //     this.screenSize = TABLET_SCREEN;
  //   } else {
  //     this.screenSize = MOBILE_SCREEN;
  //   }
  // }

  // //call to action function
  // callCta(element: FieldInterface, event: any = '') {
  //   let newElement: any = {};

  //   if (this.rowData != null) {
  //     newElement = { ...element, ...this.rowData };
  //   } else if (this.card != null) {
  //     newElement = { ...element, ...this.card };
  //     newElement.fValue = element.fValue;
  //     this.card.fValue = element.fValue;
  //   } else {
  //     newElement = { ...element, ...this.rowData };
  //   }
  //   this.commonService.callCta(newElement);
  // }

  onClick(item:FieldInterface){
    if(item.fKey !== 'reset'){
      let value = item.routeTo
      let route = `/${value}`
      if(this.router.url != route){

        this.router.navigateByUrl(route).then((x:any)=>{
          console.log(x, "navigation output");
          const newBreadcrumb = { label: item.fLabel, url: route };
          this.breadcrumbs.push(newBreadcrumb);
          localStorage.setItem('breadcrumbs', JSON.stringify(this.breadcrumbs));
        })
      }
    }else{
      this.breadcrumbs.splice(0,this.breadcrumbs.length);
      let value = item.routeTo
      let route = `/${value}`
      this.router.navigateByUrl(route)
      const newBreadcrumb = { label: "Default", url: "/" };
      this.breadcrumbs.push(newBreadcrumb);
      localStorage.setItem('breadcrumbs', JSON.stringify(this.breadcrumbs));
    }
  }
}
