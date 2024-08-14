import { AfterViewInit, Component, Input } from '@angular/core';
import { CommonService } from 'src/app/core/commonServices/common.service';
import FieldInterface from 'src/app/utilities/interfaces/field.interface';

@Component({
  selector: 'app-paginator',
  templateUrl: './paginator.component.html',
  styleUrls: ['./paginator.component.scss'],
})
export class PaginatorComponent implements AfterViewInit {
  @Input() element!: FieldInterface;
  itemPerPage: number = 10;
  itemCount: number = 20;
  pageNumber: number = 2;

  startItemNo!: number;
  endItemNo!: number;

  constructor(private commonService: CommonService) {}

  ngOnInit() {
    console.log('$$ Paginatior init ', this.element);
    this.itemPerPage = this.element.itemPerPage || 0;
    this.itemCount = this.element.fValue || 0;
    this.pageNumber = this.element.pageNumber || 0;
    this.startItemNo =
      this.itemPerPage *
        (this.pageNumber > 0 ? this.pageNumber - 1 : this.pageNumber) +
      1;
    this.endItemNo =
      this.itemPerPage *
      (this.pageNumber === 0 ? this.pageNumber + 1 : this.pageNumber);
    if (this.endItemNo > this.itemCount) {
      this.endItemNo = this.itemCount;
    }
    if (this.startItemNo > this.endItemNo) this.startItemNo = this.endItemNo;
  }

  ngAfterViewInit() {}

  goNextPage(shouldNotNavigate: boolean) {
    if (!shouldNotNavigate) {
      this.commonService.changePage(this.pageNumber + 1);
    }
  }
  goPreviousPage(shouldNotNavigate: boolean) {
    if (!shouldNotNavigate) {
      this.commonService.changePage(this.pageNumber - 1);
    }
  }
}
