import { TestBed } from '@angular/core/testing';
import { ValOptionsComponent } from './valOptions.component';
describe('PopupComponent', () => {
    let component;
    let fixture;
    beforeEach(() => {
        TestBed.configureTestingModule({
            declarations: [ValOptionsComponent],
        });
        fixture = TestBed.createComponent(ValOptionsComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });
    it('should create', () => {
        expect(component).toBeTruthy();
    });
});
//# sourceMappingURL=valOptions.component.spec.js.map