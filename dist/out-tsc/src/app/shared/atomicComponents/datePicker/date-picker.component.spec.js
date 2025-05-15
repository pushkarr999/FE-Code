import { TestBed } from '@angular/core/testing';
import { DatePickerComponent } from './date-picker.component';
describe('DatePickerComponent', () => {
    let component;
    let fixture;
    beforeEach(() => {
        TestBed.configureTestingModule({
            declarations: [DatePickerComponent],
        });
        fixture = TestBed.createComponent(DatePickerComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });
    it('should create', () => {
        expect(component).toBeTruthy();
    });
});
//# sourceMappingURL=date-picker.component.spec.js.map