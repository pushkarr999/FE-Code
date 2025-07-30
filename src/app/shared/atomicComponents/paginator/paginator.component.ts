import {
  AfterViewInit,
  Component,
  EventEmitter,
  Input,
  Output,
  SimpleChanges,
} from '@angular/core';
import { Subscription } from 'rxjs';
import { CommonService } from 'src/app/core/commonServices/common.service';
import FieldInterface from 'src/app/utilities/interfaces/field.interface';

@Component({
  selector: 'app-paginator',
  templateUrl: './paginator.component.html',
  styleUrls: ['./paginator.component.scss'],
})
export class PaginatorComponent implements AfterViewInit {
  @Input() element!: FieldInterface & { page_type: string };
  @Output() emitPage: EventEmitter<{
    page: number;
    type: string;
    group: Record<string, any>;
  }> = new EventEmitter<{
    page: number;
    type: string;
    group: Record<string, any>;
  }>();

  itemPerPage: number = 10;
  itemCount: number = 20;
  pageNumber: number = 1;

  startItemNo!: number;
  endItemNo!: number;
  paginationFvalueSubscription!: Subscription;

  constructor(private commonService: CommonService) {}

  ngOnInit() {
    this.calculatePaginator();
    this.paginationFvalueSubscription = this.commonService
      .getPaginationFvalue()
      .subscribe((data: any) => {
        console.log(
          'Received data for pagination from table',
          data,
          this.element,
        );
        if (
          this.element &&
          this.element.parentGridKey &&
          this.element.parentGridKey == data.parentGridKey
        ) {
          this.element.fValue = data.fValue;
          this.calculatePaginator();
        }
      });
  }

  ngAfterViewInit() {
    this.element = structuredClone(this.element);
  }

  ngOnChanges(changes: SimpleChanges) {
    //show changes
    this.calculatePaginator(); //recalculate paginator data on changes
  }
  ngOnDestroy() {
    if (this.paginationFvalueSubscription) {
      this.paginationFvalueSubscription.unsubscribe();
    }
  }

  goNextPage(event: MouseEvent, shouldNotNavigate: boolean) {
    event.stopPropagation();
    if (!shouldNotNavigate) {
      if (
        typeof this.element.page_type === 'string' &&
        this.element.page_type === 'group'
      ) {
        let data = { page: this.pageNumber + 1, group: this.element };

        this.emitPage.emit({ ...data, type: this.element.page_type });
        this.commonService.setGroupbyPagination(data);
      } else if (
        typeof this.element.page_type === 'string' &&
        this.element.page_type === 'modal'
      ) {
        let data = { page: this.pageNumber + 1, group: null };
        this.commonService.setGroupbyPagination(data);
      } else if (this.element.page_type == 'table_card') {
        this.commonService.changePage({
          page: this.pageNumber + 1,
          parentGridKey: this.element.parentGridKey,
        });
      } else {
        this.commonService.changePage(this.pageNumber + 1);
      }
    }
  }

  goPreviousPage(event: MouseEvent, shouldNotNavigate: boolean) {
    event.stopPropagation();

    if (this.startItemNo === this.endItemNo) {
      console.log('Navigation blocked: Already at the first page.');
      return;
    }

    if (!shouldNotNavigate) {
      if (
        typeof this.element.page_type == 'string' &&
        this.element.page_type == 'group'
      ) {
        let data = { page: this.pageNumber - 1, group: this.element };
        this.emitPage.emit({ ...data, type: this.element.page_type });
        this.commonService.setGroupbyPagination(data);
      } else if (
        typeof this.element.page_type === 'string' &&
        this.element.page_type === 'modal'
      ) {
        let data = { page: this.pageNumber - 1, group: null };
        this.commonService.setGroupbyPagination(data);
      } else if (this.element.page_type == 'table_card') {
        this.commonService.changePage({
          page: this.pageNumber - 1,
          parentGridKey: this.element.parentGridKey,
        });
      } else {
        this.commonService.changePage(this.pageNumber - 1);
      }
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
