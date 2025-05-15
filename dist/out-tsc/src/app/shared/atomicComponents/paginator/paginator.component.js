import { __decorate } from "tslib";
import { Component, EventEmitter, Input, Output, } from '@angular/core';
let PaginatorComponent = class PaginatorComponent {
    constructor(commonService) {
        this.commonService = commonService;
        this.emitPage = new EventEmitter();
        this.itemPerPage = 10;
        this.itemCount = 20;
        this.pageNumber = 1;
    }
    ngOnInit() {
        this.calculatePaginator();
    }
    ngAfterViewInit() {
        this.element = structuredClone(this.element);
    }
    ngOnChanges(changes) {
        //show changes
        this.calculatePaginator(); //recalculate paginator data on changes
    }
    goNextPage(event, shouldNotNavigate) {
        event.stopPropagation();
        if (!shouldNotNavigate) {
            if (typeof this.element.page_type === 'string' &&
                this.element.page_type === 'group') {
                let data = { page: this.pageNumber + 1, group: this.element };
                this.emitPage.emit({ ...data, type: this.element.page_type });
                this.commonService.setGroupbyPagination(data);
            }
            else if (typeof this.element.page_type === 'string' &&
                this.element.page_type === 'modal') {
                let data = { page: this.pageNumber + 1, group: null };
                this.commonService.setGroupbyPagination(data);
            }
            else if (this.element.page_type == 'table_card') {
                this.commonService.changePage({
                    page: this.pageNumber + 1,
                    parentGridKey: this.element.parentGridKey,
                });
            }
            else {
                this.commonService.changePage(this.pageNumber + 1);
            }
        }
    }
    goPreviousPage(event, shouldNotNavigate) {
        event.stopPropagation();
        if (!shouldNotNavigate) {
            if (typeof this.element.page_type == 'string' &&
                this.element.page_type == 'group') {
                let data = { page: this.pageNumber - 1, group: this.element };
                this.emitPage.emit({ ...data, type: this.element.page_type });
                this.commonService.setGroupbyPagination(data);
            }
            else if (typeof this.element.page_type === 'string' &&
                this.element.page_type === 'modal') {
                let data = { page: this.pageNumber - 1, group: null };
                this.commonService.setGroupbyPagination(data);
            }
            else if (this.element.page_type == 'table_card') {
                this.commonService.changePage({
                    page: this.pageNumber - 1,
                    parentGridKey: this.element.parentGridKey,
                });
            }
            else {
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
        if (this.startItemNo > this.endItemNo)
            this.startItemNo = this.endItemNo;
    }
};
__decorate([
    Input()
], PaginatorComponent.prototype, "element", void 0);
__decorate([
    Output()
], PaginatorComponent.prototype, "emitPage", void 0);
PaginatorComponent = __decorate([
    Component({
        selector: 'app-paginator',
        templateUrl: './paginator.component.html',
        styleUrls: ['./paginator.component.scss'],
    })
], PaginatorComponent);
export { PaginatorComponent };
//# sourceMappingURL=paginator.component.js.map