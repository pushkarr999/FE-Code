import { Component } from '@angular/core';

@Component({
  selector: 'app-paginator',
  templateUrl: './paginator.component.html',
  styleUrls: ['./paginator.component.scss']
})
export class PaginatorComponent {
  itemPerPage: number = 10;
  itemCount: number = 20;
  pageNumber: number = 2;

  startItemNo!: number;
  endItemNo!: number;

  ngOnInit(){
    this.startItemNo = this.itemPerPage * (this.pageNumber - 1) + 1;
    this.endItemNo = this.itemPerPage * this.pageNumber;
  }
}
