import { __decorate } from "tslib";
import { Directive, EventEmitter, HostListener, Input, Output, } from '@angular/core';
import { Subject } from 'rxjs';
import { debounceTime } from 'rxjs/operators';
let DebounceClickDirective = class DebounceClickDirective {
    constructor() {
        this.debounceTime = 500;
        this.debounceClick = new EventEmitter();
        this.clicks = new Subject();
    }
    ngOnInit() {
        this.subscription = this.clicks
            .pipe(debounceTime(this.debounceTime))
            .subscribe((e) => {
            this.debounceClick.emit(e);
        });
    }
    ngOnDestroy() {
        this.subscription.unsubscribe();
    }
    clickEvent(event) {
        event.preventDefault();
        event.stopPropagation();
        this.clicks.next(event);
    }
};
__decorate([
    Input()
], DebounceClickDirective.prototype, "debounceTime", void 0);
__decorate([
    Output()
], DebounceClickDirective.prototype, "debounceClick", void 0);
__decorate([
    HostListener('click', ['$event'])
], DebounceClickDirective.prototype, "clickEvent", null);
DebounceClickDirective = __decorate([
    Directive({
        selector: '[appDebounceClick]',
    })
], DebounceClickDirective);
export { DebounceClickDirective };
//# sourceMappingURL=debounceClick.directive.js.map