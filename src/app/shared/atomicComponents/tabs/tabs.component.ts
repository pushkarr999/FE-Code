import {
  AfterViewInit,
  Component,
  ElementRef,
  Input,
  OnInit,
  ViewChild,
} from '@angular/core';

import { CommonService } from 'src/app/core/commonServices/common.service';
import { MatTabGroup } from '@angular/material/tabs';

@Component({
  selector: 'app-tabs',
  templateUrl: './tabs.component.html',
  styleUrls: ['./tabs.component.scss'],
})
export class TabsComponent implements OnInit, AfterViewInit {
  @Input() tabs: any[] = [
    { fLabel: 'TABTABTABTABTABTABTABTAB 1', fKey: 'tab1' },
    { fLabel: 'TAB 2', fKey: 'tab2' },
    { fLabel: 'TAB 3', fKey: 'tab2' },
    { fLabel: 'TAB 4', fKey: 'tab2' },
    { fLabel: 'TAB 5', fKey: 'tab2' },
    { fLabel: 'TAB 6', fKey: 'tab2' },
    { fLabel: 'TAB 7', fKey: 'tab2' },
    { fLabel: 'TAB 7', fKey: 'tab2' },
    { fLabel: 'TAB 9', fKey: 'tab2' },
    { fLabel: 'TAB 10', fKey: 'tab2' },
    { fLabel: 'TAB 11', fKey: 'tab2' },
  ];
  displayedTabs: any[] = [];
  firstDisplayedIndex: number = 0;
  tabIndex: any = 0;
  @ViewChild(MatTabGroup) tabGroup!: MatTabGroup;
  @ViewChild('htmlTabs') htmlTabs!: ElementRef;

  constructor(private commonService: CommonService) {}

  ngOnInit(): void {}
  ngAfterViewInit(): void {
    this.displayedTabs = this.tabs;
    // this.calculateVisibleTabs();
  }
  calculateVisibleTabs() {
    const elementWidth = this.htmlTabs?.nativeElement?.clientWidth;
    // const noOfWidthVisible = elementWidth / TAB_WIDTH;
    // console.log('No of visible tabs: ', noOfWidthVisible);
    // this.displayedTabs = this.tabs.slice(
    //   this.firstDisplayedIndex,
    //   this.firstDisplayedIndex + noOfWidthVisible - 1
    // );
    this.tabIndex = 0;
  }
  registerTabClick(): void {
    // Get the handler reference
    const handleTabClick = this.tabGroup._handleClick;

    this.tabGroup._handleClick = (tab, header, index) => {
      console.log('HIIIIIIII', tab, header, index);

      handleTabClick.apply(this.tabGroup, [tab, header, index]);

      // const data = this.commonService.getupdateArray();
      // this.tabs.findIndex()
      // this.selectItem(this.tabs[index], {});
    };
  }

  changeTab(tab: any, event: any): void {
    console.log('changeddddeded', this.tabs.length, event);

    // if(!this.tabs.length){
    //   this.controller['action'] = 'delete';
    //   this.commonService.selectedElement(this.controller);
    // }

    // this.selectItem(tab, event);
    this.tabIndex = event.index;
    // this.ctaEmitter.emit(this.tabs[event.index]);
  }
  changeVisibleTabs(number: number) {
    console.log('changeVisibleTabs', number, this.firstDisplayedIndex);
    // if (
    //  ( this.firstDisplayedIndex !== 0 && number ==-1)&&
    //   this.firstDisplayedIndex !== this.tabs.length - 1
    // ) {
    this.firstDisplayedIndex += number;
    this.calculateVisibleTabs();
    // }
    // this.firstDisplayedIndex += number;
    // this.firstDisplayedIndex=this.firstDisplayedIndex>0?this.firstDisplayedIndex:0
    // this.firstDisplayedIndex=this.firstDisplayedIndex<0?this.firstDisplayedIndex:0
  }
}
