import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { CONTAINER_BREAKPOINT } from 'src/app/utilities/constants/constants';

@Component({
  selector: 'app-org-cards',
  templateUrl: './org-cards.component.html',
  styleUrls: ['./org-cards.component.scss']
})
export class OrgCardsComponent {
  @Input() elementList: any[] = [];
  @Input() orgId!: string;
  @Output() emitClick: EventEmitter<any> = new EventEmitter<any>();
  iconBackgroundColorList: string[] = [
    '#FDE5E5',
    '#EAE5FD',
    '#E5FCFD',
    '#F3FDE5'
  ];
  isHorizantal: boolean = true;

  ngAfterViewInit(): void {
    this.isHorizantal = window.innerWidth > CONTAINER_BREAKPOINT;
  }
  ngOnInit(): void {
    this.elementList.forEach((item) => {
      const index = Math.floor(Math.random() * 4);
      item.bgColor = this.iconBackgroundColorList[index] || 'red';
    });
  }
  clickCard(org: any) {
    this.emitClick.emit(org);
  }
}
