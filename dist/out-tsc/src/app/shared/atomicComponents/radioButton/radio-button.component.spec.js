import { TestBed } from '@angular/core/testing';
import { RadioButtonComponent } from './radio-button.component';
describe('RadioButtonComponent', () => {
    let component;
    let fixture;
    beforeEach(() => {
        TestBed.configureTestingModule({
            declarations: [RadioButtonComponent],
        });
        fixture = TestBed.createComponent(RadioButtonComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });
    it('should create', () => {
        expect(component).toBeTruthy();
    });
});
//# sourceMappingURL=radio-button.component.spec.js.map