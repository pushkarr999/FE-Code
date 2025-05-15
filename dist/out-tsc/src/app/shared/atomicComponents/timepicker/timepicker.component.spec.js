import { TestBed } from '@angular/core/testing';
import { TimepickerComponent } from './timepicker.component';
describe('TimepickerComponent', () => {
    let component;
    let fixture;
    beforeEach(() => {
        TestBed.configureTestingModule({
            declarations: [TimepickerComponent],
        });
        fixture = TestBed.createComponent(TimepickerComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });
    it('should create', () => {
        expect(component).toBeTruthy();
    });
});
//# sourceMappingURL=timepicker.component.spec.js.map