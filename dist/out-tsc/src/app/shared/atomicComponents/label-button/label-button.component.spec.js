import { TestBed } from '@angular/core/testing';
import { LabelButtonComponent } from './label-button.component';
describe('LabelButtonComponent', () => {
    let component;
    let fixture;
    beforeEach(() => {
        TestBed.configureTestingModule({
            declarations: [LabelButtonComponent],
        });
        fixture = TestBed.createComponent(LabelButtonComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });
    it('should create', () => {
        expect(component).toBeTruthy();
    });
});
//# sourceMappingURL=label-button.component.spec.js.map