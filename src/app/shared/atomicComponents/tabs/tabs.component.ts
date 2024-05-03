import { AfterViewInit, Component, ElementRef, HostListener, Input, ViewChild } from '@angular/core';
import { CompactType, DisplayGrid, GridType, GridsterConfig } from 'angular-gridster2';
import FieldInterface from 'src/app/utilities/interfaces/field.interface';

@Component({
  selector: 'app-tabs',
  templateUrl: './tabs.component.html',
  styleUrls: ['./tabs.component.scss']
})
export class TabsComponent implements AfterViewInit {
  @Input() element!: any;
  @Input() activeTab: number = 0;
  @Input() isMagic: boolean = true;

  visibleTabStart:number=0;
  visibleTabEnd:number=0;
  totalTabs:any=0;
  tabWidth: number = 180;
  previousDisabled: boolean = false;
  nextDisabled: boolean = false;
  resizeTimeout!: ReturnType<typeof setTimeout>;

  addIcon!: FieldInterface;
  frontArrow!: FieldInterface;
  backArrow!: FieldInterface;
  hamburger!: FieldInterface;

  gridsterPolicy: { [key: string]: FieldInterface } = {
    "TEXT": {
      valRepresentation: 0,
      isVisible: {
        '1400': true
      },
      layout:{
        x:1,
        y:0,
        rows:2,
        cols:1
      },
      fLabel: 'Hii',
      fKey: 'Text123',
      theme:{
        "color": 'blue'
      }
    },
  };

  gridsterOptions: GridsterConfig = {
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
    minCols: 58,
    maxCols: 58,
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
      enabled: false,
    },
    resizable: {
      enabled: false,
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

  @ViewChild('scrollableTabHeader') scrollableTabHeader!: ElementRef;
  @ViewChild('header') header!: ElementRef;

  getObjectKeys(obj: FieldInterface): string[] {
    return Object.keys(obj);
  }

  ngOnInit(){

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
      minCols: this.element.layout.cols,
      maxCols: this.element.layout.cols,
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
        enabled: false,
      },
      resizable: {
        enabled: false,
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

    //-----------------------define all the icons necessary for paginator
    this.addIcon = {
      fKey: 'addIcon' + this.element.fKey,
      fValue: 'addIcon',
      theme:{
        scale: '0.7'
      }
    }

    this.backArrow = {
      fKey: 'backArrow' + this.element.fKey,
      fValue: 'previous',
      theme:{
        scale: '0.7',
        'margin-left': '0.5rem'
      }
    }

    this.frontArrow = {
      fKey: 'frontArrow' + this.element.fKey,
      fValue: 'next',
      theme:{
        scale: '0.7'
      }
    }

    this.hamburger = {
      fKey: 'hamburger' + this.element.fKey,
      fValue: 'hamburger',
      theme:{
        scale: '0.7',
        'margin-left': '0.5rem'
      }
    }
    //--------------------------------------

    this.totalTabs = Object.keys(this.element.childs).length - 1


  }

  ngAfterViewInit(){
    setTimeout(() => {
      this.checkPagination();
    },20)
    
  }

  @HostListener('window:resize', ['$event'])
  onResize(event: any) {
    clearTimeout(this.resizeTimeout);
    this.resizeTimeout = setTimeout(() => {
      // this.windowWidth = window.innerWidth;
      this.checkPagination();
    }, 500);
  }

  checkPagination(){
    
    const containerElement = this.header.nativeElement;
    let headerWidth = containerElement.offsetWidth;
    let useableTabArea = headerWidth - 16 - 150;

    let noOfTabsFloor = Math.floor(useableTabArea / 180);
    let noOfTabsDecimal = useableTabArea / 180;
    
    let noOfTabs = noOfTabsFloor;
    if(noOfTabsDecimal - noOfTabsFloor > 0.8){
      noOfTabs += 1; 
    }

    this.visibleTabEnd = this.visibleTabStart + noOfTabs - 1;

    if(this.visibleTabStart <= 0){
      this.previousDisabled = true;
    }
    else{
      this.previousDisabled = false;
    }

    if(this.visibleTabEnd >= this.totalTabs){
      this.nextDisabled = true;
    }
    else{
      this.nextDisabled = false;
    }


    // console.log("Number Of tabs", noOfTabs, this.visibleTabStart, this.visibleTabEnd, this.totalTabs)

  }

  changeTabHamburger(tab: FieldInterface, index: number){
    if(index > this.visibleTabEnd){
      console.log("Hiiiiiiiiiii",index,this.visibleTabEnd)
      const containerElement = this.scrollableTabHeader.nativeElement;
      containerElement.scrollBy({
        left: (index - this.visibleTabEnd) * this.tabWidth, // Scroll by 50px horizontally
        behavior: 'smooth' // Use smooth transition
      }); // Scroll right by 50 pixels
      this.visibleTabEnd--;
      this.visibleTabStart++;
      this.checkPagination();
    }
    this.activeTab = index;
  }

  changeTab(tab: FieldInterface, index: number){
    this.activeTab = index;
  }

  paginationPrevious(){

    if(!this.previousDisabled){
      const containerElement = this.scrollableTabHeader.nativeElement;
      containerElement.scrollBy({
        left: -1 * this.tabWidth, // Scroll by 50px horizontally
        behavior: 'smooth' // Use smooth transition
      });
      this.visibleTabEnd++;
      this.visibleTabStart--;
      this.checkPagination();
    }

  }

  paginationNext() {

    if(!this.nextDisabled){
      const containerElement = this.scrollableTabHeader.nativeElement;
      containerElement.scrollBy({
        left: this.tabWidth, // Scroll by 50px horizontally
        behavior: 'smooth' // Use smooth transition
      }); // Scroll right by 50 pixels
      this.visibleTabEnd--;
      this.visibleTabStart++;
      this.checkPagination();
    }
  }

  addNewTab() {
    let newTabKey = 'Tab' + + Math.floor(1000 + Math.random() * 9000);
    let allTabNames = []
    for(let tab in this.element.childs){
      let str = this.element.childs[tab].fLabel
      allTabNames.push(str);
    }

    let index = this.totalTabs + 1;
    if(allTabNames.includes('Tab ' + index)){ 
      console.log("toa",this.totalTabs+1)     
      while(allTabNames.includes('Tab ' + index)){
        index++;
      }
    }

    this.element.childs[newTabKey] = {
      fLabel: 'Tab ' + index,
    }

    this.totalTabs++;
    this.nextDisabled = false;

  }

}
