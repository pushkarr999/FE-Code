import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';

@Component({
  selector: 'app-auth-cards',
  templateUrl: './auth-cards.component.html',
  styleUrls: ['./auth-cards.component.scss'],
})
export class AuthCardsComponent implements OnInit {
  @Input() elementList: any[] = [];
  @Output() emitClick: EventEmitter<any> = new EventEmitter<any>();
  iconBackgroundColorList: string[] = [
    '#FDE5E5',
    '#EAE5FD',
    '#E5FCFD',
    '#F3FDE5',
  ];
  ngOnInit(): void {
    this.elementList.forEach((item) => {
      const index = Math.floor(Math.random() * 4);
      item.bgColor = this.iconBackgroundColorList[index] || 'red';
    });
  }
  clickCard(org: any) {
    console.log('org ');
    this.emitClick.emit(org);
  }
}
