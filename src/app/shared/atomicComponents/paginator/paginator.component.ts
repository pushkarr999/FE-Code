import {
  AfterViewInit,
  Component,
  EventEmitter,
  Input,
  Output,
  SimpleChanges,
} from '@angular/core';
import { CommonService } from 'src/app/core/commonServices/common.service';
import FieldInterface from 'src/app/utilities/interfaces/field.interface';

@Component({
  selector: 'app-paginator',
  templateUrl: './paginator.component.html',
  styleUrls: ['./paginator.component.scss'],
})
export class PaginatorComponent implements AfterViewInit {
  @Input() element!: FieldInterface & { page_type: string };
  @Output() emitPage: EventEmitter<number> = new EventEmitter<number>();

  itemPerPage: number = 10;
  itemCount: number = 20;
  pageNumber: number = 1;

  startItemNo!: number;
  endItemNo!: number;

  constructor(private commonService: CommonService) {}

  ngOnInit() {
    console.log('$$ Paginatior init ', this.element);
    this.calculatePaginator();
  }

  ngAfterViewInit() {
    console.log('$ pagg');

    this.element = structuredClone(this.element);
  }

  ngOnChanges(changes: SimpleChanges) {
    //show changes
    // console.log('paginator changes', changes);
    this.calculatePaginator(); //recalculate paginator data on changes
  }

  goNextPage(event: MouseEvent, shouldNotNavigate: boolean) {
    event.stopPropagation();
    if (!shouldNotNavigate) {
      if (
        typeof this.element.page_type === 'string' &&
        this.element.page_type === 'group'
      ) {
        let data = { page: this.pageNumber + 1, group: this.element };
        console.log('setting page number to ' + +this.pageNumber);

        this.commonService.setGroupbyPagination(data);
      } else if (
        typeof this.element.page_type === 'string' &&
        this.element.page_type === 'modal'
      ) {
        let data = { page: this.pageNumber + 1, group: null };
        console.log('setting resourceModal page number to :', this.pageNumber);
        this.commonService.setGroupbyPagination(data);
      } else {
        this.commonService.changePage(this.pageNumber + 1);
      }
      this.emitPage.emit(+1);
    }
  }

  goPreviousPage(event: MouseEvent, shouldNotNavigate: boolean) {
    event.stopPropagation();
    if (!shouldNotNavigate) {
      if (
        typeof this.element.page_type == 'string' &&
        this.element.page_type == 'group'
      ) {
        console.log('it is a group');

        let data = { page: this.pageNumber - 1, group: this.element };
        this.commonService.setGroupbyPagination(data);
      } else if (
        typeof this.element.page_type === 'string' &&
        this.element.page_type === 'modal'
      ) {
        let data = { page: this.pageNumber - 1, group: null };
        console.log('setting resourceModal page number to :', this.pageNumber);
        this.commonService.setGroupbyPagination(data);
      } else {
        this.commonService.changePage(this.pageNumber - 1);
      }
      this.emitPage.emit(-1);
    }
  }

  calculatePaginator() {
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
}
