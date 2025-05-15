import { TestBed } from '@angular/core/testing';
import { ReadableDateTimeComponent } from './readable-date-time.component';
describe('ReadableDateTimeComponent', () => {
    let component;
    let fixture;
    beforeEach(() => {
        TestBed.configureTestingModule({
            declarations: [ReadableDateTimeComponent],
        });
        fixture = TestBed.createComponent(ReadableDateTimeComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });
    it('should create', () => {
        expect(component).toBeTruthy();
    });
});
//# sourceMappingURL=readable-date-time.component.spec.js.map